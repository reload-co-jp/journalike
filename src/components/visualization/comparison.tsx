import type { ReactNode } from "react"
import { z } from "zod"
import { Figure } from "./figure"
import { parseProps } from "./parse-props"
import * as styles from "./visualization.css"

const comparisonSchema = z
  .strictObject({
    title: z.string().min(1),
    note: z.string().optional(),
    columns: z.array(z.string()).min(2),
    rows: z
      .array(z.strictObject({ label: z.string(), values: z.array(z.string()) }))
      .min(1),
    /** 強調する列の名前 */
    highlight: z.string().optional(),
  })
  .superRefine((table, ctx) => {
    table.rows.forEach((row, i) => {
      if (row.values.length !== table.columns.length) {
        ctx.addIssue({
          code: "custom",
          path: ["rows", i, "values"],
          message: `値の数を columns（${table.columns.length}）と一致させてください`,
        })
      }
    })
    if (table.highlight && !table.columns.includes(table.highlight)) {
      ctx.addIssue({
        code: "custom",
        path: ["highlight"],
        message: `"${table.highlight}" は columns にない列です`,
      })
    }
  })

export type ComparisonProps = z.input<typeof comparisonSchema>

export const Comparison = ({
  citation,
  ...props
}: ComparisonProps & { citation?: ReactNode }) => {
  const { title, note, columns, rows, highlight } = parseProps(
    "Comparison",
    comparisonSchema,
    props
  )
  const cellClass = (column: number) =>
    columns[column] === highlight ? styles.highlighted : undefined

  return (
    <Figure title={title} note={note} citation={citation}>
      {/* 横スクロールをキーボードでも操作できるよう、フォーカス可能にする */}
      <div
        className={styles.tableScroll}
        role="region"
        aria-label={`${title}（横にスクロールできます）`}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
      >
        <table className={`${styles.table} ${styles.comparisonTable}`}>
          <thead>
            <tr>
              <td className={styles.rowHeader} />
              {columns.map((column, c) => (
                <th key={column} scope="col" className={cellClass(c)}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className={styles.rowHeader}>
                  {row.label}
                </th>
                {row.values.map((value, c) => (
                  <td key={columns[c]} className={cellClass(c)}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  )
}
