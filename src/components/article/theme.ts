import { assignInlineVars } from "@vanilla-extract/dynamic"
import type { ArticleMeta } from "@/lib/schema"
import { vars } from "@/styles/tokens.css"

/** 記事のテーマカラーを CSS 変数として割り当てる */
export const articleTheme = (article: Pick<ArticleMeta, "theme">) =>
  article.theme
    ? assignInlineVars({
        [vars.color.accent]: article.theme.accent,
        [vars.color.mark]: article.theme.accent,
      })
    : undefined
