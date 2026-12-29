import Image from "next/image"
import Link from "next/link"
import type { ArticleCard as ArticleCardData } from "@/lib/articles"
import { formatDate } from "@/lib/format"
import * as styles from "./cards.css"

type MetaProps = Pick<
  ArticleCardData,
  "categories" | "publishedAt" | "readingTime"
>

export const ArticleMetaLine = ({
  categories,
  publishedAt,
  readingTime,
}: MetaProps) => (
  <p className={styles.meta}>
    <span className={styles.categories}>
      {categories.map((category) => category.name).join("・")}
    </span>
    <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
    <span>{readingTime}分で読める</span>
  </p>
)

type Props = {
  article: ArticleCardData
  /** 直前の見出しに合わせたレベル */
  headingLevel?: "h2" | "h3"
}

export const ArticleCard = ({
  article,
  headingLevel: Heading = "h3",
}: Props) => (
  <article className={styles.card}>
    <div className={styles.frame}>
      <Image
        src={article.thumbnail}
        alt=""
        fill
        sizes="(min-width: 64rem) 24rem, (min-width: 36rem) 50vw, 100vw"
        className={styles.image}
      />
      {article.sample && <span className={styles.sample}>サンプル</span>}
    </div>
    <Heading className={styles.title}>
      <Link href={`/articles/${article.slug}/`} className={styles.cardLink}>
        {article.title}
      </Link>
    </Heading>
    <p className={styles.description}>{article.description}</p>
    <ArticleMetaLine {...article} />
  </article>
)

type GridProps = Pick<Props, "headingLevel"> & { articles: ArticleCardData[] }

export const ArticleGrid = ({ articles, headingLevel }: GridProps) => (
  <ul className={styles.grid}>
    {articles.map((article) => (
      <li key={article.id}>
        <ArticleCard article={article} headingLevel={headingLevel} />
      </li>
    ))}
  </ul>
)
