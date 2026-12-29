import { site } from './site'
import type { Metadata } from 'next'
export function meta(path: string, title: string, description: string): Metadata {
  const url = new URL(path, site.origin)
  const images = [
    {
      url: new URL(site.preview, site.origin),
      width: 1200,
      height: 630,
      alt: site.title + ' guidebook',
    },
  ]
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', title, description, url, siteName: site.name, images },
    twitter: { card: 'summary_large_image', title, description, creator: '@' + site.creator, images },
  }
}
