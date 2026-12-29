// Render without the course layout, navigation, scripts or prefetches.
const messages: Record<string, string> = {
  missing: 'We couldn’t find your follow. Check which X account you used, then try again.',
  canceled: 'X verification was canceled. Try again when you’re ready.',
  expired: 'Your check expired. Start a new check below.',
  unavailable: 'X verification is temporarily unavailable. Please try again later.',
  setup: 'The site owner still needs to connect X before verification can work.',
}

export function followPage(creator: string, next: string, error: string | null) {
  const warning = error && Object.hasOwn(messages, error) ? messages[error] : ''
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Follow to continue | PaperLab</title>
<meta name="robots" content="noindex">
<meta property="og:title" content="PaperLab · AI Research From Zero in 2027">
<meta property="og:image" content="/social.jpg">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<style>
* { box-sizing: border-box }
body {
  --ink: #211f1a; --yellow: #ffca70; --grid: rgba(70,65,40,.066);
  margin: 0; min-height: 100vh; min-height: 100svh; padding: 42px 20px;
  display: grid; place-items: center; background-color: #f6f3e9;
  background-image: linear-gradient(var(--grid) 1px,transparent 1px),
    linear-gradient(90deg,var(--grid) 1px,transparent 1px);
  background-size: 32px 32px; text-align: center;
  font: 16px/1.5 system-ui, sans-serif; color: var(--ink);
}
main {
  position: relative; width: min(100%, 460px); padding: 40px clamp(18px,6vw,48px) 44px;
  border: 1.7px solid; border-radius: 5px 8px 4px 7px; background: #fffdf6;
  box-shadow: 4px 5px 0 var(--ink);
}
main::before {
  content: ""; position: absolute; width: 118px; height: 29px; left: 50%; top: -14px;
  transform: translateX(-50%) rotate(-4deg); background: #dfd7bfcc;
  clip-path: polygon(0 0,100% 0,98% 18%,100% 35%,99% 55%,100% 80%,98% 100%,0 100%,2% 85%,0 64%,2% 47%,0 22%,2% 12%);
}
header { display: flex; align-items: center; justify-content: center; gap: 8px;
  font: bold 24px Georgia,serif; letter-spacing: -1.2px; }
.portrait { width: 84px; margin: 29px auto 20px; position: relative }
.portrait img { display: block; border-radius: 50%; border: 2px solid; box-shadow: 2px 2px var(--ink) }
.spark { position: absolute; top: -9px; right: -29px; }
h1 { font: bold clamp(28px,7.7vw,41px)/1.15 Georgia,serif; letter-spacing: -.05em; margin: 0; text-wrap: balance }
em { position: relative; white-space: nowrap; isolation: isolate }
em svg { position: absolute; width: 105%; height: 12px; left: -1%; bottom: -2px; z-index: -1 }
p { color: #5f5d55; font-size: 15px; margin: 18px auto 26px; max-width: 32ch; text-wrap: pretty }
strong { color: var(--ink); white-space: nowrap }
a,button { font: 650 15px/1.3 system-ui,sans-serif; color: var(--ink);
  min-height: 50px; width: 100%; padding: 12px 8px; border: 1.6px solid var(--ink);
  background: var(--yellow); display: flex; gap: 10px; align-items: center; justify-content: center;
  box-shadow: 2px 3px 0 var(--ink); border-radius: 6px; text-decoration: none; cursor: pointer; }
a { background: var(--ink); color: #fffdf6; margin-bottom: 15px }
:is(a,button):hover { transform: translate(-1px,-1px); box-shadow: 3px 4px 0 var(--ink) }
:is(a,button):active { transform: translate(2px,3px); box-shadow: none }
:focus-visible { outline: 3px solid #3859d4; outline-offset: 5px }
[role=alert] { color: #903819; margin: 24px auto 0; font-size: 14px }
@media(max-width: 420px) { main { padding-block: 33px } }
</style></head>
<body><main>
<header><img src="/icon.svg" width="27" height="27" alt="">PaperLab</header>
<div class="portrait">
<img src="/creator.svg" width="84" height="84" alt="">
<svg class="spark" width="36" height="32" viewBox="0 0 36 32" aria-hidden="true">
<path d="M4 16 9 3M12 20 26 8M16 28 32 25" fill="none" stroke="#211f1a" stroke-width="2.8" stroke-linecap="round"/>
</svg></div>
<h1>Follow to <em>continue<svg viewBox="0 0 160 12" preserveAspectRatio="none" aria-hidden="true">
<path d="M2 9Q69 0 155 5L157 8Q74 6 4 12Z" fill="#ffbb45"/></svg></em></h1>
<p>Follow <strong>@${creator}</strong> on X, then verify your follow to open the guide.</p>
<a href="https://x.com/intent/follow?screen_name=${creator}" target="_blank" rel="noopener noreferrer">
<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
<path d="M18.9 2H22l-7.4 8.5L23.3 22h-6.8l-5.3-7L5 22H1.8l7.9-9L1.3 2h7l4.8 6.4L18.9 2Zm-1.2 18h1.9L7.2 3.9H5.1Z"/></svg>
Follow on X
<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg>
</a>
<form action="/auth/x?next=${encodeURIComponent(next)}" method="post">
<button type="submit">Check follow
<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg>
</button></form>
${warning ? '<p role="alert">' + warning + '</p>' : ''}
</main></body></html>`
}
