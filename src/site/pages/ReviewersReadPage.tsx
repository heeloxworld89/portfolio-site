import { Link } from "react-router-dom";
import SiteLayout from "../SiteLayout";
import KeyFacts from "../KeyFacts";
import { OnThisPage, useActiveSection, type TocItem } from "../OnThisPage";
import { links } from "../data";
import "../ux/research.css";
import "../ux/article.css";

/* /how-reviewers-read: an article on writing papers that survive a skim,
   expanded from the author's thread on X (25 September 2026). It follows the
   /dead-channels structure: head, key takeaways, rail, sections. */

const THREAD = "https://x.com/Raad_X_/status/2103326234864492679";
const ext = { target: "_blank", rel: "noreferrer" } as const;

const TOC: TocItem[] = [
  { id: "hr-path", label: "1. The real review path" },
  { id: "hr-topic", label: "2. The topic-sentence test" },
  { id: "hr-claim", label: "3. Claim only what you built it to do" },
  { id: "hr-one", label: "4. Sell one contribution" },
  { id: "hr-verbs", label: "5. Your verbs are claims" },
  { id: "hr-check", label: "A checklist before you submit" },
  { id: "hr-limits", label: "What this is not" },
];

const VERBS: [string, string, string][] = [
  ["prove", "A complete proof, with every assumption stated", "“We prove that bounded repairs keep training stable” only if the theorem is in the paper"],
  ["demonstrate", "Controlled experiments, multiple seeds, a fair baseline", "Three or more seeds, mean and spread, a parameter- or compute-matched comparison"],
  ["show", "As above; treat it as a synonym for demonstrate", "Not for a single run or a single dataset"],
  ["observe", "One setting, reported as it happened", "“On CIFAR-10 with one seed, we observe…”"],
  ["suggest", "Limited data that points one way", "A trend across a few runs, not a controlled comparison"],
  ["is consistent with", "A correlation that does not rule out other explanations", "Use it whenever you have not tested the alternatives"],
];

function VerbTable() {
  return (
    <div className="uxr-table-wrap" role="region" aria-label="Claim verbs and the evidence each one needs" tabIndex={0}>
      <table className="uxr-table">
        <thead>
          <tr>
            <th scope="col">Verb</th>
            <th scope="col">Evidence it needs</th>
            <th scope="col">In practice</th>
          </tr>
        </thead>
        <tbody>
          {VERBS.map(([v, e, p]) => (
            <tr key={v}>
              <th scope="row" className="is-code">{v}</th>
              <td>{e}</td>
              <td>{p}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ReviewersReadPage() {
  const active = useActiveSection(TOC);
  return (
    <SiteLayout>
      <section className="rx-page-head ux-art-head">
        <div className="rx-field is-hero" aria-hidden="true" />
        <div className="rx-wrap" style={{ position: "relative" }}>
          <h1>How reviewers actually read your paper</h1>
          <p className="uxr-head-lead">
            Most reviewers do not read a paper from start to finish. They skim it along a predictable path, and a paper
            survives that skim only if its argument is visible in four places. Five rules for writing one that does.
          </p>
          <p className="art-byline">Rokib Al Dhin Raadh · Independent researcher, Dhaka · December 2026</p>
        </div>
      </section>

      <div className="rx-deep ux-research ux-art">
        <div className="rx-wrap">
          <KeyFacts
            id="hr-takeaways"
            title="The five rules"
            items={[
              { k: "1. The path", v: "Reviewers skim: abstract and introduction, then the method figure, then the results tables. If your argument is not in those places, it does not get read." },
              { k: "2. Topic sentences", v: "Read only the first sentence of every paragraph. If the argument still holds, a skimming reviewer will follow it." },
              { k: "3. Scope", v: "Claim only what your method was built to do. An unplanned result belongs in a preprint until you have tested it as a claim." },
              { k: "4. One contribution", v: "A second headline contribution dilutes the first. Point every figure, table and paragraph at one claim." },
              { k: "5. Verbs", v: "Every verb is a claim. “Prove” needs a full proof, “demonstrate” needs controlled multi-seed experiments, “observe” means one setting." },
            ]}
            note="Expanded from a thread I posted on X after this year's NeurIPS and AAAI decisions."
          />
        </div>
        <div className="rx-wrap uxr-layout">
          <aside className="uxr-rail">
            <OnThisPage toc={TOC} active={active} foldOnPhone />
          </aside>
          <article className="uxr-main">

            <div className="art-intro">
              <p className="uxr-p">This year I was on both sides of peer review. I wrote papers, including one accepted after double-blind review at <Link to="/deepmath">DeepMath 2026</Link>, and I reviewed them: for IEEE Transactions on Neural Networks and Learning Systems, for a NeurIPS 2026 workshop and for an AAAI-27 workshop.</p>
              <p className="uxr-p">The biggest lesson from the reviewing side was uncomfortable. Reviewers, including me on a tired evening, rarely read a paper the way its author imagines. They skim it, they form a view early, and they spend the rest of the time checking that view.</p>
              <p className="uxr-p">That is not a complaint about reviewers. A reviewer with several papers and a deadline has to triage. The fix is on the author's side: write the paper so the skim reaches the right conclusion.</p>
            </div>

            <section className="uxr-sec" id="hr-path" aria-labelledby="hr-path-h">
              <h2 className="uxr-h" id="hr-path-h">1. The real review path</h2>
              <p className="uxr-p">The path I see most often has four steps: the abstract and introduction, then the method figure, then the results tables, then a decision. The related work, the careful derivations and the appendix are read later, if at all, and mostly to confirm a view already formed.</p>
              <p className="uxr-p">So three things carry most of the weight:</p>
              <ul className="uxr-list">
                <li><strong>Figure 1 must tell the whole story on its own.</strong> A reader who sees only this figure should know the problem, what you did and what changed. If it needs the text to make sense, it is decoration.</li>
                <li><strong>Your contributions must be listed by the end of page 2.</strong> Number them. A reviewer should not have to infer what you claim.</li>
                <li><strong>Every table caption must be readable without the text.</strong> Say what is compared, on what data, over how many seeds, and which direction is better.</li>
              </ul>
              <p className="uxr-p">If something important is not in those places, assume it does not exist for most of your reviewers.</p>
            </section>

            <section className="uxr-sec" id="hr-topic" aria-labelledby="hr-topic-h">
              <h2 className="uxr-h" id="hr-topic-h">2. The topic-sentence test</h2>
              <p className="uxr-p">Take your draft and read only the first sentence of every paragraph, top to bottom.</p>
              <p className="uxr-p">If the argument still holds, a skimming reviewer will get it. If it falls apart, if the first sentences are transitions, background or hedges, then the paper's logic is buried in the middle of paragraphs where a skim never reaches.</p>
              <p className="uxr-p">Do this before you polish a single word. Restructuring is cheap in a rough draft and expensive in a polished one, and no amount of good prose rescues a paragraph whose point arrives in its fourth sentence.</p>
            </section>

            <section className="uxr-sec" id="hr-claim" aria-labelledby="hr-claim-h">
              <h2 className="uxr-h" id="hr-claim-h">3. Claim only what you built it to do</h2>
              <p className="uxr-p">Sometimes the most interesting result in your work is one you never designed for. My own architecture produced an emergent result like that. I kept it out of the submission and put it in the preprint instead.</p>
              <p className="uxr-p">The reason is simple. An unplanned result has no hypothesis behind it, no ablation designed for it and no baseline chosen to test it. A careful reviewer will notice all three, and a tired one will turn the whole result into a weakness of the paper.</p>
              <p className="uxr-p">So scope the submission to what the method was built to do and what you tested as a claim. Report the surprise somewhere it can be read as a surprise, and come back to it with an experiment designed for it.</p>
            </section>

            <section className="uxr-sec" id="hr-one" aria-labelledby="hr-one-h">
              <h2 className="uxr-h" id="hr-one-h">4. Sell one contribution</h2>
              <p className="uxr-p">It is tempting to list everything the work achieved. But a second headline contribution dilutes the first, and readers tend to remember neither.</p>
              <p className="uxr-p">Pick the one claim you most want a reviewer to repeat to the area chair. Then check every figure, every table and every paragraph against it: does this point at the claim? If not, cut it or move it to the appendix. Secondary results are fine as support. They should not compete for the headline.</p>
            </section>

            <section className="uxr-sec" id="hr-verbs" aria-labelledby="hr-verbs-h">
              <h2 className="uxr-h" id="hr-verbs-h">5. Your verbs are claims</h2>
              <p className="uxr-p">Reviewers read verbs as promises. Each one tells them what kind of evidence to look for, and a mismatch is one of the easiest reasons to reject a paper.</p>
              <VerbTable />
              <p className="uxr-p">“Prove” on three seeds is the easiest reject there is: it promises a theorem and delivers an experiment.</p>
              <p className="uxr-p">The same discipline applies to the numbers behind the verbs. Before a talk at Cohere Labs, I regenerated every number in my own DeepMath abstract from the logs. Two of them did not support the sentence around them. One figure described as the share of steps where a contraction condition held was really the share of steps where no correction fired, from a single seed; the other seeds gave very different values. A ResNet-18 comparison I had quoted came from one seed rather than the three-seed mean. I presented the corrections on a slide, beside the original claims, and kept it in the published deck.</p>
              <p className="uxr-p">What I took from it: a number is only as good as the definition of what it counts. Write the definition next to the number before you write the sentence that interprets it.</p>
            </section>

            <section className="uxr-sec" id="hr-check" aria-labelledby="hr-check-h">
              <h2 className="uxr-h" id="hr-check-h">A checklist before you submit</h2>
              <ul className="uxr-list">
                <li>Does Figure 1 tell the whole story without the text?</li>
                <li>Are your contributions numbered and visible by the end of page 2?</li>
                <li>Can every table caption be understood on its own, including seeds and which direction is better?</li>
                <li>Does the argument survive reading only the first sentence of each paragraph?</li>
                <li>Is every claimed result something the method was built and tested to do?</li>
                <li>Does every figure and table point at the same single contribution?</li>
                <li>Does every “prove”, “demonstrate”, “show”, “observe” and “suggest” match the evidence beside it?</li>
                <li>Can you regenerate every number in the abstract from your logs, and does each one measure what its sentence says?</li>
              </ul>
            </section>

            <section className="uxr-sec" id="hr-limits" aria-labelledby="hr-limits-h">
              <h2 className="uxr-h" id="hr-limits-h">What this is not</h2>
              <p className="uxr-p">This is how I review, and how papers I have reviewed alongside others were read. It is not a study of reviewer behaviour, and some reviewers do read every line. Venues differ too: a journal review allows more time than a workshop review with a short deadline.</p>
              <p className="uxr-p">None of these rules replaces a good result. They make sure a good result is seen.</p>
              <div className="art-sign">
                <p className="uxr-p">The original thread on X: <a href={THREAD} {...ext}>@Raad_X_</a></p>
                <p className="uxr-p">My peer-reviewed paper: <Link to="/deepmath">/deepmath</Link> · Other writing: <Link to="/articles">/articles</Link></p>
                <p className="uxr-p">Email: {links.email}</p>
              </div>
            </section>

          </article>
        </div>
      </div>
    </SiteLayout>
  );
}
