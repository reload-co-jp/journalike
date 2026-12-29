import { style } from "@vanilla-extract/css"
import { media, vars } from "@/styles/tokens.css"

export const intro = style({
  display: "grid",
  gap: vars.space.lg,
  paddingBlock: `clamp(3rem, 2rem + 5vw, 6.5rem) ${vars.space.xxl}`,
  "@media": {
    [media.lg]: { gridTemplateColumns: "8fr 4fr", alignItems: "end" },
  },
})
export const tagline = style({
  // 1行は最長8文字。どの画面幅でも読点で折り返す大きさにする
  fontSize: "clamp(1.875rem, 10.4vw, 4.75rem)",
  whiteSpace: "nowrap",
  lineHeight: 1.15,
  letterSpacing: "-0.03em",
  "@media": { "(min-width: 80rem)": { fontSize: "5.5rem" } },
})
export const taglineLine = style({ display: "block" })
export const introText = style({ display: "grid", gap: vars.space.md })
export const introLink = style({
  fontWeight: 700,
  color: vars.color.mark,
  textUnderlineOffset: "0.3em",
})

export const section = style({ paddingTop: vars.space.section })
export const featureSection = style({})
export const sectionHeader = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "baseline",
  columnGap: vars.space.md,
  marginBottom: vars.space.lg,
})
export const sectionTitle = style({
  fontFamily: vars.font.latin,
  fontSize: vars.size.xxl,
  letterSpacing: "-0.02em",
})
export const sectionNote = style({
  fontSize: vars.size.sm,
  color: vars.color.muted,
})
export const sectionLink = style({
  marginLeft: "auto",
  fontSize: vars.size.sm,
  fontWeight: 700,
  textUnderlineOffset: "0.3em",
})

export const categories = style({
  display: "grid",
  borderTop: `1px solid ${vars.color.ink}`,
  "@media": {
    [media.md]: { gridTemplateColumns: "1fr 1fr", columnGap: vars.space.xl },
  },
})
export const category = style({
  display: "grid",
  gridTemplateColumns: "5rem 1fr auto",
  alignItems: "baseline",
  gap: vars.space.sm,
  paddingBlock: vars.space.md,
  borderBottom: `1px solid ${vars.color.line}`,
  textDecoration: "none",
  ":hover": { color: vars.color.mark },
})
export const categoryName = style({ fontSize: vars.size.xl, fontWeight: 800 })
export const categoryText = style({
  fontSize: vars.size.sm,
  color: vars.color.muted,
})
export const categoryCount = style({ fontSize: vars.size.sm, fontWeight: 700 })
