import type { ReactNode } from "react"
import * as styles from "./visualization.css"

type Props = {
  title: string
  unit?: string
  note?: string
  /** 出典番号のリンク */
  citation?: ReactNode
  children: ReactNode
}

/** グラフ・年表・比較表・概念図に共通する見出しと注記 */
export const Figure = ({ title, unit, note, citation, children }: Props) => (
  <figure className={styles.figure}>
    <figcaption className={styles.figureTitle}>
      {title}
      {unit && <span className={styles.figureUnit}>単位：{unit}</span>}
      {citation}
    </figcaption>
    {children}
    {note && <p className={styles.figureNote}>{note}</p>}
  </figure>
)
