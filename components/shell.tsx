'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Layers,
  Map as MapIcon,
  LibraryBig,
  Wrench,
  BookOpen,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react'
import { site } from '@/data/site'
import { chapters, sources, foundations, stagePath, topicLink } from '@/data'
import { toolkit } from '@/data/toolkit'
import { useProfile, update, StoreStatus, visit, useResume } from './progress'

export function Dialog({
  label,
  close,
  children,
}: {
  label: string
  close: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = old
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="modal-body">
        <button className="close square" aria-label="Close" onClick={close}>
          <X size={19} />
        </button>
        {children}
      </div>
    </dialog>
  )
}
const links = [
  { url: '/roadmap', label: 'Roadmap', icon: MapIcon },
  { url: '/resources', label: 'Resources', icon: LibraryBig },
  { url: '/toolkit', label: 'Toolkit', icon: Wrench },
  { url: '/book', label: 'Guidebook', icon: BookOpen },
]
const results: Array<{ title: string; desc: string; kind: string; href: string; id?: string }> = [
  ...chapters.map((c) => ({
    title: c.title,
    desc: c.month + ' ' + c.short + ' ' + c.project,
    href: stagePath(c.id),
    kind: c.month,
  })),
  ...foundations.map((f) => ({
    title: f.title,
    desc: f.lessons.flat().join(' '),
    href: topicLink(f.id),
    kind: 'Foundation',
  })),
  ...toolkit.map((t, i) => ({
    title: t.title,
    desc: t.intro,
    href: '/toolkit#template-' + i,
    kind: 'Template',
  })),
  ...sources.map((s) => ({
    title: s.title,
    desc: s.provider + ' ' + s.why,
    href: s.url,
    kind: s.type,
    id: s.id,
  })),
]
function SearchBox({ close }: { close: () => void }) {
  const [q, set] = useState('')
  const hit = results.filter((r) =>
    (r.title + ' ' + r.desc + ' ' + r.kind).toLowerCase().includes(q.trim().toLowerCase()),
  )
  const field = useRef<HTMLInputElement>(null)
  useEffect(() => {
    requestAnimationFrame(() => field.current?.focus())
  }, [])
  return (
    <>
      <h2>Search {site.name}</h2>
      <input
        type="search"
        className="field"
        aria-label="Search the site"
        ref={field}
        value={q}
        placeholder="Try “Adam” or “experiment plan”"
        onChange={(e) => set(e.target.value)}
      />
      <div className="hits">
        {hit.length ? (
          hit.map((r) => (
            <Link
              className="hit"
              href={r.href}
              key={r.href}
              target={r.id ? '_blank' : undefined}
              rel="noreferrer"
              onClick={() => {
                if (r.id) visit('viewed', r.id)
                close()
              }}
            >
              <span>
                <small>{r.kind}</small>
                {r.title}
              </span>
              {r.id ? <ArrowUpRight /> : <ArrowRight />}
            </Link>
          ))
        ) : (
          <p>No matches. Try a paper title, month or author.</p>
        )}
      </div>
    </>
  )
}
function Navigation({ close }: { close?: () => void }) {
  const path = usePathname()
  return (
    <nav aria-label={close ? 'Mobile navigation' : 'Main navigation'}>
      {links.map(({ url, label, icon: Icon }) => (
        <Link
          key={url}
          onClick={close}
          href={url}
          aria-current={path.startsWith(url) ? 'page' : undefined}
        >
          <Icon size={17} />
          {label}
        </Link>
      ))}
    </nav>
  )
}
export function Logo() {
  return (
    <Link href="/" className="logo">
      <span>
        <Layers size={25} />
      </span>
      {site.name}
      <i>.</i>
    </Link>
  )
}
export function Header() {
  const [modal, set] = useState('')
  const { dark } = useProfile()
  const { pct } = useResume()
  const path = usePathname()
  const close = () => set('')
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (!document.querySelector('dialog[open]')) set('search')
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <div className="bar">
          <Logo />
          <Navigation />
          <div className="nav-actions">
            <button className="searchbtn" aria-label="Open search" onClick={() => set('search')}>
              <Search />
              <span>Search</span>
              <kbd>⌘ K</kbd>
            </button>
            <button
              className="theme"
              aria-label={'Switch to ' + (dark ? 'light' : 'dark') + ' mode'}
              onClick={() => update({ dark: !dark })}
            >
              {dark ? <Sun /> : <Moon />}
              <span>{dark ? 'Light' : 'Dark'}</span>
            </button>
            <button className="burger" aria-label="Open menu" onClick={() => set('menu')}>
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <StoreStatus />
      {modal && (
        <Dialog key={path} label={modal === 'search' ? 'Search' : 'Menu'} close={close}>
          {modal === 'search' ? (
            <SearchBox close={close} />
          ) : (
            <>
              <h2>Explore</h2>
              <Navigation close={close} />
              <Link href="/about" className="hit" onClick={close}>
                About {site.name}
                <ArrowRight />
              </Link>
              <Link href="/roadmap" className="hit" onClick={close}>
                Your progress · {pct}%<ArrowRight />
              </Link>
            </>
          )}
        </Dialog>
      )}
    </>
  )
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo />
        <span>
          Curated by{' '}
          <a href={site.profile} target="_blank" rel="noreferrer">
            @{site.creator}
          </a>
        </span>
        <Link href="/about">About</Link>
        <a href={site.github}>GitHub ↗</a>
      </div>
    </footer>
  )
}
