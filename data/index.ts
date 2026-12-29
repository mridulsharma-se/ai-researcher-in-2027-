import { projects } from './projects'
import papers from './papers.json'
import extras from './resources.json'
import { foundations } from './foundations'
export { foundations }
export const chapters = papers.map((p, i) => ({
  ...projects[i],
  ...p,
  title: projects[i].title,
  paper: p.title,
  num: i + 1,
}))
export type Chapter = (typeof chapters)[number]
export const stageList = [
  { id: 'foundations', title: 'Foundations', month: 'Start', short: 'Foundations' },
  ...chapters,
]
export const stagePath = (id: string) => '/roadmap/' + id
export const number = (i: number) => String(i).padStart(2, '0')
export const tasksFor = (c: Chapter) => [
  { id: c.id, label: 'Read the paper and summarize its central claim' },
  { id: c.id + '-check', label: c.check },
  { id: c.id + '-project', label: 'Complete the project and save the deliverables' },
  { id: c.id + '-report', label: 'Report the metrics, one failure and a limitation' },
]
export const foundationKey = (id: string, n: number) => id + '-lesson-' + n
export const taskMap: Record<string, string[]> = Object.fromEntries([
  ['foundations', foundations.flatMap((f) => f.lessons.map((_, i) => foundationKey(f.id, i)))],
  ...chapters.map((c) => [c.id, tasksFor(c).map((t) => t.id)]),
])
export const core = chapters.flatMap((c) => taskMap[c.id])
export const sources = [
  ...chapters.map((c, i) => ({
    id: c.id,
    title: c.paper,
    url: c.url,
    provider: c.authors,
    topic: c.id,
    level: i < 4 ? 'Intermediate' : 'Advanced',
    type: 'Research paper',
    why: c.why,
    access: 'Free',
  })),
  ...extras,
]
export type Source = (typeof sources)[number]
export const topics = [...foundations, ...chapters].map(({ id, title }) => ({ id, title }))
export const topicName = (id: string) => topics.find((t) => t.id === id)?.title || ''
export const topicLink = (id: string) =>
  foundations.some((f) => f.id === id) ? stagePath('foundations') + '#' + id : stagePath(id)
export const forStage = (id: string) => sources.filter((s) => s.topic === id)
export const progress = (done: string[], keys: string[]) =>
  Math.round((keys.filter((k) => done.includes(k)).length * 100) / keys.length)
