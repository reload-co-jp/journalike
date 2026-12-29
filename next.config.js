import { createVanillaExtractPlugin } from "@vanilla-extract/next-plugin"

const withVanillaExtract = createVanillaExtractPlugin()

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  // 静的書き出しのため、画像は scripts/ で事前に WebP へ最適化する
  images: { unoptimized: true },
}

export default withVanillaExtract(nextConfig)
