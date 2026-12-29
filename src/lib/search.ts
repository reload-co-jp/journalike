import type { ArticleCard } from "./articles"

/** 全角・半角、大文字・小文字、カタカナ・ひらがなの違いを吸収する */
export const normalize = (value: string): string =>
  value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (char) =>
      String.fromCharCode(char.charCodeAt(0) - 0x60)
    )

const fields: [weight: number, (article: ArticleCard) => string[]][] = [
  [4, (article) => [article.title]],
  [3, (article) => article.tags],
  [2, (article) => article.categories.map((category) => category.name)],
  [1, (article) => [article.description]],
]

/** 空白区切りの語をすべて含む記事を、一致した項目の重みが大きい順に返す */
export const searchArticles = (
  articles: ArticleCard[],
  query: string
): ArticleCard[] => {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return []

  return articles
    .map((article) => {
      const scores = terms.map((term) =>
        fields.reduce(
          (sum, [weight, read]) =>
            read(article).some((value) => normalize(value).includes(term))
              ? sum + weight
              : sum,
          0
        )
      )
      const matched = scores.every((score) => score > 0)
      return { article, score: matched ? scores.reduce((a, b) => a + b) : 0 }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ article }) => article)
}
