// /jobs/<slug>: the careers page, with this job's own title and words in its head, so a link sent on
// WhatsApp or LinkedIn shows the job and not the general page. The page itself (index.html) draws the
// job. If the recruitment portal cannot be reached, the page goes out as it is and still works.
import "../../job-link.js";

const WORKER = "https://recruitment.sinusuresh.workers.dev";
const SITE = "https://careers.hifiveholdings.ae";

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const page = await env.ASSETS.fetch(new URL("/", url));
  const slug = globalThis.hfJobSlugIn(url.pathname);
  let list = null;
  try {
    const r = await fetch(`${WORKER}/get-open-positions`, { signal: AbortSignal.timeout(3000) });
    const d = r.ok ? await r.json() : null;
    if (d && Array.isArray(d.positions)) list = d.positions;
  } catch (e) { /* the page goes out as it is */ }
  const headers = new Headers(page.headers);
  headers.delete("etag");
  headers.set("cache-control", "public, max-age=0, must-revalidate");
  const out = new Response(page.body, { status: page.status, headers });
  if (!list) return out;

  const i = globalThis.hfJobSlugs(list).indexOf(slug);
  const p = i < 0 ? null : list[i];
  const set = (attr, v) => ({ element: (e) => { e.setAttribute(attr, v); } });
  if (!p) {
    // Closed or never there: the page says so and shows the open jobs. Search engines leave it out.
    return new HTMLRewriter().on('meta[name="robots"]', set("content", "noindex, follow")).transform(out);
  }
  const job = globalThis.hfJobTitle(p);
  const where = p.branch ? `${p.branch}, UAE` : "UAE";
  const title = `${job} — ${p.entity}`;
  const desc = [`${p.entity} is hiring: ${job}, ${where}.`, p.experienceRequired ? `Experience: ${p.experienceRequired}.` : "", "See the job and apply online with your CV."].filter(Boolean).join(" ");
  const link = `${SITE}/jobs/${encodeURIComponent(slug)}`;
  return new HTMLRewriter()
    .on("title", { element: (e) => { e.setInnerContent(`${title} | HiFive Holdings Careers`); } })
    .on('meta[name="description"]', set("content", desc))
    .on('link[rel="canonical"]', set("href", link))
    .on('meta[property="og:title"]', set("content", title))
    .on('meta[property="og:description"]', set("content", desc))
    .on('meta[property="og:url"]', set("content", link))
    .on('meta[property="og:image"]', set("content", `${SITE}/hero-people.jpg`))
    .on('meta[name="twitter:title"]', set("content", title))
    .on('meta[name="twitter:description"]', set("content", desc))
    .on('meta[name="twitter:image"]', set("content", `${SITE}/hero-people.jpg`))
    .transform(out);
}
