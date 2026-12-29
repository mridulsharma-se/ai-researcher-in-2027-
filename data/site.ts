const deployment =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : 'http://localhost:3000')
const creator = (process.env.NEXT_PUBLIC_CREATOR || 'Senpaisaysbye').replace(/^@/, '')
export function validPost(value: string) {
  try {
    const url = new URL(value)
    return (
      /^https?:$/.test(url.protocol) &&
      !url.username &&
      !url.password &&
      !url.port &&
      /^(?:(?:www|mobile|m)\.)?(?:x|twitter)\.com$/i.test(url.hostname) &&
      /^\/(?:[a-z\d_]{1,15}|i\/web)\/status\/[1-9]\d{0,19}(?:\/(?:photo|video)\/\d+)?\/?$/i.test(
        url.pathname,
      )
    )
  } catch {
    return false
  }
}
const post = process.env.NEXT_PUBLIC_ANNOUNCEMENT || ''
export const site = {
  name: 'PaperLab',
  title: 'AI Research From Zero',
  year: 2027,
  id: 'ai-research-2027',
  tagline: 'From reading papers to building research.',
  description:
    '12 research papers. 12 hands-on projects. A structured path from understanding AI to conducting your own experiments.',
  origin: new URL(deployment).origin,
  creator,
  profile: 'https://x.com/' + creator,
  avatar: '/creator.svg',
  announcement: validPost(post) ? post : '',
  eventName: process.env.NEXT_PUBLIC_EVENT_NAME,
  eventDate: process.env.NEXT_PUBLIC_EVENT_DATE,
  cover: '/cover.webp',
  preview: '/social.jpg',
  thumb: '/thumbnail.webp',
  guide: '/paperlab-2027.pdf',
  github: 'https://github.com/mridulsharma-se/ai-researcher-in-2027-',
}
