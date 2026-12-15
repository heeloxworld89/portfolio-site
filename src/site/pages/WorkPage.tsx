import { useEffect, useState } from "react";
import CVBusiness from "@/components/common/cv/CVBusiness";
import CVOximo from "@/components/common/cv/CVOximo";
import CVBlackBloxie from "@/components/common/cv/CVBlackBloxie";
import CVVentures from "@/components/common/cv/CVVentures";
import SiteLayout from "../SiteLayout";
import KeyFacts from "../KeyFacts";
import { SHOW_MANIFESTO, links } from "../data";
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
            <p className="rx-label">Work</p>
            <h1>OXIEDO: working to open the black box of neural network training, so AI needs less compute.</h1>
            <p>OXIEDO is the company Rokib Al Dhin Raadh founded to build ORMAS, the self-repairing neural network he invented. ORMAS is the first step toward transparent training, so compute can go where the network is learning.</p>
          </div>
        </section>

        {/* Summary first: what the company is and the record behind it, as a
            plain list. Each item is detailed in its own section below. */}
        <div className="rx-wrap uw-glance">
          <KeyFacts
            summary="OXIEDO has one mission, less compute, and one aim: to open the black box of neural network training."
            items={[
              { k: "Mission", v: "Less compute for AI. A network that can be seen while it trains does not spend compute on parts that are doing nothing." },
              { k: "Method", v: "ORMAS is the first step toward opening the black box of training: it measures every layer as the network trains, repairs the parts that fail and records every change with its cause." },
              { k: "For", v: "ML teams that train neural networks. The same transparency also opens regulated data to training." },
              { k: "Founder", v: "Rokib Al Dhin Raadh, 18, AI researcher and inventor of ORMAS, is the founder and CEO of OXIEDO and a Technical Grant Advisor at Foresight Institute." },
            ]}
            note="OXIEDO is set out below, followed by the prior work that came before it."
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
            {SHOW_MANIFESTO && (
              <section className="uw-prior uw-manifesto" id="manifesto" aria-labelledby="manifesto-h">
                <h2 id="manifesto-h">The OXIEDO manifesto</h2>
                <p>
                  A network that cannot say which part of it failed has to be trained again. OXIEDO is working to open the
                  black box of neural networks, so ML teams stop paying twice for the same training. The manifesto sets out
                  why compute comes first, how far the work has come, what we hold ourselves to, and where it could lead.
                </p>
                <p className="uw-manifesto-link">
                  <a href={links.manifesto}>Read the manifesto at oxiedo.com &rarr;</a>
                </p>
              </section>
            )}
            <section className="uw-prior" id="prior-work" aria-labelledby="prior-work-h">
              <h2 id="prior-work-h">Prior work</h2>
              <p>
                Everything below came before OXIEDO, and each step built the next: five ventures from age 12, then
                OXIMO, a multi-agent system, then a twelve-month field study of it on Black Bloxie LTD.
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
