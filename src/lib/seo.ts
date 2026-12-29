import type { Metadata } from "next"
import type { Article } from "./content"
import { absoluteUrl, site } from "./site"

type PageMetadata = {
  title?: string
  description?: string
  path: string
  /** /og/ 以下の画像名（拡張子なし） */
  image?: string
  article?: Article
  noindex?: boolean
}

/** 全ページ共通の title・description・canonical・OGP を組み立てる */
export const createMetadata = ({
  title,
  description = site.description,
  path,
  image = "default",
  article,
  noindex = false,
}: PageMetadata): Metadata => {
  const fullTitle = title
    ? `${title}｜${site.name}`
    : `${site.name}｜${site.tagline}`
  const images = [
    {
      url: absoluteUrl(`/og/${image}.png`),
      width: 1200,
      height: 630,
      alt: title ?? site.tagline,
    },
  ]
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: absoluteUrl(path),
      types: { "application/rss+xml": absoluteUrl("/feed.xml") },
    },
    openGraph: {
      title: title ?? fullTitle,
      description,
      url: absoluteUrl(path),
      siteName: site.name,
      locale: "ja_JP",
      images,
      ...(article
        ? {
            type: "article",
            publishedTime: article.publishedAt,
            modifiedTime: article.updatedAt,
            tags: article.tags,
          }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image" },
    ...(noindex && { robots: { index: false, follow: true } }),
  }
}

export type Crumb = { name: string; path: string }

export const breadcrumbJsonLd = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.path),
  })),
})

export const articleJsonLd = (article: Article) => {
  const organization = {
    "@type": "Organization",
    name: site.name,
    url: absoluteUrl("/"),
  }
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: [
      absoluteUrl(article.heroImage),
      absoluteUrl(`/og/${article.slug}.png`),
    ],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "ja",
    keywords: article.tags.join(", "),
    mainEntityOfPage: absoluteUrl(`/articles/${article.slug}/`),
    author: organization,
    publisher: organization,
    citation: article.sources.map((source) => ({
      "@type": "CreativeWork",
      name: source.title,
      url: source.url,
    })),
  }
}
