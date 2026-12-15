import { Link } from "react-router-dom";
import SiteLayout from "../SiteLayout";
import { links } from "../data";
import "../ux/manifesto.css";

/* A short introduction to the OXIEDO manifesto, which lives in full at
   oxiedo.com/manifesto. This page quotes only the opening and the title line of
   each part, so it is not a copy of the original (no duplicate content), and it
   keeps the manifesto's aims separate from the record on the rest of this site.
   Linked from the footer only. Hidden from search until oxiedo.com/manifesto is
   live: see SHOW_MANIFESTO in ../data. */

const parts: { n: string; title: string; line: string; anchor: string }[] = [
  { n: "I", title: "The black box", line: "A network that fails cannot say where.", anchor: "black-box" },
  { n: "II", title: "What we work on now", line: "First, the cost that is already on an invoice.", anchor: "now" },
  { n: "III", title: "How far we have come", line: "Measured, with the boundary stated in the same place.", anchor: "progress" },
  { n: "IV", title: "Beyond compute", line: "Transparency is the advantage nobody else has.", anchor: "beyond" },
  { n: "V", title: "What we hold ourselves to", line: "Four commitments, each checkable against the rest of this site.", anchor: "principles" },
  { n: "VI", title: "The moonshot", line: "If the black box opens, learning leaves the data centre.", anchor: "moonshot" },
];

export default function ManifestoPage() {
  return (
    <SiteLayout>
      <div className="ux-manifesto">
        <section className="rx-page-head">
          <div className="rx-field is-hero" aria-hidden="true" />
          <div className="rx-wrap" style={{ position: "relative" }}>
            <p className="rx-label">Manifesto · OXIEDO</p>
            <h1>We are working to open the black box of neural networks.</h1>
            <p>
              The OXIEDO manifesto, by Rokib Al Dhin Raadh, founder and CEO of OXIEDO. It opens: &ldquo;A network that
              cannot say which part of it failed has to be trained again. We are building one that can, so ML teams stop
              paying twice for the same training.&rdquo;
            </p>
            <div className="rx-btns">
              <a className="rx-btn" href={links.manifesto}>Read the full manifesto at oxiedo.com</a>
            </div>
          </div>
        </section>

        <div className="rx-wrap">
          <section className="umf-parts" aria-labelledby="umf-parts-h">
            <h2 id="umf-parts-h">The six parts</h2>
            <ol>
              {parts.map((p) => (
                <li key={p.n}>
                  <a href={`${links.manifesto}#${p.anchor}`}>
                    <span className="umf-n">{p.n}</span>
                    <span className="umf-t">{p.title}</span>
                    <span className="umf-l">{p.line}</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <section className="umf-note" aria-labelledby="umf-note-h">
            <h2 id="umf-note-h">What a manifesto is, and is not</h2>
            <p>
              A manifesto states beliefs and aims. It is not a record of results. For what OXIEDO does today, see{" "}
              <Link to="/work">Work</Link>; for what has been measured and published, see{" "}
              <Link to="/research">Research</Link> and <Link to="/evidence">Evidence</Link>.
            </p>
          </section>
        </div>
      </div>
    </SiteLayout>
  );
}
