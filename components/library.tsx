'use client'
import { useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import Link from 'next/link'
import { sources, topics, topicLink, topicName, type Source } from '@/data'
import { ResourceActions, useProfile, visit } from './progress'

export function Resource({ r, embedded = false }: { r: Source; embedded?: boolean }) {
  return (
    <article className="source">
      <div>
        <small>
          {r.type} · {r.level} · {r.access}
        </small>
        <h3>
          <a href={r.url} target="_blank" rel="noreferrer" onClick={() => visit('viewed', r.id)}>
            {r.title} <ArrowUpRight size={17} />
          </a>
        </h3>
        <div className="provider">{r.provider}</div>
        {(!embedded || r.type !== 'Research paper') && <p>{r.why}</p>}
        {!embedded && (
          <Link href={topicLink(r.topic)} className="subject">
            {topicName(r.topic)}
          </Link>
        )}
      </div>
      <ResourceActions id={r.id} title={r.title} />
    </article>
  )
}
const types = Array.from(new Set(sources.map((s) => s.type))).sort()
const levels = ['Beginner', 'Intermediate', 'Advanced']
const tabs = ['All', 'Saved', 'Completed', 'Recent']
export function Library() {
  const [q, query] = useState('')
  const [level, chooseLevel] = useState('')
  const [kind, chooseKind] = useState('')
  const [topic, chooseTopic] = useState('')
  const [tab, chooseTab] = useState('All')
  const { saved, done, viewed } = useProfile()
  const filtered = (
    tab === 'Recent' ? viewed.map((id) => sources.find((r) => r.id === id)!) : sources
  ).filter(
    (r) =>
      (tab !== 'Saved' || saved.includes(r.id)) &&
      (tab !== 'Completed' || done.includes(r.id)) &&
      (!level || level === r.level) &&
      (!kind || kind === r.type) &&
      (!topic || topic === r.topic) &&
      [r.title, r.provider, r.why, r.type, topicName(r.topic)]
        .join(' ')
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  )
  function clear() {
    query('')
    chooseLevel('')
    chooseKind('')
    chooseTopic('')
    chooseTab('All')
  }
  return (
    <>
      <div className="filters">
        <label className="searchfield">
          <Search size={18} />
          <input
            type="search"
            aria-label="Search resources"
            className="field"
            value={q}
            onChange={(e) => query(e.target.value)}
            placeholder="Title, author or keyword"
          />
        </label>
        <select aria-label="Topic" value={topic} onChange={(e) => chooseTopic(e.target.value)}>
          <option value="">All topics</option>
          {topics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
        <select aria-label="Resource type" value={kind} onChange={(e) => chooseKind(e.target.value)}>
          <option value="">All types</option>
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select aria-label="Difficulty" value={level} onChange={(e) => chooseLevel(e.target.value)}>
          <option value="">All levels</option>
          {levels.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="filter-tabs">
        {tabs.map((t) => (
          <button key={t} onClick={() => chooseTab(t)} aria-pressed={tab === t}>
            {t}
          </button>
        ))}
        <button className="plain" onClick={clear}>
          Clear filters
        </button>
      </div>
      <p role="status" className="count">
        {filtered.length} of {sources.length} resources
      </p>
      <div className="shelf">
        {filtered.map((r) => (
          <Resource key={r.id} r={r} />
        ))}
        {!filtered.length && (
          <div className="empty">
            <h3>Nothing here yet</h3>
            <p>
              {tab === 'Saved'
                ? 'Use the bookmark on a resource to save it here.'
                : tab === 'Recent'
                  ? 'Open a paper or a resource to add it here.'
                  : tab === 'Completed'
                    ? 'Use the check mark on a resource to log your reading.'
                    : 'Try a shorter search or clear the filters.'}
            </p>
            <button onClick={clear} className="btn small">
              Show all resources
            </button>
          </div>
        )}
      </div>
    </>
  )
}
