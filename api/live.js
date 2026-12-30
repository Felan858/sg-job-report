// Live data for the page's "Refresh data" button. Runs on Vercel, because the page itself is static (GitHub Pages)
// and MyCareersFuture's API does not answer other websites' pages. Same parsing as the daily scan.
//   GET /api/live?src=mcf&page=0   one page (the 100 newest) of MyCareersFuture listings
//   GET /api/live?src=boards       Singapore jobs from employers' public job-board feeds (lib/boards.mjs)
//   GET /api/live?src=adzuna       newest Adzuna listings in Singapore (only when ADZUNA_APP_ID and ADZUNA_APP_KEY are set)
import {API, LEVELS, MIN_SALARY, parseJob} from '../lib/mcf.mjs';
import {fetchBoards, fetchAdzuna} from '../lib/boards.mjs';

const ORIGINS = ['https://felan858.github.io', 'http://localhost:8000', 'http://127.0.0.1:8000'];

export default async function handler(req, res) {
  const origin = req.headers.origin || '';
  res.setHeader('Access-Control-Allow-Origin', ORIGINS.includes(origin) ? origin : ORIGINS[0]);
  res.setHeader('Vary', 'Origin');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return res.status(405).json({error: 'GET only'});
  const src = String(req.query.src || 'mcf');
  try {
    if (src === 'mcf') {
      const page = Math.max(0, Math.min(40, parseInt(req.query.page, 10) || 0));
      const lv = LEVELS.map((l) => '&positionLevels=' + encodeURIComponent(l)).join('');
      const r = await fetch(`${API}/jobs?limit=100&page=${page}&salary=${MIN_SALARY}${lv}`, {headers: {Accept: 'application/json'}});
      if (!r.ok) return res.status(502).json({error: 'MyCareersFuture answered ' + r.status});
      const j = await r.json();
      const results = j.results || [];
      const days = results.map((x) => (x.metadata || {}).newPostingDate).filter(Boolean).sort();
      res.setHeader('Cache-Control', 'public, s-maxage=90, stale-while-revalidate=300');
      return res.status(200).json({src, page, total: j.total || 0, n: results.length, oldest: days[0] || null, newest: days[days.length - 1] || null, jobs: results.map((x) => parseJob(x)).filter(Boolean)});
    }
    if (src === 'boards') {
      const data = await fetchBoards({concurrency: 12});
      res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=1800');
      return res.status(200).json(data);
    }
    if (src === 'adzuna') {
      const jobs = await fetchAdzuna(process.env.ADZUNA_APP_ID, process.env.ADZUNA_APP_KEY);
      if (!jobs) return res.status(503).json({error: 'Adzuna is not set up'});
      res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
      return res.status(200).json({updated: new Date().toISOString(), jobs});
    }
    return res.status(400).json({error: 'unknown src'});
  } catch (e) {
    return res.status(502).json({error: String((e && e.message) || e)});
  }
}
