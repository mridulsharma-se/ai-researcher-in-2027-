import { notFound } from 'next/navigation'
import { stageList, chapters, stagePath } from '@/data'
import { meta } from '@/data/meta'
import { Foundations, Lesson } from '@/components/chapter'
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return stageList.map((s) => ({ slug: s.id }))
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const c = chapters.find((s) => s.id === slug)
  if (slug === 'foundations')
    return meta(
      stagePath(slug),
      'Research foundations',
      'Practical exercises in Python, mathematics, machine learning and reading research papers.',
    )
  if (!c) notFound()
  return meta(stagePath(slug), c.month + ' · ' + c.title, c.overview)
}
export default async function Page({ params }: Props) {
  const { slug } = await params
  if (slug === 'foundations') return <Foundations />
  const c = chapters.find((s) => s.id === slug)
  if (!c) notFound()
  return <Lesson c={c} />
}
