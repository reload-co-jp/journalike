import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArticleGrid } from "@/components/cards/article-card"
import { PageHeader } from "@/components/layout/page-header"
import { Breadcrumbs } from "@/components/navigation/breadcrumbs"
import { getArticlesByCategory, toCard } from "@/lib/articles"
import { getCategories, getCategory } from "@/lib/categories"
import { createMetadata } from "@/lib/seo"
import { container } from "@/styles/global.css"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = () =>
  getCategories().map(({ slug }) => ({ slug }))

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const category = getCategory((await params).slug)
  if (!category) return {}
  return createMetadata({
    title: `${category.name}の記事`,
    description: category.description,
    path: `/categories/${category.slug}/`,
  })
}

const Page = async ({ params }: Props) => {
  const category = getCategory((await params).slug)
  if (!category) notFound()
  const articles = getArticlesByCategory(category.slug)
  return (
    <div className={container}>
      <Breadcrumbs
        crumbs={[
          { name: category.name, path: `/categories/${category.slug}/` },
        ]}
      />
      <PageHeader title={category.name}>{category.description}</PageHeader>
      {articles.length > 0 ? (
        <ArticleGrid articles={articles.map(toCard)} headingLevel="h2" />
      ) : (
        <p>
          このカテゴリの記事は準備中です。
          <Link href="/articles/">すべての記事</Link>もご覧ください。
        </p>
      )}
    </div>
  )
}
export default Page
