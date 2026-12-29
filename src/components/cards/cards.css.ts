import { style } from "@vanilla-extract/css"
import { media, vars } from "@/styles/tokens.css"

export const grid = style({
  display: "grid",
  gap: `${vars.space.xl} ${vars.space.lg}`,
  "@media": {
    [media.sm]: { gridTemplateColumns: "repeat(2, 1fr)" },
    [media.lg]: { gridTemplateColumns: "repeat(3, 1fr)" },
  },
})

export const card = style({
  position: "relative",
  display: "grid",
  alignContent: "start",
  gap: vars.space.sm,
})

export const frame = style({
  position: "relative",
  aspectRatio: "16 / 9",
  overflow: "hidden",
  background: vars.color.tint,
})

export const image = style({ objectFit: "cover" })

export const title = style({ fontSize: vars.size.lg, lineHeight: 1.5 })

/** カード全体をクリックできるようにしつつ、読み上げはタイトルだけにする */
export const cardLink = style({
  textDecoration: "none",
  "::after": { content: "", position: "absolute", inset: 0 },
  selectors: {
    [`${card}:hover &`]: {
      textDecoration: "underline",
      textDecorationThickness: "2px",
      textUnderlineOffset: "0.25em",
    },
  },
})

export const description = style({
  fontSize: vars.size.sm,
  color: vars.color.muted,
})

export const meta = style({
  display: "flex",
  flexWrap: "wrap",
  columnGap: vars.space.sm,
  fontSize: vars.size.xs,
  color: vars.color.muted,
})

export const categories = style({ fontWeight: 700, color: vars.color.ink })

export const sample = style({
  position: "absolute",
  left: 0,
  top: 0,
  background: vars.color.ink,
  color: vars.color.paper,
  fontSize: vars.size.xs,
  fontWeight: 700,
  padding: "0.25rem 0.625rem",
})

export const feature = style({
  position: "relative",
  display: "grid",
  gap: vars.space.lg,
  "@media": {
    [media.lg]: {
      gridTemplateColumns: "7fr 5fr",
      gap: vars.space.xl,
      alignItems: "end",
    },
  },
})

export const featureBody = style({ display: "grid", gap: vars.space.md })

export const featureTitle = style({ fontSize: vars.size.xxl })

export const kicker = style({
  fontFamily: vars.font.latin,
  fontWeight: 700,
  color: vars.color.mark,
})
