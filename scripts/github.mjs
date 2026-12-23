// Optional, explicit refresh before building. Anonymous requests use public data only.
import { writeFile } from 'node:fs/promises';
const user = 'ravi10299',
  asOf = new Date().toISOString().slice(0, 10);
async function get(path) {
  const r = await fetch('https://api.github.com/' + path, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'ravi-portfolio' },
    signal: AbortSignal.timeout(12000),
  });
  if (!r.ok)
    throw new Error(
      'GitHub returned HTTP ' + r.status + '. The previous activity file has been retained.',
    );
  return r.json();
}
const repos = [];
for (let page = 1; ; page++) {
  const batch = await get('users/' + user + '/repos?per_page=100&type=owner&page=' + page);
  repos.push(...batch.filter((repo) => repo.private === false).map((repo) => repo.name));
  if (batch.length < 100) break;
}
const query = encodeURIComponent(
  'author:' + user + ' is:public author-date:' + asOf.slice(0, 4) + '-01-01..' + asOf,
);
const commits = new Map();
for (let page = 1; page <= 10; page++) {
  const result = await get('search/commits?q=' + query + '&per_page=100&page=' + page);
  if (result.incomplete_results || result.total_count > 1000)
    throw Error('Partial response. The previous activity file has been retained.');
  for (const item of result.items) commits.set(item.sha, item.commit.author.date.slice(0, 10));
  if (result.items.length < 100) break;
}
const counts = {};
for (const date of commits.values())
  if (date.slice(0, 4) === asOf.slice(0, 4) && date <= asOf) counts[date] = (counts[date] || 0) + 1;
if (!repos.length) throw Error('No public repositories received. Previous activity retained.');
await writeFile(
  new URL('../src/app/activity.json', import.meta.url),
  JSON.stringify({ asOf, repositories: repos.sort(), counts }, null, 2) + '\n',
);
console.log('Updated public activity on ' + asOf);
