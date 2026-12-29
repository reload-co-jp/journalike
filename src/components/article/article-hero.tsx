import Image from "next/image"
import Link from "next/link"
import { Breadcrumbs } from "@/components/navigation/breadcrumbs"
import { toCard } from "@/lib/articles"
import type { Article } from "@/lib/content"
import { formatDate } from "@/lib/format"
import { container } from "@/styles/global.css"
import * as styles from "./article.css"

const HeroImage = ({ article }: { article: Article }) => (
  <Image
    src={article.heroImage}
    alt={article.heroAlt}
    fill
    preload
    sizes="100vw"
    className={styles.heroImage}
  />
)

const Facts = ({ article }: { article: Article }) => (
  <dl className={styles.facts}>
    <div className={styles.fact}>
      <dt className={styles.factLabel}>カテゴリ</dt>
      <dd className={styles.factValue}>
        {toCard(article).categories.map((category, i) => (
          <span key={category.slug} className={styles.factItem}>
            {i > 0 && "・"}
            <Link href={`/categories/${category.slug}/`}>{category.name}</Link>
          </span>
        ))}
      </dd>
    </div>
    <div className={styles.fact}>
      <dt className={styles.factLabel}>
        {article.updatedAt > article.publishedAt ? "更新日" : "公開日"}
      </dt>
      <dd className={styles.factValue}>
        <time dateTime={article.updatedAt}>
          {formatDate(article.updatedAt)}
        </time>
      </dd>
    </div>
    <div className={styles.fact}>
      <dt className={styles.factLabel}>読了時間</dt>
      <dd className={styles.factValue}>約{article.readingTime}分</dd>
    </div>
    <div className={styles.fact}>
      <dt className={styles.factLabel}>参考資料</dt>
      <dd className={styles.factValue}>{article.sources.length}件</dd>
    </div>
  </dl>
)

const Notices = ({ article }: { article: Article }) => (
  <>
    {article.sample && (
      <p className={styles.notice}>
        この記事は、記事フォーマットの表示を確認するためのサンプルです。
      </p>
    )}
    {!article.review.reviewedBy && (
      <p className={styles.notice}>
        {article.review.aiAssisted && "AIを活用して調査・執筆した記事です。"}
        編集者による最終確認はまだ完了していません。
      </p>
    )}
  </>
)

export const ArticleHero = ({ article }: { article: Article }) => {
  const isCover = article.theme?.hero === "cover"
  const kicker = [
    article.issue && `FEATURE ${String(article.issue).padStart(3, "0")}`,
    article.kicker,
  ]
    .filter(Boolean)
    .join("　")

  const heading = (
    <>
      {kicker && (
        <p className={isCover ? styles.coverKicker : styles.kicker}>{kicker}</p>
      )}
      <h1 className={isCover ? styles.coverTitle : styles.heroTitle}>
        {article.title}
      </h1>
      {article.subtitle && (
        <p className={isCover ? styles.coverSubtitle : styles.subtitle}>
          {article.subtitle}
        </p>
      )}
    </>
  )
  const breadcrumbs = (
    <Breadcrumbs
      crumbs={[
        { name: "記事一覧", path: "/articles/" },
        { name: article.title, path: `/articles/${article.slug}/` },
      ]}
    />
  )

  return (
    <header>
      {isCover ? (
        <>
          <div className={styles.cover}>
            <div className={styles.coverFrame}>
              <HeroImage article={article} />
            </div>
            <div className={styles.coverHeading}>{heading}</div>
          </div>
          <div className={container}>
            {article.heroCaption && (
              <p className={styles.heroNote}>{article.heroCaption}</p>
            )}
            {breadcrumbs}
            <Facts article={article} />
            <Notices article={article} />
          </div>
        </>
      ) : (
        <div className={container}>
          {breadcrumbs}
          <div className={styles.hero}>
            <div className={styles.heroHeading}>{heading}</div>
            <figure className={styles.heroFigure}>
              <div className={styles.heroFrame}>
                <HeroImage article={article} />
              </div>
              {article.heroCaption && (
                <figcaption className={styles.caption}>
                  {article.heroCaption}
                </figcaption>
              )}
            </figure>
          </div>
          <Facts article={article} />
          <Notices article={article} />
        </div>
      )}
    </header>
  )
}
