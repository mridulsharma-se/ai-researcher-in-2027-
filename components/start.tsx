'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, ArrowRight, ArrowLeft } from 'lucide-react'
import { site, validPost } from '@/data/site'
import { useResume, update } from './progress'
import { Dialog } from './shell'

function Countdown() {
  const [left, set] = useState(0)
  useEffect(() => {
    if (!site.eventName || !site.eventDate) return
    const end = Date.parse(site.eventDate)
    if (!(end > Date.now())) return
    const tick = () => {
      const delta = end - Date.now()
      set(Math.ceil(delta / 1000))
      if (delta <= 0) clearInterval(timer)
    }
    const timer = setInterval(tick, 1000)
    tick()
    return () => clearInterval(timer)
  }, [])
  return left > 0 ? (
    <p className="mono">
      {site.eventName} in {Math.floor(left / 86400)}d {Math.floor(left / 3600) % 24}h{' '}
      {Math.floor(left / 60) % 60}m {left % 60}s
    </p>
  ) : null
}
export function Start() {
  const [step, set] = useState(0)
  const [post, change] = useState('')
  const [error, warn] = useState(false)
  const { p, path } = useResume()
  const router = useRouter()
  const finish = () => {
    update({ onboarded: true })
    set(0)
    router.push('/roadmap')
  }
  if (p.onboarded || p.recent.length)
    return (
      <Link href={p.recent.length ? path : '/roadmap'} className="btn primary">
        Continue Learning <ArrowUpRight />
      </Link>
    )
  return (
    <>
      <button className="btn primary" onClick={() => set(1)}>
        Start Learning <ArrowUpRight />
      </button>
      {step > 0 && (
        <Dialog label="Start learning" close={() => set(0)}>
          <div className="eyebrow">Step {step} of 2 · Optional</div>
          <div className="steps">
            <i />
            <i className={step === 2 ? 'active' : ''} />
          </div>
          <Countdown />
          {step === 1 ? (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault()
                const url = post.trim()
                if (url && !validPost(url)) {
                  warn(true)
                  return
                }
                update({ post: url })
                set(2)
              }}
            >
              <h2>Save the X post</h2>
              <p>
                Found this guide on X? Save the post with your roadmap so you can find the discussion
                later. The link stays in this browser.
              </p>
              {site.announcement && (
                <a className="inline-link" href={site.announcement} target="_blank" rel="noreferrer">
                  Open announcement ↗
                </a>
              )}
              <label htmlFor="post">X post URL (optional)</label>
              <input
                className="field"
                type="url"
                inputMode="url"
                id="post"
                value={post}
                placeholder="https://x.com/name/status/…"
                onChange={(e) => {
                  change(e.target.value)
                  warn(false)
                }}
                aria-invalid={error}
                aria-describedby={error ? 'invalid' : undefined}
              />
              {error && (
                <p role="alert" id="invalid">
                  Use a post link like https://x.com/name/status/123 or leave this blank. Twitter.com
                  links work too.
                </p>
              )}
              <button className="btn primary">
                Continue <ArrowRight />
              </button>
              <button
                type="button"
                className="plain"
                onClick={() => {
                  warn(false)
                  set(2)
                }}
              >
                Skip this step
              </button>
            </form>
          ) : (
            <>
              <h2>Follow the creator</h2>
              <div className="byline">
                <Image src={site.avatar} width={54} height={54} alt="" unoptimized />
                <strong>@{site.creator}</strong>
              </div>
              <p>
                Follow along for updates, or go straight to the roadmap. All chapters are open either
                way.
              </p>
              <a href={site.profile} target="_blank" rel="noreferrer" className="btn">
                Follow on X <ArrowUpRight />
              </a>
              <button className="btn primary" onClick={finish}>
                Continue to Roadmap <ArrowRight />
              </button>
              <div className="flex justify-between">
                <button className="plain" onClick={() => set(1)}>
                  <ArrowLeft /> Back
                </button>
                <button className="plain" onClick={finish}>
                  Skip
                </button>
              </div>
            </>
          )}
        </Dialog>
      )}
    </>
  )
}
