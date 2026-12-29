export const site = {
  name: "journalike",
  url: "https://journalike.reload.co.jp",
  tagline: "気になることを、ちゃんと調べる。",
  description:
    "日常の素朴な疑問や社会課題を調査し、図表とストーリーで伝えるビジュアル型教養メディア。",
  publisher: "RELOAD",
} as const

/** サイト内パスを絶対 URL に変換する */
export const absoluteUrl = (path: string): string =>
  new URL(path, site.url).toString()
