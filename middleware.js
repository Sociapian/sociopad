const COOKIE_NAME = 'sociopad_auth';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    cookies[k] = decodeURIComponent(v);
  }
  return cookies;
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function signValue(value, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(value));
  const bytes = new Uint8Array(sig);
  let hex = '';
  for (const b of bytes) hex += b.toString(16).padStart(2, '0');
  return hex;
}

async function verifyToken(token, secret) {
  if (!token || !token.includes('.')) return false;
  const [expStr, sig] = token.split('.');
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expected = await signValue(expStr, secret);
  return timingSafeEqual(sig, expected);
}

function loginPageHtml(errorMessage = '') {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow, noarchive" />
    <title>SocioPlayPad — Access Protected</title>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        font-family: system-ui, -apple-system, sans-serif;
        background: linear-gradient(180deg, #27272a 0%, #111115 50%, #000000 100%);
        color: #ffffff;
      }
      .card {
        width: 100%;
        max-width: 400px;
        background: linear-gradient(180deg, #18181b 0%, #09090b 100%);
        border: 3px solid #d20c0c;
        border-radius: 24px;
        padding: 32px 26px;
        box-shadow: 0 12px 35px rgba(210, 12, 12, 0.25), 0 10px 0 rgba(0, 0, 0, 0.7);
        text-align: center;
      }
      .badge {
        display: inline-block;
        background: #d20c0c;
        color: #fff;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        padding: 5px 12px;
        border-radius: 999px;
      }
      h1 {
        margin-top: 14px;
        font-size: 26px;
        font-weight: 800;
      }
      h1 span { color: #d20c0c; }
      p {
        margin-top: 8px;
        font-size: 14px;
        color: #a1a1aa;
      }
      form { margin-top: 22px; display: flex; flex-direction: column; gap: 12px; }
      input[type="password"] {
        width: 100%;
        padding: 13px 16px;
        border-radius: 14px;
        border: 2px solid #3f3f46;
        background: #09090b;
        color: #ffffff;
        font-size: 15px;
        outline: none;
      }
      input[type="password"]:focus { border-color: #d20c0c; }
      button {
        padding: 13px 18px;
        border-radius: 999px;
        border: 2px solid #ffffff;
        background: #d20c0c;
        color: #ffffff;
        font-size: 15px;
        font-weight: 800;
        cursor: pointer;
      }
      button:hover { filter: brightness(1.1); }
      .error {
        margin-top: 12px;
        font-size: 13px;
        font-weight: 700;
        color: #fca5a5;
        background: rgba(210, 12, 12, 0.2);
        border: 1px solid #d20c0c;
        border-radius: 10px;
        padding: 8px 12px;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <span class="badge">Private Access</span>
      <h1>Socio<span>PlayPad</span></h1>
      <p>Enter the access password to unlock the arcade and its resources.</p>
      ${errorMessage ? `<div class="error">${errorMessage}</div>` : ''}
      <form method="POST" action="/__auth">
        <input type="password" name="password" placeholder="Enter password" required autofocus />
        <button type="submit">Unlock Website</button>
      </form>
    </div>
  </body>
</html>`;
}

export const config = {
  matcher: '/(.*)',
};

export default async function middleware(request) {
  const sitePassword = process.env.SITE_PASSWORD;
  if (!sitePassword) {
    return new Response(
      'Site password not configured. Set SITE_PASSWORD in Vercel Environment Variables.',
      { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } }
    );
  }

  const secret = process.env.AUTH_SECRET || `${sitePassword}::sociopad-edge-key`;
  const url = new URL(request.url);

  // Handle password submission
  if (url.pathname === '/__auth' && request.method === 'POST') {
    const formData = await request.formData().catch(() => null);
    const submitted = formData?.get('password')?.toString() ?? '';

    if (!timingSafeEqual(submitted, sitePassword)) {
      return new Response(loginPageHtml('Incorrect password. Please try again.'), {
        status: 401,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'no-store',
          'x-robots-tag': 'noindex, nofollow, noarchive',
        },
      });
    }

    const exp = String(Date.now() + SESSION_TTL_MS);
    const sig = await signValue(exp, secret);
    const token = `${exp}.${sig}`;

    return new Response(null, {
      status: 302,
      headers: {
        location: '/',
        'set-cookie': `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=86400`,
        'cache-control': 'no-store',
      },
    });
  }

  // Verify signed session cookie on every request (HTML, JS, CSS, images, games)
  const cookies = parseCookies(request.headers.get('cookie'));
  const valid = await verifyToken(cookies[COOKIE_NAME], secret);
  if (valid) {
    return; // Allow request to proceed to static asset
  }

  const accept = request.headers.get('accept') || '';
  if (accept.includes('text/html') || url.pathname === '/') {
    return new Response(loginPageHtml(), {
      status: 401,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'x-robots-tag': 'noindex, nofollow, noarchive',
      },
    });
  }

  return new Response('Unauthorized', {
    status: 401,
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex, nofollow, noarchive',
    },
  });
}
