import Link from 'next/link'
import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Clock3, Code2, FileCheck2 } from 'lucide-react'
import { Lab } from '@/components/lab'
import { Start } from '@/components/start'
import { Figure } from '@/components/figures'
import { site } from '@/data/site'
import { chapters, stagePath, number } from '@/data'
import { meta } from '@/data/meta'

export const metadata = meta('/', 'Learn ' + site.title + ' in ' + site.year, site.description)
export default function Home() {
  const json = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: site.title,
    description: site.description,
    url: site.origin,
    isAccessibleForFree: true,
    provider: { '@type': 'Organization', name: site.name, url: site.origin },
    hasPart: chapters.map((c) => ({
      '@type': 'LearningResource',
      name: c.title,
      url: site.origin + stagePath(c.id),
    })),
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, '\\u003c') }}
      />
      <div className="home">
        <div className="margin-tag" aria-hidden="true">
          Vol. 01 &nbsp; / &nbsp; Research series
        </div>
        <div className="hero wrap">
          <div className="intro">
            <div className="eyebrow">
              <i className="dot" />
              Free to access &nbsp; / &nbsp; No sign-up
            </div>
            <h1>
              Learn AI
              <br />
              Research From
              <br />
              <span className="ink-circle">
                Zero
                <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M177 21C132 -9 17 2 6 46S71 103 144 88C218 72 202 16 130 8C56 0 9 25 9 51S64 107 168 78" />
                </svg>
              </span>{' '}
              in {site.year}
              <b>.</b>
            </h1>
            <p>{site.description}</p>
            <div className="actions">
              <Start />
              <Link className="btn" href="/roadmap">
                Explore the Roadmap <ArrowDown />
              </Link>
            </div>
            <div className="credit">
              <BookOpen size={16} /> Curated by{' '}
              <a href={site.profile} target="_blank" rel="noreferrer">
                @{site.creator}
              </a>
            </div>
          </div>
          <Lab />
        </div>
        <section className="wrap curriculum">
          <div className="section-head">
            <div>
              <div className="eyebrow rule">01 &nbsp; / &nbsp; Curriculum</div>
              <h2>The roadmap</h2>
            </div>
            <Link href="/roadmap" className="inline-link">
              View all chapters <ArrowRight />
            </Link>
          </div>
          <div className="preview-grid">
            {[
              {
                id: 'foundations',
                month: 'Optional',
                short: 'Foundations',
                project: 'Start with Python, math, machine learning and the craft of reading a paper.',
              },
              ...chapters.slice(0, 2),
            ].map((c, i) => (
              <Link key={c.id} className={'preview color' + i} href={stagePath(c.id)}>
                <div className="art">
                  <span className="eyebrow">
                    {number(i)} / {c.month}
                  </span>
                  <ArrowUpRight />
                  <Figure index={i} />
                </div>
                <div>
                  <h3>{c.short}</h3>
                  <p>
                    {c.project}
                    {i > 0 ? '.' : ''}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="wrap feature">
          <Link href="/book" className="cover-stage">
            <Image
              width={576}
              height={720}
              src="/small.webp"
              alt="AI Research From Zero, the illustrated guide"
              unoptimized
            />
          </Link>
          <div>
            <div className="eyebrow rule">02 &nbsp; / &nbsp; Field guide</div>
            <h2>
              From paper
              <br />
              to <em>experiment.</em>
            </h2>
            <p>
              Each month, turn one claim into a small test. By December you’ll have a set of
              implementations, a record of the experiments that failed and a research report you can
              share.
            </p>
            <ul>
              <li>
                <Code2 />
                Basic Python helps. Start with the optional foundations if you’re new.
              </li>
              <li>
                <Clock3 />
                Plan for 4–6 hours a week, at your own pace.
              </li>
              <li>
                <FileCheck2 />
                Each project has a laptop-friendly version.
              </li>
            </ul>
            <Link href="/book" className="btn primary">
              Get the free guide <ArrowUpRight />
            </Link>
          </div>
        </section>
      </div>
    </>
  )
}
