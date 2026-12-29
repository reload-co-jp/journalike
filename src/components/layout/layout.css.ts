import { style } from "@vanilla-extract/css"
import { media, vars } from "@/styles/tokens.css"

export const skipLink = style({
  position: "absolute",
  left: vars.space.md,
  top: "-4rem",
  zIndex: 10,
  background: vars.color.ink,
  color: vars.color.paper,
  padding: `${vars.space.xs} ${vars.space.md}`,
  ":focus": { top: vars.space.xs },
})

export const header = style({ borderBottom: `1px solid ${vars.color.line}` })

export const headerInner = style({
  display: "grid",
  gridTemplateColumns: "1fr auto",
  alignItems: "center",
  columnGap: vars.space.lg,
  "@media": {
    [media.lg]: { gridTemplateColumns: "auto 1fr auto", minHeight: "4.5rem" },
  },
})

export const logo = style({
  fontFamily: vars.font.latin,
  fontSize: "1.5rem",
  fontWeight: 800,
  letterSpacing: "-0.04em",
  lineHeight: 1,
  textDecoration: "none",
  paddingBlock: vars.space.md,
})

export const headerActions = style({
  display: "flex",
  gap: vars.space.md,
  fontSize: vars.size.sm,
  fontWeight: 700,
})

export const headerLink = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "0.375rem",
  minHeight: "2.75rem",
  textDecoration: "none",
  ":hover": { textDecoration: "underline", textUnderlineOffset: "0.3em" },
})

export const footer = style({
  background: vars.color.ink,
  color: vars.color.paper,
  marginTop: vars.space.section,
  paddingBlock: vars.space.xxl,
  fontSize: vars.size.sm,
})

export const footerGrid = style({
  display: "grid",
  gap: vars.space.xl,
  "@media": { [media.md]: { gridTemplateColumns: "2fr 2fr 1fr" } },
})

export const footerLogo = style([logo, { display: "inline-block" }])
export const footerText = style({ maxWidth: "26rem", color: "#c6cacd" })
export const footerHeading = style({
  fontSize: vars.size.sm,
  marginBottom: vars.space.xs,
})
export const footerList = style({ display: "grid" })
export const footerCategories = style({
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
})
export const footerLink = style({
  display: "inline-block",
  paddingBlock: "0.375rem",
  textDecoration: "none",
  ":hover": { textDecoration: "underline" },
})
export const copyright = style({
  marginTop: vars.space.xl,
  color: "#a5abb0",
  fontSize: vars.size.xs,
})

export const pageHeader = style({
  paddingBlock: `${vars.space.xxl} ${vars.space.xl}`,
  display: "grid",
  gap: vars.space.md,
})
export const pageTitle = style({ fontSize: vars.size.xxl })
export const pageLead = style({ color: vars.color.muted, maxWidth: "42rem" })

export const prose = style({
  maxWidth: "42rem",
  display: "grid",
  gap: vars.space.md,
  lineHeight: 1.95,
})
export const proseHeading = style({
  fontSize: vars.size.xl,
  marginTop: vars.space.xl,
})
export const proseList = style({
  display: "grid",
  gap: vars.space.xs,
  paddingLeft: "1.25rem",
  listStyle: "disc",
})
