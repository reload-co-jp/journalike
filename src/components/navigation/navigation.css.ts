import { style } from "@vanilla-extract/css"
import { media, vars } from "@/styles/tokens.css"

export const categoryNav = style({
  gridColumn: "1 / -1",
  gridRow: 2,
  marginInline: `calc(${vars.space.gutter} * -1)`,
  overflowX: "auto",
  scrollbarWidth: "none",
  "@media": {
    [media.lg]: { gridColumn: "auto", gridRow: "auto", marginInline: 0 },
  },
})

export const categoryList = style({
  display: "flex",
  gap: vars.space.lg,
  width: "max-content",
  paddingInline: vars.space.gutter,
  fontSize: vars.size.sm,
  "@media": { [media.lg]: { paddingInline: 0 } },
})

export const categoryLink = style({
  display: "inline-flex",
  alignItems: "center",
  minHeight: "2.75rem",
  textDecoration: "none",
  whiteSpace: "nowrap",
  ":hover": { textDecoration: "underline", textUnderlineOffset: "0.3em" },
})

export const breadcrumbs = style({
  display: "flex",
  flexWrap: "wrap",
  columnGap: vars.space.xs,
  paddingTop: vars.space.lg,
  fontSize: vars.size.xs,
  color: vars.color.muted,
})

export const breadcrumb = style({
  selectors: {
    "& + &::before": { content: "/", marginRight: vars.space.xs },
  },
})
