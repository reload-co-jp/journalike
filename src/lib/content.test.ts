import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { ContentError, loadContent } from "./content"

const source = {
  id: "stat",
  title: "統計",
  publisher: "機関",
  url: "https://example.com/",
  publishedAt: null,
  accessedAt: "2026-01-02",
  type: "official",
  claims: [{ text: "主張", section: "見出し" }],
}

const base = {
  id: "first",
  slug: "first",
  title: "タイトル",
  description: "概要",
  type: "explainer",
  category: ["daily"],
  tags: [],
  thumbnail: "/images/a.webp",
  heroImage: "/images/a.webp",
  heroAlt: "画像",
  publishedAt: "2026-01-01",
  updatedAt: "2026-01-02",
  status: "published",
  readingTime: 3,
  review: { aiAssisted: false, reviewedBy: null, reviewedAt: null },
  relatedArticles: [],
  sources: [source],
}

let root: string

const write = (file: string, content: string) => {
  const target = path.join(root, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
}

const writeArticle = (
  overrides: object = {},
  body = '## 見出し\n\n本文<Source id="stat" />',
  directory = "first"
) => {
  write(
    `content/articles/${directory}/article.json`,
    JSON.stringify({ ...base, ...overrides })
  )
  write(`content/articles/${directory}/article.mdx`, body)
}

const problems = (): string => {
  try {
    loadContent(root)
  } catch (error) {
    if (error instanceof ContentError) return error.message
    throw error
  }
  return ""
}

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), "journalike-"))
  write(
    "content/categories.json",
    JSON.stringify([{ slug: "daily", name: "日常", description: "説明" }])
  )
  write("public/images/a.webp", "")
})

afterEach(() => fs.rmSync(root, { recursive: true }))

describe("loadContent", () => {
  it("正しい記事を読み込み、見出しを抽出する", () => {
    writeArticle()
    const { articles } = loadContent(root)
    expect(articles[0].headings).toEqual([
      { id: "見出し", text: "見出し", depth: 2 },
    ])
  })

  it.each([
    ["必須項目の不足", { title: undefined }, "title"],
    ["未登録のカテゴリ", { category: ["unknown"] }, '"unknown" は未登録'],
    ["実在しない公開日", { publishedAt: "2026-02-30" }, "publishedAt"],
    [
      "未来の公開日",
      { publishedAt: "2999-01-01", updatedAt: "2999-01-01" },
      "未来",
    ],
    ["公開日より前の更新日", { updatedAt: "2025-12-31" }, "updatedAt"],
    ["不正な記事タイプ", { type: "news" }, "type"],
    [
      "存在しない関連記事",
      { relatedArticles: ["none"] },
      '"none" が存在しません',
    ],
    ["出典のない公開記事", { sources: [] }, "出典が1件以上"],
    [
      "出典の不正な URL",
      { sources: [{ ...source, url: "example" }] },
      "sources.0.url",
    ],
    ["重複した出典 ID", { sources: [source, source] }, '出典 ID "stat" が重複'],
    [
      "読みにくいテーマカラー",
      { theme: { accent: "#ffee00" } },
      "コントラスト比",
    ],
    ["存在しない画像", { heroImage: "/images/b.webp" }, "/images/b.webp"],
    ["未定義の項目", { titel: "誤字" }, "titel"],
  ])("%sを検出する", (_name, overrides, expected) => {
    writeArticle(overrides)
    expect(problems()).toContain(expected)
  })

  it("記事 ID と slug の重複を検出する", () => {
    writeArticle()
    writeArticle({}, undefined, "second")
    expect(problems()).toContain('記事 ID "first" が重複')
    expect(problems()).toContain('記事 slug "first" が重複')
  })

  it.each([
    ['## 見出し\n\n<Source id="none" />', '出典 "none"'],
    ['## 見出し\n\n<Chart source="none" />', '出典 "none"'],
    ["## 別の見出し", 'セクション "見出し" が本文にありません'],
    ["## 見出し\n\n<Unknown />", "<Unknown>"],
    ["# 見出し", "h1"],
    ["## 見出し\n\n<Lead>", "解析できません"],
  ])("本文の問題を検出する: %s", (body, expected) => {
    writeArticle({}, body)
    expect(problems()).toContain(expected)
  })

  it("複数の問題をまとめて報告する", () => {
    writeArticle({ category: ["x"], relatedArticles: ["y"] })
    expect(problems()).toContain("2 件の問題")
  })
})
