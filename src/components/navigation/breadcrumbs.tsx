import Link from "next/link"
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo"
import { JsonLd } from "./json-ld"
import * as styles from "./navigation.css"

/** 末尾の要素を現在のページとして扱う。先頭のトップページは自動で補う */
export const Breadcrumbs = ({ crumbs }: { crumbs: Crumb[] }) => {
  const all = [{ name: "トップ", path: "/" }, ...crumbs]
  return (
    <nav aria-label="パンくずリスト">
      <ol className={styles.breadcrumbs}>
        {all.map((crumb, i) => (
          <li key={crumb.path} className={styles.breadcrumb}>
            {i < all.length - 1 ? (
              <Link href={crumb.path}>{crumb.name}</Link>
            ) : (
              <span aria-current="page">{crumb.name}</span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbJsonLd(all)} />
    </nav>
  )
}
