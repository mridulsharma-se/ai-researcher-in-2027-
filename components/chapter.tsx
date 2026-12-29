import Link from 'next/link'
import { ArrowRight, ArrowLeft, ArrowDown } from 'lucide-react'
import {
  chapters,
  foundations,
  foundationKey,
  forStage,
  stagePath,
  number,
  tasksFor,
  type Chapter,
} from '@/data'
import { Resource } from './library'
import { Remember, Task } from './progress'
import { Meter } from './roadmap'
export function Flow({ c }: { c: Chapter }) {
  return (
    <figure className="flow">
      <div>
        {c.flow.map((item, i) => (
          <span key={item}>
            {i > 0 && <ArrowRight size={16} />}
            <b>{item}</b>
          </span>
        ))}
      </div>
      <figcaption>
        Fig. {number(c.num)} &nbsp; / &nbsp; {c.project}
      </figcaption>
    </figure>
  )
}
export function Theory({ c }: { c: Chapter }) {
  return (
    <>
      <dl className="spec">
        <dt>Before you start</dt>
        <dd>{c.needs}</dd>
        <dt>Learning goal</dt>
        <dd>{c.goal}</dd>
        <dt>Compute</dt>
        <dd>{c.compute}</dd>
      </dl>
      <h2 id={'problem-' + c.id}>The research question</h2>
      <p>
        <strong>{c.question}</strong>
      </p>
      <p>{c.why}</p>
      <h2>How it works</h2>
      <p>{c.method}</p>
      <div className="formula">{c.math}</div>
      <Flow c={c} />
    </>
  )
}
export function Project({ c }: { c: Chapter }) {
  return (
    <>
      <div className="eyebrow rule">Practical project</div>
      <h2>{c.project}</h2>
      <ol className="plan">
        {c.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <h3>What to submit</h3>
      <p>{c.deliver}</p>
      <h3>Evaluation</h3>
      <p>{c.metric}</p>
      <h3>Limitations</h3>
      <p>{c.limit}</p>
      <h3>Take it further</h3>
      <p>{c.extend}</p>
    </>
  )
}
export function Lesson({ c }: { c: Chapter }) {
  const prev = chapters[c.num - 2],
    next = chapters[c.num]
  return (
    <article className="reading">
      <Remember id={c.id} />
      <div className="eyebrow rule">
        Chapter {number(c.num)} &nbsp; / &nbsp; {c.month}
      </div>
      <h1>{c.title}</h1>
      <p className="lead">{c.overview}</p>
      <Meter id={c.id} />
      <div className="jump">
        <a href="#project">
          Project <ArrowDown />
        </a>
        <a href="#reading">
          Resources <ArrowDown />
        </a>
        <a href="#checklist">
          Checklist <ArrowDown />
        </a>
      </div>
      <Resource embedded r={forStage(c.id)[0]} />
      <Theory c={c} />
      <section id="project">
        <Project c={c} />
        <Link href="/toolkit#template-1" className="inline-link">
          Open experiment plan <ArrowRight />
        </Link>
      </section>
      <section id="reading">
        <h2>Further reading</h2>
        {forStage(c.id)
          .slice(1)
          .map((r) => (
            <Resource embedded key={r.id} r={r} />
          ))}
      </section>
      <section id="checklist">
        <h2>Completion checklist</h2>
        {tasksFor(c).map((t) => (
          <Task key={t.id} {...t} />
        ))}
        <Meter id={c.id} />
      </section>
      <div className="between">
        <Link className="plain" href={stagePath(prev?.id || 'foundations')}>
          <ArrowLeft />
          {prev?.month || 'Foundations'}
        </Link>
        <Link className="btn primary" href={next ? stagePath(next.id) : '/roadmap'}>
          {next ? 'Next · ' + next.month : 'View progress'}
          <ArrowRight />
        </Link>
      </div>
    </article>
  )
}
export function Foundations() {
  return (
    <article className="reading">
      <Remember id="foundations" />
      <div className="eyebrow rule">Optional / Before January</div>
      <h1>Foundations</h1>
      <p className="lead">
        Try each exercise before checking it off. These lessons have a separate progress score, so you
        can skip familiar material.
      </p>
      <Meter id="foundations" />
      <div className="jump">
        {foundations.map((f) => (
          <a key={f.id} href={'#' + f.id}>
            {f.title} <ArrowDown />
          </a>
        ))}
      </div>
      {foundations.map((f, i) => (
        <section key={f.id} id={f.id}>
          <div className="eyebrow rule">Module {number(i + 1)}</div>
          <h2>{f.title}</h2>
          <p>{f.intro}</p>
          {f.lessons.map(([title, body], j) => (
            <div className="exercise" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
              <Task id={foundationKey(f.id, j)} label={'Completed · ' + title} />
            </div>
          ))}
          <h3>Study resources</h3>
          {forStage(f.id).map((r) => (
            <Resource embedded key={r.id} r={r} />
          ))}
        </section>
      ))}
      <div className="between">
        <Link className="plain" href="/roadmap">
          <ArrowLeft />
          Roadmap
        </Link>
        <Link className="btn primary" href="/roadmap/january">
          Start January <ArrowRight />
        </Link>
      </div>
    </article>
  )
}
