import {
  MARK_GRID_SIZE,
  markLayers,
  markPaths,
  type MarkLayer,
  type MarkPalette,
} from "@/lib/brand/mark";

/** Theme-aware fills: classic palette by default, modern under `data-theme`. */
const themedFill: Record<MarkLayer, string> = {
  outline: "fill-[#16161a] modern:fill-[#eceef3]",
  body: "fill-[#e6e4e0] modern:fill-[#252833]",
  label: "fill-[#ff5a1f] modern:fill-[#5ee1ff]",
  glyph: "fill-[#16161a] modern:fill-[#111217]",
  contacts: "fill-[#ffd400]",
};

interface LogoMarkProps {
  /** Rendered width and height in px; keep it a multiple of 16. */
  size: number;
  /**
   * Fixed colors (inline `fill`), required where CSS classes do not apply,
   * such as `ImageResponse`. Omit it to follow the site theme.
   */
  palette?: MarkPalette;
  className?: string;
}

/** Pixel cartridge logo mark. Decorative: pair it with visible text. */
export function LogoMark({ size, palette, className }: LogoMarkProps) {
  const paths = markPaths();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${MARK_GRID_SIZE} ${MARK_GRID_SIZE}`}
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {markLayers.map((layer) => (
        <path
          key={layer}
          d={paths[layer]}
          fill={palette?.[layer]}
          className={palette ? undefined : themedFill[layer]}
        />
      ))}
    </svg>
  );
}
