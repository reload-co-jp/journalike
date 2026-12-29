import fs from "node:fs"
import path from "node:path"
import { z } from "zod"
import { todayInJapan } from "./format"
import { analyzeMdx, type Heading } from "./mdx"
import {
  articleSchema,
  categorySchema,
  type ArticleMeta,
  type Category,
} from "./schema"

export type Article = ArticleMeta & { body: string; headings: Heading[] }

export type Content = { articles: Article[]; categories: Category[] }

export class ContentError extends Error {
  constructor(readonly problems: string[]) {
    super(
      `コンテンツに ${problems.length} 件の問題があります\n` +
        problems.map((problem) => `  - ${problem}`).join("\n")
    )
    this.name = "ContentError"
  }
}

const describeIssues = (file: string, error: z.ZodError): string[] =>
  error.issues.map((issue) => {
    const at = issue.path.length > 0 ? ` [${issue.path.join(".")}]` : ""
    return `${file}${at}: ${issue.message}`
  })

const duplicates = (values: string[]): string[] => [
  ...new Set(values.filter((value, i) => values.indexOf(value) !== i)),
]

/** content/ 全体を読み込み、問題をすべて集めてからまとめて報告する */
export const loadContent = (root: string = process.cwd()): Content => {
  z.config(z.locales.ja())
  const problems: string[] = []
  const contentDir = path.join(root, "content")
  const articlesDir = path.join(contentDir, "articles")

  const readJson = <T>(file: string, schema: z.ZodType<T>): T | undefined => {
    const label = path.relative(root, file)
    try {
      const result = schema.safeParse(JSON.parse(fs.readFileSync(file, "utf8")))
      if (result.success) return result.data
      problems.push(...describeIssues(label, result.error))
    } catch (error) {
      problems.push(`${label}: 読み込めません（${(error as Error).message}）`)
    }
    return undefined
  }

  const categories =
    readJson(
      path.join(contentDir, "categories.json"),
      z.array(categorySchema)
    ) ?? []

  const articles: Article[] = []
  const directories = fs
    .readdirSync(articlesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()

  for (const directory of directories) {
    const file = path.join(articlesDir, directory, "article.json")
    const meta = readJson(file, articleSchema)
    if (!meta) continue

    const mdxFile = path.join(articlesDir, directory, "article.mdx")
    const mdxLabel = path.relative(root, mdxFile)
    try {
      const body = fs.readFileSync(mdxFile, "utf8")
      const analysis = analyzeMdx(body)
      const sourceIds = meta.sources.map((source) => source.id)
      const sections = analysis.headings.map((heading) => heading.text)

      problems.push(...analysis.problems.map((p) => `${mdxLabel}: ${p}`))
      for (const id of new Set(analysis.citedIds)) {
        if (!sourceIds.includes(id)) {
          problems.push(
            `${mdxLabel}: 出典 "${id}" が article.json にありません`
          )
        }
      }
      for (const source of meta.sources) {
        for (const claim of source.claims) {
          if (claim.section && !sections.includes(claim.section)) {
            problems.push(
              `${path.relative(root, file)} [sources.${source.id}]: セクション "${claim.section}" が本文にありません`
            )
          }
        }
      }
      articles.push({ ...meta, body, headings: analysis.headings })
    } catch (error) {
      problems.push(
        `${mdxLabel}: 解析できません（${(error as Error).message}）`
      )
    }
  }

  problems.push(
    ...findCrossReferenceProblems(articles, categories),
    ...findMissingImages(articles, root)
  )
  if (problems.length > 0) throw new ContentError(problems)
  return { articles, categories }
}

/** 記事単体では判定できない、記事同士・カテゴリとの整合性を調べる */
export const findCrossReferenceProblems = (
  articles: ArticleMeta[],
  categories: Category[],
  today: string = todayInJapan()
): string[] => {
  const problems: string[] = []
  const ids = articles.map((article) => article.id)
  const categorySlugs = categories.map((category) => category.slug)

  for (const id of duplicates(ids)) {
    problems.push(`記事 ID "${id}" が重複しています`)
  }
  for (const slug of duplicates(articles.map((article) => article.slug))) {
    problems.push(`記事 slug "${slug}" が重複しています`)
  }
  for (const slug of duplicates(categorySlugs)) {
    problems.push(`カテゴリ slug "${slug}" が重複しています`)
  }

  for (const article of articles) {
    for (const category of article.category) {
      if (!categorySlugs.includes(category)) {
        problems.push(`${article.id}: カテゴリ "${category}" は未登録です`)
      }
    }
    for (const related of article.relatedArticles) {
      if (related === article.id) {
        problems.push(`${article.id}: 関連記事に自分自身を指定しています`)
      } else if (!ids.includes(related)) {
        problems.push(`${article.id}: 関連記事 "${related}" が存在しません`)
      }
    }
    for (const id of duplicates(article.sources.map((source) => source.id))) {
      problems.push(`${article.id}: 出典 ID "${id}" が重複しています`)
    }
    if (article.status === "published" && article.publishedAt > today) {
      problems.push(
        `${article.id}: 公開日 ${article.publishedAt} が未来です。公開日までは status を draft にしてください`
      )
    }
  }
  return problems
}

const findMissingImages = (articles: ArticleMeta[], root: string): string[] =>
  articles.flatMap((article) =>
    [article.thumbnail, article.heroImage]
      .filter((image) => !fs.existsSync(path.join(root, "public", image)))
      .map((image) => `${article.id}: 画像 public${image} がありません`)
  )

let cache: Content | undefined

/** ビルド中は 1 回だけ読み込む。開発中は編集を反映するため毎回読み込む */
export const getContent = (): Content => {
  if (process.env.NODE_ENV !== "production") return loadContent()
  cache ??= loadContent()
  return cache
}
