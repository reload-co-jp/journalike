import { Suspense } from "react"
import { ArticleGrid } from "@/components/cards/article-card"
import { PageHeader } from "@/components/layout/page-header"
import { Breadcrumbs } from "@/components/navigation/breadcrumbs"
import { ArticleExplorer } from "@/components/search/article-explorer"
import { getArticles, toCard } from "@/lib/articles"
import { getCategories } from "@/lib/categories"
import { createMetadata } from "@/lib/seo"
import { container } from "@/styles/global.css"

export const metadata = createMetadata({
  title: "記事一覧",
  description: "journalikeの記事を新着順に掲載。カテゴリやタグで絞り込めます。",
  path: "/articles/",
})

const Page = () => {
  const articles = getArticles().map(toCard)
  return (
    <div className={container}>
      <Breadcrumbs crumbs={[{ name: "記事一覧", path: "/articles/" }]} />
      <PageHeader title="記事一覧">
        新しい順に並んでいます。カテゴリとタグで絞り込めます。
      </PageHeader>
      {/* 絞り込みは URL に依存するため、静的 HTML には全記事を出力しておく */}
      <Suspense
        fallback={<ArticleGrid articles={articles} headingLevel="h2" />}
      >
        <ArticleExplorer articles={articles} categories={getCategories()} />
      </Suspense>
    </div>
  )
}
export default Page
