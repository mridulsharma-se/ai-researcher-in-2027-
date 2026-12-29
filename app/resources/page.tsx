import { Library } from '@/components/library'
import { meta } from '@/data/meta'
import { sources } from '@/data'
export const metadata = meta(
  '/resources',
  'Resource library',
  'Browse free research papers, courses, tutorials, books and code by topic and difficulty.',
)
export default function Resources() {
  return (
    <div className="wrap page">
      <div className="eyebrow rule">Reference desk</div>
      <h1>Resource library</h1>
      <p className="lead">
        {sources.length} free resources, organized by chapter. Bookmark a link for later or check it off
        when you finish reading.
      </p>
      <Library />
    </div>
  )
}
