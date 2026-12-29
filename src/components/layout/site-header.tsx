import Link from "next/link"
import { CategoryNav } from "@/components/navigation/category-nav"
import { container } from "@/styles/global.css"
import { site } from "@/lib/site"
import * as styles from "./layout.css"

export const SiteHeader = () => (
  <header className={styles.header}>
    <div className={`${container} ${styles.headerInner}`}>
      <Link href="/" className={styles.logo}>
        {site.name}
      </Link>
      <CategoryNav />
      <div className={styles.headerActions}>
        <Link href="/articles/" className={styles.headerLink}>
          記事一覧
        </Link>
        <Link href="/search/" className={styles.headerLink}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="7.5" cy="7.5" r="5.5" />
            <path d="m12 12 5 5" />
          </svg>
          検索
        </Link>
      </div>
    </div>
  </header>
)
