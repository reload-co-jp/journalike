import { globalStyle, style, styleVariants } from "@vanilla-extract/css"
import { accentWash, media, vars } from "@/styles/tokens.css"

/* ---- 記事ヘッダー ---- */

export const hero = style({ paddingTop: vars.space.xl })

export const heroHeading = style({
  display: "grid",
  gap: vars.space.md,
  paddingBottom: vars.space.xl,
})
export const heroTitle = style({
  fontSize: vars.size.display,
  lineHeight: 1.22,
  letterSpacing: "-0.01em",
  maxWidth: "18em",
})
export const kicker = style({
  fontFamily: vars.font.latin,
  fontSize: vars.size.lg,
  fontWeight: 700,
  color: vars.color.mark,
})
export const subtitle = style({
  fontSize: vars.size.lg,
  color: vars.color.muted,
})

export const heroFigure = style({ display: "grid", gap: vars.space.xs })
export const heroFrame = style({
  position: "relative",
  aspectRatio: "4 / 3",
  background: vars.color.tint,
  "@media": { [media.md]: { aspectRatio: "21 / 9" } },
})
export const heroImage = style({ objectFit: "cover" })
export const caption = style({
  fontSize: vars.size.xs,
  color: vars.color.muted,
  lineHeight: 1.7,
})

/** 画像を全面に敷き、テーマカラーの面にタイトルを重ねる */
export const cover = style({
  display: "grid",
  background: vars.color.accent,
  color: vars.color.paper,
  "@media": {
    [media.lg]: { gridTemplateColumns: "1fr 1fr", minHeight: "36rem" },
  },
})
export const coverFrame = style({
  position: "relative",
  minHeight: "16rem",
  "@media": { [media.lg]: { order: 2 } },
})
export const coverHeading = style({
  display: "grid",
  alignContent: "center",
  gap: vars.space.md,
  paddingBlock: vars.space.xl,
  paddingInline: vars.space.gutter,
  "@media": {
    [media.lg]: {
      paddingLeft: `max(${vars.space.gutter}, calc((100vw - 80rem) / 2 + ${vars.space.gutter}))`,
    },
  },
})
export const coverTitle = style({
  fontSize: "clamp(2rem, 1.3rem + 3vw, 3.5rem)",
  lineHeight: 1.25,
})
export const coverKicker = style([kicker, { color: "inherit" }])
export const coverSubtitle = style([subtitle, { color: "inherit" }])

export const facts = style({
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  borderBlock: `1px solid ${vars.color.line}`,
  marginTop: vars.space.lg,
  "@media": { [media.md]: { gridTemplateColumns: "2fr 1fr 1fr 1fr" } },
})
export const fact = style({
  paddingBlock: vars.space.sm,
  paddingRight: vars.space.md,
  fontSize: vars.size.sm,
})
export const factLabel = style({
  fontSize: vars.size.xs,
  color: vars.color.muted,
})
export const factValue = style({ fontWeight: 700 })

export const factItem = style({ display: "inline-block" })

export const notice = style({
  marginTop: vars.space.lg,
  padding: vars.space.md,
  background: vars.color.tint,
  fontSize: vars.size.sm,
})

/* ---- 本文 ---- */

const textWidth = "50rem"
/** 図表が本文より左右にはみ出す幅。最大で図表幅がヘッダーと同じ 74rem に揃う */
const outset = `clamp(0rem, calc((100vw - ${textWidth}) / 2 - ${vars.space.gutter}), 12rem)`

/** 本文幅・図表幅・全幅の3段階を持つグリッド */
export const grid = style({
  display: "grid",
  gridTemplateColumns: `
  [full-start] minmax(${vars.space.gutter}, 1fr)
  [wide-start] ${outset}
  [text-start] minmax(0, ${textWidth}) [text-end]
  ${outset} [wide-end]
  minmax(${vars.space.gutter}, 1fr) [full-end]
`,
})
globalStyle(`:where(${grid}) > *`, { gridColumn: "text", minWidth: 0 })

export const body = style([
  grid,
  {
    paddingTop: vars.space.xxl,
    fontSize: vars.size.body,
    lineHeight: 1.95,
    counterReset: "section",
  },
])
export const wide = style({
  gridColumn: "wide",
  marginBlock: vars.space.xl,
})
export const text = style({ marginBlock: vars.space.xl })

export const list = style({
  display: "grid",
  gap: vars.space.xs,
  paddingLeft: "1.5rem",
})
globalStyle(`ul${list}`, { listStyle: "disc" })
globalStyle(`ol${list}`, { listStyle: "decimal" })
export const link = style({
  color: vars.color.mark,
  textUnderlineOffset: "0.2em",
})

export const sectionHeading = style({
  counterIncrement: "section",
  display: "grid",
  gap: vars.space.xs,
  fontSize: vars.size.xxl,
  marginTop: vars.space.section,
  marginBottom: vars.space.lg,
  "::before": {
    content: "counter(section)",
    fontFamily: vars.font.latin,
    fontSize: vars.size.lg,
    lineHeight: 1,
    color: vars.color.mark,
    paddingTop: vars.space.sm,
    borderTop: `4px solid ${vars.color.mark}`,
    width: "3rem",
  },
})
export const subHeading = style({
  fontSize: vars.size.xl,
  marginTop: vars.space.xl,
  marginBottom: vars.space.md,
})

export const band = style([
  grid,
  {
    gridColumn: "full",
    marginTop: vars.space.section,
    paddingBottom: vars.space.section,
    background: vars.color.paper,
    color: vars.color.ink,
  },
])
globalStyle(`${band} + ${band}`, { marginTop: 0 })
globalStyle(`${band} + ${sectionHeading}`, { marginTop: vars.space.section })

export const tones = styleVariants({
  tint: {
    vars: { [vars.color.paper]: "#f3f5f6", [vars.color.tint]: "#ffffff" },
  },
  accent: {
    vars: {
      [vars.color.paper]: `color-mix(in srgb, ${vars.color.accent} 7%, white)`,
    },
  },
  ink: {
    vars: {
      [vars.color.paper]: "#16181a",
      [vars.color.tint]: "#24282b",
      [vars.color.ink]: "#ffffff",
      [vars.color.muted]: "#b4babf",
      [vars.color.line]: "#454b50",
      [vars.color.mark]: `color-mix(in oklab, ${vars.color.accent} 45%, white)`,
    },
  },
})

/* ---- 文章系コンポーネント ---- */

export const lead = style({
  fontSize: "clamp(1.1875rem, 1.1rem + 0.5vw, 1.375rem)",
  lineHeight: 1.9,
  fontWeight: 600,
})

export const heroNote = style([caption, { paddingTop: vars.space.xs }])

export const summary = style({
  marginTop: vars.space.xl,
  padding: `${vars.space.lg} clamp(1.25rem, 4vw, 2.5rem)`,
  background: accentWash,
})
export const boxTitle = style({
  fontWeight: 800,
  fontSize: vars.size.lg,
  marginBottom: vars.space.sm,
})

export const toc = style({ marginTop: vars.space.xl })
export const tocList = style({ counterReset: "toc" })
export const tocItem = style({
  counterIncrement: "toc",
  borderTop: `1px solid ${vars.color.line}`,
  ":last-child": { borderBottom: `1px solid ${vars.color.line}` },
})
export const tocLink = style({
  display: "grid",
  gridTemplateColumns: "2rem 1fr",
  paddingBlock: "0.625rem",
  fontSize: vars.size.md,
  lineHeight: 1.6,
  textDecoration: "none",
  "::before": {
    content: "counter(toc)",
    fontFamily: vars.font.latin,
    fontWeight: 700,
    color: vars.color.mark,
  },
  ":hover": { textDecoration: "underline", textUnderlineOffset: "0.3em" },
})

export const highlight = style({
  marginBlock: vars.space.xl,
  fontSize: vars.size.xl,
  fontWeight: 800,
  lineHeight: 1.7,
  fontFeatureSettings: '"palt"',
})
export const highlightMark = style({
  background: `linear-gradient(transparent 62%, color-mix(in srgb, ${vars.color.mark} 24%, transparent) 62%)`,
})
globalStyle(`${highlightMark} > p`, { display: "inline" })

export const statistics = style({
  gridColumn: "wide",
  marginBlock: vars.space.xl,
  display: "grid",
  gap: vars.space.lg,
  "@media": {
    [media.sm]: { gridAutoFlow: "column", gridAutoColumns: "minmax(0, 1fr)" },
  },
})
export const statistic = style({
  borderTop: `2px solid ${vars.color.ink}`,
  paddingTop: vars.space.sm,
  marginBlock: vars.space.xl,
  selectors: { [`${statistics} > &`]: { marginBlock: 0 } },
})
export const statisticValue = style({
  fontFamily: vars.font.latin,
  fontWeight: 800,
  fontSize: "clamp(2.75rem, 2rem + 3.5vw, 4.5rem)",
  letterSpacing: "-0.03em",
  lineHeight: 1.1,
  color: vars.color.mark,
})
export const statisticUnit = style({
  fontSize: vars.size.lg,
  letterSpacing: 0,
  marginLeft: "0.25rem",
})
export const statisticLabel = style({ fontWeight: 700, lineHeight: 1.6 })
export const statisticNote = style({
  fontSize: vars.size.xs,
  color: vars.color.muted,
  lineHeight: 1.7,
})

export const quote = style({
  marginBlock: vars.space.xl,
  paddingLeft: vars.space.lg,
  borderLeft: `4px solid ${vars.color.mark}`,
  display: "grid",
  gap: vars.space.xs,
})
export const quoteText = style({ fontSize: vars.size.lg, lineHeight: 1.8 })

export const nextQuestion = style({
  gridColumn: "wide",
  marginTop: vars.space.section,
  padding: `${vars.space.xl} clamp(1.25rem, 5vw, 4rem)`,
  background: vars.color.accent,
  color: vars.color.paper,
})
export const nextQuestionTitle = style({
  fontSize: vars.size.lg,
  marginBottom: vars.space.md,
})
export const nextQuestionList = style({ display: "grid", gap: vars.space.md })
export const nextQuestionItem = style({
  fontSize: vars.size.xl,
  fontWeight: 800,
  lineHeight: 1.6,
})

// 図表の内部には影響させず、文章を直接含む要素だけに段落の間隔を付ける
for (const parent of [grid, lead, summary, quoteText]) {
  globalStyle(`${parent} > :is(p, ul, ol) + :is(p, ul, ol)`, {
    marginTop: vars.space.lg,
  })
}

/* ---- 出典・関連記事 ---- */

export const cite = style({
  fontFamily: vars.font.latin,
  fontSize: "0.6875rem",
  fontWeight: 700,
  lineHeight: 1,
  verticalAlign: "super",
  color: vars.color.mark,
  textDecoration: "none",
  padding: "0.375rem 0.125rem",
  whiteSpace: "nowrap",
  ":hover": { textDecoration: "underline" },
})

export const blockHeading = style({
  fontSize: vars.size.xl,
  marginBottom: vars.space.md,
})
export const sources = style({ marginTop: vars.space.section })
export const source = style({
  display: "grid",
  gridTemplateColumns: "2rem 1fr",
  paddingBlock: vars.space.md,
  borderTop: `1px solid ${vars.color.line}`,
  fontSize: vars.size.sm,
  lineHeight: 1.75,
  ":target": { background: accentWash },
})
export const sourceNumber = style({
  fontFamily: vars.font.latin,
  fontWeight: 700,
  color: vars.color.mark,
})
export const sourceTitle = style({ fontWeight: 700 })
export const sourceMeta = style({
  color: vars.color.muted,
  fontSize: vars.size.xs,
})
export const sourceClaims = style({
  marginTop: vars.space.xs,
  paddingLeft: "1.125rem",
  listStyle: "disc",
  fontSize: vars.size.xs,
})

export const related = style({
  gridColumn: "wide",
  marginTop: vars.space.section,
})
