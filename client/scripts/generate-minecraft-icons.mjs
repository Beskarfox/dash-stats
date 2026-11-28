// Builds src/lib/minecraftIcons.json from the item and model definitions of the resource pack in
// public/minecraft_assets, so the UI draws each item the way the game does:
//   "s": a flat sprite (items, and blocks the game shows flat such as torches),
//   "c": a full cube (top, left, right textures),
//   "f": a model made of several boxes (beds, slabs, stairs...), already projected, with its bounding box.
// Run it again after changing the resource pack:  node scripts/generate-minecraft-icons.mjs
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const assets = "public/minecraft_assets/minecraft_assets/assets/minecraft";
const strip = (name) => name.replace(/^minecraft:/, "");
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const round = (value) => Math.round(value * 1000) / 1000;

const modelCache = new Map();
const loadModel = (name) => {
  if (!modelCache.has(name)) {
    const file = join(assets, "models", `${name}.json`);
    modelCache.set(name, existsSync(file) ? readJson(file) : null);
  }
  return modelCache.get(name);
};

// Flattens a model and its parents: textures (children override parents), the first elements found, parent names
const resolveModel = (name) => {
  const chain = [];
  const parents = [];
  let current = strip(name);
  while (current && chain.length < 20) {
    parents.push(current);
    const model = current.startsWith("builtin/") ? null : loadModel(current);
    if (!model) break;
    chain.push(model);
    current = model.parent ? strip(model.parent) : null;
  }
  const textures = {};
  for (const model of [...chain].reverse()) Object.assign(textures, model.textures ?? {});
  const elements = chain.find((model) => Array.isArray(model.elements))?.elements ?? null;
  return { textures, elements, parents };
};

const textureOf = (reference, textures) => {
  let value = reference;
  for (let guard = 0; typeof value === "string" && value.startsWith("#") && guard < 10; guard += 1) {
    value = textures[value.slice(1)];
  }
  return typeof value === "string" ? strip(value) : null;
};

// Models an item definition draws (several for composite ones such as beds), with their translation in model units
const modelsOf = (node) => {
  if (!node) return [];
  const translation = (node.transformation?.translation ?? [0, 0, 0]).map((value) => value * 16);
  switch (strip(node.type ?? "")) {
    case "model":
      return [{ model: strip(node.model), translation }];
    case "composite":
      return (node.models ?? []).flatMap(modelsOf);
    case "condition":
      return modelsOf(node.on_false);
    case "select":
      return modelsOf(node.fallback ?? node.cases?.[0]?.model);
    case "range_dispatch":
      return modelsOf(node.fallback ?? node.entries?.[0]?.model);
    case "special":
      return node.base ? [{ model: strip(node.base), translation }] : [];
    default:
      return [];
  }
};

// The cube is seen from its north-west-top corner: up, north (left) and west (right) faces are visible.
// Model space is x east, y up, z south, in 1/16 blocks; the screen space is a 32 x 32 box for a full block.
const project = (x, y, z) => [16 - x + z, 32 - 0.5 * x - 0.5 * z - y];
const SHADE = { up: 0, north: 0.25, west: 0.45 };

const pointOf = {
  up: (el, [u1, v1, u2, v2]) => (u, v) => [el.from[0] + ((u - u1) * (el.to[0] - el.from[0])) / (u2 - u1), el.to[1], el.from[2] + ((v - v1) * (el.to[2] - el.from[2])) / (v2 - v1)],
  north: (el, [u1, v1, u2, v2]) => (u, v) => [el.to[0] - ((u - u1) * (el.to[0] - el.from[0])) / (u2 - u1), el.to[1] - ((v - v1) * (el.to[1] - el.from[1])) / (v2 - v1), el.from[2]],
  west: (el, [u1, v1, u2, v2]) => (u, v) => [el.from[0], el.to[1] - ((v - v1) * (el.to[1] - el.from[1])) / (v2 - v1), el.from[2] + ((u - u1) * (el.to[2] - el.from[2])) / (u2 - u1)],
};
const defaultUv = {
  up: (el) => [el.from[0], el.from[2], el.to[0], el.to[2]],
  north: (el) => [16 - el.to[0], 16 - el.to[1], 16 - el.from[0], 16 - el.from[1]],
  west: (el) => [el.from[2], 16 - el.to[1], el.to[2], 16 - el.from[1]],
};

// Projects the visible faces of one box into [texture, a, b, c, d, e, f, u1, v1, u2, v2, shade] entries
const facesOf = (element, textures, bounds) => {
  const faces = [];
  for (const side of ["west", "north", "up"]) {
    const face = element.faces?.[side];
    const texture = face && textureOf(face.texture, textures);
    if (!texture) continue;
    const uv = face.uv ?? defaultUv[side](element);
    if (uv[2] === uv[0] || uv[3] === uv[1]) continue;
    const at = pointOf[side](element, uv);
    const [p00, p10, p01] = [at(0, 0), at(1, 0), at(0, 1)].map((p) => project(...p));
    faces.push([texture, round(p10[0] - p00[0]), round(p10[1] - p00[1]), round(p01[0] - p00[0]), round(p01[1] - p00[1]), round(p00[0]), round(p00[1]), ...uv, SHADE[side]]);
    for (const [u, v] of [[uv[0], uv[1]], [uv[2], uv[1]], [uv[0], uv[3]], [uv[2], uv[3]]]) {
      const [sx, sy] = project(...at(u, v));
      bounds.minX = Math.min(bounds.minX, sx); bounds.maxX = Math.max(bounds.maxX, sx);
      bounds.minY = Math.min(bounds.minY, sy); bounds.maxY = Math.max(bounds.maxY, sy);
    }
  }
  return faces;
};

const isFullCube = (element) => element.from.every((v) => v === 0) && element.to.every((v) => v === 16);

const iconFor = (definition) => {
  const parts = modelsOf(definition.model).map((part) => ({ ...part, resolved: resolveModel(part.model) }));
  if (parts.length === 0) return null;

  // Items the game draws as a flat sprite (torch, ladder, ingots, tools...)
  if (parts.length === 1) {
    const { resolved } = parts[0];
    const flat = resolved.parents.some((name) => /^(item\/(generated|handheld\w*)|builtin\/generated)$/.test(name));
    const sprite = flat && textureOf("#layer0", resolved.textures);
    if (sprite) return ["s", sprite];
  }

  const elements = parts.flatMap(({ resolved, translation }) =>
    (resolved.elements ?? []).map((element) => ({
      from: element.from.map((v, i) => v + translation[i]),
      to: element.to.map((v, i) => v + translation[i]),
      faces: element.faces,
      textures: resolved.textures,
    }))
  );
  if (elements.length === 0) return null;

  if (elements.length === 1 && isFullCube(elements[0])) {
    const { faces, textures } = elements[0];
    const pick = (...sides) => sides.map((side) => faces?.[side] && textureOf(faces[side].texture, textures)).find(Boolean);
    const top = pick("up", "north", "west", "down");
    if (!top) return null;
    return ["c", top, pick("north", "west", "up") ?? top, pick("west", "north", "up") ?? top];
  }

  // Far boxes first so nearer ones are drawn over them: the viewer is at the north-west-top corner, so a box
  // is farther the larger its x + z, and for equal depth the lower one is drawn first
  const depth = (element) => (element.from[0] + element.to[0] + element.from[2] + element.to[2]) / 2 - 0.01 * (element.from[1] + element.to[1]);
  elements.sort((a, b) => depth(b) - depth(a));
  const bounds = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  const faces = elements.flatMap((element) => facesOf(element, element.textures, bounds));
  if (faces.length === 0) return null;
  return ["f", faces, [round(bounds.minX), round(bounds.minY), round(bounds.maxX - bounds.minX), round(bounds.maxY - bounds.minY)]];
};

const icons = {};
for (const file of readdirSync(join(assets, "items")).filter((name) => name.endsWith(".json"))) {
  const icon = iconFor(readJson(join(assets, "items", file)));
  if (icon) icons[file.slice(0, -5)] = icon;
}

// Animated textures are a vertical strip of square frames: the UI only draws the first one
const frames = {};
for (const folder of ["block", "item"]) {
  for (const file of readdirSync(join(assets, "textures", folder)).filter((name) => name.endsWith(".png"))) {
    const header = readFileSync(join(assets, "textures", folder, file)).subarray(16, 24);
    const width = header.readUInt32BE(0);
    const height = header.readUInt32BE(4);
    if (height > width && height % width === 0) frames[`${folder}/${file.slice(0, -4)}`] = height / width;
  }
}

// English display names of the items, from the language file of the pack ("Oak Log", "Magma Block"...)
const lang = readJson(join(assets, "lang", "en_us.json"));
const names = {};
// Every item gets a name, including the ones with no icon (shield, chest...)
for (const id of readdirSync(join(assets, "items")).filter((file) => file.endsWith(".json")).map((file) => file.slice(0, -5))) {
  const name = lang[`item.minecraft.${id}`] ?? lang[`block.minecraft.${id}`];
  if (name) names[id] = name;
}

writeFileSync("src/lib/minecraftIcons.json", JSON.stringify({ frames, icons, names }) + "\n");
const count = (kind) => Object.values(icons).filter((icon) => icon[0] === kind).length;
console.log(`icons: ${Object.keys(icons).length} (sprites ${count("s")}, cubes ${count("c")}, models ${count("f")}), animated textures: ${Object.keys(frames).length}`);
