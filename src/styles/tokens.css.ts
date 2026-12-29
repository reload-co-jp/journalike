import { createGlobalTheme } from "@vanilla-extract/css"

export const vars = createGlobalTheme(":root", {
  color: {
    paper: "#ffffff",
    tint: "#f3f5f6",
    ink: "#16181a",
    muted: "#5a6066",
    line: "#d9dde0",
    /** 記事ごとに差し替えるテーマカラー。白地で 4.5:1 以上を保証する */
    accent: "#1a3fc4",
    /** 図表の塗りや番号に使う色。暗い背景では明るく調整される */
    mark: "#1a3fc4",
  },
  font: {
    body: '"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP", "Noto Sans CJK JP", "Yu Gothic Medium", "Yu Gothic", Meiryo, sans-serif',
    latin:
      '"Helvetica Neue", Helvetica, Arial, "Hiragino Sans", "Noto Sans JP", sans-serif',
  },
  size: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "1rem",
    body: "1.0625rem",
    lg: "1.25rem",
    xl: "clamp(1.375rem, 1.2rem + 0.9vw, 1.75rem)",
    xxl: "clamp(1.625rem, 1.3rem + 1.7vw, 2.5rem)",
    display: "clamp(2rem, 1.2rem + 4vw, 4.25rem)",
  },
  space: {
    xs: "0.5rem",
    sm: "0.75rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2.5rem",
    xxl: "4rem",
    section: "clamp(4rem, 3rem + 5vw, 7rem)",
    gutter: "clamp(1.25rem, 0.5rem + 3vw, 3rem)",
  },
})

/** 現在のアクセントカラーを背景用に薄めた色 */
export const accentWash = `color-mix(in srgb, ${vars.color.mark} 9%, ${vars.color.paper})`

export const media = {
  sm: "(min-width: 36rem)",
  md: "(min-width: 48rem)",
  lg: "(min-width: 64rem)",
} as const
