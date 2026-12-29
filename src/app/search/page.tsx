import { Suspense } from "react"
import { PageHeader } from "@/components/layout/page-header"
import { Breadcrumbs } from "@/components/navigation/breadcrumbs"
import { ArticleSearch } from "@/components/search/article-search"
import { getArticles, toCard } from "@/lib/articles"
import { createMetadata } from "@/lib/seo"
import { container } from "@/styles/global.css"

export const metadata = createMetadata({
  title: "記事を検索",
  description: "journalikeの記事をキーワードで検索できます。",
  path: "/search/",
  noindex: true,
})

const Page = () => (
  <div className={container}>
    <Breadcrumbs crumbs={[{ name: "検索", path: "/search/" }]} />
    <PageHeader title="記事を検索" />
    <Suspense>
      <ArticleSearch articles={getArticles().map(toCard)} />
    </Suspense>
  </div>
)
export default Page
