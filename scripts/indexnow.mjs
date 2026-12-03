import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {siteOrigin, contentRoutes} from '../src/data/routes.mjs';
import {indexNowKey} from '../src/data/discovery.mjs';

// Notify changed public content only. Never derive destinations from request input.
export function changedURLs(paths) {
  const routes = new Set();
  const all = contentRoutes.filter(route => route.indexable);
  for (const path of paths) {
    if (/^src\/(components|layouts|styles)\//.test(path) || path === 'src/data/site.ts' || path === 'src/data/routes.mjs' || /^public\/(js|images|icons)\//.test(path)) {
      all.forEach(route => routes.add(route.path));
    } else if (path === 'src/pages/[service].astro') {
      all.filter(route => route.service).forEach(route => routes.add(route.path));
    } else if (path.startsWith('src/pages/') && path.endsWith('.astro')) {
      const slug = path.slice('src/pages/'.length, -'.astro'.length);
      const route = slug === 'index' ? '/' : `/${slug}/`;
      if (all.some(item => item.path === route)) routes.add(route);
    }
  }
  return [...routes].map(path => siteOrigin + path);
}

export async function notify(urls, fetcher = fetch) {
  const allowed = new Set(contentRoutes.filter(route => route.indexable).map(route => siteOrigin + route.path));
  if (!urls.every(url => allowed.has(url))) throw new Error('Only canonical public site pages may be submitted');
  if (!urls.length) return {submitted: 0};
  const response = await fetcher('https://api.indexnow.org/indexnow', {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(20000),
    headers: {'Content-Type': 'application/json; charset=utf-8'},
    body: JSON.stringify({host: new URL(siteOrigin).hostname, key: indexNowKey,
      keyLocation: `${siteOrigin}/${indexNowKey}.txt`, urlList: [...new Set(urls)]}),
  });
  if (![200, 202].includes(response.status)) throw new Error(`IndexNow notification rejected: HTTP ${response.status}`);
  return {submitted: new Set(urls).size, status: response.status};
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const paths = execFileSync('git', ['diff', '--name-only', '--no-renames', 'HEAD^', 'HEAD', '--', 'src', 'public'], {encoding: 'utf8'}).trim().split('\n').filter(Boolean);
  const urls = changedURLs(paths);
  console.log(process.argv.includes('--submit') ? await notify(urls) : {dryRun: true, urls});
}
