// /jobs/<slug>: the careers page, with this job's own title and words in its head, so a link sent on
// WhatsApp or LinkedIn shows the job and not the general page. The page itself (index.html) draws the
// job. If the recruitment portal cannot be reached, the page goes out as it is and still works.
// Careers review 6 and 7 (Sinu, 5 Dec 2026): the link shows the business's own share card
// (share/*.png, made by tools/make-share-cards.py), and Google's job details go out with the page.
import "../../job-link.js";

const WORKER = "https://recruitment.sinusuresh.workers.dev";
const SITE = "https://careers.hifiveholdings.ae";

// The business's share card; one the list does not know gets the group's.
export function shareCardFor(entity) {
  const e = String(entity || "").trim().toLowerCase();
  const file = /^accuracy plus|^apml\b/.test(e) ? "accuracy-plus"
    : /^al jebal/.test(e) ? "al-jebal-opticals"
    : /^atomic/.test(e) ? "atomic-drugstore"
    : /^herbal park/.test(e) ? "herbal-park"
    : "hifive-holdings";
  return `${SITE}/share/${file}.png`;
}

// Google's JobPosting for this one job. Only what the portal sends; nothing made up.
export function jobPostingFor(p, link) {
  const job = globalThis.hfJobTitle(p);
  const place = String(p.branch || "").split(",")[0].split(/\s+-\s+/)[0].trim();
  const posted = /^\d{4}-\d{2}-\d{2}$/.test(String(p.postedAt || "")) ? p.postedAt : new Date().toISOString().slice(0, 10);
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "title": job,
    "url": link,
    "description": p.jobDescription || `${job} at ${p.entity}${place ? ", " + place : ""}, part of HiFive Holdings, a healthcare and retail group in the UAE. Apply online with your CV.`,
    "datePosted": posted,
    "employmentType": "FULL_TIME",
    "directApply": true,
    "hiringOrganization": { "@type": "Organization", "name": p.entity, "sameAs": SITE, ...(p.logo && p.logo.url ? { "logo": p.logo.url } : {}) },
    "jobLocation": { "@type": "Place", "address": { "@type": "PostalAddress", "addressLocality": place || "Abu Dhabi", "addressCountry": "AE" } },
  };
}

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
  const card = shareCardFor(p.entity);
  // In a <script>, "</" would end it early.
  const ld = JSON.stringify(jobPostingFor(p, link)).replace(/</g, "\\u003c");
  return new HTMLRewriter()
    .on("title", { element: (e) => { e.setInnerContent(`${title} | HiFive Holdings Careers`); } })
    .on('meta[name="description"]', set("content", desc))
    .on('link[rel="canonical"]', set("href", link))
    .on('meta[property="og:title"]', set("content", title))
    .on('meta[property="og:description"]', set("content", desc))
    .on('meta[property="og:url"]', set("content", link))
    .on('meta[property="og:image"]', set("content", card))
    .on('meta[property="og:image:alt"]', set("content", `${p.entity}: we are hiring`))
    .on('meta[name="twitter:title"]', set("content", title))
    .on('meta[name="twitter:description"]', set("content", desc))
    .on('meta[name="twitter:image"]', set("content", card))
    .on("head", { element: (e) => { e.append(`<script type="application/ld+json" id="jobposting-ld">${ld}</script>`, { html: true }); } })
    .transform(out);
}
