import { useState, ReactNode } from "react";
import { BedDouble, Box, Shield } from "lucide-react";
import { resolveIcon, IconSource } from "@/lib/minecraftAssets";

interface ItemIconProps {
  id: string;
  size?: number;
  // Shown when no texture exists for this identifier (e.g. beds and shields are not plain textures)
  fallback?: ReactNode;
}

const Placeholder = ({ size, children }: { size: number; children: ReactNode }) => (
  <span className="shrink-0 inline-flex items-center justify-center" style={{ width: size, height: size }}>
    {children}
  </span>
);

// A retry adds a query string so the browser does not reuse the failed response
const withRetry = (url: string, retries: number) => (retries === 0 ? url : `${url}?retry=${retries}`);

const Model = ({ source, size, retries, onError }: { source: Extract<IconSource, { type: "model" }>; size: number; retries: number; onError: () => void }) => (
  <svg viewBox={source.viewBox.join(" ")} width={size} height={size} className="shrink-0" style={{ imageRendering: "pixelated" }}>
    {source.faces.map((face, index) => {
      // Textures can be mapped back to front: keep the region's position and size positive
      const x = Math.min(face.uv[0], face.uv[2]);
      const y = Math.min(face.uv[1], face.uv[3]);
      const width = Math.abs(face.uv[2] - face.uv[0]);
      const height = Math.abs(face.uv[3] - face.uv[1]);
      return (
        <g key={index} transform={`matrix(${face.matrix.join(" ")})`}>
          {/* The nested svg clips the texture to the region of this face (and to the first animation frame) */}
          <svg x={x} y={y} width={width} height={height} viewBox={`${x} ${y} ${width} ${height}`}>
            <image
              href={withRetry(face.url, retries)}
              width="16"
              height={16 * face.frames}
              preserveAspectRatio="none"
              style={{ imageRendering: "pixelated" }}
              onError={onError}
            />
          </svg>
          {/* Darken the side faces so the model reads as lit from above */}
          {face.shade > 0 && <rect x={x} y={y} width={width} height={height} fill="black" fillOpacity={face.shade} />}
        </g>
      );
    })}
  </svg>
);

const ItemIconImage = ({ id, size, fallback }: Required<Pick<ItemIconProps, "id" | "size">> & Pick<ItemIconProps, "fallback">) => {
  const source = resolveIcon(id);
  // A failed load is retried once: a request lost while many icons load at once must not blank the icon for good
  const [retries, setRetries] = useState(0);
  const onError = () => setTimeout(() => setRetries((current) => current + 1), 800);

  if (!source || retries > 1) return <Placeholder size={size}>{fallback}</Placeholder>;

  if (source.type === "model") {
    return <Model key={retries} source={source} size={size} retries={retries} onError={onError} />;
  }

  if (source.crop) {
    const [x, y, w, h] = source.crop.area;
    // The svg takes the proportions of the cropped area: in a square viewport, the pixels around the area
    // (the next part of the texture) would show on its sides
    const scale = size / Math.max(w, h);
    return (
      <svg key={retries} viewBox={`${x} ${y} ${w} ${h}`} width={w * scale} height={h * scale} className="shrink-0">
        <image
          href={withRetry(source.url, retries)}
          width={source.crop.sheet[0]}
          height={source.crop.sheet[1]}
          style={{ imageRendering: "pixelated" }}
          onError={onError}
        />
      </svg>
    );
  }

  return (
    <img
      key={retries}
      src={withRetry(source.url, retries)}
      alt=""
      width={size}
      height={size}
      className="shrink-0 object-contain"
      style={{ imageRendering: "pixelated", width: size, height: size }}
      onError={onError}
    />
  );
};

export const ItemIcon = ({ id, size = 20, fallback = <Box className="h-4 w-4 text-zinc-600" /> }: ItemIconProps) => (
  // key resets the retry state when the identifier changes
  <ItemIconImage key={id} id={id} size={size} fallback={fallback} />
);
