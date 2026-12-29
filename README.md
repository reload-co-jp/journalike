# journalike

気になることを、ちゃんと調べる。日常の疑問や社会課題を調査し、図表とストーリーで伝えるビジュアル型教養メディアです。

- 公開 URL：https://journalike.reload.co.jp
- 構成：Next.js（App Router・静的書き出し）/ TypeScript / vanilla-extract / JSON + MDX / Zod

## 開発

```bash
pnpm install
pnpm dev
```

| コマンド             | 説明                                               |
| -------------------- | -------------------------------------------------- |
| `pnpm dev`           | 開発サーバーを起動（下書きも表示）                 |
| `pnpm build`         | コンテンツを検証し、静的サイトを `out/` に書き出す |
| `pnpm content:check` | `content/` の不備を検出                            |
| `pnpm test`          | テストを実行                                       |
| `pnpm lint`          | ESLint を実行                                      |
| `pnpm typecheck`     | 型を検査                                           |
| `pnpm format`        | Prettier で整形                                    |
| `pnpm images`        | 同梱記事のグラフィックを再生成                     |

## 記事を追加する

アプリケーションコードの変更は不要です。

1. `content/articles/<slug>/` に `article.json` と `article.mdx` を作る。
2. 画像を WebP または AVIF で `public/images/` に置く。
3. `pnpm content:check` で検証し、`pnpm dev` で表示を確かめる。
4. 人が内容と出典を確認し、`review` に確認者と確認日を記入する。

既存の `www-world-wide-wagyu` が、すべての機能を使った見本です。項目の定義は `src/lib/schema.ts` にあります。

### article.json の主な項目

| 項目              | 説明                                                            |
| ----------------- | --------------------------------------------------------------- |
| `status`          | `draft`（開発環境だけに表示）または `published`                 |
| `type`            | `feature` / `explainer` / `data` / `column`                     |
| `category`        | `content/categories.json` に登録した slug                       |
| `theme.accent`    | 記事のテーマカラー。白とのコントラスト比 4.5 以上               |
| `theme.hero`      | `plain`（標準）または `cover`（テーマカラーの面と画像を並べる） |
| `question`        | トップページの DISCOVER に表示する疑問（任意）                  |
| `relatedArticles` | 関連記事の ID。3件に満たない分はタグとカテゴリから自動で補う    |
| `sources`         | 出典。`claims` に裏付ける主張と、本文の見出しを記載する         |
| `review`          | AI の利用有無、確認者、確認日。未確認の記事には画面に注記が出る |
| `sample`          | `true` で検索エンジン・RSS・サイトマップの対象外にする          |

### MDX で使えるコンポーネント

| コンポーネント                                    | 役割                                                  |
| ------------------------------------------------- | ----------------------------------------------------- |
| `Lead` / `Summary` / `Highlight` / `Quote`        | 導入文、結論の要約、重要ポイント、引用                |
| `Section`                                         | 背景色を変える帯。`tone` は `tint` / `accent` / `ink` |
| `Statistic` / `StatisticGroup`                    | 数値の強調、横並びのまとまり                          |
| `Chart`                                           | グラフ。`type` は `column` / `bar` / `line`           |
| `Comparison` / `Timeline` / `Diagram`             | 比較表、年表、概念図                                  |
| `ImageFigure`                                     | 画像とキャプション                                    |
| `Source`                                          | 出典番号。`<Source id="a b" />` で複数指定できる      |
| `NextQuestion`                                    | さらに考えるための問い                                |
| `TableOfContents` / `Sources` / `RelatedArticles` | 目次、参考資料、関連記事。省略すると標準の位置に入る  |

図表と `Statistic`、`Quote` には `source="出典ID"` を指定できます。見出しは `##` から始めます。指定の誤りはビルド時にエラーになります。

## 公開

`main` への push で GitHub Pages にデプロイします。公開記事に人による確認が済んでいないもの（`review.reviewedBy` が `null`）があると、デプロイは止まります。

初回だけ、リポジトリの Settings → Pages で Source を「GitHub Actions」、Custom domain を `journalike.reload.co.jp` に設定してください。
