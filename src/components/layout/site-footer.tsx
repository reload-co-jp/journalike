import Link from "next/link"
import { getCategories } from "@/lib/categories"
import { site } from "@/lib/site"
import { container } from "@/styles/global.css"
import * as styles from "./layout.css"

export const SiteFooter = () => (
  <footer className={styles.footer}>
    <div className={container}>
      <div className={styles.footerGrid}>
        <div>
          <Link href="/" className={styles.footerLogo}>
            {site.name}
          </Link>
          <p className={styles.footerText}>{site.description}</p>
        </div>
        <nav aria-labelledby="footer-categories">
          <h2 id="footer-categories" className={styles.footerHeading}>
            カテゴリ
          </h2>
          <ul className={styles.footerCategories}>
            {getCategories().map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/categories/${category.slug}/`}
                  className={styles.footerLink}
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-about">
          <h2 id="footer-about" className={styles.footerHeading}>
            運営情報
          </h2>
          <ul className={styles.footerList}>
            <li>
              <Link href="/about/" className={styles.footerLink}>
                journalikeについて
              </Link>
            </li>
            <li>
              <Link href="/privacy/" className={styles.footerLink}>
                プライバシーポリシー
              </Link>
            </li>
            <li>
              <a href="/feed.xml" className={styles.footerLink}>
                RSS
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <p className={styles.copyright}>
        &copy; {site.publisher} / {site.name}
      </p>
    </div>
  </footer>
)
