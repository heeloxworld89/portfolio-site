// Post-build step: render the app to static HTML and write it into
// dist/<route>.html, so the first response contains the full page for search
// engines, AI crawlers and link previews. Also writes dist/404.html,
// /llms-full.txt (a plain text copy of every page, generated from the same
// render), /evidence.json, /sitemap.xml and the /sitemap page.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const indexPath = path.join(dist, "index.html");

const { render, pages, schemaFor, deepmathCitation, SHOW_INVESTMENT, SHOW_MANIFESTO, evidence, evidenceChecked } =
  await import(pathToFileURL(path.join(root, "dist-ssr/entry-server.js")).href);

// Each route gets its own HTML file with its own title, description and
// canonical URL. vercel.json sets cleanUrls, so /research serves research.html.
const SITE = "https://www.raadh.me";
// ogType: "profile" for the pages about the person, "article" for articles,
// "website" (the default) for the rest.
const routes = [
  { path: "/", file: "index.html", mustContain: 'id="news"', ogType: "profile" },
  { path: "/research", file: "research.html", mustContain: 'id="research"' },
  { path: "/work", file: "work.html", mustContain: 'id="oximo"' },
  { path: "/about", file: "about.html", mustContain: 'id="recognition"', ogType: "profile" },
  { path: "/evidence", file: "evidence.html", mustContain: 'id="ev-research"' },
  { path: "/deepmath", file: "deepmath.html", mustContain: 'id="dm-results"' },
  { path: "/dead-channels", file: "dead-channels.html", mustContain: 'id="dc-proof"', ogType: "article" },
  { path: "/how-reviewers-read", file: "how-reviewers-read.html", mustContain: 'id="hr-verbs"', ogType: "article" },
  { path: "/lunar-fire-safety", file: "lunar-fire-safety.html", mustContain: 'id="lf-fm2"' },
  // The article list is short by design, so it gets a lower size floor.
  { path: "/articles", file: "articles.html", mustContain: 'href="/dead-channels"', minBytes: 3_000 },
  // The OXIEDO manifesto, republished in full from its original at
  // oxiedo.com/manifesto (docs/manifesto-syndication.md in the oxiedo repo). Its
  // canonical and og:url name the original, so search engines index that and fold
  // this copy into it; it is never in the sitemap, and never noindex as well.
  // While SHOW_MANIFESTO is false (the original is not live) it is built but
  // noindex, with no cross-site canonical, unlinked and out of llms-full.txt.
  {
    path: "/manifesto", file: "manifesto.html", mustContain: 'id="moonshot"', hidden: !SHOW_MANIFESTO, noSitemap: true,
    canonical: "https://oxiedo.com/manifesto", ogType: "article",
    ogTitle: "The Oxiedo Manifesto: working to open the black box of neural networks",
    ogImage: "https://oxiedo.com/og/home-v5.png",
  },
];
const unlisted = Object.keys(pages).filter((p) => !routes.some((r) => r.path === p));
if (unlisted.length) throw new Error(`prerender: add ${unlisted.join(", ")} to routes in scripts/prerender.mjs`);

const shell = fs.readFileSync(indexPath, "utf8");

// ── Per-page CSS and JS ────────────────────────────────────────────────────
// Each page is a lazy chunk (src/App.tsx), so without this its stylesheet
// would only load after the entry script ran and imported the chunk: the
// prerendered HTML would paint unstyled and then shift. Link the page's CSS
// (and that of the chunks it imports) and modulepreload its JS in its HTML.
// The order matches Vite's runtime preload (imports first, depth first), and
// the hrefs match what Vite would insert, so it sees them and adds nothing.
const manifestPath = path.join(dist, ".vite/manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const entryKey = Object.keys(manifest).find((k) => manifest[k].isEntry);
const pageModules = {
  "/": "Home", "/research": "ResearchPage", "/work": "WorkPage", "/about": "AboutPage",
  "/evidence": "EvidencePage", "/deepmath": "DeepMathPage", "/dead-channels": "DeadChannelsPage", "/how-reviewers-read": "ReviewersReadPage",
  "/lunar-fire-safety": "LunarFirePage", "/articles": "ArticlesPage", "/manifesto": "ManifestoPage", 404: "NotFoundPage",
};
const pageAssets = (route) => {
  const key = `src/site/pages/${pageModules[route]}.tsx`;
  if (!manifest[key]) throw new Error(`prerender: no chunk for ${route} (${key}) in the Vite manifest`);
  const inEntry = new Set();
  const markEntry = (k) => { if (inEntry.has(k)) return; inEntry.add(k); (manifest[k].imports ?? []).forEach(markEntry); };
  markEntry(entryKey);
  const js = [], css = [], seen = new Set();
  const visit = (k) => {
    if (seen.has(k) || inEntry.has(k)) return;
    seen.add(k);
    js.push(manifest[k].file);
    (manifest[k].imports ?? []).forEach(visit);
    for (const f of manifest[k].css ?? []) if (!css.includes(f)) css.push(f);
  };
  visit(key);
  // The home page's LCP image: React also emits this preload, but in <body>.
  const lcp = route === "/" ? ['    <link rel="preload" as="image" href="/assets/images/portrait.webp" fetchpriority="high">'] : [];
  return [
    ...lcp,
    ...css.map((f) => `    <link rel="stylesheet" crossorigin href="/${f}">`),
    ...js.map((f) => `    <link rel="modulepreload" crossorigin href="/${f}">`),
  ].join("\n");
};
const withPageAssets = (html, route) => {
  const tags = pageAssets(route);
  // After the entry stylesheet, so the cascade order is the same as when
  // Vite appends these links at run time.
  const entryCss = /<link rel="stylesheet"[^>]*href="\/assets\/index-[^"]+\.css">/;
  if (!entryCss.test(html)) throw new Error("prerender: entry stylesheet link not found in dist/index.html");
  return html.replace(entryCss, (m) => `${m}\n${tags}`);
};
const marker = '<div id="root"></div>';
if (!shell.includes(marker)) throw new Error("dist/index.html has no empty #root to fill");
const ldRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;

const esc = (v) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const setMeta = (html, attr, key, value) =>
  html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${esc(value)}$2`);

// index.html keeps a static copy of the home page's title, description and
// JSON-LD (the dev server serves it as is). The build replaces them on every
// page, so a stale copy never ships, but warn so it is kept in step.
const sameLd = (a, b) => {
  const norm = (s) => JSON.stringify(JSON.parse(s), (k, v) => (k === "dateModified" ? undefined : v));
  try { return norm(a) === norm(b); } catch { return false; }
};
if (!shell.includes(`<title>${esc(pages["/"].title)}</title>`) ||
    !shell.includes(`<meta name="description" content="${esc(pages["/"].description)}"`) ||
    !sameLd(shell.match(ldRe)?.[1] ?? "", schemaFor("/"))) {
  console.warn('prerender: warning: index.html\'s static title, description or JSON-LD differs from pages["/"] / schemaFor("/"); update the copy in index.html');
}

// ── Render every route ─────────────────────────────────────────────────────
const rendered = {};
for (const r of routes) {
  const appHtml = await render(r.path);
  if (appHtml.length < (r.minBytes ?? 8_000) || !appHtml.includes(r.mustContain)) {
    throw new Error(`Prerender of ${r.path} is incomplete (${appHtml.length} bytes)`);
  }
  rendered[r.path] = appHtml;
}

// ── Content dates ──────────────────────────────────────────────────────────
// Each URL's lastmod (sitemap.xml) and dateModified (JSON-LD) is the date its
// content last changed. A short hash of the rendered page (header, footer and
// scripts removed) or of the file is kept in scripts/sitemap-state.json; when
// the hash changes, the date becomes the build date. Commit the state file
// after a local build so deploys keep the dates. Cache-busting query strings
// (?v=...) are left out of the hash, so bumping the CV version does not
// re-date every page that links to it.
const statePath = path.join(root, "scripts/sitemap-state.json");
const state = fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, "utf8")) : {};
const today = new Date().toISOString().slice(0, 10);
const digest = (v) => crypto.createHash("sha256").update(v).digest("hex").slice(0, 16);
const pageBody = (html) => html
  .replace(/<header class="rx-head"[\s\S]*?<\/header>/g, "")
  .replace(/<footer class="rx-foot"[\s\S]*?<\/footer>/g, "")
  .replace(/<script[\s\S]*?<\/script>/g, "");
const noVersion = (v) => v.replace(/\?v=[^"'&\s<>)]*/g, "");
const nextState = {};
/** Date for `loc`; `legacy` is the content as hashed before ?v= was ignored,
 *  so switching the hash does not re-date every URL once. */
const dateFor = (loc, content, legacy = content) => {
  const h = digest(content);
  const prev = state[loc];
  const same = prev && (prev.hash === h || prev.hash === digest(legacy) || prev.hash === null);
  const lastmod = same ? prev.lastmod : today;
  nextState[loc] = { lastmod, hash: h };
  return lastmod;
};
const lastmod = {};
for (const r of routes) {
  const legacy = pageBody(rendered[r.path]) + JSON.stringify(pages[r.path]);
  lastmod[r.path] = dateFor(r.path, noVersion(legacy), legacy);
}

// ── Write each page ────────────────────────────────────────────────────────
for (const r of routes) {
  const appHtml = rendered[r.path];
  const meta = pages[r.path];
  // Summary-first limits (see the comment on `pages` in src/site/data.ts).
  if (meta.title.length > 60) console.warn(`prerender: warning: ${r.path} title is ${meta.title.length} characters (max 60)`);
  if (meta.description.length < 120 || meta.description.length > 155) {
    console.warn(`prerender: warning: ${r.path} description is ${meta.description.length} characters (aim for 120-155)`);
  }
  // A republished page names its original as canonical, once it is live (never with noindex).
  const url = r.canonical && !r.hidden ? r.canonical : SITE + (r.path === "/" ? "/" : r.path);
  const ogTitle = r.ogTitle ?? meta.title;
  let html = withPageAssets(shell.replace(marker, `<div id="root">${appHtml}</div>`), r.path);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = setMeta(html, "name", "description", meta.description);
  html = setMeta(html, "property", "og:type", r.ogType ?? "website");
  html = setMeta(html, "property", "og:title", ogTitle);
  html = setMeta(html, "property", "og:description", meta.description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "name", "twitter:title", ogTitle);
  html = setMeta(html, "name", "twitter:description", meta.description);
  const image = r.ogImage ?? SITE + meta.image;
  html = setMeta(html, "property", "og:image", image);
  html = setMeta(html, "property", "og:image:type", image.endsWith(".png") ? "image/png" : "image/jpeg");
  html = setMeta(html, "property", "og:image:alt", meta.imageAlt);
  html = setMeta(html, "name", "twitter:image", image);
  html = setMeta(html, "name", "twitter:image:alt", meta.imageAlt);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  if (r.hidden) html = html.replace(/(<meta name="robots" content=")[^"]*(")/, "$1noindex, follow$2");
  // Per-page structured data (src/site/schema.ts) replaces the shell's default graph.
  html = html.replace(ldRe, () => `<script type="application/ld+json">${schemaFor(r.path, lastmod)}</script>`);
  // Highwire Press citation tags (Google Scholar) for the DeepMath paper.
  const citation = r.path === "/deepmath"
    ? deepmathCitation.map(([name, content]) => `    <meta name="${name}" content="${esc(content)}" />`).join("\n")
    : "";
  if (citation) html = html.replace("</head>", `\n${citation}\n  </head>`);
  // Fail rather than ship a page that silently kept the home page's values
  // (e.g. if a tag in index.html were renamed and stopped matching).
  for (const expected of [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}"`,
    `<meta property="og:title" content="${esc(ogTitle)}"`,
    `<meta property="og:description" content="${esc(meta.description)}"`,
    `<meta property="og:url" content="${url}"`,
    `<meta property="og:image" content="${image}"`,
    `<meta name="twitter:title" content="${esc(ogTitle)}"`,
    `<meta name="twitter:description" content="${esc(meta.description)}"`,
    `<meta name="twitter:image" content="${image}"`,
    `<link rel="canonical" href="${url}"`,
    ...(citation ? ['<meta name="citation_title"'] : []),
  ]) {
    if (!html.includes(expected)) throw new Error(`Prerender of ${r.path}: missing ${expected}`);
  }
  fs.writeFileSync(path.join(dist, r.file), html);
  console.log(`prerender: ${r.path} -> ${r.file} (${(appHtml.length / 1024).toFixed(0)} KB)`);
}

// ── 404.html: served by Vercel for any path with no file ───────────────────
// Not indexed, no canonical, no structured data, no share-card tags.
{
  const appHtml = await render("/this-page-does-not-exist");
  if (!appHtml.includes('id="not-found"')) throw new Error("Prerender of the 404 page is incomplete");
  const title = "Page not found — Rokib Al Dhin Raadh";
  let html = withPageAssets(shell.replace(marker, `<div id="root">${appHtml}</div>`), 404);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = setMeta(html, "name", "description", "There is no page at this address on raadh.me.");
  html = html.replace(/(<meta name="robots" content=")[^"]*(")/, "$1noindex$2");
  html = html
    .replace(/\s*<link rel="canonical"[^>]*>/, "")
    .replace(/\s*<meta (?:property="og:|name="twitter:)[^>]*>/g, "")
    .replace(/\s*<!-- Structured data:[\s\S]*?-->/, "")
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
  if (!html.includes('<meta name="robots" content="noindex"')) html = html.replace("</head>", '    <meta name="robots" content="noindex" />\n  </head>');
  for (const bad of ['rel="canonical"', "application/ld+json", 'property="og:']) {
    if (html.includes(bad)) throw new Error(`Prerender of 404.html: still has ${bad}`);
  }
  fs.writeFileSync(path.join(dist, "404.html"), html);
  console.log(`prerender: 404 -> 404.html (${(appHtml.length / 1024).toFixed(0)} KB)`);
}

// ── llms-full.txt: every page as readable text ─────────────────────────────
const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—", ndash: "–",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", middot: "·", hellip: "…", times: "×", sigma: "σ" };
const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/&([a-z]+);/gi, (m, n) => entities[n] ?? m);
const stripTags = (s) => s.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, "");
/** Absolute URL for a link on `page`; null for in-page anchors. */
const absUrl = (href, page) => {
  if (!href || href.startsWith("#")) return null;
  if (/^(https?:|mailto:|tel:)/i.test(href)) return href;
  return new URL(href, SITE + page).href;
};
const BLOCK = /<(div|p|h[1-6]|li|ul|ol|section|article|table|figure|blockquote)\b/i;

function pageText(html, page) {
  const code = [];
  // A code block becomes a fenced block, so a "# comment" in it cannot read as a heading.
  const fence = (inner) => {
    const body = decode(stripTags(inner)).replace(/^\n+|\s+$/g, "");
    code.push("```\n" + body + "\n```");
    return `\n\n\u0000${code.length - 1}\u0000\n\n`;
  };
  let t = html
    // Page chrome: header navigation, footer, skip link, "On this page"
    // menus, "Back to top" and buttons.
    .replace(/<header class="rx-head"[\s\S]*?<\/header>/g, "")
    .replace(/<footer class="rx-foot"[\s\S]*?<\/footer>/g, "")
    .replace(/<a class="rx-skip"[\s\S]*?<\/a>/g, "")
    .replace(/<a class="ux-top"[\s\S]*?<\/a>/g, "")
    .replace(/<nav\b[^>]*aria-label="[^"]*on this page"[\s\S]*?<\/nav>/gi, "")
    .replace(/<(style|script|svg|noscript|iframe|button)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<span class="katex-mathml">[\s\S]*?<\/span>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/gi, (_, inner) => fence(inner))
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) =>
      inner.includes("\n") ? fence(inner) : "`" + stripTags(inner).trim() + "`")
    // Links keep their target as Markdown, made absolute.
    .replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_, attrs, inner) => {
      const href = attrs.match(/\bhref="([^"]*)"/)?.[1];
      const url = href && absUrl(decode(href), page);
      if (BLOCK.test(inner)) return url ? `${inner}\n→ [${url.replace(/^https?:\/\//, "")}](${url})\n` : inner;
      const label = stripTags(inner).replace(/\s+/g, " ").trim().replace(/([[\]])/g, "\\$1");
      if (!label) return " ";
      return url ? ` [${label}](${url}) ` : ` ${label} `;
    })
    .replace(/<h([1-6])[^>]*>/gi, (_, n) => `\n\n${"#".repeat(Math.min(Number(n) + 1, 6))} `)
    .replace(/<\/h[1-6]>/gi, "\n")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<(br|hr)[^>]*>/gi, "\n")
    .replace(/<\/(p|div|tr|table|ul|ol|section|header|footer|li)>/gi, "\n")
    .replace(/<\/t[dh]>/gi, " | ")
    .replace(/<\/?(span|b|strong|em|i)\b[^>]*>/gi, " ")
    .replace(/<[^>]+>/g, "");
  t = decode(t)
    .split("\n")
    .map((l) => l.replace(/[ \t]+/g, " ").replace(/ ([,.;:!?)’”%])/g, "$1").replace(/([(“‘]) /g, "$1").trim())
    // Leftover control labels ("Open" on link cards) and empty list markers.
    .filter((l) => l !== "-" && l !== "|" && l !== "Open")
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => code[Number(i)]);
}

const header = `# Rokib Al Dhin Raadh — full site text

> Complete text of https://www.raadh.me/ and its pages (${routes.filter((r) => r.path !== "/" && !r.hidden && !r.canonical).map((r) => r.path).join(", ")}), generated at build time from the same render the site serves. Each page starts with a "Source:" line giving its URL.
> Curated summary: https://www.raadh.me/llms.txt
`;
const text = routes.filter((r) => !r.hidden && !r.canonical).map((r) => `\n---\nSource: ${SITE}${r.path === "/" ? "/" : r.path}\n\n${pageText(rendered[r.path], r.path)}\n`).join("");
fs.writeFileSync(path.join(dist, "llms-full.txt"), header + text);
console.log(`prerender: llms-full.txt ${(text.length / 1024).toFixed(0)} KB`);

// ── evidence.json: the /evidence page as structured data ───────────────────
const slug = (v) => v.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80).replace(/-+$/, "");
const seen = new Set();
const claims = evidence.flatMap((g) => g.rows.map((r) => {
  let id = slug(`${g.id} ${r.claim}`);
  for (let n = 2; seen.has(id); n++) id = `${slug(`${g.id} ${r.claim}`)}-${n}`;
  seen.add(id);
  return {
    id,
    section: g.title,
    claim: r.claim,
    detail: r.detail,
    status: r.status,
    sources: (r.source ?? []).map((s) => ({ ...s, href: absUrl(s.href, "/evidence") ?? `${SITE}/evidence${s.href}` })),
  };
}));
fs.writeFileSync(path.join(dist, "evidence.json"), JSON.stringify({
  subject: "Rokib Al Dhin Raadh",
  page: SITE + "/evidence",
  lastChecked: evidenceChecked,
  requestDocuments: "raadh@oxiedo.com",
  summary: { claims: claims.length, publicRecord: claims.filter((c) => c.status === "Public record").length },
  claims,
}, null, 2) + "\n");
console.log(`prerender: evidence.json (${claims.length} claims)`);

// ── sitemap.xml: generated on every build ──────────────────────────────────
// Pages and documents meant to be found in search. Add new pages and
// documents here. /llms-full.txt and /evidence.json are left out: they are
// machine-readable copies of pages already listed (llms-full.txt is also
// noindex, see vercel.json), and are linked from /llms.txt and /evidence.
// llms.txt names the manifesto (under Optional, as aims rather than results) only once it is live.
if (SHOW_MANIFESTO) {
  const llmsPath = path.join(dist, "llms.txt");
  const llms = fs.readFileSync(llmsPath, "utf8");
  const line = "- [The OXIEDO manifesto](https://oxiedo.com/manifesto): beliefs and aims, not results; republished in full at https://www.raadh.me/manifesto. For what OXIEDO does and has shown, see the sections above.";
  if (!llms.includes("## Optional")) throw new Error("llms.txt: expected an Optional section for the manifesto line");
  if (!llms.includes(line)) fs.writeFileSync(llmsPath, llms.replace(/(## Optional\n\n[^\n]*\n\n)/, `$1${line}\n`));
}

const SITEMAP = [
  { loc: "/", freq: "weekly", prio: "1.0", name: "Home", note: "Profile, publications, news and talks" },
  { loc: "/research", freq: "monthly", prio: "0.9", name: "Research: ORMAS", note: "Working to open the black box of neural network training: method, 383 experiments, stability analysis" },
  { loc: "/evidence", freq: "monthly", prio: "0.9", name: "Evidence", note: "Every claim on the site, with its source" },
  { loc: "/work", freq: "monthly", prio: "0.8", name: "Work: OXIEDO", note: "Working to open the black box of neural network training, so AI needs less compute; then prior work: OXIMO, Black Bloxie, ventures" },
  { loc: "/about", freq: "monthly", prio: "0.8", name: "About", note: "Recognition, background, education and contact" },
  { loc: "/deepmath", freq: "weekly", prio: "0.7", name: "DeepMath 2026 paper and poster", note: "Peer-reviewed stability paper, poster, figures and questions" },
  { loc: "/lunar-fire-safety", freq: "monthly", prio: "0.7", name: "Lunar fire safety (side project, prior work)", note: "A fire-safety problem in NASA's plans for the Moon, with registered predictions" },
  { loc: "/how-reviewers-read", freq: "monthly", prio: "0.7", name: "How reviewers actually read your paper", note: "Article, December 2026" },
  { loc: "/dead-channels", freq: "monthly", prio: "0.7", name: "VGG-19-BN spends 18.6% of its compute on dead channels", note: "Article, November 2026" },
  { loc: "/articles", freq: "weekly", prio: "0.6", name: "Articles", note: "Writing on neural network training" },
  { loc: "/assets/pdf/Rokib_Al_Dhin_Raadh_CV.pdf", file: "dist/assets/pdf/Rokib_Al_Dhin_Raadh_CV.pdf", freq: "monthly", prio: "0.8", name: "Curriculum vitae" },
  { loc: "/assets/pdf/oxiedo_academic_research_paper.pdf", file: "dist/assets/pdf/oxiedo_academic_research_paper.pdf", freq: "yearly", prio: "0.6", name: "OXIMO technical report" },
  { loc: "/assets/pdf/oxiedo_investor_whitepaper.pdf", file: "dist/assets/pdf/oxiedo_investor_whitepaper.pdf", freq: "yearly", prio: "0.6", name: "OXIEDO whitepaper", investment: true },
  { loc: "/assets/pdf/oxiedo_pitch_deck.pdf", file: "dist/assets/pdf/oxiedo_pitch_deck.pdf", freq: "monthly", prio: "0.6", name: "OXIEDO pitch deck", investment: true },
  { loc: "/llms.txt", file: "dist/llms.txt", freq: "weekly", prio: "0.5", name: "llms.txt: profile for AI assistants" },
].filter((e) => (SHOW_INVESTMENT || !e.investment)); // hidden entries stay on disk, unlisted
// /manifesto is never listed: its canonical is the original on oxiedo.com.
const missing = routes.filter((r) => !r.hidden && !r.noSitemap && !SITEMAP.some((e) => e.loc === r.path)).map((r) => r.path);
if (missing.length) throw new Error(`sitemap: add ${missing.join(", ")} to SITEMAP in scripts/prerender.mjs`);
const xmlEsc = (v) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const urls = SITEMAP.map((e) => {
  if (e.file) {
    const raw = fs.readFileSync(path.join(root, e.file));
    e.lastmod = e.file.endsWith(".txt") ? dateFor(e.loc, noVersion(raw.toString("utf8")), raw) : dateFor(e.loc, raw);
  } else {
    e.lastmod = lastmod[e.loc];
  }
  const image = !e.file && pages[e.loc]?.image
    ? `\n    <image:image>\n      <image:loc>${SITE}${xmlEsc(pages[e.loc].image)}</image:loc>\n    </image:image>`
    : "";
  return `  <url>\n    <loc>${SITE}${xmlEsc(e.loc)}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.freq}</changefreq>\n    <priority>${e.prio}</priority>${image}\n  </url>`;
});
fs.writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/sitemap.css"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`);
fs.writeFileSync(statePath, JSON.stringify(nextState, null, 2) + "\n");
const changed = SITEMAP.filter((e) => e.lastmod === today).length;
console.log(`prerender: sitemap.xml (${urls.length} URLs, ${changed} dated ${today})`);

// ── /sitemap: the same list as a page for people, with copy buttons ─────────
// Generated here (not a React route) from SITEMAP, so it is always in step
// with sitemap.xml. Served at /sitemap through cleanUrls.
const htmlEsc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const latest = SITEMAP.map((e) => e.lastmod).sort().at(-1);
const groups = [
  ["Pages", SITEMAP.filter((e) => !e.file)],
  ["Documents", SITEMAP.filter((e) => e.file && e.loc.endsWith(".pdf"))],
  ["For AI assistants", SITEMAP.filter((e) => e.file && e.loc.endsWith(".txt"))],
];
const card = (e) => {
  const url = SITE + e.loc;
  const img = !e.file && pages[e.loc]?.image;
  return `<li class="row">
  <div class="main"><a class="name" href="${htmlEsc(e.loc)}">${htmlEsc(e.name)}</a>${e.note ? `<p class="note">${htmlEsc(e.note)}</p>` : ""}<span class="url">${htmlEsc(url.replace("https://", ""))}</span></div>
  <div class="meta"><span><b>Updated</b>${e.lastmod}</span><span class="prio"><b>Priority</b><i><em style="width:${Number(e.prio) * 100}%"></em></i></span></div>
  ${img ? `<a class="thumb" href="${htmlEsc(e.loc)}" tabindex="-1" aria-hidden="true"><img src="${htmlEsc(img)}" alt="" loading="lazy" width="150" height="79"></a>` : `<span class="thumb is-empty"></span>`}
</li>`;
};
const allUrls = SITEMAP.map((e) => SITE + e.loc).join("\n");
const sitemapPage = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sitemap · Rokib Al Dhin Raadh</title>
<meta name="description" content="Every page, document and AI-readable file on raadh.me, with when each last changed.">
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${SITE}/sitemap">
<link rel="icon" href="/favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Funnel+Sans:wght@400;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;600&display=swap">
<style>
:root{--bg:#e7e7e2;--paper:#fbfbf9;--ink:#0f1516;--ink2:#4d575a;--teal:#0b404d;--lime:#d8ee96;--line:rgba(11,64,77,.16)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Funnel Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.top{height:6px;background:var(--teal)}
.wrap{max-width:1080px;margin:0 auto;padding:48px 24px 72px}
.brand{font-family:"Instrument Serif",Georgia,serif;font-size:26px;color:var(--teal);text-decoration:none}
.eb{font-family:"JetBrains Mono",monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--ink2);margin:44px 0 10px;display:flex;align-items:center;gap:10px}
.eb::before{content:"";width:28px;height:1px;background:var(--teal)}
h1{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:clamp(44px,7vw,72px);line-height:.98;letter-spacing:-.02em;color:var(--teal);margin:0 0 18px}
h1 em{font-style:italic;color:#146273}
.lead{font-size:17px;line-height:1.6;color:var(--ink2);max-width:62ch;margin:0 0 28px}
.copy{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;margin:0 0 28px}
.copy-box{background:var(--paper);border:1px solid var(--line);border-top:3px solid var(--teal);padding:14px 16px}
.copy-box label{display:block;font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--teal);margin-bottom:8px}
.copy-row{display:flex;gap:8px;align-items:stretch}
.copy-row input,.copy-row textarea{flex:1;min-width:0;font-family:"JetBrains Mono",monospace;font-size:13px;color:var(--ink);background:#f1f1ec;border:1px solid var(--line);padding:9px 10px;resize:none;line-height:1.5}
.copy-row textarea{white-space:pre;overflow-x:auto}
.copy-row button{flex:none;font-family:"JetBrains Mono",monospace;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:var(--teal);border:0;padding:0 16px;cursor:pointer;min-height:40px}
.copy-row button:hover{background:#146273}.copy-row button.ok{background:#3e9b62}
.copy-hint{margin:8px 0 0;font-size:12.5px;line-height:1.5;color:var(--ink2)}
.copy-hint a{color:var(--teal)}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);margin:0 0 40px}
.stat{background:var(--teal);color:#e9f1f2;padding:16px 18px}
.stat b{display:block;font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:36px;line-height:1;color:var(--lime)}
.stat span{font-size:13px}
h2{font-family:"JetBrains Mono",monospace;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--teal);margin:36px 0 12px;display:flex;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:10px}
h2 small{color:var(--ink2);font-weight:400}
ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.row{display:grid;grid-template-columns:minmax(0,1fr) 210px 150px;gap:20px;align-items:center;background:var(--paper);border:1px solid var(--line);padding:16px 18px;transition:border-color .2s,transform .2s}
.row:hover{border-color:rgba(11,64,77,.42);transform:translateY(-1px)}
.name{font-size:18px;font-weight:600;color:var(--ink);text-decoration:none}
.name:hover{color:var(--teal);text-decoration:underline;text-underline-offset:3px}
.note{margin:4px 0 6px;font-size:14px;line-height:1.45;color:var(--ink2)}
.url{display:block;font-family:"JetBrains Mono",monospace;font-size:12px;color:#6b7477;word-break:break-all}
.meta{display:flex;flex-direction:column;gap:8px;font-family:"JetBrains Mono",monospace;font-size:12px;color:var(--ink2)}
.meta b{display:inline-block;width:70px;font-weight:400;text-transform:uppercase;letter-spacing:.06em;font-size:10.5px;color:#6b7477}
.prio{display:flex;align-items:center}.prio i{display:inline-block;width:110px;height:6px;background:rgba(11,64,77,.12)}.prio em{display:block;height:100%;background:var(--teal)}
.thumb{display:block;width:150px}.thumb img{display:block;width:150px;height:auto;aspect-ratio:1200/630;object-fit:cover;border:1px solid var(--line)}
.foot{margin-top:44px;padding-top:18px;border-top:1px solid var(--line);font-size:13.5px;line-height:1.6;color:var(--ink2)}
.foot a{color:var(--teal)}
@media (max-width:820px){.copy{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.row{grid-template-columns:1fr;gap:12px}.meta{flex-direction:row;flex-wrap:wrap;gap:14px}.thumb,.thumb img{width:100%;max-width:360px}.thumb.is-empty{display:none}}
</style>
</head>
<body>
<div class="top"></div>
<main class="wrap">
<a class="brand" href="/">Rokib Al Dhin Raadh</a>
<p class="eb">Sitemap</p>
<h1>Every page on <em>raadh.me.</em></h1>
<p class="lead">This is the list search engines and AI assistants use to find the site. Every page, document and AI-readable file is below, with when it last changed. It is rebuilt on every deploy.</p>
<div class="copy">
  <div class="copy-box">
    <label for="sm-url">Sitemap URL</label>
    <div class="copy-row"><input id="sm-url" readonly value="${SITE}/sitemap.xml"><button type="button" data-copy="sm-url">Copy</button></div>
    <p class="copy-hint">Paste into Google Search Console or Bing Webmaster Tools, under Sitemaps. <a href="/sitemap.xml">Open the XML</a>.</p>
  </div>
  <div class="copy-box">
    <label for="sm-all">All ${SITEMAP.length} URLs, one per line</label>
    <div class="copy-row"><textarea id="sm-all" readonly rows="3" wrap="off">${htmlEsc(allUrls)}</textarea><button type="button" data-copy="sm-all">Copy</button></div>
    <p class="copy-hint">For requesting indexing page by page. Last change: <b>${latest}</b>.</p>
  </div>
</div>
<div class="stats">
  <div class="stat"><b>${SITEMAP.length}</b><span>URLs in total</span></div>
  ${groups.map(([t, l]) => `<div class="stat"><b>${l.length}</b><span>${t === "For AI assistants" ? "files for AI assistants" : t.toLowerCase()}</span></div>`).join("")}
</div>
${groups.filter(([, l]) => l.length).map(([t, l]) => `<h2>${t} <small>${l.length}</small></h2>\n<ul>\n${l.map(card).join("\n")}\n</ul>`).join("\n")}
<p class="foot">Machine-readable version: <a href="/sitemap.xml">sitemap.xml</a> (Sitemaps protocol 0.9, with image extensions). Every claim on the site is listed with its source on the <a href="/evidence">evidence page</a>.<br>© Rokib Al Dhin Raadh · <a href="/">raadh.me</a></p>
</main>
<script>
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-copy]");
  if (!b) return;
  var el = document.getElementById(b.getAttribute("data-copy"));
  var done = function () { var t = b.textContent; b.textContent = "Copied"; b.classList.add("ok"); setTimeout(function () { b.textContent = t; b.classList.remove("ok"); }, 1600); };
  var fallback = function () { el.focus(); el.select(); try { document.execCommand("copy"); } catch (x) {} done(); };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(el.value).then(done, fallback); else fallback();
});
document.querySelectorAll("#sm-url, #sm-all").forEach(function (el) { el.addEventListener("focus", function () { el.select(); }); });
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(dist, "sitemap.html"), sitemapPage);
console.log("prerender: /sitemap -> sitemap.html");

// The manifest was only needed here; do not deploy it.
fs.rmSync(path.join(dist, ".vite"), { recursive: true, force: true });
