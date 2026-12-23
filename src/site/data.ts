// Single source for the facts the profile pages repeat.

export const CV_VERSION = "2026-12-23b";

/** Investment and fundraising content (investor deck, oxiedo.com/invest, the
 *  round, use of funds, "raising capital"). The text stays in the code; while
 *  this is false none of it is rendered, so it is absent from the published
 *  HTML, llms-full.txt and the sitemap, not merely hidden. Set to true to
 *  bring it all back. */
export const SHOW_INVESTMENT = false;
// On since oxiedo.com/manifesto went live (15 December 2026). Off would hide raadh.me/manifesto again.
export const SHOW_MANIFESTO = true;

export const links = {
  cv: `/assets/pdf/Rokib_Al_Dhin_Raadh_CV.pdf?v=${CV_VERSION}`,
  preprint: "https://zenodo.org/records/21730363",
  doi: "https://doi.org/10.5281/zenodo.21730363",
  // Second preprint, 20 Nov 2026 (under review; venue not named while review is ongoing).
  resets: "https://zenodo.org/records/24406555",
  resetsDoi: "https://doi.org/10.5281/zenodo.24406555",
  // Spacecraft fire-safety preprint, 22 Nov 2026, with registered FM2 predictions.
  fire: "https://zenodo.org/records/24435363",
  fireDoi: "https://doi.org/10.5281/zenodo.24435363",
  fireCode: "https://zenodo.org/records/24435363/files/Raadh_2026_preprint_v1_code_data.zip?download=1",
  fireRegistered: "https://zenodo.org/records/24435363/files/f1_band.out?download=1",
  code: "https://anonymous.4open.science/r/ormas-EB73/README.md",
  archive: "https://drive.google.com/file/d/1CDaMIpTZ_8Mkot9D-O7JU29mDopq_Bdl/view",
  oximoCode: "https://anonymous.4open.science/r/oximo-5C73/README.md",
  deepmath: "https://deepmath-conference.com/",
  oxiedo: "https://oxiedo.com",
  manifesto: "https://oxiedo.com/manifesto",
  invest: "https://oxiedo.com/invest",
  deck: "/assets/pdf/oxiedo_pitch_deck.pdf",
  techPaper: "/assets/pdf/oxiedo_academic_research_paper.pdf",
  whitepaper: "/assets/pdf/oxiedo_investor_whitepaper.pdf",
  orcid: "https://orcid.org/0009-0003-1178-5296",
  openreviewProfile: "https://openreview.net/profile?id=~Rokib_Al_Dhin_Raadh1",
  github: "https://github.com/raad-x",
  x: "https://x.com/Raad_X_",
  substack: "https://rokibraadh.substack.com/",
  youtube: "https://www.youtube.com/@rokibraadh",
  founderEmail: "raadh@oxiedo.com",
  email: "raadh@oxiedo.com",
  neurips: "https://trustworthy-ai-for-good.github.io/",
  neuripsReviewers: "https://trustworthy-ai-for-good.github.io/#reviewers",
  openreview: "https://openreview.net/forum?id=kowltBZEIv",
  poster: "/deepmath",
  cohereTalk: "https://luma.com/p28sna3q",
  iarco: "https://iarco.org/2026-winners",
  monitor: "https://pypi.org/project/ormas-monitor/",
  monitorDocs: "https://oxiedo.github.io/ormas-monitor/",
  monitorDownloads: "https://pepy.tech/projects/ormas-monitor",
  dlct: "https://mlcollective.org/dlct/",
  // Slides of the DLCT talk, 4 Dec 2026 (48 slides: 35 in the talk, a Q&A slide, backups and references).
  dlctSlides: "/assets/pdf/Raadh_DLCT_2026_Dead_Channels_in_Published_Models.pdf",
  // Foresight Institute's AI for Science & Safety grants (technical grant advisor).
  foresight: "https://foresight.org/grants/grants-ai-for-science-safety/",
  // 2nd MATH4AI Workshop at AAAI-27, Montréal, 22 Feb 2027 (reviewer).
  math4ai: "https://sites.google.com/view/math4aiworkshop2027",
  calendly: "https://calendly.com/raadh",
  posterPdf: "/assets/pdf/DeepMath2026_Poster_Raadh_A0.pdf?v=20261023",
  programme: "https://drive.google.com/file/d/1b_d27WosXvAi9IVP1lDwCBilCDe5oCGz/view",
  // Slides of the Cohere Labs talk, 2 Nov 2026 (37 slides, with both proofs and the corrections).
  cohereSlides: "/assets/pdf/Raadh_CohereLabs_2026_When_the_Update_Is_Not_a_Gradient.pdf",
  // YouTube link to the recording of the Cohere Labs talk. Leave "" until it
  // is published; every "Watch the talk" button and player appears once set.
  cohereRecording: "https://www.youtube.com/watch?v=R75wEi3Ti-M",
  // Still frame for the click-to-play placeholder (saved from the video).
  coherePoster: "/assets/images/talks/cohere-labs-2026.jpg",
};

/** YouTube video id from a watch, youtu.be, shorts or embed URL ("" if none). */
export function youtubeId(url: string): string {
  const m = url.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/);
  return m ? m[1] : "";
}

export type NewsItem = { date: string; kind: string; title: string; body: string; href?: string };

export const news: NewsItem[] = [
  {
    date: "17 Dec 2026", kind: "Admission",
    title: "Offered admission to Tetr College of Business, with a USD 100,000 scholarship",
    body: "Tetr College of Business offered Raadh conditional admission to its Bachelor of Science in Artificial Intelligence (Class of 2031), with the Entrepreneur & Innovation Scholarship, valued at USD 100,000.",
  },
  {
    date: "Dec 2026", kind: "Role",
    title: "Joins Foresight Institute as a Technical Grant Advisor",
    body: "Raadh joined Foresight Institute as a Technical Grant Advisor for its AI for Science & Safety grants, which fund open AI-for-science and AI safety projects. He reviews the proposals in his area for each request for proposals. Founded in 1986, Foresight is the research organization behind the Feynman Prize in Nanotechnology.",
    href: links.foresight,
  },
  {
    date: "Dec 2026", kind: "Service",
    title: "Reviewer for the MATH4AI Workshop at AAAI-27",
    body: "Raadh is a reviewer for the 2nd MATH4AI Workshop, “Foretelling the Future of AI through Mathematical Foundations: From Learning Architectures to Trustworthy Agents,” at AAAI-27 in Montréal (22 February 2027), organised by Gitta Kutyniok (LMU Munich), Michael K. Ng (Hong Kong Baptist University), Simon See (NVIDIA) and John Sous (Yale). It is his third reviewer role, after IEEE TNNLS and the NeurIPS 2026 Workshop on Trustworthy AI for Good.",
    href: links.math4ai,
  },
  {
    date: "2026", kind: "Study",
    title: "Paid reviewer in a Johns Hopkins study of AI-assisted peer review",
    body: "Raadh reviewed assigned papers with an AI assistant as a paid reviewer in “Building AI for Democracy and Democracy for AI”, a study by the Normativity Lab at Johns Hopkins University, led by Prof. Gillian Hadfield. It is a research-study role, not a journal or conference reviewer role.",
  },
  {
    date: "Dec 2026", kind: "Selection",
    title: "Joining the online pilot of the Iliad Intensive",
    body: "Iliad, which runs month-long intensives in the mathematics of AI alignment, invited Raadh to the online pilot of the Iliad Intensive, run with Lens Academy from 14 to 18 December 2026.",
  },
  {
    date: "4 Dec 2026", kind: "Invited talk",
    title: "Invited talk at Deep Learning: Classics and Trends (ML Collective)",
    body: "Raadh gave an invited talk at Deep Learning: Classics and Trends, ML Collective's weekly research reading group, run by Rosanne Liu and Jason Yosinski since 2018. “Dead channels in published models: what you can prove, and what you can only measure” followed one question through three steps: building ORMAS, proving when self-repair is safe (the DeepMath paper), and measuring dead channels in published torchvision models. The slides are public, with the backup proofs and a slide answering the main Q&A question.",
    href: links.dlctSlides,
  },
  {
    date: "Dec 2026", kind: "Software",
    title: "ormas-monitor passes 1,700 downloads",
    body: "ormas-monitor, the open training monitor built on the DeepMath result, passed 1,700 downloads on PyPI in its first five weeks, by the public pepy.tech counter.",
    href: links.monitorDownloads,
  },
  {
    date: "22 Nov 2026", kind: "Preprint",
    title: "An exact rule for a fire-safety question in NASA's plans for the Moon",
    body: "NASA's lunar habitats are planned to run at 34% oxygen, and NASA's own engineering review says it has limited fire data above 30%. Raadh's side project, built on the same theory as ORMAS, gives the exact rule for when a fire test passed in one cabin atmosphere still holds in another, checks it against NASA's White Sands data for 22 materials (NASA's rule allows no known failure; judging by oxygen share alone allows one on 38 of 44 moves), and registers predictions for FM2, which its team calls the first combustion experiments on another world, before it flies.",
    href: "/lunar-fire-safety",
  },
  {
    date: "20 Nov 2026", kind: "Preprint",
    title: "New preprint: Dead BatchNorm–ReLU Units Need Resets",
    body: "A sole-authored follow-up to the DeepMath paper, now under review. It proves that gradient training cannot revive a dead BatchNorm–ReLU unit and that redrawing its filter is not enough either: the reset must also write the BatchNorm scale and shift. It then gives a stability guarantee for the resets themselves, if they are spaced far enough apart. On CIFAR-10 (three seeds), a filter-only redraw leaves the block at 10.00% with exactly zero gradient; resetting only BatchNorm recovers it to 81.2 ± 0.7%.",
    href: links.resets,
  },
  {
    date: "19 Nov 2026", kind: "Service",
    title: "Recruited at 18 as a reviewer for IEEE Transactions on Neural Networks and Learning Systems",
    body: "At 18, before starting university and with no institutional affiliation, Raadh was recruited as a reviewer for IEEE Transactions on Neural Networks and Learning Systems (IEEE TNNLS) by Associate Editor Prof. Jindong Wang of William & Mary. He is reviewing a manuscript for the journal and has been added to its reviewer database. Manuscripts under review are confidential, so the paper is not named.",
  },
  {
    date: "Nov 2026", kind: "Selection",
    title: "Final round of The Residency in San Francisco",
    body: "Raadh reached the final round of The Residency, a three-month residency in San Francisco for deep-tech founders and researchers.",
  },
  {
    date: "2 Nov 2026", kind: "Invited talk",
    title: "Invited talk at Cohere Labs on the stability of self-repairing training",
    body: "Raadh gave an invited talk at Cohere Labs, “When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network Training.” The talk covered why self-repairing training converges although its updates are not gradients, and where the proof stops. The recording is on Cohere's YouTube channel, and the slides are public.",
    href: links.cohereTalk,
  },
  {
    date: "29 Oct 2026", kind: "Conference",
    title: "Poster presented at DeepMath 2026, The Ohio State University",
    body: "The paper was shown at the DeepMath 2026 poster session in Columbus, one of 41 papers accepted to the Conference on the Mathematical Theory of Deep Neural Networks. The same poster session included papers co-authored by René Vidal, Richard Baraniuk and Laura Balzano; invited speakers included Alfred Hero (Michigan), Yuting Wei (Wharton) and Randall Balestriero (Brown). Prof. Zhihui Zhu of The Ohio State University printed and displayed the poster.",
    href: links.poster,
  },
  {
    date: "23 Oct 2026", kind: "Software",
    title: "ormas-monitor released on PyPI",
    body: "An open training monitor for PyTorch that implements the dead-channel result from the DeepMath paper as a runtime check, with per-layer alarms, optional repair and a tamper-evident log.",
    href: links.monitor,
  },
  {
    date: "30 Sep 2026", kind: "Peer review",
    title: "Stability paper accepted at DeepMath 2026 after double-blind review",
    body: "“Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics” was accepted after double-blind review at DeepMath 2026, the Conference on the Mathematical Theory of Deep Neural Networks, hosted by The Ohio State University. Raadh is the sole author.",
    href: links.openreview,
  },
  {
    date: "Sep 2026", kind: "Service",
    title: "Reviewer for the NeurIPS 2026 Workshop on Trustworthy AI for Good",
    body: "Raadh reviewed submissions on mechanistic interpretability, attribution, model auditing and post-deployment monitoring for the workshop, held at the Palais des Congrès de Paris on 12 December 2026. The workshop lists him among its reviewers.",
    href: links.neuripsReviewers,
  },
  {
    date: "Sep 2026", kind: "Company",
    title: "Freshmango offer; finalist for The Bridge by Entrepreneur First",
    body: "The Freshmango accelerator offered OXIEDO a place, and Raadh was a finalist for The Bridge by Entrepreneur First in San Francisco.",
  },
  {
    date: "25 Sep 2026", kind: "Community",
    title: "Invited into the Cohere Labs research community",
    body: "Cohere Labs, the research lab of Cohere in Toronto, invited Raadh into its research community on the basis of ORMAS, which it described as showing “remarkable initiative in ML safety and auditability.”",
  },
  {
    date: "Sep 2026", kind: "Competition",
    title: "IARCO 2026 finalist, ranked 24th of 145 in the Junior division",
    body: "His research proposal, “Can a Machine’s Own Failure Record Be Read? Evaluating the Human Usability and Reliability of Automatically Generated Neural Network Incident Logs,” was ranked 24th of 145 in the Junior division of the International Academic Research Competition, which drew about 500 participants from 60 countries.",
    href: links.iarco,
  },
  {
    date: "1 Aug 2026", kind: "Publication",
    title: "ORMAS paper and code released",
    body: "The full paper and a 36-page supplement are public on Zenodo (DOI 10.5281/zenodo.21730363), with code that reproduces all 383 experiments.",
    href: links.preprint,
  },
  {
    date: "Jul 2026", kind: "Recognition",
    title: "Highest-ranked application in the Cosmos Institute review cycle",
    body: "The ORMAS application was the highest-ranked in its Cosmos Institute review cycle and was invited to the technical track.",
  },
];

/** Talks and presentations, newest last. Status ("Upcoming" / "Presented")
 *  is worked out at build time from the end date. */
export type Talk = {
  id: string; start: string; end: string; day: string; month: string; time?: string;
  kind: string; host: string; logo: string; title: string; where: string; note: string;
  /** Word mark shown instead of a logo image when `logo` is empty. */
  mark?: string;
  href: string; hrefLabel: string;
  /** Slides (PDF), shown as a second link when present. */
  slides?: string;
  /** Recording of the talk, shown as a third link when present. */
  recording?: string;
  /** Article on this site that covers the talk's subject, shown as a link when present. */
  article?: string;
};
export const talks: Talk[] = [
  {
    id: "deepmath-2026", start: "2026-10-29", end: "2026-10-29", day: "29", month: "Oct 2026",
    kind: "Poster", host: "DeepMath 2026", logo: "/assets/images/logos/deepmath.png",
    title: "Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics",
    where: "The Ohio State University, Columbus, OH",
    note: "Poster session of the Conference on the Mathematical Theory of Deep Neural Networks. One of 41 accepted papers, alongside papers from René Vidal's and Richard Baraniuk's groups.",
    href: "/deepmath", hrefLabel: "Poster and paper",
  },
  {
    id: "cohere-labs-2026", start: "2026-11-02", end: "2026-11-02", day: "2", month: "Nov 2026",
    kind: "Invited talk", host: "Cohere Labs", logo: "/assets/images/logos/cohere.svg",
    title: "When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network Training",
    where: "Cohere Labs (online)",
    note: "Every convergence proof for gradient descent assumes each update is a gradient. Self-repairing training breaks that assumption and still converges. The talk covered why, and where the proof stops.",
    href: "https://luma.com/p28sna3q", hrefLabel: "Event page",
    slides: links.cohereSlides,
    recording: links.cohereRecording,
  },
  {
    id: "dlct-2026", start: "2026-12-04", end: "2026-12-04", day: "4", month: "Dec 2026", time: "10:00 PT",
    kind: "Invited talk", host: "Deep Learning: Classics and Trends", logo: "", mark: "DLCT",
    title: "Dead channels in published models: what you can prove, and what you can only measure",
    where: "ML Collective, online",
    note: "ML Collective's weekly research reading group, run by Rosanne Liu and Jason Yosinski since 2018. The talk went from a self-repairing network, to a theorem, to dead channels in published models.",
    href: links.dlct, hrefLabel: "Event page",
    slides: links.dlctSlides,
    article: "/dead-channels",
  },
];

export const publications = [
  {
    authors: "R. A. D. Raadh",
    title: "Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics",
    venue: "DeepMath 2026: Conference on the Mathematical Theory of Deep Neural Networks, The Ohio State University. Double-blind review; poster, 29 Oct 2026.",
    year: "2026", thumb: "deepmath" as const,
    links: [
      { label: "OpenReview", href: links.openreview },
      { label: "Poster", href: links.poster },
      { label: "Conference", href: links.deepmath },
    ],
  },
  {
    authors: "R. A. D. Raadh",
    title: "Dead BatchNorm–ReLU Units Need Resets: Dwell-Time Practical Input-to-State Stability for Gradient Descent with Repair",
    venue: "Preprint, Zenodo, 20 Nov 2026. Under review. 19 pages. DOI 10.5281/zenodo.24406555.",
    year: "2026", thumb: "resets" as const,
    links: [
      { label: "Paper", href: links.resets },
      { label: "DOI", href: links.resetsDoi },
    ],
  },
  {
    authors: "R. A. D. Raadh",
    title: "ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction",
    venue: "Preprint, Zenodo, 1 Aug 2026. Full paper, 36-page supplement and code reproducing all 383 experiments. DOI 10.5281/zenodo.21730363.",
    year: "2026", thumb: "ormas" as const,
    links: [
      { label: "Paper", href: links.preprint },
      { label: "Code", href: links.code },
      { label: "Results archive", href: links.archive },
    ],
  },
  {
    authors: "R. A. D. Raadh",
    title: "Carrying flammability limits across cabin pressure: the oxygen partial-pressure rule, and how to read the FM2 lunar burn-down tests",
    venue: "Prior work (side project): paper from the lunar fire-safety project, Zenodo, 22 Nov 2026. Gives the exact rule for carrying fire-test results into NASA's 34%-oxygen lunar habitat atmosphere, and registers predictions for FM2, the first fire experiment planned on the Moon, before it flies. 39 pages with code and data. DOI 10.5281/zenodo.24435363.",
    year: "2026", thumb: "fm2" as const,
    links: [
      { label: "Paper", href: links.fire },
      { label: "Registered predictions", href: "/lunar-fire-safety" },
      { label: "Code and data", href: links.fireCode },
    ],
  },
  {
    authors: "R. A. D. Raadh",
    title: "OXIMO/AX09: Autonomous LLM-Dependent Commerce. A Twelve-Month Controlled Ablation Study",
    venue: "Prior work: technical report, 2026. Twelve-month controlled field study on a live UK company (Black Bloxie LTD): removing OXIMO cut output by 91%.",
    year: "2026", thumb: "oximo" as const,
    links: [{ label: "PDF", href: links.techPaper }, { label: "Whitepaper", href: links.whitepaper }],
  },
  {
    authors: "R. A. D. Raadh",
    title: "Can a Machine’s Own Failure Record Be Read? Evaluating the Human Usability and Reliability of Automatically Generated Neural Network Incident Logs",
    venue: "Research proposal, presented online at the International Academic Research Competition (IARCO 2026). Finalist; ranked 24th of 145 in the Junior division.",
    year: "2026", thumb: "iarco" as const,
    links: [{ label: "Results", href: links.iarco }],
  },
];

// title/description drive the tab, search results and link previews (og: and
// twitter: tags reuse them); image is the share card rendered by
// assets-source/og/make.cjs. Summary first, so nothing is cut off when quoted:
// title at most 60 characters, most important words first; description
// 120–155 characters, one or two complete sentences that answer the page's
// main query. Every fact a description leaves out is on the page itself.
// scripts/prerender.mjs warns when a value falls outside these limits.
export const pages = {
  "/": {
    title: "Rokib Al Dhin Raadh — AI Researcher and Founder of OXIEDO",
    description:
      "Rokib Al Dhin Raadh, 18, founder of OXIEDO and inventor of ORMAS, is working to open the black box of neural network training so AI needs less compute.",
    image: "/og/home-v9.jpg",
    imageAlt: "Rokib Al Dhin Raadh, founder of OXIEDO, working to open the black box of neural network training so AI needs less compute",
  },
  "/research": {
    title: "ORMAS: Self-Repairing Neural Network — Rokib Al Dhin Raadh",
    description:
      "ORMAS, Rokib Al Dhin Raadh's self-repairing neural network, recovers to 80.3% accuracy after trained layers are zeroed; standard training stays at 10.0%.",
    image: "/og/research-v3.jpg",
    imageAlt: "ORMAS, the self-repairing neural network, recovers to 80.3% after trained layers are zeroed; standard training stays at 10.0%",
  },
  "/work": {
    title: "OXIEDO: Less Compute for AI Training — Rokib Al Dhin Raadh",
    description:
      "OXIEDO, founded by Rokib Al Dhin Raadh, is working to open the black box of neural network training so AI needs less compute. Built on ORMAS.",
    image: "/og/work-v9.jpg",
    imageAlt: "OXIEDO, founded by Rokib Al Dhin Raadh, is working to open the black box of neural network training so AI needs less compute",
  },
  "/about": {
    title: "About Rokib Al Dhin Raadh — Background and Recognition",
    description:
      "Rokib Al Dhin Raadh, 18, OXIEDO founder: DeepMath 2026 author, IEEE TNNLS reviewer, Foresight Institute advisor, USD 100,000 Tetr scholarship.",
    image: "/og/about-v7.jpg",
    imageAlt: "Rokib Al Dhin Raadh, founder and CEO of OXIEDO and inventor of ORMAS",
  },
  "/evidence": {
    title: "Evidence: Every Claim and Its Source — Rokib Al Dhin Raadh",
    description:
      "Every claim about Rokib Al Dhin Raadh, founder of OXIEDO and inventor of ORMAS, with its source: DOIs, ORCID, code, MITx records and documents on request.",
    image: "/og/about-v7.jpg",
    imageAlt: "Rokib Al Dhin Raadh, founder and CEO of OXIEDO and inventor of ORMAS",
  },
  "/deepmath": {
    title: "DeepMath 2026 Paper: Self-Repair as a Bounded Disturbance",
    description:
      "Sole-authored DeepMath 2026 paper by Rokib Al Dhin Raadh, 18, on the stability of self-repairing training: one of 41 accepted after double-blind review.",
    image: "/og/deepmath.png",
    imageAlt: "Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics, DeepMath 2026 poster",
  },
  "/articles": {
    title: "Articles on Neural Network Training — Rokib Al Dhin Raadh",
    description:
      "Articles by Rokib Al Dhin Raadh, an independent AI researcher in Dhaka, on neural network training and the tools he builds.",
    image: "/og/home-v7.jpg",
    imageAlt: "Rokib Al Dhin Raadh, 18-year-old founder and CEO of OXIEDO and inventor of ORMAS",
  },
  "/dead-channels": {
    // The page's own headline (h1) keeps the full wording: "VGG-19-BN spends
    // 18.6% of its compute on channels that output zero".
    title: "VGG-19-BN spends 18.6% of its compute on dead channels",
    description:
      "292 channels in torchvision's VGG-19-BN output exactly 0 on 10,000 test photos. Cutting them changed no answers and saved 18.6% of the operations.",
    image: "/og/dead-channels-v3.jpg",
    imageAlt: "VGG-19-BN spends 18.6% of its compute on channels that output zero",
  },
  "/how-reviewers-read": {
    title: "How Reviewers Actually Read Your Paper — Rokib Al Dhin Raadh",
    description:
      "Reviewers skim a paper along a predictable path. Five rules for papers that survive it, from Figure 1 to matching every verb to its evidence.",
    image: "/og/how-reviewers-read-v9.jpg",
    imageAlt: "How reviewers actually read your paper: five rules for writing papers that survive a skim",
  },
  "/lunar-fire-safety": {
    title: "Fire Safety in NASA's Moon Habitats — Rokib Al Dhin Raadh",
    description:
      "A side project: NASA's lunar habitats are planned to run at 34% oxygen, above most of its fire data. The exact rule for when a fire test holds there.",
    image: "/og/lunar-fire-safety-v8.jpg",
    imageAlt: "An exact rule for a fire-safety question in NASA's plans for the Moon: a side project by Rokib Al Dhin Raadh",
  },
  "/manifesto": {
    title: "The OXIEDO Manifesto — Rokib Al Dhin Raadh",
    description:
      "The OXIEDO manifesto by Rokib Al Dhin Raadh: why OXIEDO is working to open the black box of neural networks, and why training compute comes first.",
    image: "/og/work-v9.jpg",
    imageAlt: "The OXIEDO manifesto by Rokib Al Dhin Raadh: working to open the black box of neural networks",
  },
} as const;

export type PagePath = keyof typeof pages;

/** Articles, newest first. Title and description come from `pages`; each
 *  article also needs a route in App.tsx and an entry in scripts/prerender.mjs. */
export type Article = { path: PagePath; date: string; dateLabel: string; minutes: number };
export const articles: Article[] = [
  { path: "/how-reviewers-read", date: "2026-12-23", dateLabel: "December 2026", minutes: 6 },
  { path: "/dead-channels", date: "2026-11-05", dateLabel: "November 2026", minutes: 6 },
];

/** Frequently asked questions, rendered as visible text on /about. Plain-text
 *  answers; every fact is stated elsewhere on the site. */
export const faq: { q: string; a: string }[] = [
  {
    q: "Who is Rokib Al Dhin Raadh?",
    a: "Rokib Al Dhin Raadh is an 18-year-old (as of December 2026) AI researcher from Dhaka, Bangladesh. He is the founder and CEO of OXIEDO, the inventor of ORMAS, and a Technical Grant Advisor at Foresight Institute.",
  },
  {
    q: "Is Rokib Raadh the same person as Rokib Al Dhin Raadh?",
    a: "Yes. Rokib Al Dhin Raadh is his full name. He is also written Rokib Raadh or Raadh, and R. A. D. Raadh in citations. His X and GitHub handles use the spelling Raad (@Raad_X_, raad-x).",
  },
  {
    q: "What is OXIEDO?",
    a: "OXIEDO is working to open the black box of neural network training, so AI needs less compute. ORMAS is the first step. OXIEDO was first conceived in 2023 and founded in August 2026.",
  },
  {
    q: "What is ORMAS?",
    a: "ORMAS is the self-repairing neural network Rokib Al Dhin Raadh invented. It shows which parts of a network are learning, failing or dead while it trains, repairs them as it goes and records every change with its cause.",
  },
  {
    q: "What has he published?",
    a: "Four sole-authored papers: the ORMAS preprint (1 August), the DeepMath 2026 paper, a resets preprint (20 November, under review) and, as a side project, a lunar fire-safety preprint (22 November); and a technical report on OXIMO (prior work).",
  },
  {
    q: "Is the ORMAS paper peer-reviewed?",
    a: "The ORMAS preprint (August 2026) is not peer-reviewed. The DeepMath 2026 paper, on the stability of ORMAS training, was accepted after double-blind review.",
  },
  {
    q: "Is he a university student?",
    a: "Not yet. He is hybrid homeschooled and a high school senior. In December 2026 Tetr College of Business offered him conditional admission to its BSc in Artificial Intelligence (Class of 2031), with the Entrepreneur & Innovation Scholarship, valued at USD 100,000.",
  },
  {
    q: "Has Rokib Al Dhin Raadh received a scholarship?",
    a: "Yes. In December 2026 Tetr College of Business awarded him the Entrepreneur & Innovation Scholarship, valued at USD 100,000, with an offer of conditional admission to its Bachelor of Science in Artificial Intelligence (Class of 2031).",
  },
  {
    q: "Where is the code?",
    a: `ormas-monitor, an open training monitor for PyTorch, is on PyPI: ${links.monitor}. The ORMAS reference implementation, with code that reproduces all 383 experiments, is at ${links.code}.`,
  },
];
