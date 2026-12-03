import {searchCrawlers} from '../data/discovery.mjs';

export function GET() {
  const search = searchCrawlers.map(agent => `User-agent: ${agent}\nAllow: /`).join('\n\n');
  return new Response(`User-agent: *\nAllow: /\n\n${search}\n\nSitemap: https://izmirlokmasi.com/sitemap.xml\n`, {
    headers: {'Content-Type': 'text/plain; charset=utf-8'},
  });
}
