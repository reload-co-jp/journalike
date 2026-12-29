export const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    // "<" を退避し、データ内の文字列で script 要素が閉じるのを防ぐ
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
)
