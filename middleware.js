import { next } from '@vercel/edge';

export const config = { matcher: '/(.*)' };

export default function middleware(request) {
  const expectedUser = process.env.SITE_USER || 'pulse';
  const expectedPass = process.env.SITE_PASSWORD || 'pulse2026';

  const header = request.headers.get('authorization') || '';
  const [scheme, encoded] = header.split(' ');

  if (scheme === 'Basic' && encoded) {
    let decoded = '';
    try { decoded = atob(encoded); } catch (e) {}
    const sep = decoded.indexOf(':');
    const user = decoded.slice(0, sep);
    const pass = decoded.slice(sep + 1);
    if (user === expectedUser && pass === expectedPass) {
      return next();
    }
  }

  return new Response('gate3 authseen=' + (header ? '1' : '0'), {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Pulse", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
