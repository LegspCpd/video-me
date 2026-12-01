/* 按 /video/<slug>/video.mp4 拦截，从对应 slug 的分片拼出浏览器要的字节区间 */
const MAX_RESPONSE = 8 * 1024 * 1024; // 浏览器常发 bytes=0-，必须截断，否则会拼整个文件
const metaCache = new Map();

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

function parseRange(header, total) {
  const fallback = { start: 0, end: Math.min(total - 1, MAX_RESPONSE - 1) };
  if (!header) return fallback;
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m) return null;
  let start, end;
  if (m[1] === '' && m[2] !== '') {
    start = Math.max(0, total - Number(m[2]));
    end = total - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === '' ? total - 1 : Number(m[2]);
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= total || end < start) return null;
  return { start, end: Math.min(end, start + MAX_RESPONSE - 1, total - 1) };
}

async function getMeta(slug) {
  if (!metaCache.has(slug)) {
    const url = new URL(`video/${slug}/manifest.json`, self.registration.scope);
    metaCache.set(slug, fetch(url, { cache: 'no-store' }).then((r) => {
      if (!r.ok) throw new Error('manifest ' + slug + ' -> ' + r.status);
      return r.json();
    }).catch((e) => { metaCache.delete(slug); throw e; }));
  }
  return metaCache.get(slug);
}

async function readSlice(slug, meta, index, from, to) {
  const name = String(index).padStart(meta.padLength, '0') + '.bin';
  const url = new URL(`video/${slug}/${name}`, self.registration.scope);
  const res = await fetch(url.href, { headers: { Range: `bytes=${from}-${to}` } });
  if (res.status === 206) return await res.arrayBuffer();
  if (res.ok) return (await res.arrayBuffer()).slice(from, to + 1); // 主机不支持 Range 时整片取回再切
  throw new Error('chunk ' + slug + '/' + name + ' -> HTTP ' + res.status);
}

async function handle(request, slug) {
  const m = await getMeta(slug);
  const range = parseRange(request.headers.get('range'), m.size);
  if (!range) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${m.size}` } });

  const headers = {
    'Content-Type': 'video/mp4',
    'Accept-Ranges': 'bytes',
    'Content-Range': `bytes ${range.start}-${range.end}/${m.size}`,
    'Content-Length': String(range.end - range.start + 1),
    'Cache-Control': 'no-store'
  };
  if (request.method === 'HEAD') return new Response(null, { status: 206, headers });

  const first = Math.floor(range.start / m.chunkSize);
  const last = Math.floor(range.end / m.chunkSize);
  const pieces = [];
  for (let i = first; i <= last; i++) {
    const base = i * m.chunkSize;
    const from = Math.max(range.start, base) - base;
    const to = Math.min(range.end, base + m.chunkSize - 1) - base;
    pieces.push(await readSlice(slug, m, i, from, to));
  }

  const out = new Uint8Array(range.end - range.start + 1);
  let off = 0;
  for (const p of pieces) { out.set(new Uint8Array(p), off); off += p.byteLength; }
  return new Response(out, { status: 206, headers });
}

self.addEventListener('fetch', (event) => {
  const u = new URL(event.request.url);
  const m = u.pathname.match(/\/video\/([A-Za-z0-9_-]+)\/video\.mp4$/);
  if (m) event.respondWith(handle(event.request, m[1]));
});
