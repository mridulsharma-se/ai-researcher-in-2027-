import { meta } from '@/data/meta'
import { site } from '@/data/site'
import { chapters, foundations, number, forStage, tasksFor, sources, topicName } from '@/data'
import { toolkit } from '@/data/toolkit'
import { Project, Theory } from '@/components/chapter'
import { Print } from '@/components/templates'
import Image from 'next/image'
import Link from 'next/link'
export const metadata = meta(
  '/guide',
  'AI Research From Zero · Print edition',
  'Read the complete 2027 field guide in one place, with twelve experiments, research templates and references.',
)
export default function Guide() {
  return (
    <div className="guide wrap">
      <div className="actions no-print">
        <Print />
        <Link className="btn" href="/book">
          Back to guidebook
        </Link>
      </div>
      <section className="sheet front">
        <Image width={1080} height={1350} unoptimized priority alt={site.title} src="/portrait.jpg" />
        <p>
          Curated by <a href={site.profile}>@{site.creator}</a> · {site.year} edition
        </p>
      </section>
      <article className="sheet toc">
        <div className="eyebrow rule">{site.name} / Field guide</div>
        <h1>{site.title}</h1>
        <p>
          Plan on four to six hours each week. Read one paper, build a baseline, run a controlled
          comparison and write up the result. The projects are scaled teaching exercises. Expect
          different results from the original studies.
        </p>
        <h2>Contents</h2>
        <a href="#basics">00 &nbsp; Optional foundations</a>
        {chapters.map((c) => (
          <a key={c.id} href={'#' + c.id}>
            {number(c.num)} &nbsp; {c.month} · {c.title}
          </a>
        ))}
        <a href="#tools">13 &nbsp; Research toolkit</a>
        <a href="#references">14 &nbsp; References and further reading</a>
      </article>
      <div id="basics">
        {foundations.map((f, i) => (
          <article className="sheet" key={f.id}>
            <div className="eyebrow rule">Foundations / {number(i + 1)}</div>
            <h2>{f.title}</h2>
            <p>{f.intro}</p>
            {f.lessons.map(([title, body]) => (
              <div key={title}>
                <h3>□ {title}</h3>
                <p>{body}</p>
              </div>
            ))}
            <h3>Resources</h3>
            {forStage(f.id).map((r) => (
              <a className="reference" key={r.id} href={r.url}>
                {r.title}
              </a>
            ))}
          </article>
        ))}
      </div>
      {chapters.map((c) => (
        <div key={c.id} id={c.id}>
          <article className="sheet">
            <div className="eyebrow rule">
              {number(c.num)} / {c.month}
            </div>
            <h2>{c.title}</h2>
            <p>{c.overview}</p>
            <div className="cite">
              <a href={c.url}>{c.paper}</a>
              <p>
                {c.authors} ({c.year})
              </p>
            </div>
            <Theory c={c} />
          </article>
          <article className="sheet">
            <Project c={c} />
            <h3>Completion checklist</h3>
            {tasksFor(c).map((t) => (
              <div key={t.id}>□ {t.label}</div>
            ))}
            <h3>Further reading</h3>
            {forStage(c.id)
              .slice(1)
              .map((r) => (
                <a className="reference" key={r.id} href={r.url}>
                  {r.title}
                </a>
              ))}
          </article>
        </div>
      ))}
      <div id="tools">
        {toolkit.map((t, i) => (
          <article className="sheet" key={t.title}>
            <div className="eyebrow rule">Research toolkit / {number(i + 1)}</div>
            <h2>{t.title}</h2>
            <p>{t.intro}</p>
            <pre>{t.body}</pre>
            <h3>Working notes</h3>
            <div className="lines" />
          </article>
        ))}
      </div>
      <div id="references">
        {Array.from({ length: Math.ceil(sources.length / 6) }, (_, i) => (
          <article className="sheet" key={i}>
            <div className="eyebrow rule">Reference library / {number(i + 1)}</div>
            <h2>References</h2>
            {sources.slice(i * 6, i * 6 + 6).map((r) => (
              <div className="cite" key={r.id}>
                <small>
                  {topicName(r.topic)} · {r.type} · {r.level} · {r.access}
                </small>
                <a className="reference" href={r.url}>
                  {r.title}
                </a>
                <p>{r.provider}</p>
                <p>{r.why}</p>
              </div>
            ))}
          </article>
        ))}
      </div>
    </div>
  )
}
