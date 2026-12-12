/**
 * Logo mark: a pixel-art game cartridge with a "BO" (Bryan Oxley) monogram on
 * its label. Drawn on a 16x16 grid so it stays crisp at favicon sizes; scale it
 * only by whole multiples of 16px.
 *
 * Legend: `.` empty, `k` outline, `g` plastic body, `o` label sticker,
 * `b` monogram, `y` connector contacts.
 *
 * `app/icon.svg` (from `markSvg()`) and `app/apple-icon.png` (the mark at 8px
 * per cell on a 180px concrete square) are static copies of this artwork:
 * extensionless generated routes such as `/apple-icon` would be redirected by
 * the locale proxy. Regenerate both when the grid changes.
 */
export const markGrid = [
  "..kkkkkkkkkkkk..",
  ".kggggggggggggk.",
  ".kgoooooooooogk.",
  ".kgobbooobbbogk.",
  ".kgoboboobobogk.",
  ".kgobbooobobogk.",
  ".kgoboboobobogk.",
  ".kgobbooobbbogk.",
  ".kgoooooooooogk.",
  ".kggggggggggggk.",
  ".kggggggggggggk.",
  ".kggggggggggggk.",
  ".kkkggggggggkkk.",
  "...kggggggggk...",
  "...kyyyyyyyyk...",
  "...kkkkkkkkkk...",
] as const;

export const MARK_GRID_SIZE = 16;

export type MarkLayer = "outline" | "body" | "label" | "glyph" | "contacts";

const layerByCell: Record<string, MarkLayer> = {
  k: "outline",
  g: "body",
  o: "label",
  b: "glyph",
  y: "contacts",
};

export type MarkPalette = Record<MarkLayer, string>;

/** Classic (light) theme: retro grey plastic, orange sticker, ink details. */
export const classicMarkPalette: MarkPalette = {
  outline: "#16161a",
  body: "#e6e4e0",
  label: "#ff5a1f",
  glyph: "#16161a",
  contacts: "#ffd400",
};

/** Modern (dark) theme: black plastic, light edges, LED-cyan label. */
export const modernMarkPalette: MarkPalette = {
  outline: "#eceef3",
  body: "#252833",
  label: "#5ee1ff",
  glyph: "#111217",
  contacts: "#ffd400",
};

/**
 * One SVG path per layer, built from horizontal runs of cells so the output
 * has no overlapping edges (crisp with `shape-rendering="crispEdges"`).
 */
export function markPaths(): Record<MarkLayer, string> {
  const paths: Record<MarkLayer, string> = {
    outline: "",
    body: "",
    label: "",
    glyph: "",
    contacts: "",
  };

  markGrid.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const layer = layerByCell[row[x]];
      let end = x + 1;
      while (end < row.length && row[end] === row[x]) end++;
      if (layer) paths[layer] += `M${x} ${y}h${end - x}v1h${x - end}z`;
      x = end;
    }
  });

  return paths;
}

/** Paint order of the layers. */
export const markLayers: readonly MarkLayer[] = [
  "outline",
  "body",
  "label",
  "glyph",
  "contacts",
];

/**
 * Standalone SVG document for the mark. With `darkPalette`, the colors switch
 * through `prefers-color-scheme`, which browsers honor for SVG favicons.
 */
export function markSvg(
  palette: MarkPalette = classicMarkPalette,
  darkPalette?: MarkPalette,
): string {
  const paths = markPaths();
  const style = markLayers
    .map((layer) => `.${layer}{fill:${palette[layer]}}`)
    .join("");
  const darkStyle = darkPalette
    ? `@media (prefers-color-scheme:dark){${markLayers
        .map((layer) => `.${layer}{fill:${darkPalette[layer]}}`)
        .join("")}}`
    : "";
  const body = markLayers
    .map((layer) => `<path class="${layer}" d="${paths[layer]}"/>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_GRID_SIZE} ${MARK_GRID_SIZE}" shape-rendering="crispEdges"><style>${style}${darkStyle}</style>${body}</svg>`;
}
