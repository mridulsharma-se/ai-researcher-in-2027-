import { toolkit } from '@/data/toolkit'
import { meta } from '@/data/meta'
import { number } from '@/data'
import { TemplateActions } from '@/components/templates'
export const metadata = meta(
  '/toolkit',
  'Research toolkit',
  'Copy or download nine practical templates for reading papers, planning ablations and sharing reproducible results.',
)
export default function Toolkit() {
  return (
    <div className="page wrap">
      <div className="eyebrow rule">Lab supplies</div>
      <h1>Research toolkit</h1>
      <p className="lead">
        Copy a template into your notebook or download it as Markdown. Keep a fresh copy for each run.
      </p>
      <div className="tools">
        <aside>
          {toolkit.map((t, i) => (
            <a key={t.title} href={'#template-' + i}>
              <small>{number(i + 1)}</small>
              {t.title}
            </a>
          ))}
        </aside>
        <div>
          {toolkit.map((t, i) => (
            <article key={t.title} id={'template-' + i} className="template">
              <div className="eyebrow rule">Template {number(i + 1)}</div>
              <h2>{t.title}</h2>
              <p>{t.intro}</p>
              <pre>{t.body}</pre>
              <TemplateActions title={t.title} body={t.body} />
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
