import Image from 'next/image'
import Link from 'next/link'
import { Download, BookOpen } from 'lucide-react'
import { site } from '@/data/site'
import { meta } from '@/data/meta'
import { sources, chapters } from '@/data'
import { toolkit } from '@/data/toolkit'
export const metadata = meta(
  '/book',
  'The 2027 guidebook',
  'Download AI Research From Zero as a free PDF with research chapters, exercises, sources and reusable templates.',
)
export default function Book() {
  return (
    <div className="wrap page book">
      <section className="feature">
        <div className="cover-stage">
          <Image
            src={site.cover}
            alt={site.title + ' book cover'}
            width={1600}
            height={2000}
            unoptimized
          />
        </div>
        <div>
          <div className="eyebrow rule">Guidebook / {site.year} edition</div>
          <h1>{site.title}</h1>
          <p>
            A practical roadmap for {site.year}. Take the full curriculum offline, with four foundations,{' '}
            {chapters.length} research projects, {sources.length} linked sources and {toolkit.length}{' '}
            reusable templates.
          </p>
          <div className="actions">
            <a className="btn primary" href={site.guide} download>
              <Download />
              Download PDF
            </a>
            <Link className="btn" href="/guide">
              <BookOpen />
              Read &amp; print
            </Link>
          </div>
          <p className="credit">
            Curated by <a href={site.profile}>@{site.creator}</a>
          </p>
        </div>
      </section>
      <div className="prose">
        <h2>Share the guide</h2>
        <p>Download the artwork in the format you need.</p>
        <div className="downloads">
          {[
            [site.cover, 'Cover · 1600 × 2000'],
            ['/portrait.jpg', 'Portrait · 1080 × 1350'],
            [site.preview, 'X preview · 1200 × 630'],
            [site.thumb, 'Square · 800 × 800'],
          ].map(([src, label]) => (
            <a key={src} download href={src} className="hit">
              {label}
              <Download size={18} />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
