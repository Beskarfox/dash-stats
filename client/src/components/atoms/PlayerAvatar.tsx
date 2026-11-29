interface PlayerAvatarProps {
  username: string;
  // Rendered size in pixels (the image itself is fetched at twice the size)
  size?: number;
}

export const PlayerAvatar = ({ username, size = 32 }: PlayerAvatarProps) => (
  <img
    src={`https://mc-heads.net/avatar/${username}/${size * 2}`}
    alt={`${username} head`}
    className="h-full w-full object-contain"
    // A missing head must not leave a broken image icon
    onError={(event) => {
      (event.target as HTMLImageElement).style.display = "none";
    }}
  />
);
