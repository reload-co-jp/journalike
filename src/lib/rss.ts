import type { Article } from "./content"
import { absoluteUrl, site } from "./site"

const entities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
}

export const escapeXml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => entities[char])

/** 日付だけの公開日を、日本時間の午前0時として RFC 822 形式にする */
const rssDate = (date: string): string =>
  new Date(`${date}T00:00:00+09:00`).toUTCString()

type FeedItem = Pick<Article, "slug" | "title" | "description" | "publishedAt">

export const createRss = (articles: FeedItem[]): string => {
  const items = articles.map((article) => {
    const url = absoluteUrl(`/articles/${article.slug}/`)
    return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escapeXml(article.description)}</description>
      <pubDate>${rssDate(article.publishedAt)}</pubDate>
    </item>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)}</title>
    <link>${absoluteUrl("/")}</link>
    <description>${escapeXml(site.description)}</description>
    <language>ja</language>
    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml"/>
${items.join("\n")}
  </channel>
</rss>
`
}
