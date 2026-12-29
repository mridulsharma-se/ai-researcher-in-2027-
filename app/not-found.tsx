import Link from 'next/link'
export default function Missing() {
  return (
    <div className="page wrap">
      <p className="eyebrow rule">404</p>
      <h1>Page not found</h1>
      <div className="actions">
        <Link className="btn primary" href="/roadmap">
          Browse the roadmap
        </Link>
      </div>
    </div>
  )
}
