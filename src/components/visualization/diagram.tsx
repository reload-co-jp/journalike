import { Fragment, type ReactNode } from "react"
import { z } from "zod"
import { Figure } from "./figure"
import { parseProps } from "./parse-props"
import * as styles from "./visualization.css"

const diagramSchema = z.strictObject({
  title: z.string().min(1),
  note: z.string().optional(),
  /** 上から下へ矢印でつながる層。1つの層に複数の要素を並べられる */
  layers: z
    .array(
      z.strictObject({
        label: z.string().optional(),
        nodes: z
          .array(
            z.strictObject({
              title: z.string(),
              text: z.string().optional(),
              tone: z.enum(["plain", "accent", "muted"]).default("plain"),
            })
          )
          .min(1)
          .max(4),
        /** 次の層へ向かう矢印の説明 */
        arrow: z.string().optional(),
      })
    )
    .min(2),
})

export type DiagramProps = z.input<typeof diagramSchema>

const Arrow = ({ label }: { label?: string }) => (
  <div className={styles.connector}>
    <svg
      width="14"
      height="24"
      viewBox="0 0 14 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M7 0v22M1.5 16.5 7 22l5.5-5.5" />
    </svg>
    {label}
  </div>
)

export const Diagram = ({
  citation,
  ...props
}: DiagramProps & { citation?: ReactNode }) => {
  const { title, note, layers } = parseProps("Diagram", diagramSchema, props)
  return (
    <Figure title={title} note={note} citation={citation}>
      <div className={styles.diagram}>
        {layers.map((layer, i) => (
          <Fragment key={i}>
            <div>
              {layer.label && (
                <p className={styles.layerLabel}>{layer.label}</p>
              )}
              <div className={styles.layer}>
                {layer.nodes.map((node) => (
                  <div
                    key={node.title}
                    className={styles.node({ tone: node.tone })}
                  >
                    <p className={styles.nodeTitle}>{node.title}</p>
                    {node.text && (
                      <p className={styles.nodeText}>{node.text}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
            {i < layers.length - 1 && <Arrow label={layer.arrow} />}
          </Fragment>
        ))}
      </div>
    </Figure>
  )
}
