// Optional sync server for the DSA tracker: zero dependencies, stores data in server/data.json.
// Run:  npm run server      then start the site with VITE_API_URL=http://localhost:4000/api
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const PORT = Number(process.env.PORT) || 4000;
const ORIGIN = process.env.CORS_ORIGIN || '*';
const DB = fileURLToPath(new URL('./data.json', import.meta.url));

const load = async () => {
  try {
    return JSON.parse(await readFile(DB, 'utf8'));
  } catch {
    return [];
  }
};
const save = (list) => writeFile(DB, JSON.stringify(list, null, 2));

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (c) => {
      raw += c;
      if (raw.length > 5e6) reject(new Error('Body too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : null);
      } catch (e) {
        reject(e);
      }
    });
  });

const send = (res, status, body) => {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': ORIGIN,
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(body === undefined ? '' : JSON.stringify(body));
};

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const [, api, resource, id] = pathname.split('/');
  if (req.method === 'OPTIONS') return send(res, 204);
  if (api !== 'api' || resource !== 'problems') return send(res, 404, { error: 'Not found' });

  try {
    const list = await load();

    if (req.method === 'GET' && !id) return send(res, 200, list);

    if (req.method === 'POST' && !id) {
      const p = await readBody(req);
      if (!p?.id || !p?.title || !p?.date) return send(res, 400, { error: 'id, title and date are required' });
      await save([p, ...list.filter((x) => x.id !== p.id)]);
      return send(res, 201, p);
    }

    if (req.method === 'PUT' && !id) {
      const all = await readBody(req);
      if (!Array.isArray(all)) return send(res, 400, { error: 'Expected an array' });
      await save(all);
      return send(res, 200, all);
    }

    if (req.method === 'PUT' && id) {
      const patch = await readBody(req);
      const i = list.findIndex((x) => x.id === id);
      if (i < 0) return send(res, 404, { error: 'Not found' });
      list[i] = { ...list[i], ...patch, id };
      await save(list);
      return send(res, 200, list[i]);
    }

    if (req.method === 'DELETE' && id) {
      await save(list.filter((x) => x.id !== id));
      return send(res, 204);
    }

    send(res, 405, { error: 'Method not allowed' });
  } catch (e) {
    send(res, 400, { error: e.message });
  }
}).listen(PORT, () => console.log(`Tracker API on http://localhost:${PORT}/api/problems`));
