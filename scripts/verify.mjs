import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { contact } from './contact.mjs';
import {
  me,
  projects,
  skills,
  jobs,
  education,
  certifications,
  navigation,
  socials,
} from '../src/app/data.ts';

const read = (f) => readFileSync(f, 'utf8');
const html = read('src/app/portfolio.html');
const index = read('dist/index.html');
function file(path) {
  assert.ok(existsSync('dist/' + path), 'Missing ' + path);
  assert.ok(readFileSync('dist/' + path).length > 0);
}
assert.equal(projects.length, 6);
assert.equal(new Set(projects.map((p) => p.id)).size, 6);
assert.equal(jobs.length, 3);
assert.equal(education.length, 2);
assert.equal(skills.length, 6);
for (const link of [...navigation, 'Education'])
  assert.ok(html.includes('id="' + link.toLowerCase() + '"'));
for (const { url } of socials) assert.match(url, /^(https:\/\/|mailto:)/);
for (const { url } of certifications) if (url) assert.match(url, /^https:\/\//);
for (const card of projects) {
  assert.ok(card.challenge && card.solution && card.features.length && card.stack.length);
  if (card.repo) assert.ok(card.repo.startsWith(me.github + '/'));
  if (card.live) {
    assert.equal(new URL(card.live).protocol, 'https:');
    assert.ok(!new URL(card.live).host.endsWith('github.com'));
  }
  if (!card.images.length) assert.ok(read('src/app/sample.html').includes("@case('" + card.id + "')"));
  for (const img of card.images) {
    file('assets/work/' + img.src);
    if (img.mobile) file('assets/work/' + img.mobile);
  }
}
for (const category of skills)
  for (const { icon } of category.items) if (icon) file('assets/tech/' + icon + '.svg');
for (const f of [
  'photos/ghats.webp',
  'photos/pune.webp',
  'photos/ravi.webp',
  'inter.woff2',
  'Playfair.ttf',
  'mono.woff2',
  'github.svg',
  'linkedin.svg',
  'tech/infosys.svg',
  'tech/leetcode.svg',
])
  file('assets/' + f);
file(me.resume);
assert.equal(
  readFileSync('dist/' + me.resume)
    .subarray(0, 4)
    .toString(),
  '%PDF',
);
for (const m of index.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)) file(m[1]);
assert.ok(index.includes(me.name));
const activity = JSON.parse(read('src/app/activity.json'));
for (const [date, n] of Object.entries(activity.counts))
  assert.ok(date <= activity.asOf && Number.isInteger(n) && n > 0);
assert.equal(new Set(activity.repositories).size, activity.repositories.length);
console.log(
  'Verified built assets, navigation, profile, projects, gallery paths, GitHub snapshot and resume.',
);
const env = {
  CONTACT_TO: 'test@example.org',
  CONTACT_FROM: 'sender@example.org',
  RESEND_API_KEY: 'mock',
};
const data = { name: 'Visitor', subject: 'A project', email: 'test@example.net', message: 'Hello' };
const make = (d = data, origin = 'https://example.org') =>
  new Request('https://example.org/api/contact', {
    method: 'POST',
    body: JSON.stringify(d),
    headers: { origin, 'content-type': 'application/json' },
  });
let calls = 0;
const mock = async (_, options) => {
  calls++;
  const body = JSON.parse(options.body);
  assert.deepEqual(body.to, [env.CONTACT_TO]);
  assert.equal(body.reply_to, data.email);
  return Response.json({ id: 'example' });
};
for (const invalid of [
  { name: '    ' },
  { email: 'bad' },
  { message: '' },
  { subject: 'injection\ncc: me' },
  { message: 'x'.repeat(3001) },
]) {
  assert.equal((await contact(make({ ...data, ...invalid }), env, mock)).status, 400);
}
assert.equal((await contact(make(data, 'https://other.example'), env, mock)).status, 403);
assert.equal((await contact(make(), {}, mock)).status, 503);
assert.equal(calls, 0);
assert.equal((await contact(make(), env, async () => new Response('', { status: 400 }))).status, 502);
assert.equal((await contact(make(), env, async () => Response.json({}))).status, 502);
assert.equal(
  (
    await contact(make(), env, async () => {
      throw Error();
    })
  ).status,
  502,
);
assert.deepEqual(await (await contact(make(), env, mock)).json(), { sent: true });
assert.equal(calls, 1);
console.log('Verified contact validation and simulated delivery responses. No email was sent.');
