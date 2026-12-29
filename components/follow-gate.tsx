'use client'

import Image from 'next/image'
import { useState } from 'react'
import { site } from '@/data/site'

export function FollowGate() {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('Follow on X to unlock the complete research guide.')

  async function startFollow() {
    if (busy) return
    // Open X directly inside the click gesture so the browser does not block the popup.
    window.open(
      'https://x.com/intent/follow?screen_name=' + encodeURIComponent(site.creator),
      '_blank',
      'noopener,noreferrer',
    )
    setBusy(true)
    setMessage('Unlocking PaperLab…')
    try {
      const response = await fetch('/follow-complete', {
        method: 'POST',
        credentials: 'same-origin',
      })
      if (!response.ok) throw new Error('Unlock request failed')
      // The endpoint sets the access cookie. Reload the current page to remove the gate.
      window.location.reload()
    } catch {
      setBusy(false)
      setMessage('Could not unlock PaperLab. Please try clicking Follow again.')
    }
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
          {busy ? 'Unlocking…' : 'Follow @' + site.creator + ' on X ↗'}
        </button>
        <p className="mt-5 text-[11px] text-[#827e73]">Click Follow to open X and unlock the full website.</p>
      </div>
    </div>
  )
}
