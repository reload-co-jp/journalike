import { describe, expect, it } from "vitest"
import { selectRelated, type ArticleCard } from "./articles"
import { formatDate, todayInJapan } from "./format"
import { createRss } from "./rss"
import { niceTicks } from "./scale"
import { searchArticles } from "./search"

const card = (id: string, overrides: Partial<ArticleCard>): ArticleCard => ({
  id,
  slug: id,
  title: "",
  description: "",
  question: "",
  type: "explainer",
  tags: [],
  thumbnail: "",
  publishedAt: "2026-01-01",
  readingTime: 1,
  sample: false,
  categories: [],
  ...overrides,
})

describe("searchArticles", () => {
  const articles = [
    card("a", { description: "ＱＲコードの歴史" }),
    card("b", { title: "QRコードの仕組み", tags: ["発明"] }),
    card("c", { categories: [{ slug: "history", name: "歴史" }] }),
  ]
  const search = (query: string) =>
    searchArticles(articles, query).map(({ id }) => id)

  it("表記の違いを吸収し、タイトルの一致を優先する", () => {
    expect(search("qrこーど")).toEqual(["b", "a"])
  })
  it("すべての語を含む記事に絞り込む", () => {
    expect(search("QR　歴史")).toEqual(["a"])
  })
  it("タグとカテゴリも対象にする", () => {
    expect(search("発明")).toEqual(["b"])
    expect(search("歴史")).toEqual(["c", "a"])
  })
  it("空の検索語では何も返さない", () => {
    expect(search(" ")).toEqual([])
  })
})

describe("selectRelated", () => {
  const article = (
    id: string,
    tags: string[],
    category: string[],
    relatedArticles: string[] = []
  ) => ({ id, tags, category, relatedArticles })

  it("指定した記事を優先し、残りを共通点の多い順に補う", () => {
    const self = article("self", ["t"], ["x"], ["manual"])
    const all = [
      self,
      article("same-category", [], ["x"]),
      article("same-tag", ["t"], []),
      article("unrelated", [], ["y"]),
      article("manual", [], []),
    ]
    expect(selectRelated(self, all).map(({ id }) => id)).toEqual([
      "manual",
      "same-tag",
      "same-category",
    ])
  })
})

describe("niceTicks", () => {
  it.each([
    [731, [0, 200, 400, 600, 800]],
    [100, [0, 25, 50, 75, 100]],
    [0.3, [0, 0.1, 0.2, 0.3]],
    [0, [0, 1]],
  ])("最大値 %s を含む目盛りを返す", (max, expected) => {
    expect(niceTicks(max)).toEqual(expected)
  })
})

describe("format", () => {
  it("年や年月だけの日付も整形する", () => {
    expect(formatDate("2026-12-30")).toBe("2026年12月30日")
    expect(formatDate("2016-08")).toBe("2016年8月")
    expect(formatDate("2019")).toBe("2019年")
  })
  it("日本時間で日付を判定する", () => {
    expect(todayInJapan(new Date("2026-12-29T15:00:00Z"))).toBe("2026-12-30")
  })
})

describe("createRss", () => {
  it("特殊文字をエスケープし、日付を RFC 822 形式にする", () => {
    const rss = createRss([
      {
        slug: "a",
        title: "A & <B>",
        description: "",
        publishedAt: "2026-12-30",
      },
    ])
    expect(rss).toContain("<title>A &amp; &lt;B&gt;</title>")
    expect(rss).toContain("<pubDate>Tue, 29 Dec 2026 15:00:00 GMT</pubDate>")
  })
})
