// /sitemap.xml: the careers page and every open job's own page, made from the live list so it is
// never out of date (careers review 6, Sinu 5 Dec 2026). robots.txt points search engines here.
import "../job-link.js";

const WORKER = "https://recruitment.sinusuresh.workers.dev";
const SITE = "https://careers.hifiveholdings.ae";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function onRequestGet() {
  let list = [];
  try {
    const r = await fetch(`${WORKER}/get-open-positions`, { signal: AbortSignal.timeout(4000) });
    const d = r.ok ? await r.json() : null;
    if (d && Array.isArray(d.positions)) list = d.positions;
  } catch (e) { /* the careers page alone */ }
  const slugs = globalThis.hfJobSlugs(list);
  const urls = [`<url><loc>${SITE}/</loc><changefreq>daily</changefreq></url>`]
    .concat(list.map((p, i) => {
      const open = ((p.headcount || p.count || 1) - (p.filled || 0)) > 0;
      if (!open) return "";
      const mod = /^\d{4}-\d{2}-\d{2}$/.test(String(p.postedAt || "")) ? `<lastmod>${p.postedAt}</lastmod>` : "";
      return `<url><loc>${esc(`${SITE}/jobs/${encodeURIComponent(slugs[i])}`)}</loc>${mod}</url>`;
    }).filter(Boolean));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=900" } });
}
