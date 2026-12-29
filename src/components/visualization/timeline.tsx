import type { ReactNode } from "react"
import { z } from "zod"
import { Figure } from "./figure"
import { parseProps } from "./parse-props"
import * as styles from "./visualization.css"

const timelineSchema = z.strictObject({
  title: z.string().min(1),
  note: z.string().optional(),
  events: z
    .array(
      z.strictObject({
        date: z.string(),
        title: z.string(),
        text: z.string().optional(),
        /** 転換点として強調する */
        major: z.boolean().optional(),
      })
    )
    .min(2),
})

export type TimelineProps = z.input<typeof timelineSchema>

export const Timeline = ({
  citation,
  ...props
}: TimelineProps & { citation?: ReactNode }) => {
  const { title, note, events } = parseProps("Timeline", timelineSchema, props)
  return (
    <Figure title={title} note={note} citation={citation}>
      <ol className={styles.timeline}>
        {events.map((event) => (
          <li
            key={`${event.date}-${event.title}`}
            className={
              event.major
                ? `${styles.event} ${styles.turningPoint}`
                : styles.event
            }
          >
            <p className={styles.eventDate}>{event.date}</p>
            <div>
              <p className={styles.eventTitle}>{event.title}</p>
              {event.text && <p className={styles.eventText}>{event.text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Figure>
  )
}
