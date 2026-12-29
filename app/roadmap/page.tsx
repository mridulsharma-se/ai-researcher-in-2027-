import { Dashboard } from '@/components/roadmap'
import { meta } from '@/data/meta'
export const metadata = meta(
  '/roadmap',
  'Research roadmap',
  'Track your progress through twelve AI research papers and experiments, from optimization to preference learning.',
)
export default function Roadmap() {
  return <Dashboard />
}
