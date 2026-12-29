/**
 * content/ を検証する。
 *   pnpm content:check                  データの不備を検出する
 *   pnpm content:check --require-review 人による確認が済んでいない公開記事も不合格にする
 */
import { ContentError, loadContent } from "../src/lib/content"

const requireReview = process.argv.includes("--require-review")

try {
  const { articles } = loadContent()
  const pending = articles.filter(
    (article) => article.status === "published" && !article.review.reviewedBy
  )
  if (requireReview && pending.length > 0) {
    throw new ContentError(
      pending.map(
        (article) =>
          `${article.id}: 人による確認が未完了です。確認後に review.reviewedBy と review.reviewedAt を記入するか、status を draft にしてください`
      )
    )
  }
  console.log(
    `記事 ${articles.length} 件を検証しました（確認待ち ${pending.length} 件）`
  )
} catch (error) {
  if (!(error instanceof ContentError)) throw error
  console.error(error.message)
  process.exitCode = 1
}
