import type { MetadataRoute } from "next"
import { getIndexableArticles } from "@/lib/articles"
import { getCategories } from "@/lib/categories"
import { absoluteUrl } from "@/lib/site"

export const dynamic = "force-static"

const sitemap = (): MetadataRoute.Sitemap => [
  ...["/", "/articles/", "/about/", "/privacy/"].map((path) => ({
    url: absoluteUrl(path),
  })),
  ...getCategories().map((category) => ({
    url: absoluteUrl(`/categories/${category.slug}/`),
  })),
  ...getIndexableArticles().map((article) => ({
    url: absoluteUrl(`/articles/${article.slug}/`),
    lastModified: article.updatedAt,
    images: [absoluteUrl(article.heroImage)],
  })),
]
export default sitemap
