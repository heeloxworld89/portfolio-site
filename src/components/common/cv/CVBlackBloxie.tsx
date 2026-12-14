import CVSection from './CVSection';

/**
 * Black Bloxie LTD — the experiment run on OXIMO.
 *
 * Its own section, deliberately. This is not a business result and it is not
 * evidence for ORMAS. It is the controlled study that tested whether OXIMO
 * caused commercial output, and it belongs next to OXIMO rather than inside it.
 */

const removal = [
  { m: 'Commercial output',        p: '−91%',  n: 'Phase 1 baseline → Phase 2 dead zone' },
  { m: 'New customer acquisition', p: '−100%', n: 'Complete cessation, every channel at once' },
  { m: 'Conversion rate',          p: '−77%',  n: 'Cross-channel collapse argues against seasonality' },
  { m: 'Order volume',             p: '−72%',  n: 'Residual orders from pre-existing sessions only' },
];

const recovery = [
  { m: 'Commercial output', p: '+1,300%', n: 'Against the Phase 2 ablated baseline' },
  { m: 'Sessions',          p: '+1,422%', n: 'Full LLM referral channel rebuild' },
  { m: 'Order volume',      p: '+340%',   n: '+340% against Phase 2' },
  { m: 'Conversion rate',   p: '+214%',   n: 'Compounded memory advantage over Phase 1' },
];

const rungs = [
  { n: '01', phase: 'Phase 1 · Aug–Oct 2025 · Cold start', q: 'Can an autonomous system originate commercial demand at all?', a: 'The hardest available starting point: a brand-new store (incorporated as Black Bloxie LTD on 11 September 2025), zero domain authority, zero brand equity, zero advertising budget, no human in the acquisition loop. The store went live cold. Customers arrived, every one through LLM-referred channels.', v: 'Yes. Demand originated where there was none.' },
  { n: '02', phase: 'Phase 1 · Baseline established', q: 'How much can it sell, and at what unit economics?', a: 'A capability claim needs a cost structure. The pipeline produced a complete 12-asset product suite for $0.0043 against a $50–$150 human benchmark. Baseline output was locked across all channels as the control condition.', v: 'The marginal cost of output collapses to near zero.' },
  { n: '03', phase: 'Phase 2 · Nov 2025–Feb 2026 · The lesion', q: 'Strip the system out. Was it ever the architecture, or was it the market?', a: 'The central test of the study. Every generated asset was removed and the store reverted to bare platform defaults — same products, same prices, same supplier, same category, same seasonality. One variable withdrawn.', v: 'In this single-company study, output fell when the system was removed and recovered when it was restored.' },
  { n: '04', phase: 'Phase 2 · Dead zone', q: 'What does complete system removal look like?', a: 'Not decay. Cessation. Acquisition went to zero and stayed there for four months. The collapse landed across every channel on the same day rather than tapering channel by channel — the specific signature that argues against seasonality and macro conditions.', v: '−100% acquisition. Simultaneous, not gradual.' },
  { n: '05', phase: 'Phase 3 · Mar–Jul 2026 · Re-injection', q: 'Is the collapse reversible?', a: 'A one-directional result is only half a proof. If the system caused the output, restoring it should restore the output — and if it does not, the causal claim fails from the other side. Redeployed into the same entity with no other change.', v: 'Yes. The dead zone was a lesion, not a wound.' },
  { n: '06', phase: 'Phase 3 · Recovery ablation', q: 'Does it return to baseline, or past it?', a: 'It overshot: the study’s most significant result. The knowledge graph had retained everything learned in Phase 1, so the system restarted with everything it had learned in Phase 1 (August–October 2025) instead of starting cold. It came back knowing things it did not know the first time.', v: 'Recovery compounds. Institutional memory survives.' },
  { n: '07', phase: 'Phase 4 · 13 Aug 2026 · High-value test', q: 'Can it close a high-value transaction, or does trust break at the price point?', a: 'The residual objection: low-consideration purchases are easy. So the final phase listed high-value inventory and let the architecture run the entire funnel unassisted — discovery, positioning, objection handling, close.', v: 'Yes: the system carried a buyer to a $4,386 order at $0.00 acquisition cost. The customer later cancelled it.' },
];

/* The four phases at a glance, taken from the rung labels below. */
const phases = [
  { p: 'Phase 1', d: 'Aug–Oct 2025', t: 'Cold start', f: 'Baseline', tone: 'base' },
  { p: 'Phase 2', d: 'Nov 2025–Feb 2026', t: 'System removed', f: '−91%', tone: 'down' },
  { p: 'Phase 3', d: 'Mar–Jul 2026', t: 'System restored', f: '+1,300%', tone: 'up' },
  { p: 'Phase 4', d: '13 Aug 2026', t: 'High-value test', f: '$4,386', tone: 'final' },
];

const rungTone = (n: string) => (n === '07' ? 'final' : n === '03' || n === '04' ? 'down' : n === '05' || n === '06' ? 'up' : 'base');

export default function CVBlackBloxie() {
  return (
    <CVSection
      id="black-bloxie"
      phase="before"
      eyebrow="Black Bloxie LTD · 2025–2026"
      title="Removing OXIMO from a live UK company cut its output 91%."
      lead={
        <>
          Black Bloxie LTD was Raadh&apos;s twelve-month controlled field study of OXIMO on a live e-commerce
          company: when he removed the system, output fell 91%.
        </>
      }
      meta={[
        { k: 'What it tests', v: 'OXIMO (not ORMAS)' },
        { k: 'Duration', v: '12 months, 7 tests' },
        { k: 'On removal', v: '−91% output' },
        { k: 'On restoration', v: '+1,300%' },
      ]}
    >
      <style>{`
        .bb-mono { font-family: var(--rx-mono, ui-monospace, monospace); }
        .bb-note {
          display: flex; gap: 14px; align-items: baseline;
          background: var(--pf-surface); border: 1px solid var(--pf-border);
          border-top: 3px solid var(--pf-ink-3); padding: 18px 24px; margin-bottom: 28px;
        }
        .bb-note p { font-size: 16px; line-height: 1.65; color: var(--pf-ink-2); margin: 0; }
        .bb-note strong { color: var(--pf-ink); font-weight: 700; }

        .bb-label {
          display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 14px;
          font-size: 12px; font-weight: 800; letter-spacing: 1.6px; line-height: 1.5;
          text-transform: uppercase; color: var(--pf-ink-2);
          margin: 0 0 14px;
        }

        /* phase strip: the whole study on one line */
        .bb-phases { list-style: none; margin: 0 0 14px; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: var(--pf-border); border: 1px solid var(--pf-border); }
        .bb-ph { margin: 0; position: relative; background: var(--pf-surface); padding: 18px 20px 20px; border-top: 3px solid var(--pf-ink-3); }
        .bb-ph.is-down { background: var(--pf-surface-2); border-top: 3px dashed var(--pf-ink-3); }
        .bb-ph.is-up { border-top-color: var(--pf-pos); }
        .bb-ph.is-final { border-top-color: var(--pf-accent); }
        .bb-ph-p { font-family: var(--rx-mono, ui-monospace, monospace); font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--pf-ink-3); }
        .bb-ph-d { font-family: var(--rx-mono, ui-monospace, monospace); font-size: 12px; color: var(--pf-ink-2); margin-top: 2px; }
        .bb-ph-t { font-size: 16px; font-weight: 700; color: var(--pf-ink); margin-top: 10px; line-height: 1.3; }
        .bb-ph-f { font-family: var(--rx-serif, Georgia, serif); font-size: 38px; line-height: 1; margin-top: 12px; color: var(--pf-ink-2); letter-spacing: -0.01em; }
        .bb-ph.is-down .bb-ph-f { color: var(--pf-ink); }
        .bb-ph.is-up .bb-ph-f { color: var(--pf-pos); }
        .bb-ph.is-final .bb-ph-f { color: var(--pf-accent); }
        .bb-ph:not(:last-child)::after {
          content: "→"; position: absolute; right: -9px; top: 50%; transform: translateY(-50%); z-index: 1;
          width: 17px; height: 17px; display: flex; align-items: center; justify-content: center;
          font-size: 11px; line-height: 1; color: var(--pf-ink-3); background: var(--pf-bg); border: 1px solid var(--pf-border);
        }
        @media (max-width: 820px) {
          .bb-phases { grid-template-columns: 1fr 1fr; }
          .bb-ph:nth-child(2)::after { display: none; }
        }
        @media (max-width: 480px) {
          .bb-phases { grid-template-columns: 1fr; }
          .bb-ph { display: grid; grid-template-columns: 1fr auto; gap: 0 12px; align-items: end; padding: 14px 16px; }
          .bb-ph-f { grid-column: 2; grid-row: 1 / span 3; margin: 0; font-size: 32px; }
          .bb-ph-t { margin-top: 6px; }
          .bb-ph::after { display: none !important; }
        }

        .bb-headline { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }
        @media (max-width: 700px) { .bb-headline { grid-template-columns: 1fr; } }
        .bb-hcell { background: var(--pf-surface); border: 1px solid var(--pf-border); padding: 22px 26px; }
        .bb-hcell.down { border-top: 3px solid var(--pf-ink); }
        .bb-hcell.up   { border-top: 3px solid var(--pf-pos); }
        .bb-hv { font-family: var(--rx-serif, Georgia, serif); font-size: 56px; font-weight: 400; line-height: 1; letter-spacing: -0.02em; margin-bottom: 10px; }
        .bb-hcell.down .bb-hv { color: var(--pf-ink); }
        .bb-hcell.up   .bb-hv { color: var(--pf-pos); }
        .bb-hl { font-size: 16px; font-weight: 700; color: var(--pf-ink); margin-bottom: 4px; }
        .bb-hs { font-size: 15px; color: var(--pf-ink-2); line-height: 1.6; }

        .bb-tables { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 48px; }
        @media (max-width: 820px) { .bb-tables { grid-template-columns: 1fr; } }
        .bb-table { border: 1px solid var(--pf-border); background: var(--pf-surface); }
        .bb-table-h {
          padding: 12px 18px; background: var(--pf-surface-2); border-bottom: 1px solid var(--pf-border);
          font-family: var(--rx-mono, ui-monospace, monospace); font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--pf-ink-2);
        }
        .bb-tr { display: grid; grid-template-columns: 1fr auto; gap: 14px; align-items: baseline; padding: 13px 18px; border-bottom: 1px solid var(--pf-border); }
        .bb-tr:last-child { border-bottom: none; }
        .bb-tm { font-size: 15px; color: var(--pf-ink); font-weight: 600; }
        .bb-tn { font-size: 14px; color: var(--pf-ink-3); line-height: 1.5; margin-top: 2px; }
        .bb-tp { font-size: 15px; font-weight: 600; font-family: var(--rx-mono, ui-monospace, monospace); white-space: nowrap; }
        .bb-table.down .bb-tp { color: var(--pf-ink); }
        .bb-table.up   .bb-tp { color: var(--pf-pos); }

        .bb-money { background: var(--pf-surface); border: 1px solid var(--pf-border); border-top: 3px solid var(--pf-accent); padding: 26px 28px; margin-bottom: 48px; }
        .bb-money-h { font-size: 19px; font-weight: 700; color: var(--pf-ink); margin-bottom: 6px; }
        .bb-money-p { font-size: 16px; line-height: 1.65; color: var(--pf-ink-2); margin: 0 0 18px; }
        .bb-money-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: var(--pf-border); border: 1px solid var(--pf-border); }
        @media (max-width: 820px) { .bb-money-grid { grid-template-columns: 1fr 1fr; } }
        .bb-money-cell { background: var(--pf-surface); padding: 16px 18px; min-width: 0; }
        .bb-money-cell.is-hero { background: var(--pf-surface-2); box-shadow: inset 0 3px 0 var(--pf-accent); }
        .bb-money-v { font-family: var(--rx-mono, ui-monospace, monospace); font-size: 22px; font-weight: 600; color: var(--pf-ink); line-height: 1.15; margin-bottom: 6px; }
        .bb-money-cell.is-hero .bb-money-v { color: var(--pf-accent); }
        .bb-money-l { font-size: 14px; font-weight: 700; color: var(--pf-ink); }
        .bb-money-s { font-size: 13.5px; color: var(--pf-ink-3); margin-top: 3px; line-height: 1.5; }
        .bb-money-note { font-size: 16px; line-height: 1.65; color: var(--pf-ink-2); margin: 18px 0 0; max-width: 80ch; }
        .bb-money-note strong { color: var(--pf-ink); font-weight: 700; }

        /* the falsification ladder, open, as a timeline */
        .bb-ladder-intro { font-size: 16px; line-height: 1.65; color: var(--pf-ink-2); margin: 0 0 6px; max-width: 75ch; }
        .bb-ladder-tags { display: flex; flex-wrap: wrap; gap: 6px 18px; margin: 0 0 22px; font-family: var(--rx-mono, ui-monospace, monospace); font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--pf-ink-3); }
        .bb-ladder { list-style: none; margin: 0; padding: 0; position: relative; }
        .bb-rung { margin: 0; position: relative; display: grid; grid-template-columns: 56px 1fr; gap: 0 18px; padding: 0 0 14px; }
        .bb-rung::before { content: ""; position: absolute; left: 27px; top: 0; bottom: 0; width: 1px; background: var(--pf-border-2); }
        .bb-rung:last-child::before { bottom: auto; height: 28px; }
        .bb-rung-n {
          position: relative; z-index: 1; width: 56px; height: 34px; display: flex; align-items: center; justify-content: center;
          font-family: var(--rx-mono, ui-monospace, monospace); font-size: 13px; font-weight: 600;
          color: var(--pf-ink-2); background: var(--pf-bg); border: 1px solid var(--pf-border-2); margin-top: 16px;
        }
        .bb-rung.is-down .bb-rung-n { border-style: dashed; color: var(--pf-ink); }
        .bb-rung.is-up .bb-rung-n { color: var(--pf-pos); border-color: var(--pf-pos); }
        .bb-rung.is-final .bb-rung-n { color: #fff; background: var(--pf-accent); border-color: var(--pf-accent); }
        .bb-rung-body { background: var(--pf-surface); border: 1px solid var(--pf-border); padding: 18px 24px 18px; min-width: 0; }
        .bb-rung.is-down .bb-rung-body { background: var(--pf-surface-2); }
        .bb-rung.is-final .bb-rung-body { border-top: 3px solid var(--pf-accent); }
        .bb-rung-p { font-family: var(--rx-mono, ui-monospace, monospace); font-size: 11.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--pf-ink-3); margin-bottom: 8px; }
        .bb-rung-q { font-size: 18px; font-weight: 700; color: var(--pf-ink); margin: 0 0 8px; line-height: 1.4; }
        .bb-rung-a { font-size: 16px; line-height: 1.65; color: var(--pf-ink-2); margin: 0 0 12px; max-width: 75ch; }
        .bb-rung-v { display: flex; gap: 10px; align-items: baseline; font-size: 15px; font-weight: 700; color: var(--pf-ink); margin: 0; padding-top: 10px; border-top: 1px solid var(--pf-border); }
        .bb-rung-v::before { content: "Verdict"; font-family: var(--rx-mono, ui-monospace, monospace); font-weight: 500; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--pf-ink-3); flex-shrink: 0; }
        .bb-rung.is-up .bb-rung-v { color: var(--pf-pos); }
        .bb-rung.is-final .bb-rung-v { color: var(--pf-accent); }
        @media (max-width: 640px) {
          .bb-rung { grid-template-columns: 40px 1fr; gap: 0 10px; }
          .bb-rung::before { left: 19px; }
          .bb-rung-n { width: 40px; height: 30px; font-size: 12px; }
          .bb-rung-body { padding: 16px 16px; }
          .bb-rung-q { font-size: 17px; }
          .bb-rung-v { flex-direction: column; gap: 2px; }
        }

        .bb-ceiling {
          background: var(--pf-surface); border: 1px solid var(--pf-border);
          border-top: 3px solid var(--pf-accent);
          padding: 26px 30px; margin-top: 40px;
        }
        .bb-ceiling-k { font-family: var(--rx-mono, ui-monospace, monospace); font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--pf-accent); margin-bottom: 14px; }
        .bb-ceiling p { font-size: 16.5px; line-height: 1.7; color: var(--pf-ink-2); margin: 0 0 14px; max-width: 75ch; }
        .bb-ceiling p:last-child { margin-bottom: 0; }
        .bb-ceiling strong { color: var(--pf-ink); font-weight: 700; }
      `}</style>

      <div className="sx-points">
        <ul className="sx-points-list">
          <li>
            <b>The company:</b> Black Bloxie LTD, incorporated in England and Wales on 11 September 2025 (company no.
            16711223), with a real supplier and customers in ten countries.
          </li>
          <li>
            <b>The result:</b> <strong>when Raadh removed the system, output fell 91%; when he restored it, output
            recovered and overshot its original level.</strong>
          </li>
          <li>
            <b>Why a removal test:</b> revenue alone cannot show whether the market would have delivered the same
            result. A removal test can.
          </li>
        </ul>
      </div>

      <div className="bb-note">
        <p>
          <strong>Scope.</strong> This study tests OXIMO, an orchestration layer built on third-party models.
          It makes no claim about ORMAS, which is separate work with its own evidence.
        </p>
      </div>

      <p className="bb-label">The study in four phases</p>
      <ol className="bb-phases">
        {phases.map((ph) => (
          <li className={`bb-ph is-${ph.tone}`} key={ph.p}>
            <div className="bb-ph-p">{ph.p}</div>
            <div className="bb-ph-d">{ph.d}</div>
            <div className="bb-ph-t">{ph.t}</div>
            <div className="bb-ph-f">{ph.f}</div>
          </li>
        ))}
      </ol>

      <div className="bb-headline">
        <div className="bb-hcell down">
          <div className="bb-hv">−91%</div>
          <div className="bb-hl">On system removal</div>
          <div className="bb-hs">All commercial output collapsed, across every channel simultaneously.</div>
        </div>
        <div className="bb-hcell up">
          <div className="bb-hv">+1,300%</div>
          <div className="bb-hl">On re-injection</div>
          <div className="bb-hs">Recovery exceeded the Phase 1 average by 3.3×.</div>
        </div>
      </div>

      <div className="bb-tables">
        <div className="bb-table down">
          <div className="bb-table-h">Phase 2 · System removed</div>
          {removal.map((r) => (
            <div className="bb-tr" key={r.m}>
              <div><div className="bb-tm">{r.m}</div><div className="bb-tn">{r.n}</div></div>
              <div className="bb-tp">{r.p}</div>
            </div>
          ))}
        </div>
        <div className="bb-table up">
          <div className="bb-table-h">Phase 3 · System restored</div>
          {recovery.map((r) => (
            <div className="bb-tr" key={r.m}>
              <div><div className="bb-tm">{r.m}</div><div className="bb-tn">{r.n}</div></div>
              <div className="bb-tp">{r.p}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bb-money">
        <div className="bb-money-h">Full order disclosure</div>
        <p className="bb-money-p">
          The complete order record for the twelve-month study.
        </p>
        <div className="bb-money-grid">
          {[
            { v: '$6,691.68', l: 'Total order value', s: '12 months, including the $4,386 order later cancelled' },
            { v: '79', l: 'Orders', s: 'Across 10 countries' },
            { v: '~$30', l: 'Typical order', s: 'The other 78 orders average $29.56' },
            { v: '$4,386', l: 'Largest single order', s: 'The Rung 7 test · 13 Aug 2026 · $0.00 CAC · later cancelled by the customer', hero: true },
          ].map((m) => (
            <div className={`bb-money-cell${m.hero ? ' is-hero' : ''}`} key={m.l}>
              <div className="bb-money-v">{m.v}</div>
              <div className="bb-money-l">{m.l}</div>
              <div className="bb-money-s">{m.s}</div>
            </div>
          ))}
        </div>
        <p className="bb-money-note">
          <strong>A single order accounts for 65% of total order value.</strong> It was the study&apos;s final
          test: whether an autonomous system could carry a customer through a high-value purchase. It could, and the
          customer cancelled the order afterwards, so it counts here as an order placed, not revenue kept. Total order
          value is <strong>under $7,000</strong>, deliberately capped for the duration of the study.
        </p>
      </div>

      <p className="bb-label">The falsification ladder — seven questions, twelve months</p>
      <p className="bb-ladder-intro">
        Each rung is a test the thesis could have failed. They are in the order they were run, with the answer to each.
      </p>
      <p className="bb-ladder-tags"><span>7 rungs</span><span>12 months</span><span>Designed to fail</span></p>
      <ol className="bb-ladder">
        {rungs.map((r) => (
          <li className={`bb-rung is-${rungTone(r.n)}`} key={r.n}>
            <div className="bb-rung-n">{r.n}</div>
            <div className="bb-rung-body">
              <div className="bb-rung-p">{r.phase}</div>
              <p className="bb-rung-q">{r.q}</p>
              <p className="bb-rung-a">{r.a}</p>
              <p className="bb-rung-v">{r.v}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="bb-ceiling">
        <div className="bb-ceiling-k">Why the study ended, and how it led to ORMAS</div>
        <p>
          The study was capped deliberately. No jurisdiction has yet settled who is liable when an autonomous
          agent enters a contract, and a clean experiment was preferable to testing that boundary.
        </p>
        <p>
          The technical reason was more important. The natural next step was to let the system learn from
          the company&apos;s own data, which, like all production data, was mislabelled, contradictory and
          partly corrupted. Every established method for handling it failed.{' '}
          <strong>That limitation is why Raadh&apos;s next project was ORMAS, a self-repairing neural
          network, rather than another product.</strong>
        </p>
      </div>
    </CVSection>
  );
}
