import { next } from '@vercel/edge';

export const config = { matcher: '/(.*)' };

export default function middleware(request) {
  const expectedUser = process.env.SITE_USER || 'pulse';
  const expectedPass = process.env.SITE_PASSWORD || 'pulse2026';

  const header = request.headers.get('authorization') || '';
  const [scheme, encoded] = header.split(' ');

  let decoded = '', user = '', pass = '';
  if (scheme === 'Basic' && encoded) {
    try { decoded = atob(encoded); } catch (e) { decoded = 'ATOB_ERR'; }
    const sep = decoded.indexOf(':');
    user = decoded.slice(0, sep);
    pass = decoded.slice(sep + 1);
    if (user === expectedUser && pass === expectedPass) {
      return next();
    }
  }

  const dbg = `g4 seen=${header ? 1 : 0} sch=${scheme || '-'} dl=${decoded.length} u=[${user}] um=${user === expectedUser} pm=${pass === expectedPass} epl=${expectedPass.length}`;
  return new Response(dbg, {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Pulse", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
