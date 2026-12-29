'use client'
import { useState } from 'react'
import { Copy, Download, Printer } from 'lucide-react'
import { download } from './progress'
export function TemplateActions({ title, body }: { title: string; body: string }) {
  const [label, set] = useState('')
  return (
    <>
      <div className="actions">
        <button
          className="btn small"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(body)
              set('Copied to clipboard.')
            } catch {
              set('Clipboard unavailable. Select the template text or download it below.')
            }
          }}
        >
          <Copy />
          Copy
        </button>
        <button
          className="btn small"
          onClick={() => download(title.toLowerCase().replace(/ /g, '-') + '.md', body)}
        >
          <Download />
          Download .md
        </button>
      </div>
      <span role="status">{label}</span>
    </>
  )
}
export function Print() {
  return (
    <button className="btn" onClick={() => window.print()}>
      <Printer />
      Print or save as PDF
    </button>
  )
}
