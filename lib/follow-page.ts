const messages: Record<string, string> = {
  invalid:
    'Please paste a valid link to an X post, such as https://x.com/Senpaisaysbye/status/123456789.',
  expired: 'That unlock attempt expired. Please try again.',
  setup: 'The site owner needs to configure the access-signing secret before unlocking can work.',
}

const styles = `<style>
*{box-sizing:border-box}body{--ink:#211f1a;--yellow:#ffca70;--grid:rgba(70,65,40,.066);margin:0;min-height:100vh;min-height:100svh;padding:42px 20px;display:grid;place-items:center;background-color:#f6f3e9;background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:32px 32px;text-align:center;font:16px/1.5 system-ui,sans-serif;color:var(--ink)}
main{position:relative;width:min(100%,460px);padding:40px clamp(18px,6vw,48px) 44px;border:1.7px solid;border-radius:5px 8px 4px 7px;background:#fffdf6;box-shadow:4px 5px 0 var(--ink)}main:before{content:"";position:absolute;width:118px;height:29px;left:50%;top:-14px;transform:translateX(-50%) rotate(-4deg);background:#dfd7bfcc}
header{display:flex;align-items:center;justify-content:center;gap:8px;font:bold 24px Georgia,serif;letter-spacing:-1.2px}.portrait{width:84px;margin:29px auto 20px}.portrait img{display:block;border-radius:50%;border:2px solid;box-shadow:2px 2px var(--ink)}
h1{font:bold clamp(28px,7.7vw,41px)/1.15 Georgia,serif;letter-spacing:-.05em;margin:0}em{color:#b46b17;font-style:normal}p{color:#5f5d55;font-size:15px;margin:18px auto 22px;max-width:34ch}strong{color:var(--ink)}
a,button{font:650 15px/1.3 system-ui,sans-serif;color:var(--ink);min-height:50px;width:100%;padding:12px 8px;border:1.6px solid var(--ink);background:var(--yellow);display:flex;gap:10px;align-items:center;justify-content:center;box-shadow:2px 3px 0 var(--ink);border-radius:6px;text-decoration:none;cursor:pointer}a.follow{background:var(--ink);color:#fffdf6;margin-bottom:15px}
label{display:block;text-align:left;font-size:13px;font-weight:650;margin:0 0 7px}input{width:100%;height:48px;border:1.5px solid #777267;border-radius:5px;background:#fff;padding:0 12px;font:14px system-ui,sans-serif;margin-bottom:12px}
button:hover,a:hover{transform:translate(-1px,-1px);box-shadow:3px 4px 0 var(--ink)}:focus-visible{outline:3px solid #3859d4;outline-offset:4px}[role=alert]{color:#903819;margin:20px auto 0;font-size:14px}.note{font-size:12px;line-height:1.45;margin:16px auto 0;color:#777267}
@media(max-width:420px){main{padding-block:33px}}
</style>`

function documentPage(body: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PaperLab unlock</title><meta name="robots" content="noindex"><link rel="icon" href="/icon.svg" type="image/svg+xml">${styles}</head><body><main><header><img src="/icon.svg" width="27" height="27" alt="">PaperLab</header><div class="portrait"><img src="/creator.svg" width="84" height="84" alt=""></div>${body}</main></body></html>`
}

export function followPage(creator: string, next: string) {
  const proceed = '/post-link?next=' + encodeURIComponent(next)
  return documentPage(
    `<h1>Follow <em>@${creator}</em></h1><p>Follow my X account to continue to PaperLab.</p><a class="follow" href="https://x.com/intent/follow?screen_name=${creator}" target="_blank" rel="noopener noreferrer">Follow @${creator} on X ↗</a><a href="${proceed}">Continue →</a>`,
  )
}

export function postPage(creator: string, next: string, error: string | null) {
  const warning = error && Object.hasOwn(messages, error) ? messages[error] : ''
  return documentPage(
    `<h1>Almost <em>there.</em></h1><form action="/unlock" method="post"><input type="hidden" name="next" value="${next}"><label for="post-url">Paste the link to the @${creator} post you came from.</label><input id="post-url" name="post_url" type="url" inputmode="url" autocomplete="url" placeholder="https://x.com/${creator}/status/..." required maxlength="500"><button type="submit">Unlock PaperLab →</button></form><p class="note">Follows can’t be verified automatically — honor system.</p>${warning ? '<p role="alert">' + warning + '</p>' : ''}`,
  )
}
