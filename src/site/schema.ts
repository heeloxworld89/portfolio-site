// schema.org JSON-LD for every prerendered page. One connected graph: the
// person, the companies, the papers, the code, the conference, credentials and
// recognition, each pointing at an independent source (DOI, ORCID, conference
// site, code archive, course record) so search engines and AI systems can
// corroborate every claim instead of taking the site's word for it.
import { articles, links, pages } from "./data";

const SITE = "https://www.raadh.me";
// Full ISO 8601 timestamp of this build; Google rejects a bare date here.
const BUILT_AT = new Date().toISOString().replace(/\.\d{3}Z$/, "+00:00");
const id = (frag: string) => `${SITE}/#${frag}`;
const ref = (frag: string) => ({ "@id": id(frag) });
// The one-sentence entity definition, repeated verbatim in the page meta,
// public/llms.txt and here so every system that summarises him converges on it.
const DEFINITION =
  "Rokib Al Dhin Raadh is an 18-year-old AI researcher and the founder and CEO of OXIEDO. He is the inventor of ORMAS, a self-repairing neural network, and the sole author of a peer-reviewed paper on its stability, accepted after double-blind review at DeepMath 2026.";
const wiki = (name: string, slug: string) => ({ "@type": "Thing", name, sameAs: `https://en.wikipedia.org/wiki/${slug}` });

const person = {
  "@type": "Person",
  "@id": id("person"),
  name: "Rokib Al Dhin Raadh",
  givenName: "Rokib Al Dhin",
  familyName: "Raadh",
  alternateName: ["Raadh", "Rokib Raadh", "R. A. D. Raadh"],
  url: `${SITE}/`,
  image: {
    "@type": "ImageObject",
    url: `${SITE}/assets/images/banner/header-left-user.jpg`,
    caption: "Rokib Al Dhin Raadh",
  },
  description: `${DEFINITION} He developed ORMAS independently over 383 experiments on one RTX 3090. In November 2026 he published two more sole-authored papers: a follow-up proving which resets can revive a dead BatchNorm–ReLU unit, and a research project on a fire-safety problem in NASA's plans for the Moon. At 18 he was recruited by Associate Editor Prof. Jindong Wang of William & Mary as a reviewer for IEEE Transactions on Neural Networks and Learning Systems (IEEE TNNLS). He was a reviewer for the NeurIPS 2026 Workshop on Trustworthy AI for Good and gave an invited talk at Cohere Labs in November 2026; in December 2026 he was invited to speak at ML Collective's Deep Learning: Classics and Trends. His open-source tool ormas-monitor has been downloaded more than 1,700 times. Through OXIEDO he is building ORMAS for on-premise use in regulated industries.`,
  disambiguatingDescription: "AI researcher, 18, from Dhaka, Bangladesh: founder and CEO of OXIEDO, founder of Black Bloxie LTD (England and Wales), and inventor of the ORMAS self-repairing neural network.",
  jobTitle: "AI Researcher; Founder & CEO, OXIEDO",
  hasOccupation: [
    { "@type": "Occupation", name: "Founder & Chief Executive Officer" },
    { "@type": "Occupation", name: "Inventor of ORMAS, a self-repairing neural network" },
    { "@type": "Occupation", name: "Independent AI researcher" },
  ],
  worksFor: ref("oxiedo"),
  homeLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" } },
  nationality: { "@type": "Country", name: "Bangladesh" },
  email: `mailto:${links.founderEmail}`,
  contactPoint: [
    { "@type": "ContactPoint", contactType: "research, press and investor enquiries", email: links.founderEmail },
  ],
  knowsAbout: [
    wiki("Neural networks", "Neural_network_(machine_learning)"),
    wiki("Deep learning", "Deep_learning"),
    wiki("Explainable artificial intelligence", "Explainable_artificial_intelligence"),
    wiki("Input-to-state stability", "Input-to-state_stability"),
    wiki("Control theory", "Control_theory"),
    wiki("Model risk", "Model_risk"),
    wiki("Catastrophic interference", "Catastrophic_interference"),
    wiki("Multi-agent system", "Multi-agent_system"),
    wiki("PyTorch", "PyTorch"),
    wiki("Batch normalization", "Batch_normalization"),
    wiki("Fire safety", "Fire_safety"),
    "Self-repairing neural networks",
    "Auditable AI training",
    "Mathematical theory of deep learning",
    "Dead neurons and resets in neural network training",
    "Spacecraft fire safety",
    "Flammability limits at reduced pressure",
  ],
  award: [
    "DeepMath 2026: sole-authored paper accepted after double-blind review (poster), Conference on the Mathematical Theory of Deep Neural Networks, The Ohio State University",
    "IARCO 2026: finalist, ranked 24th of 145 in the Junior division, International Academic Research Competition",
    "Cosmos Institute: highest-ranked application in its 2026 review cycle",
    "The Bridge by Entrepreneur First, San Francisco: finalist (2026)",
  ],
  memberOf: [
    { "@type": "Organization", name: "Cohere Labs", url: "https://cohere.com/research" },
    { "@type": "Organization", name: "FIAP", url: "https://www.fiap.com.br/" },
    {
      "@type": "OrganizationRole",
      roleName: "Reviewer",
      startDate: "2026",
      memberOf: { "@type": "Organization", name: "NeurIPS 2026 Workshop on Trustworthy AI for Good", url: links.neurips },
    },
    {
      "@type": "OrganizationRole",
      roleName: "Reviewer",
      startDate: "2026-11",
      description: "At 18, before starting university and with no institutional affiliation, Raadh was recruited as a reviewer for IEEE Transactions on Neural Networks and Learning Systems (IEEE TNNLS) by Associate Editor Prof. Jindong Wang of William & Mary. He is reviewing a manuscript for the journal and has been added to its reviewer database.",
      memberOf: { "@type": "Periodical", name: "IEEE Transactions on Neural Networks and Learning Systems", alternateName: ["IEEE TNNLS", "TNNLS"], url: "https://cis.ieee.org/publications/t-neural-networks-and-learning-systems" },
    },
  ],
  hasCredential: [
    ...[
      ["Universal AI Foundational Models", "776b490f-67be-46a2-8ddc-86d3b86bb9c0"],
      ["AI & Precision Medicine", "cc81d799-e745-4f8e-8837-a75d4e1bfd49"],
      ["Holistic AI in Medicine", "082917c3-0327-4b28-8049-10e588692dc0"],
      ["AI and Sustainability: Energy", "3d1aa3ad-4f07-4f64-aaf8-7dbc720913db"],
      ["AI and Sustainability: Transportation", "ed8f94b2-2fb0-43fb-b5ab-9052d6e777fb"],
      ["AI for Transportation: From Concepts to Implementation", "31cbd749-a3ca-488e-80ad-10ddb771a12f"],
      ["AI & Entrepreneurship", "c4c84c9c-1c8e-469f-a050-2269b1fe0a3c"],
    ].map(([name, rec]) => ({
      "@type": "EducationalOccupationalCredential",
      name: `MITx: ${name}`,
      credentialCategory: "certificate",
      url: `https://mitxonline.mit.edu/records/shared/${rec}/`,
      recognizedBy: { "@type": "Organization", name: "MIT Open Learning", url: "https://openlearning.mit.edu/" },
    })),
    {
      "@type": "EducationalOccupationalCredential",
      name: "Deep Learning Specialization",
      credentialCategory: "certificate",
      url: "https://coursera.org/verify/specialization/R7SYBBCXR1OY",
      recognizedBy: { "@type": "Organization", name: "DeepLearning.AI", url: "https://www.deeplearning.ai/" },
    },
  ],
  identifier: [
    { "@type": "PropertyValue", propertyID: "ORCID", value: "0009-0003-1178-5296", url: links.orcid },
  ],
  sameAs: [links.orcid, links.github, links.x, links.substack, links.youtube],
};

const oxiedo = {
  "@type": "Organization",
  "@id": id("oxiedo"),
  name: "OXIEDO",
  url: links.oxiedo,
  email: `mailto:${links.founderEmail}`,
  contactPoint: { "@type": "ContactPoint", contactType: "founder", name: "Rokib Al Dhin Raadh", email: links.founderEmail, url: links.invest },
  founder: ref("person"),
  employee: ref("person"),
  description:
    "OXIEDO is a deep-tech AI company founded by Rokib Al Dhin Raadh. It is building ORMAS, his self-repairing neural network, for on-premise use in regulated industries, with the Model Change Record: a tamper-evident log of every weight change in a training run, for model-risk teams (SR 26-2) and the EU AI Act's high-risk obligations.",
  knowsAbout: ["Auditable AI training", "AI model risk management", "EU AI Act compliance", "Self-repairing neural networks"],
  makesOffer: {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: "ORMAS on-premise licence with the Model Change Record",
      description: "Annual on-premise licence for the ORMAS training architecture and a tamper-evident record of every weight change during training.",
      provider: { "@id": id("oxiedo") },
    },
  },
  sameAs: [links.oxiedo],
};

const blackBloxie = {
  "@type": "Organization",
  "@id": id("black-bloxie"),
  name: "Black Bloxie LTD",
  legalName: "Black Bloxie LTD",
  foundingDate: "2025-09-11",
  foundingLocation: { "@type": "Place", name: "England and Wales" },
  founder: ref("person"),
  url: "https://www.blackbloxie.com/",
  identifier: { "@type": "PropertyValue", propertyID: "Companies House company number", value: "16711223", url: "https://find-and-update.company-information.service.gov.uk/company/16711223" },
  sameAs: ["https://www.blackbloxie.com/pages/leadership", "https://find-and-update.company-information.service.gov.uk/company/16711223"],
  description:
    "UK company incorporated in England and Wales on 11 September 2025 and run on the OXIMO multi-agent system for a twelve-month controlled field study; removing OXIMO cut output by 91%.",
};

const deepmath = {
  "@type": "Event",
  "@id": id("deepmath-2026"),
  name: "DeepMath 2026: Conference on the Mathematical Theory of Deep Neural Networks",
  startDate: "2026-10-29",
  endDate: "2026-10-30",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  url: links.deepmath,
  location: {
    "@type": "Place",
    name: "The Ohio State University",
    sameAs: "https://en.wikipedia.org/wiki/Ohio_State_University",
    address: { "@type": "PostalAddress", addressLocality: "Columbus", addressRegion: "OH", addressCountry: "US" },
  },
  description:
    "Conference on the Mathematical Theory of Deep Neural Networks, in its eighth year, hosted in 2026 by The Ohio State University. Papers are accepted after double-blind review; 41 were accepted in 2026 (8 contributed talks and 33 posters). Invited speakers: Alfred Hero (University of Michigan), Renyuan Xu (Stanford University), Yuting Wei (University of Pennsylvania), Wenjing Liao (Georgia Tech), Randall Balestriero (Brown University) and Mo Zhou (University of Washington). The poster session included papers co-authored by René Vidal, Richard Baraniuk, Laura Balzano, Christos Thrampoulidis, Jonathan Keating, Ness Shroff, Aylin Yener and Zhihui Zhu, and paper 36 by Rokib Al Dhin Raadh, sole author.",
  // Invited speakers, as printed in the conference programme.
  performer: [
    ["Alfred Hero", "University of Michigan"], ["Renyuan Xu", "Stanford University"],
    ["Yuting Wei", "University of Pennsylvania"], ["Wenjing Liao", "Georgia Institute of Technology"],
    ["Randall Balestriero", "Brown University"], ["Mo Zhou", "University of Washington"],
  ].map(([name, org]) => ({ "@type": "Person", name, affiliation: { "@type": "Organization", name: org } })),
  organizer: { "@type": "Organization", name: "DeepMath: Conference on the Mathematical Theory of Deep Neural Networks", url: links.deepmath },
  image: [`${SITE}/og/research-v3.jpg`, `${SITE}/assets/images/logos/deepmath.png`],
  workFeatured: ref("deepmath-paper"),
};

const cohereTalk = {
  "@type": "Event",
  "@id": id("cohere-labs-talk-2026"),
  name: "When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network Training",
  startDate: "2026-11-02T12:00:00-05:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  url: "https://luma.com/p28sna3q",
  location: { "@type": "VirtualLocation", url: "https://luma.com/p28sna3q" },
  image: [`${SITE}/og/research-v3.jpg`],
  organizer: {
    "@type": "Organization",
    name: "Cohere Labs",
    url: "https://cohere.com/research",
    address: { "@type": "PostalAddress", addressLocality: "Toronto", addressRegion: "ON", addressCountry: "CA" },
  },
  performer: ref("person"),
  workFeatured: {
    "@type": "PresentationDigitalDocument",
    name: "When the Update Is Not a Gradient (slides)",
    url: `${SITE}/assets/pdf/Raadh_CohereLabs_2026_When_the_Update_Is_Not_a_Gradient.pdf`,
    encodingFormat: "application/pdf",
    author: ref("person"),
  },
  description:
    "Invited talk by Rokib Al Dhin Raadh at Cohere Labs on the input-to-state stability of self-repairing neural network training: why training whose updates are not gradients still converges, and where the proof stops.",
  about: ref("deepmath-paper"),
  // Recording on Cohere's YouTube channel.
  recordedIn: {
    "@type": "VideoObject",
    name: "Rokib Al Dhin Raadh - When the Update Is Not a Gradient",
    description:
      "Recording of the invited talk by Rokib Al Dhin Raadh at Cohere Labs on the input-to-state stability of self-repairing neural network training.",
    url: links.cohereRecording,
    embedUrl: "https://www.youtube.com/embed/R75wEi3Ti-M",
    // Published on Cohere's YouTube channel on 14 Nov 2026 (required by Google for video results).
    uploadDate: "2026-11-14",
    thumbnailUrl: `${SITE}${links.coherePoster}`,
    publisher: { "@type": "Organization", name: "Cohere", url: "https://www.youtube.com/@CohereAI" },
  },
};

const deepmathPaper = {
  "@type": "ScholarlyArticle",
  "@id": id("deepmath-paper"),
  headline: "Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics",
  name: "Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics",
  author: ref("person"),
  inLanguage: "en",
  dateCreated: "2026-09",
  genre: "Conference poster",
  url: `${SITE}/deepmath`,
  sameAs: links.openreview,
  image: `${SITE}/assets/deepmath/poster-at-deepmath.jpg`,
  creativeWorkStatus: "Accepted (poster) after double-blind review, DeepMath 2026",
  keywords: ["Input-to-State Stability", "self-repairing neural networks", "training dynamics", "switched systems", "ORMAS"],
  description:
    "Local stability analysis of self-repairing neural network training. Bounded repairs keep training within a computable radius of a local minimum (practical input-to-state stability), and per-channel-bounded repairs cannot reactivate a dead BatchNorm–ReLU channel, so self-repairing training is a switched system. Sole author. Accepted after double-blind review at DeepMath 2026, The Ohio State University; poster session 29 October 2026; one of 41 accepted papers (paper 36), in the same poster session as papers co-authored by René Vidal, Richard Baraniuk and Laura Balzano.",
  about: [wiki("Input-to-state stability", "Input-to-state_stability"), wiki("Deep learning", "Deep_learning")],
  isBasedOn: ref("ormas-preprint"),
  subjectOf: ref("deepmath-2026"),
};

const ormasPreprint = {
  "@type": "ScholarlyArticle",
  "@id": id("ormas-preprint"),
  headline: "ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction",
  name: "ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction",
  author: ref("person"),
  inLanguage: "en",
  datePublished: "2026-08-01",
  genre: "Preprint",
  url: links.preprint,
  sameAs: links.doi,
  identifier: { "@type": "PropertyValue", propertyID: "DOI", value: "10.5281/zenodo.21730363", url: links.doi },
  publisher: { "@type": "Organization", name: "Zenodo", url: "https://zenodo.org/" },
  isAccessibleForFree: true,
  keywords: ["ORMAS", "self-repairing neural networks", "self-correcting neural networks", "auditable AI training", "interpretability"],
  description:
    "A neural network architecture that identifies, repairs and records its own failing components during training. After trained convolutional layers are zeroed (CIFAR-10, three seeds), ORMAS recovers to 80.3% accuracy while standard training stays at 10.0%. 383 controlled experiments across four architectures on a single RTX 3090.",
  about: [wiki("Neural networks", "Neural_network_(machine_learning)"), wiki("Explainable artificial intelligence", "Explainable_artificial_intelligence")],
  hasPart: ref("ormas-code"),
};

const resetsPreprint = {
  "@type": "ScholarlyArticle",
  "@id": id("resets-preprint"),
  headline: "Dead BatchNorm–ReLU Units Need Resets: Dwell-Time Practical Input-to-State Stability for Gradient Descent with Repair",
  name: "Dead BatchNorm–ReLU Units Need Resets: Dwell-Time Practical Input-to-State Stability for Gradient Descent with Repair",
  author: ref("person"),
  inLanguage: "en",
  datePublished: "2026-11-20",
  genre: "Preprint",
  url: links.resets,
  sameAs: links.resetsDoi,
  identifier: { "@type": "PropertyValue", propertyID: "DOI", value: "10.5281/zenodo.24406555", url: links.resetsDoi },
  publisher: { "@type": "Organization", name: "Zenodo", url: "https://zenodo.org/" },
  license: "https://creativecommons.org/licenses/by/4.0/",
  isAccessibleForFree: true,
  creativeWorkStatus: "Under review",
  keywords: ["input-to-state stability", "dead neurons", "resets", "dwell time", "batch normalization", "Polyak-Łojasiewicz condition", "hybrid systems", "training dynamics"],
  description:
    "Models neural network training with repair as a hybrid system. Proves that a dead Conv–BatchNorm–ReLU channel is absorbing for SGD, heavy ball and Adam-type optimisers under stated conditions, and that a filter-only redraw cannot revive it: the reset must write the BatchNorm scale and shift. Bounded corrections keep gradient descent locally exponentially input-to-state stable on a Polyak–Łojasiewicz sublevel set, and redraws meeting a dwell-time condition keep it locally practically ISS. CIFAR-10, three seeds: 10.00% after a filter-only redraw, 81.2 ± 0.7% after a BatchNorm-only reset. Sole author.",
  about: [wiki("Input-to-state stability", "Input-to-state_stability"), wiki("Batch normalization", "Batch_normalization")],
  isBasedOn: ref("deepmath-paper"),
};

const firePreprint = {
  "@type": "ScholarlyArticle",
  "@id": id("fire-preprint"),
  headline: "Carrying flammability limits across cabin pressure: the oxygen partial-pressure rule, and how to read the FM2 lunar burn-down tests",
  name: "Carrying flammability limits across cabin pressure: the oxygen partial-pressure rule, and how to read the FM2 lunar burn-down tests",
  author: ref("person"),
  inLanguage: "en",
  datePublished: "2026-11-22",
  genre: "Preprint",
  url: links.fire,
  sameAs: links.fireDoi,
  identifier: { "@type": "PropertyValue", propertyID: "DOI", value: "10.5281/zenodo.24435363", url: links.fireDoi },
  publisher: { "@type": "Organization", name: "Zenodo", url: "https://zenodo.org/" },
  license: "https://creativecommons.org/licenses/by/4.0/",
  isAccessibleForFree: true,
  keywords: ["spacecraft fire safety", "exploration atmosphere", "oxygen partial pressure", "maximum oxygen concentration", "reduced pressure", "NASA-STD-6016C exception (f)", "lunar burn-down test", "pre-registration"],
  description:
    "Proves an exact condition for when the oxygen partial-pressure rule of NASA-STD-6016C, exception (f), never licenses a failing atmosphere across a pressure interval: the secant slope of the limiting oxygen fraction against pressure must lie in [0, 1]. On NASA White Sands data for 22 materials the rule licenses no known failure, while reading by oxygen share alone licenses one on 38 of 44 upward pairs. Registers predictions for the FM2 lunar burn-down tests before any FM2 data were public. Sole author.",
  about: [wiki("Fire safety", "Fire_safety"), wiki("Cabin pressurization", "Cabin_pressurization")],
  isPartOf: ref("lunar-project"),
};

const lunarProject = {
  "@type": "ResearchProject",
  "@id": id("lunar-project"),
  name: "Lunar fire safety",
  alternateName: "Solving a fire-safety problem in NASA's plans for the Moon",
  url: `${SITE}/lunar-fire-safety`,
  founder: ref("person"),
  member: ref("person"),
  description:
    "Research project by Rokib Al Dhin Raadh, built on the same stability theory as ORMAS. NASA's lunar habitats are planned at 34% oxygen and 8.2 psia, above most of NASA's material fire data. The project gives the exact rule for when a fire test passed in one cabin atmosphere still holds in another (NASA-STD-6016C exception (f)), checks it on NASA White Sands data for 22 materials, and registers predictions for FM2, the first fire experiment planned on the lunar surface, before it flies.",
  keywords: ["spacecraft fire safety", "lunar habitat atmosphere", "oxygen partial pressure", "NASA-STD-6016C", "FM2", "pre-registration"],
  subjectOf: ref("fire-preprint"),
  image: `${SITE}/og/lunar-fire-safety-v4.jpg`,
};

const ormasCode = {
  "@type": "SoftwareSourceCode",
  "@id": id("ormas-code"),
  name: "ORMAS reference implementation",
  description: "PyTorch code reproducing all 383 ORMAS experiments; every run reproducible from seed.",
  codeRepository: links.code,
  programmingLanguage: "Python",
  runtimePlatform: "PyTorch",
  author: ref("person"),
  isPartOf: ref("ormas-preprint"),
};

const ormasMonitor = {
  "@type": "SoftwareSourceCode",
  "@id": id("ormas-monitor"),
  name: "ormas-monitor",
  description:
    "Open training monitor for PyTorch: per-layer alarms, dead-channel certification based on the DeepMath 2026 result, optional repair and a tamper-evident training log.",
  url: links.monitor,
  codeRepository: links.monitor,
  programmingLanguage: "Python",
  runtimePlatform: "PyTorch",
  dateCreated: "2026-10-23",
  author: ref("person"),
  isBasedOn: ref("deepmath-paper"),
};

const oximo = {
  "@type": "SoftwareSourceCode",
  "@id": id("oximo"),
  name: "OXIMO",
  description: "A 40,933-line multi-agent operating system that turns a one-sentence brief into an organisation and creates the roles it lacks; 2,069 passing tests.",
  codeRepository: links.oximoCode,
  programmingLanguage: "Python",
  author: ref("person"),
};

const oximoReport = {
  "@type": "Report",
  "@id": id("oximo-report"),
  name: "OXIMO/AX09: Autonomous LLM-Dependent Commerce. A twelve-month controlled ablation study",
  author: ref("person"),
  datePublished: "2026",
  url: `${SITE}${links.techPaper}`,
  about: [ref("oximo"), ref("black-bloxie")],
};

// The /dead-channels article (text by the author, published as written).
const deadChannels = {
  "@type": "TechArticle",
  "@id": id("dead-channels"),
  headline: pages["/dead-channels"].title,
  description: pages["/dead-channels"].description,
  author: ref("person"),
  datePublished: "2026-11-05",
  url: `${SITE}/dead-channels`,
  image: `${SITE}${pages["/dead-channels"].image}`,
  about: [ref("ormas-monitor"), ref("deepmath-paper")],
  isBasedOn: "https://github.com/Oxiedo/ormas-monitor/blob/main/docs/results.md",
  citation: [
    "https://arxiv.org/abs/1902.10811",
    "https://openaccess.thecvf.com/content_CVPR_2019/html/Mehta_On_Implicit_Filter_Level_Sparsity_in_Convolutional_Neural_Networks_CVPR_2019_paper.html",
    "https://arxiv.org/abs/1708.06519",
    "https://arxiv.org/abs/2302.12902",
  ],
};

// Every article, newest first, for /articles.
const articleList = {
  "@type": "ItemList",
  "@id": id("articles"),
  name: "Articles",
  itemListOrder: "https://schema.org/ItemListOrderDescending",
  itemListElement: articles.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: SITE + a.path, name: pages[a.path].title })),
};

const website = {
  "@type": "WebSite",
  "@id": id("website"),
  url: `${SITE}/`,
  name: "Rokib Al Dhin Raadh",
  alternateName: "raadh.me",
  description: DEFINITION,
  inLanguage: "en",
  publisher: ref("person"),
  about: ref("person"),
};

type PageKey = keyof typeof pages;
const pageMeta: Record<PageKey, { type: string; name: string; main: string; about: string[] }> = {
  "/": { type: "ProfilePage", name: "Home", main: "person", about: ["person", "oxiedo"] },
  "/research": { type: "WebPage", name: "Technology: ORMAS", main: "ormas-preprint", about: ["ormas-preprint", "deepmath-paper", "ormas-code", "ormas-monitor"] },
  "/work": { type: "WebPage", name: "Company: OXIEDO", main: "oxiedo", about: ["oxiedo", "oximo", "black-bloxie"] },
  "/about": { type: "AboutPage", name: "About", main: "person", about: ["person"] },
  "/evidence": { type: "WebPage", name: "Evidence", main: "person", about: ["person", "ormas-preprint", "deepmath-paper", "oxiedo"] },
  "/deepmath": { type: "WebPage", name: "DeepMath 2026 poster", main: "deepmath-paper", about: ["deepmath-paper", "deepmath-2026", "cohere-labs-talk-2026", "ormas-monitor"] },
  "/articles": { type: "CollectionPage", name: "Articles", main: "articles", about: ["dead-channels"] },
  "/dead-channels": { type: "WebPage", name: "VGG-19-BN spends 18.6% of its compute on channels that output zero", main: "dead-channels", about: ["dead-channels", "ormas-monitor", "deepmath-paper"] },
  "/lunar-fire-safety": { type: "WebPage", name: "Lunar fire safety", main: "lunar-project", about: ["lunar-project", "fire-preprint"] },
};

/** Pages that sit under Research in the menu, so their breadcrumb goes Home › Research › page. */
const RESEARCH_CHILDREN = new Set<string>(["/deepmath", "/lunar-fire-safety"]);

export function schemaFor(path: string): string {
  const key = (path in pages ? path : "/") as PageKey;
  const meta = pages[key];
  const m = pageMeta[key];
  const url = SITE + (key === "/" ? "/" : key);
  const page = {
    "@type": m.type,
    "@id": `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: "en",
    isPartOf: ref("website"),
    mainEntity: ref(m.main),
    about: m.about.map(ref),
    author: ref("person"),
    primaryImageOfPage: { "@type": "ImageObject", url: SITE + meta.image, width: 1200, height: 630, caption: meta.imageAlt },
    dateModified: BUILT_AT,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Rokib Al Dhin Raadh", item: `${SITE}/` },
        ...(key === "/" ? [] : RESEARCH_CHILDREN.has(key)
          ? [{ "@type": "ListItem", position: 2, name: "Research", item: `${SITE}/research` }, { "@type": "ListItem", position: 3, name: m.name, item: url }]
          : [{ "@type": "ListItem", position: 2, name: m.name, item: url }]),
      ],
    },
  };
  const graph = [website, page, person, oxiedo, blackBloxie, ormasPreprint, deepmathPaper, resetsPreprint, firePreprint, lunarProject, deepmath, cohereTalk, ormasCode, ormasMonitor, oximo, oximoReport, deadChannels, articleList];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 1).replace(/</g, "\\u003c");
}
