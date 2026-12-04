// The address of each open job: /jobs/<job>-<facility>. Made from the live list, so a new job has
// its page the moment it is on the careers page, and nobody keeps a list. Used by the page
// (index.html) and by functions/jobs/[slug].js, so the two can never disagree.
(function (g) {
  const words = (s) => String(s || "").normalize("NFKC").toLowerCase().replace(/&/g, " and ")
    .replace(/['’]/g, "").replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
  g.hfJobTitle = (p) => String((p && (p.customPosition || p.position)) || "").trim();
  // One per job, in the list's order. Two that would share an address: the second gets -2.
  g.hfJobSlugs = (positions) => {
    const seen = new Map();
    return (positions || []).map((p) => {
      const base = [words(g.hfJobTitle(p)), words(p && p.entity)].filter(Boolean).join("-") || "job";
      const n = (seen.get(base) || 0) + 1;
      seen.set(base, n);
      return n === 1 ? base : base + "-" + n;
    });
  };
  // "/jobs/optometrist-al-jebal-opticals" -> "optometrist-al-jebal-opticals"; any other address -> "".
  g.hfJobSlugIn = (path) => {
    const m = /^\/jobs\/([^/]+)\/?$/.exec(String(path || ""));
    if (!m) return "";
    try { return decodeURIComponent(m[1]).toLowerCase(); } catch (e) { return m[1].toLowerCase(); }
  };
})(globalThis);
