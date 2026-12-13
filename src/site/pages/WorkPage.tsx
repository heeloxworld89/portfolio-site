import { useEffect, useState } from "react";
import CVBusiness from "@/components/common/cv/CVBusiness";
import CVOximo from "@/components/common/cv/CVOximo";
import CVBlackBloxie from "@/components/common/cv/CVBlackBloxie";
import CVVentures from "@/components/common/cv/CVVentures";
import SiteLayout from "../SiteLayout";
import { Link } from "react-router-dom";
import KeyFacts from "../KeyFacts";
import "../ux/work.css";

/* OXIEDO first, as the focus; then the prior work that led to it, newest
   first. The chapter bar makes that split visible. */
const chapters = [
  { id: "oxiedo", n: "01", name: "OXIEDO", status: "Now · less compute", tone: "now" },
  { id: "oximo", n: "02", name: "OXIMO", status: "Prior work · 2023–2025", tone: "done" },
  { id: "black-bloxie", n: "03", name: "Black Bloxie", status: "Prior work · 2025–2026", tone: "done" },
  { id: "ventures", n: "04", name: "Ventures", status: "Prior work · 2020–2025", tone: "done" },
] as const;

function useActiveChapter() {
  const [active, setActive] = useState<string>(chapters[0].id);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = chapters
      .map((c) => document.getElementById(c.id))
      .filter((e): e is HTMLElement => !!e);
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const first = chapters.find((c) => seen.get(c.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-90px 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function WorkPage() {
  const active = useActiveChapter();

  return (
    <SiteLayout>
      <div className="ux-work">
        <section className="rx-page-head">
          <div className="rx-field is-hero" aria-hidden="true" />
          <div className="rx-wrap" style={{ position: "relative" }}>
            <h2 className="rx-label">Work</h2>
            <h1>OXIEDO: opening the black box of neural network training, so AI needs less compute.</h1>
            <p>OXIEDO is the company Rokib Al Dhin Raadh founded to build ORMAS, the self-repairing neural network he invented. ORMAS makes training transparent, so compute goes only where the network is learning. His prior work, from a first venture at 12 to OXIMO and the Black Bloxie field study, follows below.</p>
          </div>
        </section>

        {/* Summary first: what the company is and the record behind it, as a
            plain list. Each item is detailed in its own section below. */}
        <div className="rx-wrap uw-glance">
          <KeyFacts
            summary="OXIEDO has one mission, less compute, and one method: open the black box of neural network training. Everything before it is prior work that led here."
            items={[
              { k: "Mission", v: "Less compute for AI. A network that can be seen while it trains does not spend compute on parts that are doing nothing." },
              { k: "Method", v: "ORMAS opens the black box of training: it measures every layer as the network trains, repairs the parts that fail and records every change with its cause." },
              { k: "For", v: "ML teams that train neural networks. The same transparency also opens regulated data to training." },
              { k: "Founder", v: "Rokib Al Dhin Raadh, 18, AI researcher and inventor of ORMAS, is the founder and CEO of OXIEDO and a Technical Grant Advisor at Foresight Institute." },
              {
                k: "Prior work: OXIMO",
                v: <><a href="#oximo">OXIMO</a>, a 40,933-line multi-agent system in Python with 2,069 tests (2023–2025, concluded).</>,
              },
              {
                k: "Prior work: Black Bloxie",
                v: <><a href="#black-bloxie">Black Bloxie LTD</a>: a 12-month controlled study of OXIMO on a live UK e-commerce company; removing OXIMO cut output 91%.</>,
              },
              {
                k: "Prior work: ventures",
                v: <><a href="#ventures">Five ventures</a> from age 12; sold the EWM trading algorithm to a U.S. client for ~$10,000 at 15.</>,
              },
              {
                k: "Prior work: research side project",
                v: <><Link to="/lunar-fire-safety">Lunar fire safety</Link>: the exact rule for carrying fire tests into NASA&apos;s 34%-oxygen lunar habitats, with predictions registered before FM2 flies.</>,
              },
            ]}
            note="OXIEDO is set out first; the prior work follows, newest first."
          />
        </div>

        <nav className="uw-chapters" aria-label="Sections on this page">
          <div className="rx-wrap uw-ch-in">
            <span className="uw-ch-k">On this page</span>
            <ol>
              {chapters.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className={`is-${c.tone}${active === c.id ? " is-active" : ""}`}
                    aria-current={active === c.id ? "location" : undefined}
                    title={c.status}
                  >
                    <span className="uw-ch-n">{c.n}</span>
                    <span className="uw-ch-t">{c.name}</span>
                    <span className="uw-ch-s">{c.status}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="rx-deep">
          <div className="rx-wrap">
            <CVBusiness />
            <section className="uw-prior" id="prior-work" aria-labelledby="prior-work-h">
              <h2 id="prior-work-h">Prior work</h2>
              <p>
                Everything below came before OXIEDO, and each step built the next: five ventures from age 12, then
                OXIMO, a multi-agent system, then a twelve-month field study of it on Black Bloxie LTD. A research
                side project on{" "}
                <Link to="/lunar-fire-safety">fire safety in NASA&apos;s lunar habitats</Link> applies the same theory
                outside machine learning.
              </p>
            </section>
            <CVOximo />
            <CVBlackBloxie />
            <CVVentures />
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
