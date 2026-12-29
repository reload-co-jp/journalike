import { globalStyle, style } from "@vanilla-extract/css"
import { media, vars } from "@/styles/tokens.css"

export const filters = style({
  display: "grid",
  gap: vars.space.md,
  marginBottom: vars.space.xl,
})
export const filter = style({
  border: 0,
  minWidth: 0,
  "@media": {
    [media.md]: { display: "grid", gridTemplateColumns: "6rem 1fr" },
  },
})
export const filterLabel = style({
  fontSize: vars.size.sm,
  fontWeight: 700,
  paddingBlock: vars.space.xs,
  "@media": { [media.md]: { float: "left" } },
})
export const options = style({
  display: "flex",
  flexWrap: "wrap",
  gap: vars.space.xs,
})
export const option = style({
  minHeight: "2.5rem",
  padding: "0.375rem 0.875rem",
  border: `1px solid ${vars.color.line}`,
  borderRadius: "2px",
  background: vars.color.paper,
  fontSize: vars.size.sm,
  cursor: "pointer",
  ":hover": { borderColor: vars.color.ink },
  selectors: {
    '&[aria-pressed="true"]': {
      background: vars.color.ink,
      borderColor: vars.color.ink,
      color: vars.color.paper,
    },
  },
})
export const status = style({
  fontSize: vars.size.sm,
  color: vars.color.muted,
  marginBottom: vars.space.lg,
})
export const more = style({
  display: "block",
  marginTop: vars.space.xl,
  marginInline: "auto",
  minHeight: "3rem",
  paddingInline: vars.space.xl,
  background: vars.color.paper,
  border: `1px solid ${vars.color.ink}`,
  borderRadius: "2px",
  fontWeight: 700,
  cursor: "pointer",
  ":hover": { background: vars.color.ink, color: vars.color.paper },
})
export const searchInput = style({
  width: "100%",
  maxWidth: "42rem",
  minHeight: "3.5rem",
  paddingInline: vars.space.md,
  fontSize: vars.size.lg,
  border: `2px solid ${vars.color.ink}`,
  borderRadius: "2px",
  background: vars.color.paper,
})
export const searchLabel = style({
  display: "block",
  fontWeight: 700,
  marginBottom: vars.space.xs,
})
export const searchForm = style({ marginBottom: vars.space.lg })

export const discover = style({
  display: "grid",
  borderTop: `1px solid ${vars.color.ink}`,
})
export const discoverItem = style({
  borderBottom: `1px solid ${vars.color.line}`,
})
export const discoverLink = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: vars.space.md,
  paddingBlock: vars.space.lg,
  fontSize: vars.size.xl,
  fontWeight: 800,
  lineHeight: 1.5,
  textDecoration: "none",
  ":hover": { color: vars.color.mark },
})
globalStyle(`${discoverLink} svg`, { flex: "none" })
