import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { skipLink } from "@/components/layout/layout.css"
import { site } from "@/lib/site"
import "@/styles/global.css"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.description,
}

export const viewport: Viewport = { themeColor: "#ffffff" }

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="ja" data-scroll-behavior="smooth">
    <body>
      <a href="#main" className={skipLink}>
        本文へ移動
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </body>
  </html>
)
export default RootLayout
