'use client'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useResume } from './progress'

export function Start() {
  const { p, path } = useResume()
  const resume = p.recent.length > 0
  return (
    <Link href={resume ? path : '/roadmap'} className="btn primary">
      {resume ? 'Continue Learning' : 'Start Learning'} <ArrowUpRight />
    </Link>
  )
}
