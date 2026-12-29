import { getCategories } from "./categories"
import { getContent, type Article } from "./content"
import type { Category } from "./schema"

/** 一覧やカードに必要な情報だけを持つ、クライアントへ渡せる記事データ */
export type ArticleCard = Pick<
  Article,
  | "id"
  | "slug"
  | "title"
  | "description"
  | "type"
  | "tags"
  | "thumbnail"
  | "publishedAt"
  | "readingTime"
  | "sample"
> & { question: string; categories: Pick<Category, "slug" | "name">[] }

/** 公開対象の記事を新着順で返す。下書きは開発環境だけで表示する */
export const getArticles = (): Article[] =>
  getContent()
    .articles.filter(
      (article) =>
        article.status === "published" || process.env.NODE_ENV === "development"
    )
    .sort(
      (a, b) =>
        b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id)
    )

export const getArticle = (slug: string): Article | undefined =>
  getArticles().find((article) => article.slug === slug)

export const getArticlesByCategory = (slug: string): Article[] =>
  getArticles().filter((article) => article.category.includes(slug))

/** サイトマップや RSS など、外部へ知らせてよい記事 */
export const getIndexableArticles = (): Article[] =>
  getArticles().filter((article) => !article.sample)

export const toCard = (article: Article): ArticleCard => ({
  id: article.id,
  slug: article.slug,
  title: article.title,
  description: article.description,
  type: article.type,
  tags: article.tags,
  thumbnail: article.thumbnail,
  publishedAt: article.publishedAt,
  readingTime: article.readingTime,
  sample: article.sample,
  question: article.question ?? article.title,
  categories: getCategories()
    .filter((category) => article.category.includes(category.slug))
    .map(({ slug, name }) => ({ slug, name })),
})

/**
 * 関連記事を選ぶ。記事側の指定を優先し、足りない分は
 * タグ（2点）とカテゴリ（1点）の一致数が多い順に補う。
 */
export const selectRelated = <
  T extends Pick<Article, "id" | "tags" | "category" | "relatedArticles">,
>(
  article: T,
  candidates: T[],
  limit = 3
): T[] => {
  const others = candidates.filter((other) => other.id !== article.id)
  const chosen = article.relatedArticles.flatMap(
    (id) => others.find((other) => other.id === id) ?? []
  )
  const score = (other: T) =>
    other.tags.filter((tag) => article.tags.includes(tag)).length * 2 +
    other.category.filter((slug) => article.category.includes(slug)).length
  const rest = others
    .filter((other) => !chosen.includes(other) && score(other) > 0)
    .sort((a, b) => score(b) - score(a))
  return [...chosen, ...rest].slice(0, limit)
}

export const getRelatedArticles = (article: Article): Article[] =>
  selectRelated(article, getArticles())
