'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, ChevronRight, Check, List, ArrowUpRight } from 'lucide-react'
import { chapters, taskMap, number, progress, stageList, stagePath, sources } from '@/data'
import { site } from '@/data/site'
import { Dialog } from './shell'
import { useProfile, useResume, Manage, visit } from './progress'
function StageMenu({ close }: { close?: () => void }) {
  const { p, pct } = useResume()
  const path = usePathname()
  return (
    <div className="stages">
      <Link className="menu-title" href="/roadmap" onClick={close}>
        Roadmap <span>{pct}%</span>
      </Link>
      <progress aria-label="Overall progress" max="100" value={pct} />
      <nav aria-label="Learning stages">
        {stageList.map((s, i) => {
          const percent = progress(p.done, taskMap[s.id])
          return (
            <Link
              key={s.id}
              href={stagePath(s.id)}
              onClick={close}
              aria-current={path === stagePath(s.id) ? 'page' : undefined}
            >
              <small>{number(i)}</small>
              {s.short}
              {percent === 100 ? <Check size={16} aria-label="Completed" /> : <span>{percent}%</span>}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
export function Frame({ children }: { children: React.ReactNode }) {
  const [open, show] = useState(false)
  const { pct } = useResume()
  return (
    <div className="wrap frame">
      <aside className="sidebar">
        <StageMenu />
      </aside>
      <button className="btn chapter-toggle" onClick={() => show(true)}>
        <List /> Chapters <span>{pct}% overall</span>
      </button>
      {open && (
        <Dialog label="Choose a chapter" close={() => show(false)}>
          <StageMenu close={() => show(false)} />
        </Dialog>
      )}
      <div className="bodycol">{children}</div>
    </div>
  )
}
export function Dashboard() {
  const { p, pct, stage, path } = useResume()
  const completed = chapters.filter((c) => progress(p.done, taskMap[c.id]) === 100).length
  const recent = p.recent.map((id) => stageList.find((s) => s.id === id)!)
  const saved = p.saved.map((id) => sources.find((s) => s.id === id)!)
  return (
    <div className="dashboard">
      <div className="eyebrow rule">{site.year} / Your study plan</div>
      <h1>Research roadmap</h1>
      <p className="lead">
        One paper and one experiment per month. Start anywhere, or take the optional{' '}
        <Link href="/roadmap/foundations">foundations</Link> first.
      </p>
      <section className="note current">
        <div className="eyebrow">
          {pct === 100
            ? 'All chapters complete'
            : p.recent.length
              ? 'Continue studying'
              : 'First experiment'}
        </div>
        <h2>{stage.title}</h2>
        <p>
          {completed} of {chapters.length} chapters complete · {pct}% of core tasks
        </p>
        <progress max="100" value={pct} aria-label="Core task progress" />
        <div className="actions">
          <Link className="btn primary" href={path}>
            {pct === 100 ? 'Review chapter' : p.recent.length ? 'Continue Learning' : 'Start January'}
            <ArrowRight />
          </Link>
          <Link href="/roadmap/foundations" className="plain">
            Foundations · {progress(p.done, taskMap.foundations)}%
          </Link>
        </div>
      </section>
      <h2>Monthly projects</h2>
      <div className="months">
        {chapters.map((c) => (
          <Link key={c.id} href={stagePath(c.id)}>
            <span className="mono">{c.month}</span>
            <div>
              <b>{c.project}</b>
              <small>{c.title}</small>
            </div>
            <span className="percent">
              {p.done.includes(c.id + '-project') ? <Check size={16} aria-label="Project done" /> : null}
              {progress(p.done, taskMap[c.id])}%
            </span>
            <ChevronRight size={16} />
          </Link>
        ))}
      </div>
      <section className="history">
        <div>
          <h3>Recently opened</h3>
          {recent.length ? (
            recent.map((s) => (
              <Link className="hit" key={s.id} href={stagePath(s.id)}>
                {s.title}
                <ArrowRight />
              </Link>
            ))
          ) : (
            <p>Chapters you visit will appear here.</p>
          )}
        </div>
        <div>
          <h3>Saved resources</h3>
          {saved.length ? (
            saved.map((s) => (
              <a
                className="hit"
                key={s.id}
                href={s.url}
                onClick={() => visit('viewed', s.id)}
                target="_blank"
                rel="noreferrer"
              >
                {s.title}
                <ArrowUpRight />
              </a>
            ))
          ) : (
            <p>
              Bookmark items in the <Link href="/resources">resource library</Link> to keep them here.
            </p>
          )}
          {p.post && (
            <a href={p.post} target="_blank" rel="noreferrer" className="hit">
              Your saved X post <ArrowUpRight />
            </a>
          )}
        </div>
      </section>
      <Manage />
    </div>
  )
}
export function Meter({ id }: { id: string }) {
  const { done } = useProfile()
  return (
    <div className="meter mono">
      {progress(done, taskMap[id])}% complete
      <progress max="100" aria-label="Chapter progress" value={progress(done, taskMap[id])} />
    </div>
  )
}
