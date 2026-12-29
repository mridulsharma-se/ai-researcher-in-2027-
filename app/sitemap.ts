export const dynamic = 'force-static'
import { site } from '@/data/site'
import { stageList, stagePath } from '@/data'
export default function sitemap() {
  return [
    '/',
    '/roadmap',
    '/resources',
    '/book',
    '/guide',
    '/toolkit',
    '/about',
    ...stageList.map((s) => stagePath(s.id)),
  ].map((path) => ({ url: site.origin + path }))
}
