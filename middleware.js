import { next } from '@vercel/edge';

// Пароль-гейт для всего сайта.
// Логин и пароль задаются переменными окружения в настройках Vercel:
//   SITE_USER      — логин (по умолчанию "pulse")
//   SITE_PASSWORD  — пароль (пока не задан — сайт закрыт для всех)
export const config = { matcher: '/(.*)' };

export default function middleware(request) {
  const expectedUser = process.env.SITE_USER || 'pulse';
  const expectedPass = process.env.SITE_PASSWORD || 'pulse2026';

  const header = request.headers.get('authorization') || '';
  const [scheme, encoded] = header.split(' ');

  if (expectedPass && scheme === 'Basic' && encoded) {
    const decoded = atob(encoded);
    const sep = decoded.indexOf(':');
    const user = decoded.slice(0, sep);
    const pass = decoded.slice(sep + 1);
    if (user === expectedUser && pass === expectedPass) {
      return next();
    }
  }

  return new Response('Доступ к сайту по паролю.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Pulse", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
