import type { Metadata } from "next"
import Link from "next/link"
import { PageHeader } from "@/components/layout/page-header"
import { container } from "@/styles/global.css"

export const metadata: Metadata = {
  title: "ページが見つかりません｜journalike",
}

const NotFound = () => (
  <div className={container}>
    <PageHeader title="ページが見つかりません">
      URLが変わったか、ページが削除された可能性があります。
    </PageHeader>
    <p>
      <Link href="/articles/">記事一覧</Link>または
      <Link href="/search/">検索</Link>からお探しください。
    </p>
  </div>
)
export default NotFound
