'use client'

import Image from 'next/image'
import { useState } from 'react'
import { site } from '@/data/site'

export function FollowGate() {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('Follow on X to unlock the complete research guide.')

  function startFollow() {
    if (busy) return
    const popup = window.open(
      'https://x.com/intent/follow?screen_name=' + encodeURIComponent(site.creator),
      'paperlab-follow',
      'popup=yes,width=560,height=720',
    )
    if (!popup) {
      setMessage('Allow pop-ups for this site, then click Follow again.')
      return
    }
    setBusy(true)
    setMessage('Follow the account in the X window. Return here when you’re done.')
    let left = false
    let done = false
    const finish = async () => {
      if (done) return
      done = true
      window.clearInterval(timer)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVisible)
      setMessage('Unlocking PaperLab…')
      const response = await fetch('/follow-complete', { method: 'POST', credentials: 'same-origin' })
      if (response.ok) window.location.reload()
      else {
        setBusy(false)
        setMessage('Could not unlock the guide. Please click Follow and try again.')
      }
    }
    const onBlur = () => { left = true }
    const onFocus = () => {
      if (left && document.hasFocus()) window.setTimeout(() => {
        if (document.hasFocus() && document.visibilityState === 'visible') void finish()
      }, 450)
    }
    const onVisible = () => {
      if (left && document.visibilityState === 'visible') void finish()
    }
    window.addEventListener('blur', onBlur)
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVisible)
    const timer = window.setInterval(() => {
      if (popup.closed) void finish()
    }, 350)
  }

  return (
    <div className="fixed inset-0 z-[99999] grid place-items-center overflow-y-auto bg-[#171713]/65 px-4 py-8 backdrop-blur-[7px]" role="dialog" aria-modal="true" aria-labelledby="follow-title">
      <div className="relative w-full max-w-[430px] rounded-xl border border-[#29271f] bg-[#fffdf6] px-7 py-9 text-center text-[#211f1a] shadow-[0_24px_90px_rgba(0,0,0,.3)] sm:px-10">
        <div className="mx-auto mb-5 h-[86px] w-[86px] overflow-hidden rounded-full border-2 border-[#211f1a] shadow-[3px_3px_0_#211f1a]">
          <Image src="/avatar.jpg" alt="Your profile picture" width={86} height={86} className="h-full w-full object-cover" priority />
        </div>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[.18em] text-[#82765f]">PaperLab · 2027 Research Guide</p>
        <h2 id="follow-title" className="font-serif text-3xl font-semibold tracking-tight sm:text-[38px]">One quick follow.</h2>
        <p className="mx-auto mt-4 max-w-[31ch] text-sm leading-6 text-[#625f56]">{message}</p>
        <button type="button" onClick={startFollow} disabled={busy} className="mt-7 flex min-h-12 w-full items-center justify-center rounded-md border border-[#211f1a] bg-[#211f1a] px-5 py-3 text-sm font-semibold text-[#fffdf6] shadow-[2px_3px_0_#211f1a] transition hover:-translate-y-0.5 hover:shadow-[3px_4px_0_#211f1a] disabled:cursor-wait disabled:opacity-70">
          {busy ? 'Waiting for X…' : 'Follow @' + site.creator + ' on X ↗'}
        </button>
        <p className="mt-5 text-[11px] text-[#827e73]">The full website unlocks after you return from X.</p>
      </div>
    </div>
  )
}
