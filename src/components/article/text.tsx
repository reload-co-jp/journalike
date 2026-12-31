import type { ComponentProps, ReactNode } from "react"
import Image from "next/image"
import * as styles from "./article.css"

type Children = { children: ReactNode }

export const Lead = ({ children }: Children) => (
  <div className={styles.lead}>{children}</div>
)

export const Summary = ({
  title = "この記事の結論",
  children,
}: Children & { title?: string }) => (
  <aside className={styles.summary} aria-label={title}>
    <p className={styles.boxTitle}>{title}</p>
    {children}
  </aside>
)

export const SectionHeading = (props: ComponentProps<"h2">) => (
  // eslint-disable-next-line jsx-a11y/heading-has-content -- 内容は props.children で渡る
  <h2 className={styles.sectionHeading} {...props} />
)

export const SubHeading = (props: ComponentProps<"h3">) => (
  // eslint-disable-next-line jsx-a11y/heading-has-content -- 内容は props.children で渡る
  <h3 className={styles.subHeading} {...props} />
)

/** 背景色を変えて、話題の切り替わりを示す全幅の帯 */
export const Section = ({
  tone = "tint",
  children,
}: Children & { tone?: keyof typeof styles.tones }) => (
  <div className={`${styles.band} ${styles.tones[tone]}`}>{children}</div>
)

export const Highlight = ({ children }: Children) => (
  <div className={styles.highlight}>
    <span className={styles.highlightMark}>{children}</span>
  </div>
)

export const StatisticGroup = ({ children }: Children) => (
  <div className={styles.statistics}>{children}</div>
)

type StatisticProps = {
  value: string
  unit?: string
  label: string
  note?: string
  citation?: ReactNode
}

export const Statistic = ({
  value,
  unit,
  label,
  note,
  citation,
}: StatisticProps) => (
  <div className={styles.statistic}>
    <p className={styles.statisticValue}>
      {value}
      {unit && <span className={styles.statisticUnit}>{unit}</span>}
    </p>
    <p className={styles.statisticLabel}>
      {label}
      {citation}
    </p>
    {note && <p className={styles.statisticNote}>{note}</p>}
  </div>
)

type QuoteProps = Children & { by: string; citation?: ReactNode }

export const Quote = ({ by, citation, children }: QuoteProps) => (
  <figure className={styles.quote}>
    <blockquote className={styles.quoteText}>{children}</blockquote>
    <figcaption className={styles.caption}>
      {by}
      {citation}
    </figcaption>
  </figure>
)

type ImageFigureProps = {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
  credit?: string
}

export const ImageFigure = ({
  caption,
  credit,
  alt,
  ...image
}: ImageFigureProps) => (
  <figure className={styles.wide}>
    <Image alt={alt} sizes="(min-width: 80rem) 74rem, 100vw" {...image} />
    {(caption || credit) && (
      <figcaption className={styles.caption}>
        {caption}
        {credit && `（${credit}）`}
      </figcaption>
    )}
  </figure>
)

export const NextQuestion = ({ questions }: { questions: string[] }) => (
  <section className={styles.nextQuestion}>
    <h2 className={styles.nextQuestionTitle}>さらに考えるための問い</h2>
    <ul className={styles.nextQuestionList}>
      {questions.map((question) => (
        <li key={question} className={styles.nextQuestionItem}>
          {question}
        </li>
      ))}
    </ul>
  </section>
)
