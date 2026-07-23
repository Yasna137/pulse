import { next } from '@vercel/edge';

// Пароль-гейт для всего сайта. Логин/пароль зашиты явно.
export const config = { matcher: '/(.*)' };

const USER = 'pulse';
const PASS = 'pulse2026';

export default function middleware(request) {
  const header = request.headers.get('authorization') || '';
  const [scheme, encoded] = header.split(' ');

  if (scheme === 'Basic' && encoded) {
    let decoded = '';
    try { decoded = atob(encoded); } catch (e) {}
    const sep = decoded.indexOf(':');
    if (decoded.slice(0, sep) === USER && decoded.slice(sep + 1) === PASS) {
      return next();
    }
  }

  return new Response('Доступ к сайту по паролю.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Pulse", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
