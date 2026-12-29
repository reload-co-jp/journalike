import { ArticleGrid } from "@/components/cards/article-card"
import { getRelatedArticles, toCard } from "@/lib/articles"
import type { Article } from "@/lib/content"
import { formatDate } from "@/lib/format"
import { splitIds } from "@/lib/mdx"
import { sourceTypes } from "@/lib/schema"
import * as styles from "./article.css"

type Props = { article: Article }

/** 本文中の出典番号。参考資料の該当項目へ移動する */
export const Citation = ({ article, id }: Props & { id: string }) => (
  <>
    {splitIds(id).map((sourceId) => {
      const index = article.sources.findIndex((s) => s.id === sourceId)
      if (index < 0) {
        throw new Error(`${article.id}: 出典 "${sourceId}" がありません`)
      }
      return (
        <a
          key={sourceId}
          href={`#source-${sourceId}`}
          className={styles.cite}
          title={article.sources[index].title}
          aria-label={`出典${index + 1}：${article.sources[index].title}`}
        >
          {/* 単語結合子で、番号だけが次の行に送られるのを防ぐ */}
          {"\u2060"}[{index + 1}]
        </a>
      )
    })}
  </>
)

export const TableOfContents = ({ article }: Props) => (
  <nav className={styles.toc} aria-label="目次">
    <p className={styles.boxTitle}>目次</p>
    <ol className={styles.tocList}>
      {article.headings
        .filter((heading) => heading.depth === 2)
        .map((heading) => (
          <li key={heading.id} className={styles.tocItem}>
            <a href={`#${heading.id}`} className={styles.tocLink}>
              {heading.text}
            </a>
          </li>
        ))}
    </ol>
  </nav>
)

export const Sources = ({ article }: Props) => {
  if (article.sources.length === 0) return null
  const headingId = (section: string) =>
    article.headings.find((heading) => heading.text === section)?.id

  return (
    <section className={styles.sources} aria-labelledby="sources">
      <h2 id="sources" className={styles.blockHeading}>
        参考資料
      </h2>
      <ol>
        {article.sources.map((source, i) => (
          <li
            key={source.id}
            id={`source-${source.id}`}
            className={styles.source}
          >
            <span className={styles.sourceNumber}>{i + 1}</span>
            <div>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sourceTitle}
              >
                {source.title}
              </a>
              <p className={styles.sourceMeta}>
                {sourceTypes[source.type]}／{source.publisher}／
                {source.publishedAt
                  ? `${formatDate(source.publishedAt)}公開`
                  : "公開日の記載なし"}
                ／{formatDate(source.accessedAt)}参照
              </p>
              <ul className={styles.sourceClaims}>
                {source.claims.map((claim) => (
                  <li key={claim.text}>
                    {claim.text}
                    {claim.section && (
                      <>
                        （
                        <a href={`#${headingId(claim.section)}`}>
                          {claim.section}
                        </a>
                        ）
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export const RelatedArticles = ({ article }: Props) => {
  const related = getRelatedArticles(article)
  if (related.length === 0) return null
  return (
    <section className={styles.related} aria-labelledby="related">
      <h2 id="related" className={styles.blockHeading}>
        関連記事
      </h2>
      <ArticleGrid articles={related.map(toCard)} />
    </section>
  )
}
