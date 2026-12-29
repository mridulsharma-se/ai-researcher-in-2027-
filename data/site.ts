const deployment =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : 'http://localhost:3000')
const creator = (process.env.NEXT_PUBLIC_CREATOR || 'Senpaisaysbye').replace(/^@/, '')
if (!/^[a-z0-9_]{1,15}$/i.test(creator)) throw Error('Invalid NEXT_PUBLIC_CREATOR')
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
  cover: '/cover.webp',
  preview: '/social.jpg',
  thumb: '/thumbnail.webp',
  guide: '/paperlab-2027.pdf',
  github: 'https://github.com/mridulsharma-se/ai-researcher-in-2027-',
}
