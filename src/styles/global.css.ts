import { globalStyle, style } from "@vanilla-extract/css"
import { vars } from "./tokens.css"

globalStyle("*, *::before, *::after", { boxSizing: "border-box" })
globalStyle("*", { margin: 0, padding: 0 })

globalStyle("html", {
  colorScheme: "light",
  scrollPaddingTop: "1.5rem",
  WebkitTextSizeAdjust: "100%",
})

globalStyle("body", {
  background: vars.color.paper,
  color: vars.color.ink,
  fontFamily: vars.font.body,
  fontSize: vars.size.md,
  lineHeight: 1.75,
  overflowWrap: "anywhere",
  WebkitFontSmoothing: "antialiased",
})

globalStyle("h1, h2, h3", {
  fontWeight: 800,
  lineHeight: 1.35,
  fontFeatureSettings: '"palt"',
  letterSpacing: "0.01em",
  // 対応ブラウザでは文節の途中で改行しない
  wordBreak: "auto-phrase" as "normal",
  textWrap: "balance",
})

globalStyle("ul, ol", { listStyle: "none" })
globalStyle("img, svg", { display: "block", maxWidth: "100%" })
globalStyle("a", { color: "inherit" })
globalStyle("button, input", { font: "inherit", color: "inherit" })
globalStyle(":focus-visible", {
  outline: `3px solid ${vars.color.mark}`,
  outlineOffset: "3px",
})

globalStyle("html", {
  "@media": {
    "(prefers-reduced-motion: no-preference)": { scrollBehavior: "smooth" },
  },
})

export const visuallyHidden = style({
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
})

export const container = style({
  width: "100%",
  maxWidth: "80rem",
  marginInline: "auto",
  paddingInline: vars.space.gutter,
})
