// Crawl preferences are not an authentication or firewall exception.
export const searchCrawlers = [
  'Googlebot', 'Googlebot-Image', 'Bingbot', 'YandexBot', 'DuckDuckBot',
  'Applebot', 'Baiduspider', 'PetalBot', 'OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot',
];

// IndexNow ownership tokens are deliberately public, not account credentials.
export const indexNowKey = 'f2fa593612a04ad1a322b302c628ed95';
