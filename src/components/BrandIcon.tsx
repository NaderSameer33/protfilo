import type { SimpleIcon } from "simple-icons";

/** Brand colour, lifted to a light tone when the brand is black/very dark
 *  so it stays visible on the dark theme. */
export function brandColor(icon: SimpleIcon) {
  const h = icon.hex;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  return lum < 70 ? "#e8eef7" : `#${h}`;
}

export default function BrandIcon({
  icon,
  size = 24,
  color,
}: {
  icon: SimpleIcon;
  size?: number;
  color?: string;
}) {
  return (
    <svg
      role="img"
      aria-label={icon.title}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color ?? brandColor(icon)}
    >
      <path d={icon.path} />
    </svg>
  );
}
