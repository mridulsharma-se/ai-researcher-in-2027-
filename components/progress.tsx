'use client'
import { useEffect, useSyncExternalStore, useState, useRef } from 'react'
import { core, progress, stageList, taskMap, sources, stagePath, chapters } from '@/data'
import { site, validPost } from '@/data/site'
import { Check, Bookmark, Download, Upload, RotateCcw } from 'lucide-react'

const key = site.id + ':v1'
const empty = {
  version: 1,
  roadmap: site.id,
  done: [] as string[],
  saved: [] as string[],
  recent: [] as string[],
  viewed: [] as string[],
  onboarded: false,
  post: '',
  dark: false,
}
type Profile = typeof empty
const stages = stageList.map((s) => s.id)
const resourceIds = sources.map((s) => s.id)
const allKeys = Array.from(new Set([...resourceIds, ...Object.values(taskMap).flat()]))
function decode(text: string): Profile {
  const v = JSON.parse(text)
  if (
    !v ||
    v.version !== 1 ||
    v.roadmap !== site.id ||
    typeof v.dark !== 'boolean' ||
    typeof v.onboarded !== 'boolean' ||
    typeof v.post !== 'string' ||
    (v.post && !validPost(v.post))
  )
    throw Error()
  function list(values: unknown, ids: string[]) {
    if (!Array.isArray(values) || values.length > ids.length || values.some((id) => !ids.includes(id)))
      throw Error()
    return Array.from(new Set<string>(values))
  }
  return {
    ...empty,
    dark: v.dark,
    onboarded: v.onboarded,
    post: v.post,
    done: list(v.done, allKeys),
    saved: list(v.saved, resourceIds),
    recent: list(v.recent, stages),
    viewed: list(v.viewed, resourceIds),
  }
}
let current = empty,
  initialized = false,
  volatile = false
const listeners = new Set<() => void>()
function snapshot() {
  if (!initialized) {
    initialized = true
    try {
      const value = localStorage.getItem(key)
      current = value ? decode(value) : empty
    } catch {
      volatile = true
    }
  }
  return current
}
function subscribe(cb: () => void) {
  listeners.add(cb)
  function sync(e: StorageEvent) {
    if (e.key === key || e.key === null) {
      initialized = false
      cb()
    }
  }
  window.addEventListener('storage', sync)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('storage', sync)
  }
}
export function useProfile() {
  return useSyncExternalStore(subscribe, snapshot, () => empty)
}
export function update(p: Partial<Profile>) {
  current = { ...snapshot(), ...p }
  try {
    localStorage.setItem(key, JSON.stringify(current))
    volatile = false
  } catch {
    volatile = true
  }
  listeners.forEach((cb) => cb())
}
export function useResume() {
  const p = useProfile()
  const pct = progress(p.done, core)
  const unfinished = chapters.find((c) => progress(p.done, taskMap[c.id]) < 100)
  const recent = p.recent[0]
  const id =
    recent && progress(p.done, taskMap[recent]) < 100 ? recent : unfinished?.id || recent || 'january'
  return { p, pct, id, path: stagePath(id), stage: stageList.find((s) => s.id === id)! }
}
export function StoreStatus() {
  const p = useProfile()
  useEffect(() => {
    document.documentElement.dataset.theme = p.dark ? 'dark' : 'light'
  }, [p])
  return volatile ? (
    <div role="status" className="notice">
      Browser storage unavailable. Export your progress before leaving.
    </div>
  ) : null
}
export function visit(type: 'recent' | 'viewed', id: string) {
  const items = snapshot()[type]
  if (items[0] !== id)
    update({ [type]: [id, ...items.filter((k) => k !== id)].slice(0, type === 'recent' ? 5 : 12) })
}
export function Remember({ id }: { id: string }) {
  useEffect(() => {
    visit('recent', id)
  }, [id])
  return null
}
const toggle = (items: string[], id: string) =>
  items.includes(id) ? items.filter((x) => x !== id) : [...items, id]
export function Task({ id, label }: { id: string; label: string }) {
  const { done } = useProfile()
  return (
    <label className="task">
      <input
        type="checkbox"
        checked={done.includes(id)}
        onChange={() => update({ done: toggle(done, id) })}
      />
      <span>{label}</span>
    </label>
  )
}
export function ResourceActions({ id, title }: { id: string; title: string }) {
  const { done, saved } = useProfile()
  return (
    <div className="flex gap-2">
      <button
        className="square"
        aria-label={'Bookmark ' + title}
        title="Bookmark"
        aria-pressed={saved.includes(id)}
        onClick={() => update({ saved: toggle(saved, id) })}
      >
        <Bookmark size={17} fill={saved.includes(id) ? 'currentColor' : 'none'} />
      </button>
      <button
        className="square"
        aria-label={'Complete ' + title}
        title="Mark complete"
        aria-pressed={done.includes(id)}
        onClick={() => update({ done: toggle(done, id) })}
      >
        <Check size={19} />
      </button>
    </div>
  )
}
export function download(name: string, data: string, mime = 'text/markdown') {
  const href = URL.createObjectURL(new Blob([data], { type: mime }))
  const a = document.createElement('a')
  a.href = href
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(href), 2000)
}
export function Manage() {
  const profile = useProfile()
  const input = useRef<HTMLInputElement>(null)
  const [status, msg] = useState('')
  return (
    <section className="manage">
      <h3>Your study data</h3>
      <p>
        Stored in this browser. Export a backup to take your progress, bookmarks and saved post to
        another device.
      </p>
      <div className="actions">
        <button
          className="btn small"
          onClick={() =>
            download('paperlab-progress.json', JSON.stringify(profile, null, 2), 'application/json')
          }
        >
          <Download />
          Export JSON
        </button>
        <button className="btn small" onClick={() => input.current?.click()}>
          <Upload />
          Import JSON
        </button>
        <input
          ref={input}
          type="file"
          aria-label="Progress file"
          hidden
          accept="application/json,.json"
          onChange={async (e) => {
            const file = e.target.files?.[0]
            e.target.value = ''
            if (!file) return
            try {
              if (file.size > 50000) throw Error()
              const next = decode(await file.text())
              if (confirm('Replace your progress and saved items with this backup?')) {
                update(next)
                msg('Backup imported.')
              }
            } catch {
              msg('Choose a valid PaperLab progress JSON for this edition. Your data is unchanged.')
            }
          }}
        />
        <button
          className="plain"
          onClick={() => {
            if (confirm('Clear all progress, saved items and history for this roadmap?')) {
              update({ ...empty, dark: profile.dark, onboarded: profile.onboarded })
              msg('Progress reset.')
            }
          }}
        >
          <RotateCcw />
          Reset progress
        </button>
      </div>
      <div role="status">{status}</div>
    </section>
  )
}
