import type { NextConfig } from 'next'
const config: NextConfig = {
  ...(process.env.PAPERLAB_STATIC === '1'
    ? { output: 'export' as const, trailingSlash: true, images: { unoptimized: true } }
    : {}),
  devIndicators: false,
  poweredByHeader: false,
  reactStrictMode: true,
}
export default config
