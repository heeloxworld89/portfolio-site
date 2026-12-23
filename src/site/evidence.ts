import { SHOW_INVESTMENT, links } from "./data";

/* Every claim on raadh.me, with where it can be checked. "Public" rows link to
   a record anyone can open; "On request" rows are backed by correspondence the
   founder shares with investors, journalists and reviewers. Rendered on
   /evidence and published as /evidence.json at build time, so the page and the
   machine-readable file can never drift apart. A claim that is not listed here
   should not appear anywhere else on the site. */

export type Row = { claim: string; detail: string; source?: { label: string; href: string }[]; status: "Public record" | "On request" };
export type Group = { id: string; title: string; rows: Row[] };

const MITX = "https://mitxonline.mit.edu/records/shared/";

export const groups: Group[] = [
  {
    id: "research",
    title: "Research: ORMAS",
    rows: [
      {
        claim: "Author and inventor of ORMAS",
        detail: "Full paper and 36-page supplementary, sole author, released 1 August 2026.",
        source: [{ label: "Zenodo · DOI 10.5281/zenodo.21730363", href: links.doi }],
        status: "Public record",
      },
      {
        claim: "80.3% vs 10.0% after trained layers are zeroed; 383 experiments on one RTX 3090",
        detail: "Every number is in the preprint's tables. The code reproduces all 383 runs from seed. The DeepMath poster recomputes the lesion figures from the run logs (two convolutional layers zeroed after epoch 100; 80.3 ± 1.5% with self-repair, 10.00% without, three seeds).",
        source: [
          { label: "Preprint", href: links.preprint },
          { label: "Code archive", href: links.code },
          { label: "Results archive", href: links.archive },
          { label: "DeepMath poster", href: links.poster },
        ],
        status: "Public record",
      },
      {
        claim: "Dead BatchNorm–ReLU Units Need Resets: second preprint, sole author (20 November 2026), under review",
        detail: "19-page preprint on Zenodo (CC BY 4.0). Proves that a dead Conv–BatchNorm–ReLU channel is absorbing for SGD, heavy ball and Adam-type optimisers under stated conditions, that a filter-only redraw cannot leave its shift-dead part, and that resets spaced by a dwell time keep full-batch gradient descent locally practically input-to-state stable. CIFAR-10 ablation, three seeds: 10.00% with exactly zero gradient after a filter-only redraw; 81.2 ± 0.7% after a BatchNorm-only reset. The paper is under review; the venue is not named while review is ongoing.",
        source: [{ label: "Zenodo · DOI 10.5281/zenodo.24406555", href: links.resetsDoi }],
        status: "Public record",
      },
      {
        claim: "ormas-monitor, an open training monitor for PyTorch (released 23 October 2026)",
        detail: "Implements the dead-channel result from the DeepMath paper as a runtime check. Its published results report near-zero channels in 19 of the 21 torchvision models that use BatchNorm and ReLU, and an 18.6% compute reduction on VGG-19-BN that changed none of its top-1 predictions on 10,000 ImageNetV2 photos. More than 1,700 downloads on PyPI in its first five weeks, by the public pepy.tech counter.",
        source: [
          { label: "PyPI", href: links.monitor },
          { label: "Download counter (pepy.tech)", href: links.monitorDownloads },
          { label: "Documentation and results", href: links.monitorDocs },
          { label: "Article: the VGG-19-BN test", href: "/dead-channels" },
        ],
        status: "Public record",
      },
      {
        claim: "Researcher identity",
        detail: "ORCID record for Rokib Al Dhin Raadh, which links back to raadh.me.",
        source: [{ label: "ORCID 0009-0003-1178-5296", href: links.orcid }],
        status: "Public record",
      },
    ],
  },
  {
    id: "fire",
    title: "Side project (prior work): spacecraft fire safety",
    rows: [
      {
        claim: "Lunar fire-safety side project: a fire-safety rule problem in NASA's lunar habitat plans, paper published 22 November 2026 (sole author)",
        detail: "39-page preprint on Zenodo (CC BY 4.0) with the code and data that regenerate its numbers. It proves an exact condition for when the oxygen partial-pressure rule of NASA-STD-6016C, exception (f), never licenses a failing atmosphere across a pressure interval, and tests it on the 22-material NASA White Sands Test 1 table of Harper et al. (2016): exception (f) licenses no known failure, while reading by oxygen share alone licenses one on 38 of 44 upward pairs up to 14.7 psia.",
        source: [
          { label: "Zenodo · DOI 10.5281/zenodo.24435363", href: links.fireDoi },
          { label: "Code and data (zip)", href: links.fireCode },
          { label: "Summary and predictions", href: "/lunar-fire-safety" },
        ],
        status: "Public record",
      },
      {
        claim: "Predictions for the FM2 lunar burn tests registered before any FM2 data were public",
        detail: "Registered in v1 of the preprint; the Zenodo record was created on 22 November 2026 at 07:08 UTC, when no report of an FM2 flight and no public FM2 data could be found. The registered band is printed in f1_band.out, SHA-256 42a7cc60be844c2f63cce6cea30430f7632daf7bf36ecc887b50d247606a93a2. Each prediction will be scored when FM2 data are released.",
        source: [
          { label: "Registered output (f1_band.out)", href: links.fireRegistered },
          { label: "Zenodo record", href: links.fire },
        ],
        status: "Public record",
      },
    ],
  },
  {
    id: "peer-review",
    title: "Peer review and service",
    rows: [
      {
        claim: "DeepMath 2026: stability paper accepted after double-blind review (poster)",
        detail:
          "Conference on the Mathematical Theory of Deep Neural Networks, hosted by The Ohio State University, 29–30 October 2026. Submissions are reviewed double-blind. Decision released by the Program Chairs on 30 September 2026: Accept (Poster), submission 39 (the OpenReview record is dated 25 September and was finalised on 30 September). The conference programme lists 41 accepted papers (8 contributed talks and 33 posters); this paper is poster 36. It was shown at the poster session on 29 October 2026, printed and displayed by Prof. Zhihui Zhu of The Ohio State University. The OpenReview page may be limited to the conference community, so a screenshot of the decision is published here. The organizing committee's invitation letter (6 October 2026) confirms the acceptance; passport number and date of birth are redacted.",
        source: [
          { label: "Decision: Accept (Poster), OpenReview screenshot", href: "/assets/evidence/deepmath-2026-openreview-decision.jpg" },
          { label: "Invitation letter from the organizing committee (PDF)", href: "/assets/evidence/deepmath-2026-invitation-letter.pdf" },
          { label: "Conference programme (PDF)", href: "https://drive.google.com/file/d/1b_d27WosXvAi9IVP1lDwCBilCDe5oCGz/view" },
          { label: "Poster and photo at the conference", href: links.poster },
          { label: "OpenReview submission record", href: links.openreview },
          { label: "DeepMath 2026", href: links.deepmath },
        ],
        status: "Public record",
      },
      {
        claim: "Reviewer, IEEE Transactions on Neural Networks and Learning Systems (IEEE TNNLS), recruited at 18",
        detail: "Recruited in November 2026 by Associate Editor Prof. Jindong Wang, Assistant Professor at William & Mary, whose homepage lists him as an associate editor of IEEE TNNLS. Raadh, 18, before starting university and with no institutional affiliation, is reviewing a manuscript for the journal and has been added to its reviewer database. Manuscripts under review are confidential, so the paper is not named here. The invitation and reviewer correspondence from the journal's Manuscript Central system are available on request.",
        source: [
          { label: "Prof. Jindong Wang's homepage (associate editor, IEEE TNNLS)", href: "https://jd92.wang/" },
          { label: "IEEE TNNLS (journal page)", href: "https://cis.ieee.org/publications/t-neural-networks-and-learning-systems" },
        ],
        status: "On request",
      },
      {
        claim: "Reviewer, NeurIPS 2026 Workshop on Trustworthy AI for Good",
        detail: "Workshop of NeurIPS 2026, Palais des Congrès de Paris, 12 December 2026. The Program Chairs' recognition letter (3 October 2026) certifies his service as a reviewer; the titles of the papers he reviewed are redacted to protect reviewer confidentiality. The workshop site lists him among the 490 reviewers who submitted official reviews.",
        source: [
          { label: "Reviewer recognition letter (PDF)", href: "/assets/evidence/neurips-2026-ai4good-reviewer-letter.pdf" },
          { label: "Public reviewer list (workshop site)", href: links.neurips + "#reviewers" },
        ],
        status: "Public record",
      },
      {
        claim: "Reviewer, 2nd MATH4AI Workshop at AAAI-27 (Montréal, 22 February 2027)",
        detail: "Workshop \"Foretelling the Future of AI through Mathematical Foundations: From Learning Architectures to Trustworthy Agents\" at AAAI-27, organised by Gitta Kutyniok (LMU Munich), Michael K. Ng (Hong Kong Baptist University), Simon See (NVIDIA) and John Sous (Yale). The workshop site does not publish a reviewer list; the reviewer invitation and assignment correspondence are available on request.",
        source: [{ label: "MATH4AI Workshop, AAAI-27", href: links.math4ai }],
        status: "On request",
      },
    ],
  },
  {
    id: "company",
    title: "Roles, company and prior work",
    rows: [
      {
        claim: "Founder and CEO of OXIEDO",
        detail: "OXIEDO is working to open the black box of neural network training so AI needs less compute, using ORMAS.",
        source: [{ label: "oxiedo.com", href: links.oxiedo }],
        status: "Public record",
      },
      {
        claim: "Technical Grant Advisor, Foresight Institute (joined December 2026)",
        detail: "Joined Foresight Institute in December 2026 as a Technical Grant Advisor for its AI for Science & Safety grants, reviewing the proposals in his area for each request for proposals. Foresight Institute, founded in 1986, awards the Feynman Prize in Nanotechnology. The offer letter is available on request.",
        source: [{ label: "Foresight Institute: AI for Science & Safety grants", href: links.foresight }],
        status: "On request",
      },
      {
        claim: "Prior work: OXIMO, a 40,933-line multi-agent operating system, 2,069 passing tests",
        detail: "Source archive of the system described on the Work page.",
        source: [{ label: "OXIMO code archive", href: links.oximoCode }],
        status: "Public record",
      },
      {
        claim: "Prior work: founder and CEO of Black Bloxie LTD (England & Wales, company no. 16711223)",
        detail:
          "Incorporated on 11 September 2025. The company's leadership page names Raadh as founder and CEO. He was a minor at incorporation, so his father is the registered director and shareholder at Companies House.",
        source: [
          { label: "Black Bloxie leadership page", href: "https://www.blackbloxie.com/pages/leadership" },
          { label: "Companies House record", href: "https://find-and-update.company-information.service.gov.uk/company/16711223" },
        ],
        status: "Public record",
      },
      {
        claim: "Prior work: OXIMO / Black Bloxie twelve-month field study",
        detail: SHOW_INVESTMENT ? "Technical report and commercial whitepaper with the full method and figures." : "Technical report with the full method and figures.",
        source: [
          { label: "Technical report (PDF)", href: links.techPaper },
          ...(SHOW_INVESTMENT ? [{ label: "Whitepaper (PDF)", href: links.whitepaper }] : []),
        ],
        status: "Public record",
      },
      {
        claim: "Prior work: five ventures between ages 12 and 17; the EWM trading algorithm sold for about $10,000 at 15",
        detail: "A tournament gaming app (co-founded), the EWM trading algorithm, a web-development sales agency, an e-commerce store and a blockchain software project that was discontinued. The algorithm was sold to a U.S. client. Records of the ventures and of the sale.",
        status: "On request",
      },
    ],
  },
  {
    id: "selection",
    title: "Selection and recognition, 2026",
    rows: [
      { claim: "Invited talk, Deep Learning: Classics and Trends, ML Collective (given 4 December 2026)", detail: "Gave \"Dead channels in published models: what you can prove, and what you can only measure\" on 4 December 2026 at ML Collective's weekly research reading group, running since 2018, at the invitation of its organizers Rosanne Liu and Jason Yosinski. The invitation and calendar correspondence are available on request.", source: [{ label: "Slides (PDF)", href: links.dlctSlides }, { label: "DLCT (ML Collective)", href: links.dlct }], status: "On request" },
      { claim: "Iliad Intensive: online pilot (14–18 December 2026)", detail: "Invited by Iliad, which runs month-long intensives in the mathematics of AI alignment, to the online pilot of the Iliad Intensive, run with Lens Academy. Correspondence.", status: "On request" },
      { claim: "Invited talk, Cohere Labs (2 November 2026)", detail: "Public event page from Cohere Labs listing him as speaker for \"When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network Training\".", source: [{ label: "Recording (Cohere on YouTube)", href: links.cohereRecording }, { label: "Event page (Luma)", href: links.cohereTalk }, { label: "Slides (PDF)", href: links.cohereSlides }], status: "Public record" },
      { claim: "Cohere Labs research community: invited member", detail: "Invitation from Cohere Labs, which described ORMAS as showing \"remarkable initiative in ML safety and auditability\".", source: [{ label: "Announcements on X (@Raad_X_)", href: links.x }], status: "On request" },
      { claim: "IARCO 2026: finalist (presented online); ranked 24th of 145 in the Junior division", detail: "International Academic Research Competition 2026, for the research proposal \"Can a Machine's Own Failure Record Be Read? Evaluating the Human Usability and Reliability of Automatically Generated Neural Network Incident Logs\". Score 147. The competition drew about 500 participants from 60 countries.", source: [{ label: "IARCO 2026 results", href: links.iarco }, { label: "IARCO 2026 finalist list", href: "https://iarco.org/2026-finalists" }], status: "Public record" },
      { claim: "Cosmos Institute: highest-ranked application in its 2026 review cycle", detail: "Correspondence from Cosmos Institute, which invited the work to its technical track.", source: [{ label: "Announcements on X (@Raad_X_)", href: links.x }], status: "On request" },
      { claim: "Freshmango: offered a place in the accelerator", detail: "Offer correspondence from Freshmango.", source: [{ label: "Announcements on X (@Raad_X_)", href: links.x }], status: "On request" },
      { claim: "The Bridge by Entrepreneur First (San Francisco): finalist", detail: "Reached the final round after a first-round interview with Entrepreneur First in London.", source: [{ label: "Announcements on X (@Raad_X_)", href: links.x }], status: "On request" },
      { claim: "The Residency (San Francisco): final round", detail: "The Residency, a three-month residency in San Francisco for deep-tech founders and researchers, took him through its final round in November 2026. Correspondence.", status: "On request" },
      { claim: "Johns Hopkins University, Normativity Lab: paid reviewer in a study of AI-assisted peer review (2026)", detail: "Reviewed assigned papers with the study's built-in AI assistant, at $40 a paper, in the \"Building AI for Democracy and Democracy for AI\" study led by Prof. Gillian Hadfield. A research-study role, not a journal or conference reviewer role. Assignment correspondence available on request.", status: "On request" },
      { claim: "Lightcone Research Fellowship (UC Berkeley BIDS and CNRS, backed by Eric and Wendy Schmidt): shortlisted", detail: "Shortlisted from more than 350 applicants for fewer than 10 places, and invited to keep collaborating on the project. Correspondence.", status: "On request" },
      // Investment content: shown only when SHOW_INVESTMENT is true (data.ts).
      ...(SHOW_INVESTMENT ? [{ claim: "Onstage W26: invited to the pre-pitch event", detail: "Invitation to the pre-pitch event in Central London.", source: [{ label: "Announcements on X (@Raad_X_)", href: links.x }], status: "On request" as const }] : []),
      { claim: "FIAP (São Paulo, Brazil): member", detail: "FIAP sponsored his place in MIT Open Learning's Universal AI program.", status: "On request" },
    ],
  },
  {
    id: "education",
    title: "Education",
    rows: [
      { claim: "Tetr College of Business: offered conditional admission to the BSc in Artificial Intelligence (Class of 2031), with the Entrepreneur & Innovation Scholarship, valued at USD 100,000", detail: "Offer of admission from Tetr College of Business, 17 December 2026, with its offer letter and scholarship letter. Available on request.", status: "On request" },
      {
        claim: "Seven MIT Open Learning (MITx) programs completed",
        detail: "Shared MITx Online records. MITx Online sometimes fails to load shared records; certificates are available on request.",
        source: [
          { label: "Universal AI Foundational Models", href: MITX + "776b490f-67be-46a2-8ddc-86d3b86bb9c0/" },
          { label: "AI & Precision Medicine", href: MITX + "cc81d799-e745-4f8e-8837-a75d4e1bfd49/" },
          { label: "Holistic AI in Medicine", href: MITX + "082917c3-0327-4b28-8049-10e588692dc0/" },
          { label: "AI and Sustainability: Energy", href: MITX + "3d1aa3ad-4f07-4f64-aaf8-7dbc720913db/" },
          { label: "AI and Sustainability: Transportation", href: MITX + "ed8f94b2-2fb0-43fb-b5ab-9052d6e777fb/" },
          { label: "AI for Transportation", href: MITX + "31cbd749-a3ca-488e-80ad-10ddb771a12f/" },
          { label: "AI & Entrepreneurship", href: MITX + "c4c84c9c-1c8e-469f-a050-2269b1fe0a3c/" },
        ],
        status: "Public record",
      },
      {
        claim: "Deep Learning Specialization (DeepLearning.AI)",
        detail: "Five-course specialisation, verified by Coursera.",
        source: [{ label: "Coursera verification", href: "https://coursera.org/verify/specialization/R7SYBBCXR1OY" }],
        status: "Public record",
      },
    ],
  },
];

export const evidenceChecked = "2026-12-23";
