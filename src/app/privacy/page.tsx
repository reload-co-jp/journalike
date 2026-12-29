import { prose, proseHeading } from "@/components/layout/layout.css"
import { PageHeader } from "@/components/layout/page-header"
import { Breadcrumbs } from "@/components/navigation/breadcrumbs"
import { createMetadata } from "@/lib/seo"
import { container } from "@/styles/global.css"

export const metadata = createMetadata({
  title: "プライバシーポリシー",
  description: "journalikeにおける利用者情報の取り扱いについて説明します。",
  path: "/privacy/",
})

const Page = () => (
  <div className={container}>
    <Breadcrumbs
      crumbs={[{ name: "プライバシーポリシー", path: "/privacy/" }]}
    />
    <PageHeader title="プライバシーポリシー" />
    <div className={prose}>
      <h2 className={proseHeading}>取得する情報</h2>
      <p>
        当サイトには会員登録や問い合わせフォームがなく、氏名やメールアドレスなどの入力を求めることはありません。Cookieによる行動の追跡や、アクセス解析ツール、広告配信サービスの利用も行っていません。
      </p>
      <h2 className={proseHeading}>検索機能について</h2>
      <p>
        サイト内検索はお使いのブラウザの中だけで処理されます。入力した語句は、検索結果を共有できるようにページのURLへ反映されます。
      </p>
      <h2 className={proseHeading}>アクセスログ</h2>
      <p>
        当サイトはGitHub
        Pagesで配信しています。配信元のGitHubが、セキュリティなどの目的でIPアドレスを含むアクセス情報を記録する場合があります。
      </p>
      <h2 className={proseHeading}>外部サイトへのリンク</h2>
      <p>
        記事の参考資料などから移動した外部サイトでの情報の取り扱いは、それぞれのサイトの方針に従います。
      </p>
      <h2 className={proseHeading}>改定</h2>
      <p>
        取り扱う情報に変更がある場合は、このページを更新してお知らせします。
      </p>
    </div>
  </div>
)
export default Page
