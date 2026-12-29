const styles = `<style>
*{box-sizing:border-box}body{--ink:#211f1a;--yellow:#ffca70;--grid:rgba(70,65,40,.066);margin:0;min-height:100vh;min-height:100svh;padding:42px 20px;display:grid;place-items:center;background-color:#f6f3e9;background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:32px 32px;text-align:center;font:16px/1.5 system-ui,sans-serif;color:var(--ink)}
main{position:relative;width:min(100%,460px);padding:40px clamp(18px,6vw,48px) 44px;border:1.7px solid;border-radius:5px 8px 4px 7px;background:#fffdf6;box-shadow:4px 5px 0 var(--ink)}main:before{content:"";position:absolute;width:118px;height:29px;left:50%;top:-14px;transform:translateX(-50%) rotate(-4deg);background:#dfd7bfcc}
header{display:flex;align-items:center;justify-content:center;gap:8px;font:bold 24px Georgia,serif;letter-spacing:-1.2px}.portrait{width:84px;margin:29px auto 20px}.portrait img{display:block;width:84px;height:84px;object-fit:cover;border-radius:50%;border:2px solid;box-shadow:2px 2px var(--ink)}
h1{font:bold clamp(28px,7.7vw,41px)/1.15 Georgia,serif;letter-spacing:-.05em;margin:0}em{color:#b46b17;font-style:normal}p{color:#5f5d55;font-size:15px;margin:18px auto 22px;max-width:34ch}
a{font:650 15px/1.3 system-ui,sans-serif;color:#fffdf6;min-height:50px;width:100%;padding:12px 8px;border:1.6px solid var(--ink);background:var(--ink);display:flex;gap:10px;align-items:center;justify-content:center;box-shadow:2px 3px 0 var(--ink);border-radius:6px;text-decoration:none;cursor:pointer}
a:hover{transform:translate(-1px,-1px);box-shadow:3px 4px 0 var(--ink)}a[aria-disabled="true"]{opacity:.7;pointer-events:none}:focus-visible{outline:3px solid #3859d4;outline-offset:4px}.note{font-size:12px;line-height:1.45;margin:16px auto 0;color:#777267}
@media(max-width:420px){main{padding-block:33px}}
</style>`

function documentPage(body: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PaperLab unlock</title><meta name="robots" content="noindex"><link rel="icon" href="/icon.svg" type="image/svg+xml">${styles}</head><body><main><header><img src="/icon.svg" width="27" height="27" alt="">PaperLab</header><div class="portrait"><img src="/avatar.png" width="84" height="84" alt="Your profile picture"></div>${body}</main></body></html>`
}

export function followPage(creator: string, _next: string) {
  return documentPage(
    `<h1>Follow <em>@${creator}</em></h1><p>Follow my X account to unlock PaperLab and continue straight to the guide.</p><a class="follow" href="https://x.com/intent/follow?screen_name=${creator}" onclick="return startFollow(event,this)">Follow @${creator} on X ↗</a><form id="follow-form" action="/follow-complete" method="post"><input type="hidden" name="next" value="/"></form><p class="note" id="follow-note" aria-live="polite">A follow confirmation will open. Return here after following to continue.</p><script>
function startFollow(event, link) {
  event.preventDefault();
  const note = document.getElementById('follow-note');
  let hasLeftPage = false;
  let finished = false;
  let timer;
  function finish() {
    if (finished) return;
    finished = true;
    if (timer) window.clearInterval(timer);
    window.removeEventListener('blur', onBlur);
    window.removeEventListener('focus', onFocus);
    document.removeEventListener('visibilitychange', onVisibility);
    note.textContent = 'Taking you to PaperLab…';
    document.getElementById('follow-form').requestSubmit();
  }
  function onBlur() { hasLeftPage = true; }
  function onFocus() {
    if (hasLeftPage && document.hasFocus()) {
      window.setTimeout(function () {
        if (document.hasFocus() && document.visibilityState === 'visible') finish();
      }, 350);
    }
  }
  function onVisibility() {
    if (hasLeftPage && document.visibilityState === 'visible') finish();
  }
  window.addEventListener('blur', onBlur);
  window.addEventListener('focus', onFocus);
  document.addEventListener('visibilitychange', onVisibility);
  const popup = window.open(link.href, 'paperlab-x-follow', 'popup=yes,width=560,height=700');
  if (!popup) {
    window.removeEventListener('blur', onBlur);
    window.removeEventListener('focus', onFocus);
    document.removeEventListener('visibilitychange', onVisibility);
    note.textContent = 'Please allow pop-ups for this site, then click Follow again.';
    return false;
  }
  link.setAttribute('aria-disabled', 'true');
  note.textContent = 'Confirm the follow in the X window. You’ll be redirected to the homepage when you return here.';
  timer = window.setInterval(function () {
    if (popup.closed) finish();
  }, 300);
  return false;
}
</script>`,
  )
}
