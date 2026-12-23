// Optional same-origin server endpoint. Never serve this module as a static asset.
export async function contact(request, env, send = fetch) {
  const reply = (status) =>
    Response.json({ sent: status === 200 }, { status, headers: { 'cache-control': 'no-store' } });
  if (request.method !== 'POST') return reply(405);
  if (request.headers.get('origin') !== new URL(request.url).origin) return reply(403);
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reply(415);
  if (!env.RESEND_API_KEY || !env.CONTACT_FROM || !env.CONTACT_TO) return reply(503);
  if (Number(request.headers.get('content-length')) > 20000) return reply(413);
  let data;
  try {
    data = await request.json();
  } catch {
    return reply(400);
  }
  const limits = { name: 100, email: 254, subject: 150, message: 3000 };
  for (const [key, size] of Object.entries(limits)) {
    const value = data?.[key];
    if (
      typeof value !== 'string' ||
      !value.trim() ||
      value.length > size ||
      (key !== 'message' && /[\r\n]/.test(value))
    )
      return reply(400);
  }
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(data.email)) return reply(400);
  try {
    const res = await send('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(10000),
      headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: [env.CONTACT_TO],
        reply_to: data.email,
        subject: 'Portfolio · ' + data.subject,
        text: data.name + ' <' + data.email + '>\n\n' + data.message,
      }),
    });
    if (!res.ok || !(await res.json()).id) return reply(502);
    return reply(200);
  } catch {
    return reply(502);
  }
}
// Standard Fetch API worker adapter. Route this to /api/contact on your domain.
export default {
  fetch(request, env) {
    return contact(request, env);
  },
};
