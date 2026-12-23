import { Link } from "react-router-dom";
import SiteLayout from "../SiteLayout";
import VideoFacade from "@/components/common/VideoFacade";
import DeepMathRoom from "../DeepMathRoom";
import PubThumb from "../PubThumb";
import KeyFacts from "../KeyFacts";
import { SHOW_INVESTMENT, links, news, publications, talks, youtubeId } from "../data";
import "../ux/home.css";

type Mark = { name: string; logo?: string; word?: string; sup?: string; tag: string; note: string; feature?: { to: string; label: string; facts: string[] } };
// Feature tiles (DeepMath, Foresight) span two columns; with eight single tiles
// the wall fills twelve cells at every width (4×3, 3×4, 2×6). Foresight sits
// sixth so the two dark tiles never stack: it lands on the right of row two at
// four columns and on the left of row three at three.

const L = "/assets/images/logos/";
// Fixed at build time so the prerendered and hydrated markup agree.
const BUILD_TIME = Number(import.meta.env.VITE_BUILD_TIME ?? Date.parse("2026-10-03T00:00:00Z"));
const marks: Mark[] = [
  { name: "DeepMath 2026", word: "DeepMath", tag: "Peer-reviewed · Sole author", note: "Stability paper accepted after double-blind review, in the same poster session as papers from René Vidal's and Richard Baraniuk's groups.", feature: { to: "/deepmath", label: "Read the paper", facts: ["1 of 41 papers", "Double-blind", "Ohio State"] } },
  { name: "NeurIPS 2026", word: "NeurIPS", tag: "Workshop reviewer", note: "Reviewer for the Workshop on Trustworthy AI for Good, Paris" },
  { name: "IEEE TNNLS", word: "IEEE", sup: "TNNLS", tag: "Journal reviewer", note: "Recruited at 18 by Associate Editor Prof. Jindong Wang (William & Mary) to review for IEEE Transactions on Neural Networks and Learning Systems" },
  { name: "AAAI-27", word: "AAAI", sup: "2027", tag: "Workshop reviewer", note: "Reviewer for the 2nd MATH4AI Workshop, Montréal, February 2027" },
  { name: "Cohere Labs", logo: L + "cohere.svg", tag: "Invited talk", note: "Invited talk at Cohere Labs (online), November 2026; member of its research community" },
  { name: "Foresight Institute", word: "Foresight", sup: "Institute", tag: "Technical Grant Advisor", note: "Raadh joined Foresight Institute in December 2026 to review proposals for its AI for Science & Safety grants. Founded in 1986, Foresight awards the Feynman Prize in Nanotechnology.", feature: { to: links.foresight, label: "The grant programme", facts: ["Founded 1986", "Joined Dec 2026"] } },
  { name: "Tetr College of Business", word: "Tetr", sup: "College", tag: "USD 100,000 scholarship", note: "Offered conditional admission to the BSc in Artificial Intelligence (Class of 2031), with the Entrepreneur & Innovation Scholarship, valued at USD 100,000" },
  { name: "DLCT", word: "DLCT", tag: "Invited talk", note: "Invited talk at Deep Learning: Classics and Trends, ML Collective's weekly research reading group, December 2026" },
  { name: "Cosmos Institute", logo: L + "cosmos-institute.svg", tag: "Highest-ranked", note: "ORMAS was the highest-ranked application in its review cycle" },
  { name: "The Bridge", logo: L + "the-bridge.png", tag: "Finalist", note: "Finalist for The Bridge by Entrepreneur First, San Francisco" },
];

const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 9L9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

// Internal paths open in place; everything else in a new tab.
const ext = (href: string) => (href.startsWith("/") ? {} : { target: "_blank", rel: "noreferrer" });

export default function Home() {
  // The featured card below is written for the Cohere Labs talk (it holds the
  // recording), so pick that item by its link rather than by kind: the DLCT
  // talk is also an "Invited talk" and belongs in the list.
  const featured = news.find((n) => n.href === links.cohereTalk) ?? news[0];
  const rest = news.filter((n) => n !== featured);
  const recording = youtubeId(links.cohereRecording);
  return (
    <SiteLayout>
      <div className="ux-home">
      {/* ── hero: the one-sentence answer ────────────────────────────── */}
      <section className="rx-hero2 rx-hero3" id="home">
        <div className="rx-field is-hero" aria-hidden="true" />
        <div className="rx-wrap rx-h2-grid">
          <div className="rx-h2-copy">
            <p className="rx-h2-eb">
              <span className="dot" aria-hidden="true" /> <b className="ux-age">18 years old</b> <i /> AI researcher <i className="rx-h2-hide" /> <span className="rx-h2-hide">Founder &amp; CEO, OXIEDO</span>
            </p>
            <h1>
              <span className="ux-h1-name">Rokib Al Dhin Raadh</span>{" "}
              is working to open the black box of neural network training, so AI needs less compute.{" "}
              <span className="rx-h2-age">Researcher, founder, reviewer and grant advisor, <em>at eighteen.</em></span>
            </h1>
            <p className="rx-h2-sub ux-answer">
              <strong>Rokib Al Dhin Raadh</strong> is an 18-year-old AI researcher from Dhaka, Bangladesh, and the founder
              and CEO of OXIEDO, which is working to open the black box of neural network training so AI needs less compute.
              He invented ORMAS, the self-repairing neural network behind it, and is a Technical Grant Advisor at{" "}
              <strong>Foresight Institute</strong>.
            </p>
            <div className="rx-btns">
              <Link className="rx-btn is-cta" to="/research">Read the research <Arrow /></Link>
              <a className="rx-btn is-ghost" href={links.cv} target="_blank" rel="noreferrer">CV (PDF) <Arrow /></a>
              <a className="rx-btn is-ghost" href={links.oxiedo} target="_blank" rel="noreferrer">OXIEDO <Arrow /></a>
            </div>
          </div>

          <figure className="rx-h3-visual">
            {/* The photo is a real <img> (found by the preload scanner, fetched
                at high priority as the LCP image), clipped to the disc in CSS.
                The SVG only draws the ring; both share the 700x760 frame. */}
            <div className="rx-h3-art">
              <svg viewBox="0 0 700 760" aria-hidden="true" focusable="false">
                <circle className="rx-h3-ring" cx="350" cy="390" r="346" />
              </svg>
              <div className="rx-h3-disc">
                <img
                  src="/assets/images/portrait.webp"
                  width={700}
                  height={700}
                  alt="Rokib Al Dhin Raadh"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
            <figcaption>
              <span>Rokib Al Dhin Raadh</span>
              <span>Dhaka · 2026</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── at a glance: the key facts, then the way into the detail ─── */}
      <div className="ux-glance">
        <div className="rx-wrap">
          <KeyFacts
            summary={
              <>
                In 2026, Rokib Al Dhin Raadh, founder and CEO of OXIEDO, joined Foresight Institute as a Technical
                Grant Advisor, wrote four sole-authored papers, became a reviewer for IEEE TNNLS and for NeurIPS 2026 and AAAI-27 workshops,
                and gave invited talks at Cohere Labs and ML Collective.
              </>
            }
            items={[
              {
                k: "OXIEDO",
                v: <>Founder and CEO of <a href={links.oxiedo} {...ext(links.oxiedo)}>OXIEDO</a>, which is working to open the black box of neural network training so AI needs less compute. Its method is ORMAS, which shows ML teams which parts of a network are learning, failing or dead while it trains.</>,
              },
              {
                k: "Foresight Institute",
                v: <>Joined <a href={links.foresight} {...ext(links.foresight)}>Foresight Institute</a> as a Technical Grant Advisor in Dec 2026, reviewing proposals for its AI for Science &amp; Safety grants. Foresight, founded in 1986, awards the Feynman Prize in Nanotechnology.</>,
              },
              {
                k: "Peer review",
                v: <>Sole author of a peer-reviewed paper accepted after double-blind review at <Link to="/deepmath">DeepMath 2026</Link> (The Ohio State University); one of 41 accepted papers.</>,
              },
              {
                k: "Journal reviewer",
                v: <>Recruited at 18 as a reviewer for IEEE Transactions on Neural Networks and Learning Systems (IEEE TNNLS) by Associate Editor Prof. Jindong Wang (William &amp; Mary).</>,
              },
              {
                k: "Workshop reviewer",
                v: <>Reviewer for the <a href={links.neuripsReviewers} {...ext(links.neuripsReviewers)}>NeurIPS 2026 Workshop on Trustworthy AI for Good</a> (Paris, 12 Dec 2026) and the <a href={links.math4ai} {...ext(links.math4ai)}>2nd MATH4AI Workshop at AAAI-27</a> (Montréal, 22 Feb 2027).</>,
              },
              {
                k: "Talks",
                v: <>Invited talks at Cohere Labs on 2 Nov 2026 (<a href={links.cohereRecording} {...ext(links.cohereRecording)}>recording</a>) and at ML Collective&rsquo;s <a href={links.dlct} {...ext(links.dlct)}>Deep Learning: Classics and Trends (DLCT)</a> on 4 Dec 2026.</>,
              },
              {
                k: "Result",
                v: <>After two trained layers are zeroed, <Link to="/research">ORMAS</Link> recovers to 80.3% accuracy on CIFAR-10; standard training stays at 10.0% (chance).</>,
              },
              {
                k: "Software",
                v: <><a href={links.monitor} {...ext(links.monitor)}>ormas-monitor</a>, an open-source PyTorch training monitor released on PyPI on 23 Oct 2026, had more than 1,700 downloads in its first five weeks (<a href={links.monitorDownloads} {...ext(links.monitorDownloads)}>pepy.tech</a>).</>,
              },
              {
                k: "Papers",
                v: <>Sole-authored papers on ORMAS in 2026: the ORMAS preprint, the DeepMath paper and a <a href={links.resets} {...ext(links.resets)}>resets preprint</a> (20 Nov, under review).</>,
              },
              {
                k: "Recognition",
                v: <>Offered conditional admission to Tetr College of Business (BSc in Artificial Intelligence, Class of 2031) with the Entrepreneur &amp; Innovation Scholarship, valued at USD 100,000; <a href={links.iarco} {...ext(links.iarco)}>IARCO 2026</a> finalist (presented online), 24th of 145 (Junior division); highest-ranked application in the Cosmos Institute 2026 review cycle; final round of The Residency, San Francisco; invited to the online pilot of the Iliad Intensive (14–18 Dec 2026).</>,
              },
              {
                k: "Location and contact",
                v: <>Dhaka, Bangladesh; <a href={`mailto:${links.email}`}>{links.email}</a>.</>,
              },
            ]}
            note={<>Details follow below. Sources for each claim are on the <Link to="/evidence">evidence page</Link>.</>}
          />
          <nav className="ux-jump" aria-label="On this page">
            <span className="ux-jump-k">On this page</span>
            <a href="#recognition">Recognition</a>
            <a href="#publications">Publications</a>
            <a href="#about">About</a>
            <a href="#news">News</a>
            <a href="#research">Research</a>
            <a href="#talks">Talks</a>
            <a href="#work">Work</a>
            <a href="#prior-work">Prior work</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </div>

      {/* ── selected recognition ─────────────────────────────────────── */}
      <section className="rx-sel" id="recognition" aria-labelledby="rx-sel-h">
        <div className="rx-wrap">
          <div className="rx-sel-head">
            <div>
              <h2 id="rx-sel-h">
                <span className="rx-sel-eb">2026</span>{" "}
                Selected honors
              </h2>
            </div>
            <p>
              In 2026 Raadh joined Foresight Institute as a Technical Grant Advisor, was accepted at DeepMath after
              double-blind review, became a reviewer for IEEE TNNLS, NeurIPS 2026 and AAAI-27, gave invited talks at
              Cohere Labs and at ML Collective&rsquo;s DLCT, and had the highest-ranked application in its Cosmos Institute review cycle.
            </p>
          </div>
          <ul className="rx-logos">
            {marks.map((m) => (
              <li key={m.name} className={[m.logo ? "" : "is-word", m.feature ? "is-feature" : ""].join(" ").trim() || undefined}>
                <span className="rx-logo-verb">{m.tag}</span>
                <span className="rx-logo-img">
                  {m.logo ? (
                    <img src={m.logo} alt={m.name} loading="lazy" />
                  ) : (
                    <span className="rx-logo-word">{m.word}<i>{m.sup ?? "2026"}</i></span>
                  )}
                </span>
                <span className="rx-logo-note">
                  <b>{m.name}</b>{m.note}
                  {m.feature ? (
                    <>
                      <span className="rx-logo-facts">{m.feature.facts.map((f) => <span key={f}>{f}</span>)}</span>
                      {m.feature.to.startsWith("/")
                        ? <Link className="rx-logo-go" to={m.feature.to}>{m.feature.label} <Arrow /></Link>
                        : <a className="rx-logo-go" href={m.feature.to} target="_blank" rel="noreferrer">{m.feature.label} <Arrow /></a>}
                    </>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
          <Link className="rx-sel-more" to="/about">Read the full record <Arrow /></Link>
        </div>
      </section>

      {/* ── publications ─────────────────────────────────────────────── */}
      <section className="rx-sec" id="publications">
        <div className="rx-wrap">
          <h2 className="rx-label">Papers and publications <small>Peer-reviewed paper · preprint · report · proposal</small></h2>
          <div className="rx-pubs">
            {publications.map((p) => (
              <div className="rx-pub has-thumb" key={p.title}>
                <PubThumb kind={p.thumb} />
                <div>
                  <div className="rx-pub-y">{p.year}</div>
                  <h3>{p.title}</h3>
                  <p className="a">{p.authors}</p>
                  <p className="v">{p.venue}</p>
                  <div className="l">
                    {p.links.filter((l) => SHOW_INVESTMENT || l.href !== links.whitepaper).map((l) => (
                      <a key={l.label} href={l.href} {...ext(l.href)}>{l.label}</a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── the DeepMath programme ───────────────────────────────────── */}
      <DeepMathRoom />

      {/* ── bio: one-sentence lead, the record as a list, then the story ── */}
      <section className="rx-sec rx-bio" id="about" aria-labelledby="about-h">
        <div className="rx-wrap">
          <h2 className="rx-label" id="about-h">About Rokib Al Dhin Raadh <small>Biography · Dhaka, Bangladesh</small></h2>
          <div className="rx-bio-inner">
            <div className="ux-bio-sum">
              <p className="ux-bio-lead">
                <strong>Rokib Al Dhin Raadh</strong> is an 18-year-old AI researcher and the founder and CEO of{" "}
                <a href={links.oxiedo} target="_blank" rel="noreferrer">OXIEDO</a>, which is working to open the black box of
                neural network training so AI needs less compute. He invented <Link to="/research">ORMAS</Link>, a
                self-repairing neural network that identifies, repairs and records its own failures while it trains.
              </p>
              <ul className="ux-list ux-bio-list">
                <li>
                  Technical Grant Advisor at{" "}
                  <a href={links.foresight} target="_blank" rel="noreferrer">Foresight Institute</a>, reviewing proposals
                  for its AI for Science &amp; Safety grants.
                </li>
                <li>
                  Sole author of a paper on the stability of ORMAS, accepted at <Link to="/deepmath">DeepMath 2026</Link>{" "}
                  after double-blind review.
                </li>
                <li>
                  Reviewer for IEEE Transactions on Neural Networks and Learning Systems, recruited at 18 by Associate
                  Editor Prof. Jindong Wang (William &amp; Mary).
                </li>
                <li>
                  Reviewer for the{" "}
                  <a href={links.neuripsReviewers} target="_blank" rel="noreferrer">NeurIPS 2026 Workshop on Trustworthy AI for Good</a>{" "}
                  and the <a href={links.math4ai} target="_blank" rel="noreferrer">2nd MATH4AI Workshop at AAAI-27</a>.
                </li>
                <li>Gave invited talks at Cohere Labs and at ML Collective&rsquo;s Deep Learning: Classics and Trends.</li>
              </ul>
            </div>
            <div className="ux-bio-story">
              <p>
                A neural network is a black box while it trains, so compute is spent on parts nobody can see.{" "}
                <b>OXIEDO</b> is working to open that black box so AI needs less compute. Its engine, ORMAS, finds its own broken
                parts, repairs them mid-training and records every change with its cause. Raadh built it at 17 and 18, on one
                graphics card he paid for himself. Its mathematics passed double-blind review at DeepMath 2026, and IEEE
                Transactions on Neural Networks and Learning Systems recruited him as a reviewer. In December 2026 he
                joined Foresight Institute, founded in 1986, as a Technical Grant Advisor for its AI safety and science
                grants.
              </p>
              <p>
                He grew up in Dhaka, Bangladesh. He developed ORMAS independently over 383 controlled experiments on a
                single GPU, released it as an open preprint with code that reproduces every result, and published{" "}
                <a href={links.monitor} target="_blank" rel="noreferrer">ormas-monitor</a>, an open training monitor based on
                the DeepMath result, downloaded more than 1,700 times.
              </p>
              <p>
                Through OXIEDO he is building ORMAS so that neural network training aims to spend compute only where the
                network is learning.
              </p>
            </div>
            <div className="rx-links">
              <a href={links.cv} target="_blank" rel="noreferrer">CV <Arrow /></a>
              <Link to="/deepmath">DeepMath poster <Arrow /></Link>
              <a href={links.doi} target="_blank" rel="noreferrer">Preprint <Arrow /></a>
              <a href={links.code} target="_blank" rel="noreferrer">Code <Arrow /></a>
              <a href={links.monitor} target="_blank" rel="noreferrer">ormas-monitor <Arrow /></a>
              <a href={links.orcid} target="_blank" rel="noreferrer">ORCID <Arrow /></a>
              <a href={links.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
              <a href={links.x} target="_blank" rel="noreferrer">X <Arrow /></a>
              <a href={links.youtube} target="_blank" rel="noreferrer">YouTube <Arrow /></a>
            </div>
          </div>

          <div className="rx-figs" role="list">
            <div className="rx-fig" role="listitem">
              <div className="rx-fig-v is-age">18</div>
              <div className="rx-fig-k">AI researcher; founder and CEO of OXIEDO</div>
            </div>
            <div className="rx-fig" role="listitem">
              <div className="rx-fig-v">383</div>
              <div className="rx-fig-k">Controlled experiments, run on one GPU</div>
            </div>
            <div className="rx-fig" role="listitem">
              <div className="rx-fig-v">80.3%</div>
              <div className="rx-fig-k">Accuracy recovered after trained layers are zeroed; standard training stays at 10.0%</div>
            </div>
            <div className="rx-fig" role="listitem">
              <div className="rx-fig-v">2026</div>
              <div className="rx-fig-k">Foresight Institute grant advisor; four sole-authored papers, including DeepMath; reviewer for IEEE TNNLS, NeurIPS and AAAI</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── news ─────────────────────────────────────────────────────── */}
      <section className="rx-sec" id="news">
        <div className="rx-wrap">
          <h2 className="rx-label">News <small>updated December 2026</small></h2>

          <article className={recording ? "rx-dm-card has-video" : "rx-dm-card"}>
            <div className="rx-dm-main">
              <p className="rx-dm-k"><span className="dot" aria-hidden="true" /> Invited talk · Cohere Labs · Online</p>
              <h3>
                When the update is not a gradient: an invited talk at <em>Cohere&nbsp;Labs.</em>
              </h3>
              {recording ? (
                <div className="rx-dm-video">
                  <VideoFacade
                    src={`https://www.youtube-nocookie.com/embed/${recording}?rel=0`}
                    title="When the Update Is Not a Gradient, invited talk at Cohere Labs"
                    label="Watch the talk · Cohere on YouTube"
                    poster={links.coherePoster}
                  />
                </div>
              ) : null}
              <p className="rx-dm-lede">
                Cohere Labs, the research lab of <b>Cohere</b> in Toronto, invited Raadh as a guest speaker to present his
                work on self-repairing neural networks. The talk explained why training whose updates are not gradients
                can still converge, and exactly where the proof stops.
              </p>
              <p className="rx-dm-lede">
                The talk came four days after the paper&rsquo;s poster session at <b>DeepMath 2026</b> at{" "}
                <b>The Ohio State University</b>, where it was shown alongside papers from Ren&eacute; Vidal&rsquo;s and
                Richard Baraniuk&rsquo;s groups, and followed an invitation into the Cohere Labs research community,
                which described ORMAS as showing &ldquo;remarkable initiative in ML safety and auditability.&rdquo;
              </p>
              <p className="rx-dm-paper">
                &ldquo;When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network
                Training&rdquo;
              </p>
              <div className="rx-meta">
                Date: <b>{featured.date}</b> &nbsp;·&nbsp; Speaker: <b>Rokib Al Dhin Raadh</b>
                {recording ? null : <> &nbsp;·&nbsp; Recording: <b>on YouTube soon</b></>}
              </div>
              <div className="rx-btns">
                {recording ? (
                  <a className="rx-btn is-light" href={links.cohereRecording} target="_blank" rel="noreferrer">Watch on YouTube <Arrow /></a>
                ) : null}
                <a className={`rx-btn ${recording ? "is-outline-light" : "is-light"}`} href={links.cohereSlides} target="_blank" rel="noreferrer">Slides (PDF) <Arrow /></a>
                {recording ? null : (
                  <a className="rx-btn is-outline-light" href={links.cohereTalk} target="_blank" rel="noreferrer">Event page <Arrow /></a>
                )}
                <Link className="rx-btn is-outline-light" to="/deepmath">The DeepMath paper <Arrow /></Link>
              </div>
            </div>
          </article>

          <div className="rx-rows ux-news-rows">
            {rest.map((n) => (
              <article className="rx-row" key={n.title}>
                <div className="rx-row-date">{n.date}<span>{n.kind}</span></div>
                <div>
                  <h3>{n.href ? <a href={n.href} {...ext(n.href)}>{n.title}</a> : n.title}</h3>
                  <p>{n.body}</p>
                </div>
                {n.href ? (
                  <a className="rx-row-go" href={n.href} {...ext(n.href)} aria-label={n.title}><Arrow /></a>
                ) : <span />}
              </article>
            ))}
          </div>
          <div className="rx-btns">
            <Link className="rx-btn" to="/about">Full record <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* ── research ─────────────────────────────────────────────────── */}
      <section className="rx-sec" id="research">
        <div className="rx-wrap">
          <h2 className="rx-label">Research on ORMAS <small>Self-repairing neural networks</small></h2>
          <div className="rx-split">
            <div>
              <p className="ux-lead">
                <strong>ORMAS is a self-repairing neural network architecture that finds its own failing components
                during training, repairs them without stopping and logs every repair with its cause.</strong>
              </p>
              <p>
                Standard networks cannot say which of their parts failed. A single error signal updates every parameter
                at once, so interpretability has worked from the outside, reconstructing a finished model&rsquo;s
                behaviour after the fact.
              </p>
              <h3 className="ux-sub">How ORMAS works</h3>
              <p>
                ORMAS works from the inside. It bounds each node&rsquo;s path to the loss at four operations, so every
                component can be measured while the network trains. Three signals run together:
              </p>
              <ul className="ux-list">
                <li>Global backpropagation.</li>
                <li>A per-node local loss through a shared bottleneck.</li>
                <li>Health-gated self-correction that diagnoses a failing node, repairs it and logs the repair with its cause.</li>
              </ul>
              <h3 className="ux-sub">The stability proof (DeepMath 2026)</h3>
              <p>
                The DeepMath 2026 paper analyses this process with input-to-state stability. Bounded repairs keep
                training within a computable radius of a local minimum, and bounded repairs alone cannot revive a dead
                channel, so self-repairing training is a switched system of small corrections and occasional resets.
                The evidence base is 383 controlled experiments across four architectures, each reproducible from seed.
                The dead-channel result is available as{" "}
                <a href={links.monitor} target="_blank" rel="noreferrer">ormas-monitor</a>, an open training monitor for
                PyTorch.
              </p>
              <h3 className="ux-sub">Follow-up: which resets revive a dead unit</h3>
              <p>
                A follow-up paper (November 2026, under review) proves which resets can bring a dead unit back: for a
                BatchNorm&ndash;ReLU unit the reset must rewrite the BatchNorm scale and shift, not only the filter, and
                repeated resets stay stable if they are spaced far enough apart.
              </p>
              <div className="rx-btns">
                <Link className="rx-btn" to="/research">Read the research <Arrow /></Link>
                <Link className="rx-btn is-ghost" to="/deepmath">DeepMath poster <Arrow /></Link>
                <a className="rx-btn is-ghost" href={links.preprint} target="_blank" rel="noreferrer">Preprint <Arrow /></a>
                <a className="rx-btn is-ghost" href={links.resets} target="_blank" rel="noreferrer">Resets paper <Arrow /></a>
              </div>
            </div>
            <div className="rx-result">
              <div className="k">Recovery after trained layers are zeroed at epoch 100 · CIFAR-10 · 3 seeds</div>
              <div className="rx-bar">
                <div className="rx-bar-top"><span>ORMAS</span><b>80.3%</b></div>
                <div className="rx-bar-track"><div className="rx-bar-fill" style={{ width: "80.3%" }} /></div>
              </div>
              <div className="rx-bar is-bad">
                <div className="rx-bar-top"><span>Standard training</span><b>10.0%</b></div>
                <div className="rx-bar-track"><div className="rx-bar-fill" style={{ width: "10%" }} /></div>
              </div>
              <div className="foot">
                Small corrections cannot revive the zeroed layers. A reset redraws the dead channels and corrections
                finish the recovery. Standard training stays at chance in every seed. Full tables and ablations are on
                the research page.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── talks ────────────────────────────────────────────────────── */}
      <section className="rx-sec" id="talks">
        <div className="rx-wrap">
          <h2 className="rx-label">Invited talks <small>Talks · poster · 2026</small></h2>
          <p className="ux-sec-lead">
            Raadh presented a poster at DeepMath 2026 on 29 Oct and gave invited talks at Cohere Labs on 2 Nov and at
            ML Collective&rsquo;s Deep Learning: Classics and Trends (DLCT) on 4 Dec 2026.
          </p>
          <div className="ux-talks">
            {talks.map((t) => {
              const past = new Date(`${t.end}T23:59:59Z`).getTime() < BUILD_TIME;
              return (
                <article className={`ux-talk${past ? " is-past" : ""}`} key={t.id}>
                  <div className="ux-talk-date">
                    <span className="ux-talk-day">{t.day}</span>
                    <span className="ux-talk-mon">{t.month}</span>
                    {t.time && <span className="ux-talk-time">{t.time}</span>}
                  </div>
                  <div className="ux-talk-body">
                    <div className="ux-talk-top">
                      {t.logo
                        ? <span className="ux-talk-logo"><img src={t.logo} alt={t.host} loading="lazy" /></span>
                        : <span className="ux-talk-logo is-word" aria-label={t.host}>{t.mark}</span>}
                      <span className="ux-talk-k">
                        <span className={`ux-talk-state${past ? "" : " is-up"}`}>{past ? "Presented" : "Upcoming"}</span>
                        {t.kind} · {t.host}
                      </span>
                    </div>
                    <h3>{t.title}</h3>
                    <p className="ux-talk-where">{t.where}</p>
                    <p className="ux-talk-note">{t.note}</p>
                    <div className="ux-talk-links">
                      <a className="ux-talk-go" href={t.href} {...ext(t.href)}>{t.hrefLabel} <Arrow /></a>
                      {t.recording && <a className="ux-talk-go" href={t.recording} target="_blank" rel="noreferrer">Watch the talk <Arrow /></a>}
                      {t.slides && <a className="ux-talk-go" href={t.slides} target="_blank" rel="noreferrer">Slides (PDF) <Arrow /></a>}
                      {t.article && <Link className="ux-talk-go" to={t.article}>Article <Arrow /></Link>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── company + earlier work ───────────────────────────────────── */}
      <section className="rx-sec" id="work">
        <div className="rx-wrap">
          <h2 className="rx-label">Work <small>OXIEDO · Foresight Institute</small></h2>
          <p className="ux-sec-lead">
            Raadh is the founder and CEO of OXIEDO, which is working to open the black box of neural network training so AI
            needs less compute, and a Technical Grant Advisor at Foresight Institute.
          </p>

          <article className="rx-work-hero">
            <div className="rx-work-hero-copy">
              <div className="k">AI company · Founder &amp; CEO</div>
              <h3>OXIEDO</h3>
              <p>
                OXIEDO is working to open the black box of neural network training, so AI needs less compute. ORMAS, the
                self-repairing neural network Raadh invented, shows ML teams which parts of a network are learning,
                failing or dead while it trains, and repairs them as it goes.
              </p>
              <div className="rx-btns">
                <a className="rx-btn is-light" href={links.oxiedo} target="_blank" rel="noreferrer">oxiedo.com <Arrow /></a>
                {SHOW_INVESTMENT && <a className="rx-btn is-outline-light" href={links.deck} target="_blank" rel="noreferrer">Investor deck <Arrow /></a>}
              </div>
            </div>
            <div className="rx-work-hero-stats">
              <div><b>Less compute</b><span>The mission</span></div>
              <div><b>18.6%</b><span>VGG-19-BN compute on channels that output zero</span></div>
              <div><b>1,700+</b><span>ormas-monitor downloads</span></div>
            </div>
          </article>

          <article className="rx-work-card rx-work-role">
            <div>
              <div className="k">Role · Since December 2026</div>
              <h3>Technical Grant Advisor, Foresight Institute</h3>
              <p>
                Raadh reviews proposals for Foresight Institute&rsquo;s AI for Science &amp; Safety grants, which fund
                open AI-for-science and AI safety projects. Founded in 1986, Foresight is the research organization behind
                the Feynman Prize in Nanotechnology.
              </p>
              <a className="more" href={links.foresight} target="_blank" rel="noreferrer">The grant programme →</a>
            </div>
            <div className="rx-work-num">1986<small>Foresight Institute founded</small></div>
          </article>

        </div>
      </section>

      {/* ── prior work and the side project, kept below the current work ─ */}
      <section className="rx-sec" id="prior-work">
        <div className="rx-wrap">
          <h2 className="rx-label">Prior work <small>Before OXIEDO · side project</small></h2>
          <p className="ux-sec-lead">
            Before OXIEDO, Raadh built OXIMO, a multi-agent system tested for twelve months on Black Bloxie LTD, a live UK
            e-commerce business, after five ventures from age 12. Separately, a side project applies the same theory as
            ORMAS to fire safety on the Moon.
          </p>
          <div className="rx-work-pair ux-prior-grid">
            <article className="rx-work-card">
              <div className="k">System · 2023–2025</div>
              <div className="rx-work-num">40,933<small>lines</small></div>
              <h3>OXIMO</h3>
              <p>
                A multi-agent system of 40,933 lines of Python with 2,069 tests. Agents create new specialist roles as
                tasks require.
              </p>
              <Link className="more" to="/work#oximo">How OXIMO works →</Link>
            </article>
            <article className="rx-work-card">
              <div className="k">Field study · 2025–2026</div>
              <div className="rx-work-num">−91%<small>output without OXIMO</small></div>
              <h3>Black Bloxie LTD</h3>
              <p>
                A twelve-month controlled study of OXIMO on a live UK e-commerce business. Output fell 91% when the system
                was removed and exceeded its original level after it was restored.
              </p>
              <Link className="more" to="/work#black-bloxie">Read the field study →</Link>
            </article>
            <article className="rx-work-card">
              <div className="k">Side project · Nov 2026</div>
              <div className="rx-work-num">34%<small>oxygen in NASA&apos;s lunar habitats</small></div>
              <h3>Lunar fire safety</h3>
              <p>
                The exact rule for when a fire test passed in one cabin atmosphere still holds in another, checked on
                NASA&apos;s data for 22 materials, with predictions registered before FM2, the first fire experiment
                planned on the Moon, flies.
              </p>
              <Link className="more" to="/lunar-fire-safety">The side project →</Link>
            </article>
          </div>
        </div>
      </section>

      {/* ── contact ──────────────────────────────────────────────────── */}
      <section className="rx-sec" id="contact">
        <div className="rx-wrap">
          <h2 className="rx-label">Contact <small>{SHOW_INVESTMENT ? "Research · press · investors" : "Research · press"}</small></h2>
          <div className="rx-grid">
            <div className="rx-cell">
              <h3 className="rx-cell-h">Email</h3>
              <p><a href={`mailto:${links.email}`}>{links.email}</a></p>
              <p>Replies usually within one working day. Questions and opportunities are always welcome.</p>
            </div>
            <div className="rx-cell">
              <h3 className="rx-cell-h">Call</h3>
              <p><a href={links.calendly} target="_blank" rel="noreferrer">Book a 30-minute call</a></p>
              {SHOW_INVESTMENT && <p><a href={links.invest} target="_blank" rel="noreferrer">oxiedo.com/invest</a> · <a href={links.deck} target="_blank" rel="noreferrer">Investor deck (PDF)</a></p>}
            </div>
            <div className="rx-cell">
              <h3 className="rx-cell-h">Profiles</h3>
              <p>
                <a href={links.orcid} target="_blank" rel="noreferrer">ORCID</a> ·{" "}
                <a href={links.github} target="_blank" rel="noreferrer">GitHub</a> ·{" "}
                <a href={links.x} target="_blank" rel="noreferrer">X</a> ·{" "}
                <a href={links.substack} target="_blank" rel="noreferrer">Substack</a> ·{" "}
                <a href={links.youtube} target="_blank" rel="noreferrer">YouTube</a>
              </p>
            </div>
          </div>
          <a className="ux-top" href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </section>
      </div>
    </SiteLayout>
  );
}
