import { createVar, globalStyle, style } from "@vanilla-extract/css"
import { recipe } from "@vanilla-extract/recipes"
import { accentWash, media, vars } from "@/styles/tokens.css"

/* ---- 図表の共通枠 ---- */

export const figure = style({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: vars.space.md,
  minWidth: 0,
  borderTop: `2px solid ${vars.color.ink}`,
  paddingTop: vars.space.md,
})
export const figureTitle = style({
  fontWeight: 800,
  fontSize: vars.size.lg,
  lineHeight: 1.5,
})
export const figureUnit = style({
  fontSize: vars.size.xs,
  fontWeight: 400,
  color: vars.color.muted,
  marginLeft: vars.space.xs,
})
export const figureNote = style({
  fontSize: vars.size.xs,
  color: vars.color.muted,
  lineHeight: 1.7,
})

/* ---- グラフ ---- */

/** 0〜1 に正規化した値 */
export const ratio = createVar()
export const seriesColor = createVar()

const labelText = {
  fontSize: vars.size.xs,
  color: vars.color.muted,
  lineHeight: 1.3,
} as const

export const legend = style({
  display: "flex",
  flexWrap: "wrap",
  gap: `${vars.space.xs} ${vars.space.md}`,
  fontSize: vars.size.xs,
})
export const legendItem = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "0.375rem",
  "::before": {
    content: "",
    width: "0.75rem",
    height: "0.75rem",
    borderRadius: "2px",
    background: seriesColor,
  },
})

export const plot = style({
  position: "relative",
  height: "17rem",
  marginLeft: "2.75rem",
  marginTop: vars.space.lg,
  borderBottom: `1px solid ${vars.color.muted}`,
  "@media": { [media.md]: { height: "21rem" } },
})
export const gridline = style({
  position: "absolute",
  insetInline: 0,
  bottom: `calc(${ratio} * 100%)`,
  borderTop: `1px solid ${vars.color.line}`,
})
export const tick = style({
  ...labelText,
  position: "absolute",
  right: "calc(100% + 0.5rem)",
  transform: "translateY(-50%)",
  fontVariantNumeric: "tabular-nums",
  whiteSpace: "nowrap",
})

export const slots = style({ position: "absolute", inset: 0, display: "flex" })
export const slot = style({
  position: "relative",
  flex: "1 1 0",
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "center",
  gap: "2px",
  ":hover": {
    background: `color-mix(in srgb, ${vars.color.ink} 5%, transparent)`,
  },
})
export const column = style({
  position: "relative",
  width: "60%",
  maxWidth: "1.5rem",
  height: `calc(${ratio} * 100%)`,
  minHeight: "1px",
  background: seriesColor,
  borderRadius: "4px 4px 0 0",
})
export const subdued = style({ opacity: 0.45 })
export const valueLabel = style({
  position: "absolute",
  bottom: "calc(100% + 0.25rem)",
  left: "50%",
  transform: "translateX(-50%)",
  fontSize: vars.size.xs,
  fontWeight: 700,
  lineHeight: 1.2,
  whiteSpace: "nowrap",
})

export const tooltip = style({
  position: "absolute",
  bottom: "100%",
  left: "50%",
  transform: "translateX(-50%)",
  zIndex: 2,
  display: "none",
  background: vars.color.ink,
  color: vars.color.paper,
  fontSize: vars.size.xs,
  lineHeight: 1.6,
  padding: "0.375rem 0.625rem",
  borderRadius: "3px",
  whiteSpace: "nowrap",
  pointerEvents: "none",
  selectors: {
    [`${slot}:hover &`]: { display: "block" },
    // 両端のツールチップが画面外へ出ないようにする
    [`${slot}:first-child &`]: { left: 0, transform: "none" },
    [`${slot}:last-child &`]: { left: "auto", right: 0, transform: "none" },
  },
})
export const tooltipValue = style({ display: "block", fontWeight: 700 })

export const lineSvg = style({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  overflow: "visible",
})
export const linePath = style({
  fill: "none",
  stroke: seriesColor,
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  vectorEffect: "non-scaling-stroke",
})
export const dot = style({
  position: "absolute",
  bottom: `calc(${ratio} * 100%)`,
  left: "50%",
  width: "0.5rem",
  height: "0.5rem",
  transform: "translate(-50%, 50%)",
  borderRadius: "50%",
  background: seriesColor,
  boxShadow: `0 0 0 2px ${vars.color.paper}`,
})

export const reference = style({
  position: "absolute",
  top: 0,
  bottom: 0,
  left: `calc(${ratio} * 100%)`,
  borderLeft: `1.5px dashed ${vars.color.muted}`,
  pointerEvents: "none",
})
export const referenceLabel = style({
  ...labelText,
  position: "absolute",
  top: 0,
  right: "0.375rem",
  width: "max-content",
  maxWidth: "8.5rem",
  textAlign: "right",
  background: vars.color.paper,
})

export const axis = style({ display: "flex", marginLeft: "2.75rem" })
export const axisLabel = style({
  ...labelText,
  flex: "1 1 0",
  minWidth: 0,
  textAlign: "center",
})
/** 項目が多いとき、狭い画面では 1 つおきに表示する */
export const axisLabelDense = style({
  "@media": {
    "(max-width: 35.99rem)": {
      selectors: { "&:nth-last-child(even)": { visibility: "hidden" } },
      whiteSpace: "nowrap",
      display: "flex",
      justifyContent: "center",
    },
  },
})

export const bars = style({ display: "grid", gap: vars.space.md })
export const barRow = style({
  display: "grid",
  gap: "0.25rem",
  "@media": {
    [media.sm]: {
      gridTemplateColumns: "minmax(6rem, 9rem) 1fr",
      alignItems: "center",
      gap: vars.space.md,
    },
  },
})
export const barLabel = style({ fontSize: vars.size.sm, lineHeight: 1.4 })
export const barTracks = style({ display: "grid", gap: "2px" })
export const barTrack = style({
  display: "flex",
  alignItems: "center",
  gap: vars.space.xs,
  paddingRight: "4.5rem",
})
export const bar = style({
  flex: "none",
  width: `calc(${ratio} * 100%)`,
  minWidth: "1px",
  height: "1.25rem",
  background: seriesColor,
  borderRadius: "0 4px 4px 0",
})
export const barValue = style({
  fontSize: vars.size.sm,
  fontWeight: 700,
  whiteSpace: "nowrap",
})

/* ---- 表 ---- */

export const details = style({ fontSize: vars.size.sm })
export const summary = style({
  cursor: "pointer",
  width: "fit-content",
  paddingBlock: vars.space.xs,
  color: vars.color.muted,
})

export const tableScroll = style({ overflowX: "auto" })
export const table = style({
  width: "100%",
  borderCollapse: "collapse",
  fontSize: vars.size.sm,
  lineHeight: 1.65,
})
globalStyle(`${table} :is(th, td)`, {
  textAlign: "left",
  verticalAlign: "top",
  padding: `${vars.space.sm} ${vars.space.sm}`,
  borderBottom: `1px solid ${vars.color.line}`,
})
globalStyle(`${table} thead th`, {
  borderBottom: `1px solid ${vars.color.ink}`,
  verticalAlign: "bottom",
})
export const numeric = style({ fontVariantNumeric: "tabular-nums" })
globalStyle(`${table} .${numeric}`, { textAlign: "right" })

export const comparisonTable = style({ minWidth: "36rem" })
export const rowHeader = style({
  position: "sticky",
  left: 0,
  width: "7.5rem",
  background: vars.color.paper,
  fontWeight: 700,
})
export const highlighted = style({ background: accentWash })

/* ---- 年表 ---- */

export const timeline = style({ display: "grid" })
export const event = style({
  position: "relative",
  display: "grid",
  gap: "0.25rem",
  paddingLeft: vars.space.lg,
  paddingBottom: vars.space.lg,
  borderLeft: `2px solid ${vars.color.line}`,
  "::before": {
    content: "",
    position: "absolute",
    left: "calc(-0.375rem - 1px)",
    top: "0.6rem",
    width: "0.75rem",
    height: "0.75rem",
    borderRadius: "50%",
    background: vars.color.paper,
    border: `2px solid ${vars.color.mark}`,
  },
  ":last-child": { paddingBottom: 0 },
  "@media": {
    [media.md]: {
      gridTemplateColumns: "8rem 1fr",
      columnGap: vars.space.lg,
    },
  },
})
export const turningPoint = style({
  "::before": { background: vars.color.mark },
})
export const eventDate = style({
  fontWeight: 800,
  fontSize: vars.size.lg,
  lineHeight: 1.6,
  whiteSpace: "nowrap",
})
export const eventTitle = style({ fontWeight: 700, lineHeight: 1.7 })
export const eventText = style({ fontSize: vars.size.sm, lineHeight: 1.8 })

/* ---- 概念図 ---- */

export const diagram = style({ display: "grid", justifyItems: "stretch" })
export const layerLabel = style({
  fontSize: vars.size.xs,
  fontWeight: 700,
  color: vars.color.muted,
  marginBottom: "0.375rem",
})
export const layer = style({
  display: "grid",
  gap: vars.space.xs,
  "@media": {
    [media.sm]: { gridAutoFlow: "column", gridAutoColumns: "minmax(0, 1fr)" },
  },
})
export const node = recipe({
  base: {
    padding: vars.space.md,
    border: `1px solid ${vars.color.line}`,
    lineHeight: 1.6,
    background: vars.color.paper,
  },
  variants: {
    tone: {
      plain: {},
      accent: { background: accentWash, borderColor: vars.color.mark },
      muted: { background: vars.color.tint, borderColor: "transparent" },
    },
  },
})
export const nodeTitle = style({ fontWeight: 700 })
export const nodeText = style({
  fontSize: vars.size.sm,
  color: vars.color.muted,
})
export const connector = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: vars.space.xs,
  paddingBlock: vars.space.xs,
  fontSize: vars.size.xs,
  color: vars.color.muted,
})
