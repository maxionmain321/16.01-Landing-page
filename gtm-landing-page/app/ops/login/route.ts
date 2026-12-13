import { safeNext } from '@/lib/ops-auth'

export const dynamic = 'force-dynamic'

export function GET(req: Request) {
  const next = safeNext(new URL(req.url).searchParams.get('next'))
  const clientId = process.env.OPS_GOOGLE_CLIENT_ID ?? ''
  const cfg = JSON.stringify({ clientId, next }).replace(/</g, '\\u003c')
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Maxionlabs ops</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:16px system-ui;display:grid;place-items:center;min-height:100vh;margin:0}main{text-align:center}#e{color:#b00;min-height:1.5em}</style></head>
<body><main><h1>Maxionlabs ops</h1><div id="g"></div><p id="e"></p></main>
<script src="https://accounts.google.com/gsi/client" async defer></script>
<script>const C=${cfg};window.onload=()=>{const t=setInterval(()=>{if(!window.google)return;clearInterval(t);
google.accounts.id.initialize({client_id:C.clientId,callback:async r=>{const x=await fetch('/ops/auth',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({credential:r.credential})});
if(x.ok)location.href=C.next;else document.getElementById('e').textContent='Not allowed.'}});
google.accounts.id.renderButton(document.getElementById('g'),{theme:'outline',size:'large'})},100)}</script></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' } })
}
