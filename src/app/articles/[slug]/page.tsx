import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArticleHero } from "@/components/article/article-hero"
import { ArticleBody } from "@/components/article/mdx"
import { articleTheme } from "@/components/article/theme"
import { JsonLd } from "@/components/navigation/json-ld"
import { getArticle, getArticles } from "@/lib/articles"
import { articleJsonLd, createMetadata } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = () =>
  getArticles().map(({ slug }) => ({ slug }))

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const article = getArticle((await params).slug)
  if (!article) return {}
  return createMetadata({
    title: article.title,
    description: article.description,
    path: `/articles/${article.slug}/`,
    image: article.slug,
    article,
    noindex: article.sample,
  })
}

const Page = async ({ params }: Props) => {
  const article = getArticle((await params).slug)
  if (!article) notFound()
  return (
    <article style={articleTheme(article)}>
      <JsonLd data={articleJsonLd(article)} />
      <ArticleHero article={article} />
      <ArticleBody article={article} />
    </article>
  )
}
export default Page
