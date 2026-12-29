import fs from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"
import { getArticle, getArticles } from "@/lib/articles"
import { site } from "@/lib/site"

export const dynamic = "force-static"
export const dynamicParams = false

// 静的ホスティングで正しい Content-Type になるよう、拡張子付きで書き出す
export const generateStaticParams = () => [
  { file: "default.png" },
  ...getArticles().map(({ slug }) => ({ file: `${slug}.png` })),
]

const readFont = (subset: "latin" | "japanese") =>
  fs.readFile(
    path.join(
      process.cwd(),
      `node_modules/@fontsource/noto-sans-jp/files/noto-sans-jp-${subset}-900-normal.woff`
    )
  )

type Props = { params: Promise<{ file: string }> }

export const GET = async (_request: Request, { params }: Props) => {
  const slug = (await params).file.replace(/\.png$/, "")
  const article = getArticle(slug)
  const title = article?.title ?? site.tagline
  const [latin, japanese] = await Promise.all([
    readFont("latin"),
    readFont("japanese"),
  ])

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: article?.theme?.accent ?? "#1a3fc4",
        color: "#ffffff",
        fontFamily: "Latin, Japanese",
      }}
    >
      <div style={{ display: "flex", fontSize: 32 }}>
        {article?.kicker ?? ""}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: title.length > 28 ? 68 : 80,
          lineHeight: 1.3,
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", fontSize: 40, letterSpacing: -1 }}>
        {site.name}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Latin", data: latin, weight: 900 },
        { name: "Japanese", data: japanese, weight: 900 },
      ],
    }
  )
}
