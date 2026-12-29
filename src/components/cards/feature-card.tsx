import Image from "next/image"
import Link from "next/link"
import { toCard } from "@/lib/articles"
import type { Article } from "@/lib/content"
import { articleTheme } from "@/components/article/theme"
import { ArticleMetaLine } from "./article-card"
import * as styles from "./cards.css"

export const FeatureCard = ({ article }: { article: Article }) => (
  <article
    className={`${styles.card} ${styles.feature}`}
    style={articleTheme(article)}
  >
    <div className={styles.frame}>
      <Image
        src={article.heroImage}
        alt={article.heroAlt}
        fill
        preload
        sizes="(min-width: 64rem) 46rem, 100vw"
        className={styles.image}
      />
    </div>
    <div className={styles.featureBody}>
      {article.kicker && <p className={styles.kicker}>{article.kicker}</p>}
      <h3 className={styles.featureTitle}>
        <Link href={`/articles/${article.slug}/`} className={styles.cardLink}>
          {article.title}
        </Link>
      </h3>
      <p>{article.description}</p>
      <ArticleMetaLine {...toCard(article)} />
    </div>
  </article>
)
