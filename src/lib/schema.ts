import { z } from "zod"
import { contrastRatio } from "./color"

const slug = z
  .string()
  .regex(
    /^[a-z0-9]+(-[a-z0-9]+)*$/,
    "半角英小文字・数字・ハイフンで指定してください"
  )

const date = z.iso.date("実在する日付を YYYY-MM-DD 形式で指定してください")

/** 出典の公開日は、年や年月までしか分からない資料がある */
const partialDate = z.union([
  date,
  z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, "日付の形式が不正です"),
])

const text = z.string().trim().min(1, "空にできません")

const imagePath = z
  .string()
  .regex(
    /^\/images\/.+\.(webp|avif)$/,
    "/images/ 以下の WebP または AVIF を指定してください"
  )

export const categorySchema = z.strictObject({
  slug,
  name: text,
  description: text,
})

export const sourceTypes = {
  primary: "一次資料",
  academic: "学術論文",
  official: "公的機関",
  secondary: "二次資料",
  media: "報道・メディア",
} as const

export const articleTypes = {
  feature: "特集",
  explainer: "解説",
  data: "データ",
  column: "コラム",
} as const

const keysOf = <T extends Record<string, string>>(record: T) =>
  Object.keys(record) as [keyof T & string, ...(keyof T & string)[]]

export const sourceSchema = z.strictObject({
  id: slug,
  title: text,
  publisher: text,
  url: z.url({
    protocol: /^https?$/,
    error: "http(s) の URL を指定してください",
  }),
  /** 資料に公開日の記載がない場合は null を明示する */
  publishedAt: partialDate.nullable(),
  accessedAt: date,
  type: z.enum(keysOf(sourceTypes)),
  /** この出典が裏付ける主張と、本文中の該当セクション（見出しと同じ文字列） */
  claims: z
    .array(z.strictObject({ text, section: text.optional() }))
    .min(1, "裏付ける主張を1つ以上記載してください"),
})

export const articleSchema = z
  .strictObject({
    id: slug,
    slug,
    title: text,
    subtitle: text.optional(),
    description: text.max(160, "160文字以内にしてください"),
    /** 特集番号と欧文タイトルなど、タイトルに添える短い文字列 */
    issue: z.int().positive().optional(),
    kicker: text.optional(),
    /** DISCOVER に表示する意外な疑問 */
    question: text.optional(),
    type: z.enum(keysOf(articleTypes)),
    category: z.array(slug).min(1, "カテゴリを1つ以上指定してください"),
    tags: z.array(text),
    thumbnail: imagePath,
    heroImage: imagePath,
    heroAlt: text,
    heroCaption: text.optional(),
    theme: z
      .strictObject({
        accent: z
          .string()
          .regex(/^#[0-9a-f]{6}$/i, "#rrggbb 形式で指定してください")
          .refine(
            (hex) => contrastRatio(hex, "#ffffff") >= 4.5,
            "白とのコントラスト比が 4.5 未満です"
          ),
        hero: z.enum(["plain", "cover"]).default("plain"),
      })
      .optional(),
    publishedAt: date,
    updatedAt: date,
    status: z.enum(["draft", "published"]),
    readingTime: z.int().positive(),
    /** 表示確認用の記事。検索エンジン・RSS・サイトマップの対象外になる */
    sample: z.boolean().default(false),
    /** 公開前の確認状況。人による確認が済むまで本番へのデプロイは止まる */
    review: z.strictObject({
      aiAssisted: z.boolean(),
      reviewedBy: text.nullable(),
      reviewedAt: date.nullable(),
    }),
    relatedArticles: z.array(slug),
    sources: z.array(sourceSchema),
  })
  .superRefine((article, ctx) => {
    if (article.updatedAt < article.publishedAt) {
      ctx.addIssue({
        code: "custom",
        path: ["updatedAt"],
        message: "公開日より前の日付になっています",
      })
    }
    if (article.status === "published" && article.sources.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["sources"],
        message: "公開記事には出典が1件以上必要です",
      })
    }
    if (!article.review.reviewedBy !== !article.review.reviewedAt) {
      ctx.addIssue({
        code: "custom",
        path: ["review"],
        message: "reviewedBy と reviewedAt は両方そろえて記載してください",
      })
    }
  })

export type Category = z.infer<typeof categorySchema>
export type Source = z.infer<typeof sourceSchema>
export type ArticleMeta = z.infer<typeof articleSchema>
