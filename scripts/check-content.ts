/** content/ を検証する（pnpm content:check） */
import { ContentError, loadContent } from "../src/lib/content"

try {
  const { articles } = loadContent()
  console.log(`記事 ${articles.length} 件を検証しました`)
} catch (error) {
  if (!(error instanceof ContentError)) throw error
  console.error(error.message)
  process.exitCode = 1
}
