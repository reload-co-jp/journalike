"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import { ArticleGrid } from "@/components/cards/article-card"
import type { ArticleCard } from "@/lib/articles"
import type { Category } from "@/lib/schema"
import * as styles from "./search.css"

const pageSize = 12

type FilterProps = {
  label: string
  options: { value: string; name: string }[]
  selected: string | null
  onSelect: (value: string | null) => void
}

const Filter = ({ label, options, selected, onSelect }: FilterProps) => (
  <fieldset className={styles.filter}>
    <legend className={styles.filterLabel}>{label}</legend>
    <div className={styles.options}>
      {options.map(({ value, name }) => (
        <button
          key={value}
          type="button"
          className={styles.option}
          aria-pressed={selected === value}
          onClick={() => onSelect(selected === value ? null : value)}
        >
          {name}
        </button>
      ))}
    </div>
  </fieldset>
)

type Props = {
  articles: ArticleCard[]
  categories: Pick<Category, "slug" | "name">[]
}

/** 記事一覧。絞り込み条件は URL に保存し、共有や「戻る」に対応する */
export const ArticleExplorer = ({ articles, categories }: Props) => {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const [limit, setLimit] = useState(pageSize)
  const category = params.get("category")
  const tag = params.get("tag")

  const select = (key: "category" | "tag") => (value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setLimit(pageSize)
    router.push(next.size > 0 ? `${pathname}?${next}` : pathname, {
      scroll: false,
    })
  }

  const matched = articles.filter(
    (article) =>
      (!category || article.categories.some((c) => c.slug === category)) &&
      (!tag || article.tags.includes(tag))
  )
  const tags = [...new Set(articles.flatMap((article) => article.tags))]

  return (
    <>
      <div className={styles.filters}>
        <Filter
          label="カテゴリ"
          options={categories.map((c) => ({ value: c.slug, name: c.name }))}
          selected={category}
          onSelect={select("category")}
        />
        <Filter
          label="タグ"
          options={tags.map((name) => ({ value: name, name }))}
          selected={tag}
          onSelect={select("tag")}
        />
      </div>
      <p className={styles.status} role="status">
        {matched.length > 0
          ? `${matched.length}件の記事`
          : "条件に合う記事はまだありません。条件を1つ外してみてください。"}
      </p>
      <ArticleGrid articles={matched.slice(0, limit)} headingLevel="h2" />
      {matched.length > limit && (
        <button
          type="button"
          className={styles.more}
          onClick={() => setLimit(limit + pageSize)}
        >
          さらに表示する
        </button>
      )}
    </>
  )
}
