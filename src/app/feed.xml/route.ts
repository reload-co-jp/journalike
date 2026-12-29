import { getIndexableArticles } from "@/lib/articles"
import { createRss } from "@/lib/rss"

export const dynamic = "force-static"

export const GET = () =>
  new Response(createRss(getIndexableArticles()), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  })
