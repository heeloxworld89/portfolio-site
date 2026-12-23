// Renders the link-preview (Open Graph) images in public/og/ with the site's
// own fonts and colours. Run from the repo root: node assets-source/og/make.cjs
// (needs Playwright). Bump VERSION when the images change, so WhatsApp,
// LinkedIn and X fetch the new file instead of a cached one. Pass card names
// to render only those, e.g. node assets-source/og/make.cjs dead-channels
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const VERSION = "v9";
const dir = __dirname;
const b64 = (f) => fs.readFileSync(path.join(dir, f)).toString("base64");
const portrait = "data:image/webp;base64," + fs.readFileSync("public/assets/images/portrait.webp").toString("base64");
const font = (fam, file, style = "normal") =>
  `@font-face{font-family:'${fam}';font-style:${style};font-weight:300 800;src:url(data:font/woff2;base64,${b64("fonts/" + file)}) format('woff2')}`;
const fonts = [
  font("Funnel Sans", "FunnelSans.woff2"),
  font("Instrument Serif", "InstrumentSerif.woff2"),
  font("Instrument Serif", "InstrumentSerif-Italic.woff2", "italic"),
  font("JetBrains Mono", "JetBrainsMono.woff2"),
].join("");

const cards = {
  home: {
    k: "Founder & CEO, OXIEDO · Dhaka",
    name: true,
    t: "Founder of OXIEDO: working to open the black box of neural network training, so AI needs less compute.",
    chips: [["Foresight Institute", "Technical Grant Advisor"], ["DeepMath 2026", "Accepted"], ["IEEE TNNLS", "Reviewer at 18"]],
    right: "portrait",
  },
  research: {
    k: "Technology · ORMAS",
    h: "The neural network that <em>repairs itself.</em>",
    t: "Finds, fixes and records its own failures mid-training. Stability proof accepted at DeepMath 2026.",
    chips: [["383", "experiments"], ["DeepMath 2026", "Accepted"], ["Open", "preprint + code"]],
    right: "result",
  },
  work: {
    k: "Company · OXIEDO",
    h: "Working to open the black box of <em>neural network training.</em>",
    t: "So AI needs less compute. ORMAS shows ML teams which parts of a network are learning, failing or dead while it trains.",
    chips: [["Less compute", "the mission"], ["ORMAS", "transparent training"], ["ormas-monitor", "1,700+ downloads"]],
    right: "company",
  },
  about: {
    k: "About · Founder & CEO, OXIEDO",
    name: true,
    t: "Technical Grant Advisor at Foresight Institute at eighteen, and sole author of a peer-reviewed DeepMath 2026 paper.",
    chips: [["Foresight Institute", "Technical Grant Advisor"], ["4", "papers in 2026"], ["7", "MIT programs"]],
    right: "portrait",
  },
  // Article card: the article's own title, description and figures; no right panel.
  "dead-channels": {
    k: "Rokib Al Dhin Raadh · Independent researcher, Dhaka",
    h: "VGG-19-BN spends 18.6% of its compute on <em>channels that output zero</em>",
    t: "292 channels in torchvision's VGG-19-BN output exactly 0 on 10,000 test photos. Cutting them changed no answers and saved 18.6% of the operations.",
    chips: [["292 of 5,504", "flagged channels"], ["18.6%", "fewer operations"], ["10,000", "test photos"]],
    wide: true,
  },
  "how-reviewers-read": {
    k: "Rokib Al Dhin Raadh · Article",
    h: "How reviewers <em>actually read</em> your paper",
    t: "Reviewers skim a paper along a predictable path. Five rules for papers that survive it, from Figure 1 to matching every verb to its evidence.",
    chips: [["Figure 1", "tells the whole story"], ["1", "contribution"], ["prove ≠ observe", "verbs are claims"]],
    wide: true,
  },
  "lunar-fire-safety": {
    k: "Side project · Lunar fire safety",
    h: "An exact rule for a fire-safety question in <em>NASA's plans for the Moon.</em>",
    t: "NASA's lunar habitats are planned to run at 34% oxygen, above most of its fire data. An exact rule for carrying fire tests there, checked on NASA's own data.",
    chips: [["34%", "oxygen planned"], ["0 vs 38 of 44", "failures let through"], ["Pre-flight", "FM2 predictions"]],
    wide: true,
  },
};

const right = {
  portrait: `<div class="pwrap"><div class="ring"></div><img class="portrait" src="${portrait}"></div>`,
  result: `<div class="panel"><div class="pk">Two trained layers zeroed mid-training</div>
    <div class="bar"><div class="bt"><span>ORMAS</span><b>80.3%</b></div><div class="tr"><i style="width:80.3%"></i></div></div>
    <div class="bar bad"><div class="bt"><span>Standard network</span><b>10.0%</b></div><div class="tr"><i style="width:10%"></i></div></div>
    <div class="pf">+70.3 points recovered · CIFAR-10 · 3 seeds</div></div>`,
  company: `<div class="panel co"><div class="pk">OXIEDO</div><div class="cob">Less<br>compute</div>
    <div class="pf">Working toward training that spends compute only where the network is learning.</div></div>`,
};

const html = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:#e7e7e2;font-family:'Funnel Sans',sans-serif;color:#0f1516}
.field{position:absolute;right:-260px;top:-200px;width:1000px;height:760px;filter:blur(70px);opacity:.8;transform:rotate(-12deg);
  background:radial-gradient(40% 45% at 60% 38%,rgba(100,205,221,.85),transparent 70%),radial-gradient(38% 40% at 42% 66%,rgba(152,224,160,.8),transparent 70%),radial-gradient(30% 34% at 30% 80%,rgba(216,238,150,.75),transparent 70%)}
.top{position:absolute;left:0;right:0;top:0;height:8px;background:#0b404d}
.l{position:absolute;left:72px;top:70px;width:640px;bottom:64px;display:flex;flex-direction:column}
.k{display:flex;align-items:center;gap:12px;font-family:'JetBrains Mono',monospace;font-size:17px;letter-spacing:.1em;text-transform:uppercase;color:#273033}
.k i{width:10px;height:10px;border-radius:50%;background:#3e9b62;box-shadow:0 0 0 5px rgba(62,155,98,.18)}
.n{font-family:'Instrument Serif',serif;font-size:84px;line-height:.95;letter-spacing:-.02em;color:#0b404d;margin-top:26px}
.h{font-family:'Instrument Serif',serif;font-size:72px;line-height:.98;letter-spacing:-.02em;color:#0b404d;margin-top:24px}
.h em{font-style:italic;color:#146273}
.t{font-size:29px;line-height:1.38;color:#273033;margin-top:24px;max-width:630px}
.chips{display:flex;gap:10px;margin-top:auto}
.l.wide{width:1056px}.l.wide .h{font-size:66px}.l.wide .t{max-width:960px;font-size:27px}
.chip{background:rgba(251,251,249,.85);border:1px solid rgba(11,64,77,.28);border-top:3px solid #0b404d;padding:14px 18px}
.chip b{display:block;font-size:22px;font-weight:700;color:#0f1516}
.chip span{display:block;font-family:'JetBrains Mono',monospace;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:#4d575a;margin-top:3px}
.url{position:absolute;right:56px;bottom:40px;font-family:'JetBrains Mono',monospace;font-size:18px;letter-spacing:.06em;color:#0b404d}
.pwrap{position:absolute;right:70px;top:78px;width:400px;height:400px}
.ring{position:absolute;inset:-18px;border-radius:50%;border:1.5px dashed rgba(11,64,77,.4)}
.portrait{width:400px;height:400px;border-radius:50%;object-fit:cover;object-position:50% 30%;box-shadow:0 30px 60px -30px rgba(11,64,77,.6)}
.panel{position:absolute;right:64px;top:90px;width:410px;background:linear-gradient(135deg,#082f39,#0b404d 55%,#155e5a);color:#eef6f3;padding:34px 34px 30px}
.pk{font-family:'JetBrains Mono',monospace;font-size:14px;letter-spacing:.1em;text-transform:uppercase;color:#d8ee96;margin-bottom:22px}
.bar{margin-bottom:22px}.bt{display:flex;justify-content:space-between;align-items:baseline;font-size:18px;font-weight:600}
.bt b{font-family:'Instrument Serif',serif;font-weight:400;font-size:52px;color:#fbfbf9}
.bad .bt b{color:#e7a08d}.tr{height:10px;background:rgba(255,255,255,.14);margin-top:6px}.tr i{display:block;height:100%;background:#d8ee96}.bad .tr i{background:#e7a08d}
.pf{font-size:16px;line-height:1.5;color:rgba(240,247,245,.85);border-top:1px solid rgba(240,247,245,.2);padding-top:14px}
.cob{font-family:'Instrument Serif',serif;font-size:60px;line-height:.98;color:#fbfbf9;margin-bottom:24px}
</style></head><body><div class="field"></div><div class="top"></div>
<div class="l${c.wide ? " wide" : ""}"><div class="k"><i></i>${c.k}</div>
${c.name ? `<div class="n">Rokib Al Dhin Raadh</div>` : `<div class="h">${c.h}</div>`}
<div class="t">${c.t}</div>
<div class="chips">${c.chips.map(([b, s]) => `<div class="chip"><b>${b}</b><span>${s}</span></div>`).join("")}</div></div>
${c.right ? right[c.right] : ""}<div class="url">raadh.me</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const only = process.argv.slice(2);
  for (const [k, c] of Object.entries(cards)) {
    if (only.length && !only.includes(k)) continue;
    await p.setContent(html(c), { waitUntil: "load" });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    const out = `public/og/${k}-${VERSION}.jpg`;
    await p.screenshot({ path: out, type: "jpeg", quality: 90 });
    console.log(out);
  }
  await b.close();
})();
