import { useEffect, useState } from "react";
import CVRecognition from "@/components/common/cv/CVRecognition";
import CVWhoIAm from "@/components/common/cv/CVWhoIAm";
import CVOriginStatement from "@/components/common/cv/CVOriginStatement";
import CVEducation from "@/components/common/cv/CVEducation";
import CVClosingAsk from "@/components/common/cv/CVClosingAsk";
import SiteLayout from "../SiteLayout";
import KeyFacts from "../KeyFacts";
import { faq, links } from "../data";
import "../ux/about.css";

const toc = [
  { id: "recognition", label: "Recognition" },
  { id: "who-i-am", label: "Who he is" },
  { id: "statement", label: "Statement" },
  { id: "education", label: "Education" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

/** Marks the section currently under the reading line. Runs only in the
 *  browser (inside an effect), so the prerender never touches `window`. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0]);
  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const tocIds = toc.map((t) => t.id);

/** FAQ answers are plain text; turn the URLs in them into links. */
function linkify(text: string) {
  return text.split(/(https?:\/\/[^\s]+?)(?=[.,;]?(?:\s|$))/).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noreferrer">{part.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>
    ) : (
      part
    )
  );
}

export default function AboutPage() {
  const active = useActiveSection(tocIds);
  // On narrow screens the list scrolls sideways: keep the current item visible.
  useEffect(() => {
    const list = document.querySelector<HTMLElement>(".ab-toc-list");
    const link = list?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const lr = list.getBoundingClientRect();
    const kr = link.getBoundingClientRect();
    const left = list.scrollLeft + (kr.left - lr.left) - (lr.width - kr.width) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);
  return (
    <SiteLayout>
      <div className="ux-about">
        <section className="rx-page-head">
          <div className="rx-field is-hero" aria-hidden="true" />
          <div className="rx-wrap" style={{ position: "relative" }}>
            <p className="rx-label">About</p>
            <h1>Rokib Al Dhin Raadh, 18: AI researcher and founder of OXIEDO.</h1>
            <p>Rokib Al Dhin Raadh is an 18-year-old AI researcher from Dhaka, Bangladesh, and the founder and CEO of OXIEDO, which is working to open the black box of neural network training so AI needs less compute. He invented ORMAS, a self-repairing neural network, and is a Technical Grant Advisor at Foresight Institute.</p>
          </div>
        </section>
        {/* Summary first: the facts people and search engines ask for, as a
            plain list. Every item is detailed, with sources, further down. */}
        <div className="rx-wrap ab-glance">
          <KeyFacts
            items={[
              { k: "Name", v: "Rokib Al Dhin Raadh. Also written Rokib Raadh or Raadh; R. A. D. Raadh in citations; handle Raad." },
              { k: "Age and location", v: "18 years old, from Dhaka, Bangladesh." },
              { k: "Roles", v: "AI researcher; founder and CEO of OXIEDO; Technical Grant Advisor at Foresight Institute; inventor of ORMAS, a self-repairing neural network." },
              {
                k: "OXIEDO",
                v: <>Founder and CEO of <a href={links.oxiedo}>OXIEDO</a>, which is working to open the black box of neural network training so AI needs less compute.</>,
              },
              {
                k: "Foresight Institute",
                v: <>Joined <a href={links.foresight}>Foresight Institute</a> as a Technical Grant Advisor in Dec 2026, reviewing proposals for its AI for Science &amp; Safety grants. Foresight, founded in 1986, awards the Feynman Prize in Nanotechnology.</>,
              },
              {
                k: "Peer review",
                v: <>Sole author of a paper accepted after double-blind review at <a href="/deepmath">DeepMath 2026</a> (The Ohio State University); one of 41 accepted papers.</>,
              },
              {
                k: "Reviewer roles",
                v: <>Reviewer for IEEE TNNLS, recruited at 18 by Associate Editor Prof. Jindong Wang (William &amp; Mary); for the <a href={links.neuripsReviewers}>NeurIPS 2026 Workshop on Trustworthy AI for Good</a>; and for the <a href={links.math4ai}>2nd MATH4AI Workshop at AAAI-27</a> (Montréal, Feb 2027).</>,
              },
              {
                k: "Talks",
                v: <>Invited talks at Cohere Labs, 2 Nov 2026 (<a href={links.cohereRecording}>recording</a>), and at ML Collective&apos;s <a href={links.dlct}>Deep Learning: Classics and Trends</a>, 4 Dec 2026.</>,
              },
              {
                k: "Invention",
                v: <><a href="/research">ORMAS</a> recovers to 80.3% accuracy on CIFAR-10 after two trained layers are zeroed; standard training stays at 10.0% (chance).</>,
              },
              {
                k: "Software",
                v: <><a href={links.monitor}>ormas-monitor</a>, an open-source PyTorch training monitor on PyPI: more than 1,700 downloads in its first five weeks (<a href={links.monitorDownloads}>pepy.tech</a>).</>,
              },
              {
                k: "Recognition",
                v: <>Entrepreneur &amp; Innovation Scholarship (USD 100,000) with an offer of conditional admission to Tetr College of Business; highest-ranked application in the Cosmos Institute 2026 review cycle; IARCO 2026 finalist (presented online), 24th of 145 (Junior division); final round of The Residency, San Francisco; invited to the online pilot of the Iliad Intensive (14–18 Dec 2026).</>,
              },
              {
                k: "Education",
                v: "Hybrid homeschooled high school senior; offered conditional admission to Tetr College of Business (BSc in Artificial Intelligence, Class of 2031) with a USD 100,000 scholarship; seven MIT Open Learning (MITx) programs; DeepLearning.AI Deep Learning Specialization.",
              },
              {
                k: "Contact",
                v: <><a href={`mailto:${links.email}`}>{links.email}</a>; replies are typically sent within one working day.</>,
              },
            ]}
            note={<>The recognition record, background, personal statement, education and contact follow below. Every claim is listed with its source on the <a href="/evidence">Evidence page</a>.</>}
          />
        </div>
        <nav className="ab-toc" aria-label="On this page">
          <div className="rx-wrap ab-toc-in">
            <span className="ab-toc-k">On this page</span>
            <ol className="ab-toc-list">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    aria-current={active === t.id ? "location" : undefined}
                  >
                    <span className="ab-toc-n">{String(i + 1).padStart(2, "0")}</span>
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <div className="rx-deep">
          <div className="rx-wrap">
            <CVRecognition />
            <CVWhoIAm />
            <CVOriginStatement />
            <CVEducation />
            <section className="row mb--50 ab-faq" id="faq" aria-labelledby="faq-h">
              <div className="col-12">
                <div className="sx-head">
                  <h2 className="sx-title" id="faq-h">Frequently asked</h2>
                </div>
                <div className="ab-faq-list">
                  {faq.map((f) => (
                    <div className="ab-faq-item" key={f.q}>
                      <h3>{f.q}</h3>
                      <p>{linkify(f.a)}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-12">
                <hr className="my-5" style={{ borderColor: "rgba(var(--pf-ink-rgb), 0.05)" }} />
              </div>
            </section>
            <CVClosingAsk />
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
