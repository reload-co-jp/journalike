import { prose, proseHeading, proseList } from "@/components/layout/layout.css"
import { PageHeader } from "@/components/layout/page-header"
import { Breadcrumbs } from "@/components/navigation/breadcrumbs"
import { createMetadata } from "@/lib/seo"
import { site } from "@/lib/site"
import { container } from "@/styles/global.css"

export const metadata = createMetadata({
  title: "journalikeについて",
  description:
    "journalikeの目的、記事のつくり方、出典とAI活用についての考え方を紹介します。",
  path: "/about/",
})

const Page = () => (
  <div className={container}>
    <Breadcrumbs crumbs={[{ name: "journalikeについて", path: "/about/" }]} />
    <PageHeader title="journalikeについて">{site.tagline}</PageHeader>
    <div className={prose}>
      <p>
        journalikeは、日常の素朴な疑問や社会課題を調査し、図表とストーリーで伝えるビジュアル型の教養メディアです。科学、社会、経済、歴史などを横断し、物事の背景や仕組みを根拠とともに理解できる記事を目指しています。
      </p>
      <h2 className={proseHeading}>記事のつくり方</h2>
      <ul className={proseList}>
        <li>公的機関の資料や学術論文など、できるだけ元の資料にあたります。</li>
        <li>
          本文中の番号から参考資料へ移動でき、どの主張がどの資料に基づくのかを確認できます。
        </li>
        <li>資料によって数字が異なる場合は、その違いも記します。</li>
      </ul>
      <h2 className={proseHeading}>AIの活用について</h2>
      <p>
        調査、分析、執筆にAIを活用しています。公開前に人が内容と出典を確認することを原則とし、確認が済んでいない記事にはその旨を表示します。
      </p>
      <h2 className={proseHeading}>運営</h2>
      <p>{site.publisher}</p>
    </div>
  </div>
)
export default Page
