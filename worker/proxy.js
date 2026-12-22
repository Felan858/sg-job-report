// Optional: a Cloudflare Worker that lets the page's refresh button scrape MyCareersFuture live.
// Browsers may only call the MyCareersFuture API from its own site; this worker calls it on the
// page's behalf and adds the CORS header for your GitHub Pages address. It passes through only the
// two endpoints the scraper uses. Free plan is enough (one live refresh is about 400 requests).
//
// Deploy: Cloudflare dashboard → Workers & Pages → Create → "Hello World" worker → paste this file → Deploy.
// Then put the worker's address plus /v2 in index.html, CONFIG.liveApi, e.g.
//   liveApi: 'https://sg-mcf-proxy.<your-subdomain>.workers.dev/v2'

const ALLOWED_ORIGIN = 'https://felan858.github.io';   // your GitHub Pages address
const UPSTREAM = 'https://api.mycareersfuture.gov.sg';

const cors = {
  'access-control-allow-origin': ALLOWED_ORIGIN,
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'content-type',
  'access-control-max-age': '86400',
};

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') return new Response(null, {headers: cors});
    const url = new URL(request.url);
    const isSearch = url.pathname === '/v2/search' && request.method === 'POST';
    const isJob = /^\/v2\/jobs\/[0-9a-f]{32}$/.test(url.pathname) && request.method === 'GET';
    if (!isSearch && !isJob) return new Response('Not found', {status: 404, headers: cors});
    const upstream = await fetch(UPSTREAM + url.pathname + url.search, {
      method: request.method,
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
        origin: 'https://www.mycareersfuture.gov.sg',
        referer: 'https://www.mycareersfuture.gov.sg/',
      },
      body: isSearch ? await request.text() : undefined,
    });
    return new Response(upstream.body, {status: upstream.status, headers: {...cors, 'content-type': 'application/json'}});
  },
};
