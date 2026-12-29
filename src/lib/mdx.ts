import { createProcessor } from "@mdx-js/mdx"
import GithubSlugger from "github-slugger"
import type { Heading as HeadingNode, Root } from "mdast"
import remarkGfm from "remark-gfm"

/** MDX から利用できるコンポーネント名。実装は components/article/mdx.tsx */
export const mdxComponentNames = [
  "Lead",
  "Summary",
  "TableOfContents",
  "SectionHeading",
  "Section",
  "Highlight",
  "Statistic",
  "StatisticGroup",
  "Chart",
  "Comparison",
  "Timeline",
  "Diagram",
  "Quote",
  "ImageFigure",
  "Source",
  "Sources",
  "RelatedArticles",
  "Related",
  "NextQuestion",
] as const

export type MdxComponentName = (typeof mdxComponentNames)[number]

export type Heading = { id: string; text: string; depth: 2 | 3 }

export type MdxAnalysis = {
  headings: Heading[]
  /** 本文で <Source id="..."/> や図表の source="..." から参照された出典 ID */
  citedIds: string[]
  problems: string[]
}

type Node = {
  type: string
  name?: string | null
  value?: string
  depth?: number
  children?: Node[]
  attributes?: { type: string; name?: string; value?: unknown }[]
}

const isElement = (node: Node) =>
  node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement"

const walk = (node: Node, visit: (node: Node) => void) => {
  visit(node)
  node.children?.forEach((child) => walk(child, visit))
}

/** 見出しの表示文字列。見出し内の出典番号は含めない */
const plainText = (node: Node): string =>
  isElement(node) && node.name === "Source"
    ? ""
    : (node.value ?? node.children?.map(plainText).join("") ?? "")

const attribute = (node: Node, name: string): string | undefined => {
  const value = node.attributes?.find((a) => a.name === name)?.value
  return typeof value === "string" ? value : undefined
}

/** <Source id="a b" /> のように空白区切りで複数の出典を指定できる */
export const splitIds = (id: string): string[] =>
  id.split(/\s+/).filter(Boolean)

const collectHeadings = (tree: Node): Heading[] => {
  const slugger = new GithubSlugger()
  const headings: Heading[] = []
  walk(tree, (node) => {
    if (node.type !== "heading" || (node.depth !== 2 && node.depth !== 3))
      return
    const text = plainText(node).trim()
    headings.push({ id: slugger.slug(text), text, depth: node.depth })
  })
  return headings
}

/** 本文を実行せずに構文木だけを調べ、構成上の問題を列挙する */
export const analyzeMdx = (source: string): MdxAnalysis => {
  const processor = createProcessor({ remarkPlugins: [remarkGfm] })
  const tree = processor.parse(source) as unknown as Node
  const citedIds: string[] = []
  const problems: string[] = []

  walk(tree, (node) => {
    if (node.type === "heading" && node.depth === 1) {
      problems.push(
        "本文に h1（#）は使えません。見出しは ## から始めてください"
      )
    }
    if (!isElement(node) || !node.name || !/^[A-Z]/.test(node.name)) return
    if (!(mdxComponentNames as readonly string[]).includes(node.name)) {
      problems.push(`未定義のコンポーネント <${node.name}> が使われています`)
    }
    if (node.name === "Source") {
      const ids = splitIds(attribute(node, "id") ?? "")
      if (ids.length === 0) {
        problems.push('<Source> には id="..." が必要です')
      }
      citedIds.push(...ids)
    } else {
      citedIds.push(...splitIds(attribute(node, "source") ?? ""))
    }
  })

  return { headings: collectHeadings(tree), citedIds, problems }
}

const element = (name: string): Node => ({
  type: "mdxJsxFlowElement",
  name,
  attributes: [],
  children: [],
})

/**
 * 見出しに id を付け、本文で省略された共通要素を補う。
 * 目次は最初の h2 の直前、参考資料と関連記事は末尾に置く。
 * 記事側で明示的に配置した場合はその位置を優先する。
 */
export const remarkArticle = () => (root: Root) => {
  const tree = root as unknown as Node & { children: Node[] }
  const ids = collectHeadings(tree).map((heading) => heading.id)
  const used = new Set<string>()

  walk(tree, (node) => {
    if (isElement(node) && node.name) used.add(node.name)
    if (node.type === "heading" && (node.depth === 2 || node.depth === 3)) {
      const heading = node as unknown as HeadingNode
      heading.data = {
        ...heading.data,
        hProperties: { id: ids.shift() },
      } as HeadingNode["data"]
    }
  })

  if (!used.has("TableOfContents")) {
    const index = tree.children.findIndex((node) => {
      let hasHeading = false
      walk(node, (n) => {
        if (n.type === "heading") hasHeading = true
      })
      return hasHeading
    })
    if (index >= 0) tree.children.splice(index, 0, element("TableOfContents"))
  }
  if (!used.has("Sources")) tree.children.push(element("Sources"))
  if (!used.has("Related") && !used.has("RelatedArticles")) {
    tree.children.push(element("RelatedArticles"))
  }
}
