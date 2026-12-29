'use client'
import Link from 'next/link'
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="page wrap">
      <h1>This page couldn’t load.</h1>
      <div className="actions">
        <button className="btn primary" onClick={reset}>
          Try again
        </button>
        <Link href="/" className="btn">
          Go home
        </Link>
      </div>
    </section>
  )
}
