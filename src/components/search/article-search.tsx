"use client"

import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { ArticleGrid } from "@/components/cards/article-card"
import type { ArticleCard } from "@/lib/articles"
import { searchArticles } from "@/lib/search"
import * as styles from "./search.css"

export const ArticleSearch = ({ articles }: { articles: ArticleCard[] }) => {
  const params = useSearchParams()
  const [query, setQuery] = useState(params.get("q") ?? "")
  const results = searchArticles(articles, query)
  const hasQuery = query.trim() !== ""

  const update = (value: string) => {
    setQuery(value)
    // 入力のたびに履歴を増やさず、結果の URL だけを共有できるようにする
    const search = value.trim() ? `?q=${encodeURIComponent(value.trim())}` : ""
    window.history.replaceState(null, "", window.location.pathname + search)
  }

  return (
    <>
      <form
        role="search"
        className={styles.searchForm}
        onSubmit={(event) => event.preventDefault()}
      >
        <label htmlFor="q" className={styles.searchLabel}>
          キーワード
        </label>
        <input
          id="q"
          name="q"
          type="search"
          autoComplete="off"
          className={styles.searchInput}
          value={query}
          onChange={(event) => update(event.target.value)}
        />
      </form>
      <p className={styles.status} role="status">
        {!hasQuery
          ? "タイトル・概要・タグ・カテゴリから探せます。空白で区切ると、すべての語を含む記事に絞り込みます。"
          : results.length > 0
            ? `${results.length}件見つかりました`
            : "見つかりませんでした。短い言葉や別の言い方で試してください。"}
      </p>
      <ArticleGrid articles={results} headingLevel="h2" />
    </>
  )
}
