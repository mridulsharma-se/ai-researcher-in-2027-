import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { Header, Footer } from '@/components/shell'
import { FollowGate } from '@/components/follow-gate'
import { site } from '@/data/site'
import { accessCookie, verifyCookie } from '@/lib/session.mjs'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import '@fontsource/caveat/latin-500.css'
import './globals.css'
export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: { default: site.title + ' | ' + site.name, template: '%s | ' + site.name },
  description: site.description,
}
export default async function Layout({ children }: { children: React.ReactNode }) {
  const jar = await cookies()
  const secret = process.env.AUTH_SECRET
  const authorized = !!(secret && secret.length >= 32 &&
    await verifyCookie(jar.get(accessCookie)?.value, secret, site.creator, accessCookie))
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'try{if(JSON.parse(localStorage.getItem("' + site.id + ':v1")||"{}").dark)document.documentElement.dataset.theme="dark"}catch{}' }} />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {!authorized && <FollowGate />}
      </body>
    </html>
  )
}
