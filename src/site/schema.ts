// schema.org JSON-LD for every prerendered page. One connected graph: the
// person, the companies, the papers, the code, the conference, credentials and
// recognition, each pointing at an independent source (DOI, ORCID, conference
// site, code archive, course record) so search engines and AI systems can
// corroborate every claim instead of taking the site's word for it.
import { SHOW_INVESTMENT, articles, faq, links, pages } from "./data";

const SITE = "https://www.raadh.me";
// Most entities live under the home page's IRI (https://www.raadh.me/#key);
// an entity that is the main content of its own page gets that page's IRI.
// OXIEDO and the manifesto are described at home on oxiedo.com, so they keep
// oxiedo.com's IRIs here too: both sites then describe one company and one work.
const OWN_IRI: Record<string, string> = {
  "dead-channels": `${SITE}/dead-channels#article`,
  "how-reviewers-read": `${SITE}/how-reviewers-read#article`,
  oxiedo: "https://oxiedo.com/#organization",
  manifesto: "https://oxiedo.com/manifesto#manifesto",
};
const id = (frag: string) => OWN_IRI[frag] ?? `${SITE}/#${frag}`;
const ref = (frag: string) => ({ "@id": id(frag) });
// The entity definition: a complete answer to "Who is Rokib Al Dhin Raadh?"
// that survives being quoted on its own. The first sentence is the fact
// bank's one-line definition, also used in the home page meta and
// public/llms.txt, so every system that summarises him converges on it.
// Summary first: every other fact lives in its own structured property
// (hasOccupation, award, memberOf, performerIn, the papers and the events).
const DEFINITION =
  "Rokib Al Dhin Raadh is an 18-year-old (as of December 2026) AI researcher from Dhaka, Bangladesh, and the founder and CEO of OXIEDO, which is working to open the black box of neural network training so AI needs less compute. He invented ORMAS, a self-repairing neural network, is the sole author of a peer-reviewed paper on its stability, accepted after double-blind review at DeepMath 2026, and is a Technical Grant Advisor at Foresight Institute.";
const wiki = (name: string, slug: string) => ({ "@type": "Thing", name, sameAs: `https://en.wikipedia.org/wiki/${slug}` });
const osu = {
  "@type": "Place",
  name: "The Ohio State University",
  sameAs: "https://en.wikipedia.org/wiki/Ohio_State_University",
  address: { "@type": "PostalAddress", addressLocality: "Columbus", addressRegion: "OH", addressCountry: "US" },
};

const person = {
  "@type": "Person",
  "@id": id("person"),
  name: "Rokib Al Dhin Raadh",
  givenName: "Rokib Al Dhin",
  familyName: "Raadh",
  alternateName: ["Rokib Raadh", "Raadh", "R. A. D. Raadh", "Rokib Al-Dhin Raadh", "Rokib Aldhin Raadh", "Raad"],
  url: `${SITE}/`,
  image: {
    "@type": "ImageObject",
    url: `${SITE}/assets/images/portrait.webp`,
    caption: "Rokib Al Dhin Raadh",
  },
  description: DEFINITION,
  disambiguatingDescription: "AI researcher, 18 (as of December 2026), from Dhaka, Bangladesh: founder and CEO of OXIEDO, Technical Grant Advisor at Foresight Institute, and inventor of the ORMAS self-repairing neural network; awarded the USD 100,000 Entrepreneur & Innovation Scholarship by Tetr College of Business; earlier founded Black Bloxie LTD (prior work).",
  jobTitle: "AI Researcher; Founder & CEO, OXIEDO; Technical Grant Advisor, Foresight Institute",
  hasOccupation: [
    {
      "@type": "Occupation",
      name: "Technical Grant Advisor, Foresight Institute",
      description: "Joined Foresight Institute in December 2026 as a Technical Grant Advisor for its AI for Science & Safety grants, reviewing the proposals in his area for each request for proposals. Foresight Institute, founded in 1986, awards the Feynman Prize in Nanotechnology.",
    },
    {
      "@type": "Occupation",
      name: "Founder & Chief Executive Officer",
      description: "Founder and CEO of OXIEDO (founded August 2026), which is working to open the black box of neural network training so AI needs less compute; earlier founded Black Bloxie LTD (prior work).",
    },
    {
      "@type": "Occupation",
      name: "Inventor of ORMAS, a self-repairing neural network",
      description: "Developed ORMAS independently over 383 controlled experiments on one RTX 3090, without institutional affiliation or external funding.",
    },
    {
      "@type": "Occupation",
      name: "Independent AI researcher",
      description: "Sole author of four papers in 2026: the ORMAS preprint (1 August 2026); the DeepMath 2026 stability paper (peer-reviewed); a follow-up proving which resets can revive a dead BatchNorm–ReLU unit (20 November 2026, under review); and, as a side project, a paper on a fire-safety problem in NASA's plans for the Moon (22 November 2026). Author of ormas-monitor, an open-source PyTorch training monitor downloaded more than 1,700 times.",
    },
  ],
  // Invited talks: Cohere Labs (2 Nov 2026) and DLCT (4 Dec 2026), both given.
  performerIn: [ref("cohere-labs-talk-2026"), ref("dlct-talk-2026")],
  // The employers themselves, so a reader that does not follow the Role
  // pattern still finds them; the roles and dates are in jobTitle and
  // hasOccupation. OXIEDO is oxiedo.com's own node (https://oxiedo.com/#organization),
  // whose founder (https://oxiedo.com/#founder) names this site in sameAs.
  worksFor: [
    ref("oxiedo"),
    { "@type": "Organization", name: "Foresight Institute", url: "https://foresight.org/", foundingDate: "1986", sameAs: "https://en.wikipedia.org/wiki/Foresight_Institute" },
  ],
  homeLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" } },
  nationality: { "@type": "Country", name: "Bangladesh" },
  email: `mailto:${links.founderEmail}`,
  contactPoint: [
    { "@type": "ContactPoint", contactType: SHOW_INVESTMENT ? "research, press and investor enquiries" : "research and press enquiries", email: links.founderEmail },
  ],
  knowsAbout: [
    wiki("Neural networks", "Neural_network_(machine_learning)"),
    wiki("Deep learning", "Deep_learning"),
    wiki("Explainable artificial intelligence", "Explainable_artificial_intelligence"),
    wiki("Input-to-state stability", "Input-to-state_stability"),
    wiki("Control theory", "Control_theory"),
    wiki("Catastrophic interference", "Catastrophic_interference"),
    wiki("Multi-agent system", "Multi-agent_system"),
    wiki("PyTorch", "PyTorch"),
    wiki("Batch normalization", "Batch_normalization"),
    wiki("Fire safety", "Fire_safety"),
    "Self-repairing neural networks",
    "Transparent neural network training",
    "Mathematical theory of deep learning",
    "Dead neurons and resets in neural network training",
    "Spacecraft fire safety",
    "Flammability limits at reduced pressure",
  ],
  award: [
    "DeepMath 2026: sole-authored paper accepted after double-blind review (poster), Conference on the Mathematical Theory of Deep Neural Networks, The Ohio State University",
    "IARCO 2026: finalist (presented the research proposal online), ranked 24th of 145 in the Junior division, International Academic Research Competition (about 500 participants from 60 countries)",
    "Cosmos Institute: highest-ranked application in its 2026 review cycle, invited to the technical track",
    "The Bridge by Entrepreneur First, San Francisco: finalist (2026)",
    "The Residency, San Francisco: final round (November 2026)",
    "Lightcone Research Fellowship (UC Berkeley BIDS and CNRS): shortlisted (2026)",
    "Iliad Intensive: invited to the online pilot, run with Lens Academy (14–18 December 2026)",
    "Tetr College of Business: Entrepreneur & Innovation Scholarship, valued at USD 100,000, with an offer of conditional admission to the BSc in Artificial Intelligence (Class of 2031), December 2026",
  ],
  memberOf: [
    {
      "@type": "OrganizationRole",
      roleName: "Invited member of the research community",
      startDate: "2026-09-25",
      description: "Cohere Labs invited Raadh into its research community on the basis of ORMAS, which it described as showing “remarkable initiative in ML safety and auditability.”",
      memberOf: { "@type": "Organization", name: "Cohere Labs", url: "https://cohere.com/research" },
    },
    {
      "@type": "OrganizationRole",
      roleName: "Member",
      description: "FIAP sponsored his place in MIT Open Learning's Universal AI program.",
      memberOf: {
        "@type": "Organization",
        name: "FIAP",
        url: "https://www.fiap.com.br/",
        address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressCountry: "BR" },
      },
    },
    {
      "@type": "OrganizationRole",
      roleName: "Reviewer",
      startDate: "2026-09",
      endDate: "2026-12-12",
      description: "Reviewed submissions on mechanistic interpretability, attribution, model auditing and post-deployment monitoring for the workshop, held at the Palais des Congrès de Paris on 12 December 2026. The workshop lists him among its reviewers.",
      memberOf: { "@type": "Organization", name: "NeurIPS 2026 Workshop on Trustworthy AI for Good", url: links.neurips },
    },
    {
      "@type": "OrganizationRole",
      roleName: "Reviewer",
      startDate: "2026-11",
      description: "Recruited at 18 by Associate Editor Prof. Jindong Wang (William & Mary) as a reviewer for IEEE Transactions on Neural Networks and Learning Systems (IEEE TNNLS), before starting university and with no institutional affiliation. He is reviewing a manuscript for the journal and has been added to its reviewer database.",
      memberOf: { "@type": "Organization", name: "IEEE Transactions on Neural Networks and Learning Systems", alternateName: ["IEEE TNNLS", "TNNLS"], url: "https://cis.ieee.org/publications/t-neural-networks-and-learning-systems" },
    },
    {
      "@type": "OrganizationRole",
      roleName: "Reviewer",
      startDate: "2026-12",
      description: "Reviewer for the 2nd MATH4AI Workshop at AAAI-27, \"Foretelling the Future of AI through Mathematical Foundations: From Learning Architectures to Trustworthy Agents\", Montréal, 22 February 2027.",
      memberOf: { "@type": "Organization", name: "2nd MATH4AI Workshop at AAAI-27", alternateName: "MATH4AI 2027", url: links.math4ai },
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
  sameAs: [links.orcid, links.openreviewProfile, links.github, links.x, links.substack, links.youtube, "https://oxiedo.com/about#founder"],
};

const oxiedo = {
  "@type": "Organization",
  "@id": id("oxiedo"),
  name: "OXIEDO",
  url: links.oxiedo,
  email: `mailto:${links.founderEmail}`,
  contactPoint: { "@type": "ContactPoint", contactType: "founder", name: "Rokib Al Dhin Raadh", email: links.founderEmail, url: SHOW_INVESTMENT ? links.invest : links.oxiedo },
  founder: ref("person"),
  employee: ref("person"),
  // First conceived in 2023; founded in August 2026.
  foundingDate: "2026-08",
  logo: { "@type": "ImageObject", url: `${SITE}/assets/images/logos/oxiedo-logo.png`, width: 304, height: 304 },
  description:
    "OXIEDO is a deep-tech AI company founded by Rokib Al Dhin Raadh. It is working to open the black box of neural network training so AI needs less compute. ORMAS, his self-repairing neural network, is the first step: it shows ML teams which parts of a network are learning, failing or dead while it trains.",
  disambiguatingDescription:
    "AI company working to open the black box of neural network training so AI needs less compute, with ORMAS, the first step.",
  // OXIEDO is building ORMAS and has no customers, so there is no Offer here.
  knowsAbout: [
    "Neural network training",
    "Transparent neural network training",
    "Compute-efficient AI training",
    "Dead-channel detection",
    "Self-repairing neural networks",
  ],
  award: ["Freshmango accelerator: offered OXIEDO a place (2026)"],
  owns: ref("ormas-monitor"),
  sameAs: [links.oxiedo, "https://github.com/Oxiedo"],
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
    "Prior work: Black Bloxie LTD, a UK e-commerce company founded by Rokib Al Dhin Raadh, incorporated in England and Wales on 11 September 2025. It ran on the OXIMO multi-agent system for a twelve-month controlled field study; removing OXIMO cut output by 91%.",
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
  location: osu,
  description:
    "Conference on the Mathematical Theory of Deep Neural Networks, in its eighth year, hosted in 2026 by The Ohio State University. Papers are accepted after double-blind review; 41 were accepted in 2026 (8 contributed talks and 33 posters).",
  // The poster session that showed Raadh's paper.
  subEvent: {
    "@type": "Event",
    name: "DeepMath 2026 poster session",
    startDate: "2026-10-29",
    endDate: "2026-10-29",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: osu,
    description:
      "Poster session of DeepMath 2026, where paper 36, by Rokib Al Dhin Raadh (sole author), was presented.",
    workFeatured: ref("deepmath-paper"),
  },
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
};

// Recording on Cohere's YouTube channel. Only on the pages that show its
// player (see VIDEO_ROUTES), attached to the talk as recordedIn.
const cohereVideo = {
  "@type": "VideoObject",
  "@id": id("cohere-labs-talk-2026-video"),
  name: "Rokib Al Dhin Raadh - When the Update Is Not a Gradient",
  description:
    "Recording of the invited talk by Rokib Al Dhin Raadh at Cohere Labs on the input-to-state stability of self-repairing neural network training.",
  url: links.cohereRecording,
  embedUrl: "https://www.youtube.com/embed/R75wEi3Ti-M",
  // Published on Cohere's YouTube channel on 14 Nov 2026 (required by Google for video results).
  uploadDate: "2026-11-14T00:00:00+00:00",
  thumbnailUrl: `${SITE}${links.coherePoster}`,
  publisher: { "@type": "Organization", name: "Cohere", url: "https://www.youtube.com/@CohereAI" },
};

// Given on 4 Dec 2026.
const dlctTalk = {
  "@type": "Event",
  "@id": id("dlct-talk-2026"),
  name: "Dead channels in published models: what you can prove, and what you can only measure",
  startDate: "2026-12-04T10:00:00-08:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  url: links.dlct,
  location: { "@type": "VirtualLocation", url: links.dlct },
  organizer: [
    { "@type": "Organization", name: "ML Collective", url: "https://mlcollective.org/" },
    { "@type": "Person", name: "Rosanne Liu" },
    { "@type": "Person", name: "Jason Yosinski" },
  ],
  performer: ref("person"),
  workFeatured: {
    "@type": "PresentationDigitalDocument",
    name: "Dead channels in published models (slides)",
    url: `${SITE}${links.dlctSlides}`,
    encodingFormat: "application/pdf",
    author: ref("person"),
  },
  description:
    "Invited talk by Rokib Al Dhin Raadh at Deep Learning: Classics and Trends (DLCT), ML Collective's weekly research reading group, running since 2018. It covers ORMAS, the DeepMath stability paper and dead channels in published torchvision models.",
  about: [ref("ormas-preprint"), ref("deepmath-paper"), ref("dead-channels")],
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
  // Summary first; the results are in `abstract`, the poster session (paper
  // 36) in the DeepMath event's subEvent, which points back here (workFeatured).
  description:
    "Local stability analysis of self-repairing neural network training by Rokib Al Dhin Raadh, sole author. Accepted after double-blind review at DeepMath 2026 (The Ohio State University), one of 41 accepted papers; presented at the poster session on 29 October 2026.",
  abstract:
    "Bounded repairs keep training within a computable radius of a local minimum (practical input-to-state stability), and per-channel-bounded repairs cannot reactivate a dead BatchNorm–ReLU channel, so self-repairing training is a switched system.",
  about: [wiki("Input-to-state stability", "Input-to-state_stability"), wiki("Deep learning", "Deep_learning")],
  isBasedOn: ref("ormas-preprint"),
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
    "Preprint by Rokib Al Dhin Raadh introducing ORMAS, a self-repairing neural network. After trained layers are zeroed, ORMAS recovers to 80.3% accuracy on CIFAR-10; standard training stays at 10.0%.",
  abstract:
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
    "Preprint by Rokib Al Dhin Raadh, sole author (Zenodo, 20 November 2026, under review). It proves that a dead BatchNorm–ReLU unit cannot be revived by gradient training or a filter-only redraw; the reset must write BatchNorm.",
  abstract:
    "Models neural network training with repair as a hybrid system. Proves that a dead Conv–BatchNorm–ReLU channel is absorbing for SGD, heavy ball and Adam-type optimisers under stated conditions, and that a filter-only redraw cannot revive it: the reset must write the BatchNorm scale and shift. Bounded corrections keep gradient descent locally exponentially input-to-state stable on a Polyak–Łojasiewicz sublevel set, and redraws meeting a dwell-time condition keep it locally practically ISS. CIFAR-10, three seeds: 10.00% after a filter-only redraw, 81.2 ± 0.7% after a BatchNorm-only reset.",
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
  // Independent research on public NASA documents and data; no NASA affiliation.
  description:
    "Proves when NASA's rule for carrying fire-test results across cabin pressures is safe, checks it on NASA White Sands data for 22 materials, and registers predictions for FM2, the first fire experiment planned on the Moon. Independent research by Rokib Al Dhin Raadh, sole author.",
  abstract:
    "NASA's lunar habitats are planned at 34% oxygen and 8.2 psia, above most of NASA's material fire data. The paper proves an exact condition for when the oxygen partial-pressure rule of NASA-STD-6016C, exception (f), never licenses a failing atmosphere across a pressure interval: the secant slope of the limiting oxygen fraction against pressure must lie in [0, 1]. On NASA White Sands data for 22 materials the rule licenses no known failure, while reading by oxygen share alone licenses one on 38 of 44 upward pairs. It registers predictions for the FM2 lunar burn-down tests before any FM2 data were public.",
  about: [wiki("Fire safety", "Fire_safety"), wiki("Cabin pressurization", "Cabin_pressurization")],
};

const lunarProject = {
  "@type": "ResearchProject",
  "@id": id("lunar-project"),
  name: "Lunar fire safety",
  alternateName: "An exact rule for a fire-safety question in NASA's plans for the Moon",
  url: `${SITE}/lunar-fire-safety`,
  founder: ref("person"),
  member: ref("person"),
  // Summary first; the atmosphere figures, the data check and the FM2
  // predictions are in the paper (fire-preprint) this project publishes.
  description:
    "Side project (prior work) by Rokib Al Dhin Raadh, built on the same stability theory as ORMAS. It gives the exact rule for when a fire test passed in one cabin atmosphere still holds in another, for NASA's lunar habitats planned at 34% oxygen and 8.2 psia.",
  keywords: ["spacecraft fire safety", "lunar habitat atmosphere", "oxygen partial pressure", "NASA-STD-6016C", "FM2", "pre-registration"],
  subjectOf: ref("fire-preprint"),
  image: `${SITE}/og/lunar-fire-safety-v8.jpg`,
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
  "@type": ["SoftwareSourceCode", "SoftwareApplication"],
  "@id": id("ormas-monitor"),
  name: "ormas-monitor",
  description:
    "Open training monitor for PyTorch: per-layer alarms, dead-channel certification based on the DeepMath 2026 result, optional repair and a tamper-evident training log. Downloaded more than 1,700 times on PyPI in its first five weeks (pepy.tech).",
  url: "https://github.com/Oxiedo/ormas-monitor",
  codeRepository: "https://github.com/Oxiedo/ormas-monitor",
  sameAs: [links.monitor, links.monitorDocs],
  programmingLanguage: "Python",
  runtimePlatform: "PyTorch",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Cross-platform",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  // Released on PyPI on 23 October 2026.
  datePublished: "2026-10-23",
  author: ref("person"),
  publisher: ref("oxiedo"),
  isBasedOn: ref("deepmath-paper"),
};

const oximo = {
  "@type": "SoftwareSourceCode",
  "@id": id("oximo"),
  name: "OXIMO",
  description: "A 40,933-line multi-agent operating system that turns a one-sentence brief into an organisation and creates the roles it lacks; 2,069 passing tests.",
  dateCreated: "2023",
  creativeWorkStatus: "Concluded (2023–2025)",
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
  // The article's visible h1; the page <title> is a shorter form of it.
  headline: "VGG-19-BN spends 18.6% of its compute on channels that output zero",
  description: pages["/dead-channels"].description,
  author: ref("person"),
  publisher: ref("person"),
  mainEntityOfPage: { "@id": `${SITE}/dead-channels#webpage` },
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

// The /how-reviewers-read article, expanded from the author's thread on X.
const reviewersRead = {
  "@type": "Article",
  "@id": id("how-reviewers-read"),
  headline: "How reviewers actually read your paper",
  description: pages["/how-reviewers-read"].description,
  author: ref("person"),
  publisher: ref("person"),
  mainEntityOfPage: { "@id": `${SITE}/how-reviewers-read#webpage` },
  datePublished: "2026-12-23",
  url: `${SITE}/how-reviewers-read`,
  image: `${SITE}${pages["/how-reviewers-read"].image}`,
  about: [wiki("Peer review", "Peer_review"), wiki("Scientific writing", "Scientific_writing")],
  isBasedOn: "https://x.com/Raad_X_/status/2103326234864492679",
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
/** Per page: the page type, its breadcrumb trail (nav labels, see
 *  SiteLayout.tsx), its main entity, what it is about, and what else it shows
 *  (`mentions`). The page's graph holds the website, the page, the person,
 *  OXIEDO, these entities and the entities they point at directly; any other
 *  reference is a plain {"@id"} to an entity defined on the page that shows it. */
type Crumb = [name: string, path: string];
const pageMeta: Record<PageKey, { type: string; crumbs: Crumb[]; main: string; about: string[]; mentions?: string[] }> = {
  "/": {
    type: "ProfilePage", crumbs: [], main: "person", about: ["person", "oxiedo"],
    mentions: ["ormas-preprint", "deepmath-paper", "resets-preprint", "fire-preprint", "deepmath-2026", "cohere-labs-talk-2026", "dlct-talk-2026", "ormas-monitor"],
  },
  "/research": { type: "WebPage", crumbs: [["Research", "/research"]], main: "ormas-preprint", about: ["ormas-preprint", "deepmath-paper", "ormas-code", "ormas-monitor"] },
  "/work": { type: "WebPage", crumbs: [["Work", "/work"]], main: "oxiedo", about: ["oxiedo", "oximo", "black-bloxie"], mentions: ["oximo-report"] },
  "/about": { type: "AboutPage", crumbs: [["About", "/about"]], main: "person", about: ["person"] },
  "/evidence": { type: "WebPage", crumbs: [["Evidence", "/evidence"]], main: "person", about: ["person", "ormas-preprint", "deepmath-paper", "oxiedo"] },
  "/deepmath": { type: "WebPage", crumbs: [["Research", "/research"], ["DeepMath 2026", "/deepmath"]], main: "deepmath-paper", about: ["deepmath-paper", "deepmath-2026", "cohere-labs-talk-2026", "ormas-monitor"] },
  "/manifesto": { type: "WebPage", crumbs: [["Manifesto", "/manifesto"]], main: "manifesto", about: ["manifesto"] },
  "/articles": { type: "CollectionPage", crumbs: [["Articles", "/articles"]], main: "articles", about: ["how-reviewers-read", "dead-channels"] },
  "/how-reviewers-read": { type: "WebPage", crumbs: [["Articles", "/articles"], ["How reviewers actually read your paper", "/how-reviewers-read"]], main: "how-reviewers-read", about: ["how-reviewers-read", "deepmath-paper"] },
  "/dead-channels": {
    type: "WebPage", crumbs: [["Articles", "/articles"], ["VGG-19-BN spends 18.6% of its compute on dead channels", "/dead-channels"]],
    main: "dead-channels", about: ["dead-channels", "ormas-monitor", "deepmath-paper"],
  },
  "/lunar-fire-safety": { type: "WebPage", crumbs: [["Lunar fire safety (side project)", "/lunar-fire-safety"]], main: "lunar-project", about: ["lunar-project", "fire-preprint"] },
};

/** Pages that show the Cohere Labs talk's video player. */
const VIDEO_ROUTES = new Set<string>(["/", "/deepmath"]);

// The OXIEDO manifesto: beliefs and aims, not results. Described only on
// /manifesto, so none of its aims enter the person's or OXIEDO's descriptions.
// The same Article as on its original, oxiedo.com/manifesto (same @id, url,
// author and publisher), so both copies resolve to one work whose home is there
// (docs/manifesto-syndication.md in the oxiedo repo).
const manifesto = {
  "@type": "Article",
  "@id": id("manifesto"),
  genre: "Manifesto",
  headline: "The Oxiedo Manifesto: working to open the black box of neural networks",
  alternativeHeadline: "We are working to open the black box of neural networks.",
  description:
    "A statement of direction by Oxiedo and its founder: why the company is working to open the black box of neural networks, why training compute comes first, how far the work has come, and the longer-term ambitions beyond it. It describes direction and ambition, not current products or measured results; those are on oxiedo.com/technology and oxiedo.com/compute.",
  url: links.manifesto,
  mainEntityOfPage: links.manifesto,
  datePublished: "2026-12-14",
  inLanguage: "en",
  // The founder as oxiedo.com names him; sameAs ties that node to this site's person.
  author: {
    "@type": "Person",
    "@id": "https://oxiedo.com/#founder",
    name: "Rokib Al Dhin Raadh",
    url: "https://oxiedo.com/about#founder",
    sameAs: [`${SITE}/`, links.orcid, links.x],
  },
  publisher: ref("oxiedo"),
};

const entities: Record<string, object> = {
  website, person, oxiedo, "black-bloxie": blackBloxie, "ormas-preprint": ormasPreprint, "deepmath-paper": deepmathPaper,
  "resets-preprint": resetsPreprint, "fire-preprint": firePreprint, "lunar-project": lunarProject, "deepmath-2026": deepmath,
  "cohere-labs-talk-2026": cohereTalk, "dlct-talk-2026": dlctTalk, "ormas-code": ormasCode, "ormas-monitor": ormasMonitor,
  oximo, "oximo-report": oximoReport, "dead-channels": deadChannels, "how-reviewers-read": reviewersRead, articles: articleList, manifesto,
};
const keyOf = new Map(Object.keys(entities).map((k) => [id(k), k]));

/** Keys of the entities an entity points at with a plain {"@id"}. */
function refsOf(value: unknown, out = new Set<string>()): Set<string> {
  if (Array.isArray(value)) value.forEach((v) => refsOf(v, out));
  else if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    const keys = Object.keys(o);
    if (keys.length === 1 && keys[0] === "@id") {
      const k = keyOf.get(o["@id"] as string);
      if (k) out.add(k);
    } else keys.forEach((k) => refsOf(o[k], out));
  }
  return out;
}

/** The citation_* meta tags (Highwire Press, read by Google Scholar) for the
 *  DeepMath 2026 paper's page. */
export const deepmathCitation: [name: string, content: string][] = [
  ["citation_title", deepmathPaper.headline],
  ["citation_author", "Rokib Al Dhin Raadh"],
  // The poster session that showed the paper.
  ["citation_publication_date", "2026/10/29"],
  ["citation_conference_title", "DeepMath 2026"],
  ["citation_pdf_url", SITE + links.posterPdf],
];

/** JSON-LD for a route. `lastmod` maps each route to the date (YYYY-MM-DD) its
 *  content last changed, from scripts/sitemap-state.json; the page's date
 *  becomes its dateModified, and the article's date the article's. */
export function schemaFor(path: string, lastmod: Record<string, string> = {}): string {
  const key = (path in pages ? path : "/") as PageKey;
  const meta = pages[key];
  const m = pageMeta[key];
  const url = SITE + (key === "/" ? "/" : key);
  const iso = (p: string) => (lastmod[p] ? `${lastmod[p]}T00:00:00+00:00` : undefined);
  const modified = iso(key);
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
    ...(m.mentions ? { mentions: m.mentions.map(ref) } : {}),
    author: ref("person"),
    primaryImageOfPage: { "@type": "ImageObject", url: SITE + meta.image, width: 1200, height: 630, caption: meta.imageAlt },
    ...(modified ? { dateModified: modified } : {}),
    // No breadcrumb on the home page: it is the root of every trail.
    ...(m.crumbs.length ? {
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [["Home", "/"] as Crumb, ...m.crumbs].map(([name, p], i) => ({
          "@type": "ListItem", position: i + 1, name, item: SITE + p,
        })),
      },
    } : {}),
  };

  // The website, the person and OXIEDO on every page; then what the page is
  // about and shows, and whatever those point at directly.
  const seeds = [m.main, ...m.about, ...(m.mentions ?? [])];
  const keys = new Set<string>(["website", "person", "oxiedo", ...seeds]);
  for (const k of seeds) refsOf(entities[k]).forEach((r) => keys.add(r));
  const graph: object[] = [page, ...[...keys].map((k) => {
    if (k === "dead-channels" && iso("/dead-channels")) return { ...deadChannels, dateModified: iso("/dead-channels") };
    if (k === "cohere-labs-talk-2026" && VIDEO_ROUTES.has(key)) return { ...cohereTalk, recordedIn: ref("cohere-labs-talk-2026-video") };
    return entities[k];
  })];
  if (keys.has("cohere-labs-talk-2026") && VIDEO_ROUTES.has(key)) graph.push(cohereVideo);
  // The visible "Frequently asked" section on /about, as Question/Answer pairs.
  if (key === "/about") graph.push({
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url: `${url}#faq`,
    name: "Frequently asked questions about Rokib Al Dhin Raadh",
    isPartOf: { "@id": `${url}#webpage` },
    inLanguage: "en",
    mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  });
  // Website first, as before.
  graph.unshift(graph.splice(graph.indexOf(website), 1)[0]);
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 1).replace(/</g, "\\u003c");
}
