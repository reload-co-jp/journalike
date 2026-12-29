import type { ComponentProps, ComponentType, ReactNode } from "react"
import * as runtime from "react/jsx-runtime"
import { evaluate } from "@mdx-js/mdx"
import remarkGfm from "remark-gfm"
import { Chart } from "@/components/visualization/chart"
import { Comparison } from "@/components/visualization/comparison"
import { Diagram } from "@/components/visualization/diagram"
import { Timeline } from "@/components/visualization/timeline"
import * as figureStyles from "@/components/visualization/visualization.css"
import type { Article } from "@/lib/content"
import { remarkArticle, type MdxComponentName } from "@/lib/mdx"
import * as styles from "./article.css"
import {
  Citation,
  RelatedArticles,
  Sources,
  TableOfContents,
} from "./references"
import {
  Highlight,
  ImageFigure,
  Lead,
  NextQuestion,
  Quote,
  Section,
  SectionHeading,
  Statistic,
  StatisticGroup,
  SubHeading,
  Summary,
} from "./text"

const Anchor = ({ href, children }: ComponentProps<"a">) => (
  <a
    href={href}
    className={styles.link}
    {...(href?.startsWith("http") && {
      target: "_blank",
      rel: "noopener noreferrer",
    })}
  >
    {children}
  </a>
)

/** 出典の対応付けや関連記事など、記事データを必要とする部品を結び付ける */
const createComponents = (article: Article) => {
  /** source="id" の指定を出典番号に変換して渡す */
  const withCitation = <P extends object>(
    Component: ComponentType<P & { citation?: ReactNode }>,
    className?: string
  ) => {
    const Cited = ({ source, ...props }: P & { source?: string }) => {
      const citation = source && <Citation article={article} id={source} />
      const element = <Component {...(props as P)} citation={citation} />
      return className ? <div className={className}>{element}</div> : element
    }
    return Cited
  }

  const Related = () => <RelatedArticles article={article} />

  const components = {
    Lead,
    Summary,
    TableOfContents: () => <TableOfContents article={article} />,
    SectionHeading,
    Section,
    Highlight,
    Statistic: withCitation(Statistic),
    StatisticGroup,
    Chart: withCitation(Chart, styles.wide),
    Comparison: withCitation(Comparison, styles.wide),
    Timeline: withCitation(Timeline, styles.wide),
    Diagram: withCitation(Diagram, styles.wide),
    Quote: withCitation(Quote),
    ImageFigure,
    Source: ({ id }: { id: string }) => <Citation article={article} id={id} />,
    Sources: () => <Sources article={article} />,
    RelatedArticles: Related,
    Related,
    NextQuestion,
  } satisfies Record<MdxComponentName, unknown>

  return {
    ...components,
    h2: SectionHeading,
    h3: SubHeading,
    a: Anchor,
    ul: ({ children }: ComponentProps<"ul">) => (
      <ul className={styles.list}>{children}</ul>
    ),
    ol: ({ children }: ComponentProps<"ol">) => (
      <ol className={styles.list}>{children}</ol>
    ),
    table: ({ children }: ComponentProps<"table">) => (
      <div className={`${styles.text} ${figureStyles.tableScroll}`}>
        <table className={figureStyles.table}>{children}</table>
      </div>
    ),
  }
}

export const ArticleBody = async ({ article }: { article: Article }) => {
  const { default: Content } = await evaluate(article.body, {
    ...runtime,
    remarkPlugins: [remarkGfm, remarkArticle],
  })
  return (
    <div className={styles.body}>
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any -- MDX 側の型は各部品の Zod 検証で補う */}
      <Content components={createComponents(article) as any} />
    </div>
  )
}
