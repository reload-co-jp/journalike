import type { ReactNode } from "react"
import * as styles from "./layout.css"

type Props = { title: string; children?: ReactNode }

export const PageHeader = ({ title, children }: Props) => (
  <header className={styles.pageHeader}>
    <h1 className={styles.pageTitle}>{title}</h1>
    {children && <p className={styles.pageLead}>{children}</p>}
  </header>
)
