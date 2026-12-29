import Link from "next/link"
import { getCategories } from "@/lib/categories"
import * as styles from "./navigation.css"

export const CategoryNav = () => (
  <nav aria-label="カテゴリ" className={styles.categoryNav}>
    <ul className={styles.categoryList}>
      {getCategories().map((category) => (
        <li key={category.slug}>
          <Link
            href={`/categories/${category.slug}/`}
            className={styles.categoryLink}
          >
            {category.name}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
)
