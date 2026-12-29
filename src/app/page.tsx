import Link from "next/link"
import type { ReactNode } from "react"
import { ArticleGrid } from "@/components/cards/article-card"
import { FeatureCard } from "@/components/cards/feature-card"
import { JsonLd } from "@/components/navigation/json-ld"
import { Discover } from "@/components/search/discover"
import { getArticles, getArticlesByCategory, toCard } from "@/lib/articles"
import { getCategories } from "@/lib/categories"
import { createMetadata } from "@/lib/seo"
import { absoluteUrl, site } from "@/lib/site"
import { container } from "@/styles/global.css"
import * as styles from "./home.css"

export const metadata = createMetadata({ path: "/" })

type SectionProps = {
  title: string
  note: string
  link?: ReactNode
  className?: string
  children: ReactNode
}

const Section = ({
  title,
  note,
  link,
  className = styles.section,
  children,
}: SectionProps) => (
  <section className={`${container} ${className}`} aria-label={title}>
    <div className={styles.sectionHeader}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <p className={styles.sectionNote}>{note}</p>
      {link}
    </div>
    {children}
  </section>
)

const Page = () => {
  const articles = getArticles()
  const feature = articles.find((article) => article.type === "feature")
  const latest = articles.filter((article) => article !== feature).slice(0, 6)
  const questions = articles
    .filter((article) => article.question)
    .map((article) => ({ slug: article.slug, question: article.question! }))
    .reverse()

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: absoluteUrl("/"),
          description: site.description,
          inLanguage: "ja",
        }}
      />
      <div className={`${container} ${styles.intro}`}>
        <h1 className={styles.tagline}>
          <span className={styles.taglineLine}>気になることを、</span>
          <span className={styles.taglineLine}>ちゃんと調べる。</span>
        </h1>
        <div className={styles.introText}>
          <p>
            journalikeは、日常の疑問や社会課題を調査し、図表とストーリーで伝える教養メディアです。どの主張がどの資料に基づくのかを、本文から確かめられます。
          </p>
          {feature && (
            <Link
              href={`/articles/${feature.slug}/`}
              className={styles.introLink}
            >
              注目の特集「{feature.title}」を読む
            </Link>
          )}
        </div>
      </div>

      {feature && (
        <Section
          title="FEATURE"
          note="じっくり調べた特集"
          className={styles.featureSection}
        >
          <FeatureCard article={feature} />
        </Section>
      )}

      {latest.length > 0 && (
        <Section
          title="LATEST"
          note="新着記事"
          link={
            <Link href="/articles/" className={styles.sectionLink}>
              記事一覧
            </Link>
          }
        >
          <ArticleGrid articles={latest.map(toCard)} />
        </Section>
      )}

      {questions.length > 0 && (
        <Section title="DISCOVER" note="思いがけない疑問から読む">
          <Discover questions={questions} />
        </Section>
      )}

      <Section title="CATEGORIES" note="関心のある分野から探す">
        <ul className={styles.categories}>
          {getCategories().map((category) => (
            <li key={category.slug}>
              <Link
                href={`/categories/${category.slug}/`}
                className={styles.category}
              >
                <span className={styles.categoryName}>{category.name}</span>
                <span className={styles.categoryText}>
                  {category.description}
                </span>
                <span className={styles.categoryCount}>
                  {getArticlesByCategory(category.slug).length}件
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
export default Page
