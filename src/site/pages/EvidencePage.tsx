import { Link } from "react-router-dom";
import SiteLayout from "../SiteLayout";
import KeyFacts from "../KeyFacts";
import { links } from "../data";
import "../ux/evidence.css";
import { evidenceChecked, groups } from "../evidence";

const checkedLabel = new Date(`${evidenceChecked}T00:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});
const publicCount = groups.flatMap((g) => g.rows).filter((r) => r.status === "Public record").length;
const total = groups.flatMap((g) => g.rows).length;
const onRequestCount = total - publicCount;
const ext = { target: "_blank", rel: "noreferrer" } as const;

export default function EvidencePage() {
  return (
    <SiteLayout>
      <div className="ux-evidence">
        <section className="rx-page-head">
          <div className="rx-field is-hero" aria-hidden="true" />
          <div className="rx-wrap" style={{ position: "relative" }}>
            <h2 className="rx-label">Evidence</h2>
            <h1>Every claim on this site, with where to check it.</h1>
            <p className="ev-lead">
              This page lists each claim made on raadh.me about Rokib Al Dhin Raadh and its source: {publicCount} of {total}{" "}
              link to a public record anyone can open, and the rest are backed by correspondence available on request from{" "}
              <a href={`mailto:${links.founderEmail}?subject=Verifying%20a%20claim%20on%20raadh.me`}>{links.founderEmail}</a>.
            </p>
            <p>
              Rokib Al Dhin Raadh, 18, is an AI researcher, the founder and CEO of OXIEDO and the inventor of ORMAS.
              Most milestones were also announced publicly on{" "}
              <a href={links.x} target="_blank" rel="noreferrer">X (@Raad_X_)</a>. Last checked {checkedLabel}.
            </p>
          </div>
        </section>

        <div className="rx-wrap">
          <KeyFacts
            id="ev-key-points"
            title="Key points"
            items={[
              {
                k: "Coverage",
                v: `${total} claims in ${groups.length} sections: ${publicCount} link to a public record anyone can open, and ${onRequestCount} are backed by documents available on request.`,
              },
              {
                k: "Peer review",
                v: <>DeepMath 2026 acceptance (Accept, Poster, 30 September 2026): the OpenReview decision, the organizing committee&apos;s invitation letter and the conference programme (<a href="#ev-peer-review">sources</a>).</>,
              },
              {
                k: "Preprints",
                v: <>On Zenodo, each with a DOI: ORMAS (<a href={links.doi} {...ext}>10.5281/zenodo.21730363</a>), the resets preprint (<a href={links.resetsDoi} {...ext}>10.5281/zenodo.24406555</a>) and the lunar fire-safety paper (<a href={links.fireDoi} {...ext}>10.5281/zenodo.24435363</a>).</>,
              },
              {
                k: "Code and software",
                v: <>The <a href={links.code} {...ext}>code archive</a> that reproduces all 383 ORMAS runs, and ormas-monitor on <a href={links.monitor} {...ext}>PyPI</a> with its public <a href={links.monitorDownloads} {...ext}>pepy.tech counter</a> (more than 1,700 downloads in its first five weeks).</>,
              },
              {
                k: "Reviewing",
                v: <>NeurIPS 2026 Workshop on Trustworthy AI for Good: the Program Chairs&apos; reviewer recognition letter and the <a href={links.neuripsReviewers} {...ext}>public reviewer list</a>.</>,
              },
              {
                k: "Talk",
                v: <>Cohere Labs invited talk, 2 November 2026: the <a href={links.cohereRecording} {...ext}>recording on Cohere&apos;s YouTube</a>, the event page and the slides.</>,
              },
              {
                k: "Company",
                v: <>Black Bloxie LTD (company no. 16711223): the Companies House record and the company&apos;s leadership page (<a href="#ev-company">sources</a>).</>,
              },
              {
                k: "Identity and education",
                v: <><a href={links.orcid} {...ext}>ORCID 0009-0003-1178-5296</a>, seven shared MITx Online records and a Coursera verification (<a href="#ev-education">sources</a>).</>,
              },
              {
                k: "On request",
                v: <>Correspondence for the IEEE TNNLS and AAAI-27 MATH4AI reviewer roles, the Foresight Institute technical grant advisor role, the DLCT talk (4 December 2026) and the 2026 selections, from <a href={`mailto:${links.founderEmail}?subject=Verifying%20a%20claim%20on%20raadh.me`}>{links.founderEmail}</a>.</>,
              },
            ]}
            note="Each claim, its detail and every source link follow below, section by section."
          />
          <nav className="ev-jump" aria-label="Evidence sections">
            {groups.map((g) => (
              <a key={g.id} href={`#ev-${g.id}`}>{g.title}</a>
            ))}
          </nav>

          {groups.map((g) => (
            <section className="ev-group" id={`ev-${g.id}`} key={g.id} aria-labelledby={`ev-${g.id}-h`}>
              <h2 id={`ev-${g.id}-h`}>{g.title}</h2>
              <ul className="ev-rows">
                {g.rows.map((r) => (
                  <li className="ev-row" key={r.claim}>
                    <div className="ev-claim">
                      <span className={`ev-status ${r.status === "Public record" ? "is-public" : "is-request"}`}>{r.status}</span>
                      <h3>{r.claim}</h3>
                      <p>{r.detail}</p>
                    </div>
                    <div className="ev-src">
                      {r.source?.map((s) => (
                        <a key={s.href} href={s.href} target={s.href.startsWith("/") ? undefined : "_blank"} rel="noreferrer">
                          {s.label} ↗
                        </a>
                      ))}
                      {r.status === "On request" && (
                        <a href={`mailto:${links.founderEmail}?subject=${encodeURIComponent("Documentation: " + r.claim)}`}>
                          Request the document ↗
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section className="ev-group ev-policy">
            <h2>How this page is kept</h2>
            <p>
              Figures on the{" "}
              <Link to="/research">Research</Link>, <Link to="/work">Work</Link> and <Link to="/about">About</Link> pages
              are taken from the sources above. When a status changes, this page and the claim are updated together. The same list is published as machine-readable
              JSON at <a href="/evidence.json">/evidence.json</a>.
            </p>
          </section>
        </div>
      </div>
    </SiteLayout>
  );
}
