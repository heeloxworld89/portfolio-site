import Icon from '@/components/common/Icon';
import CVSection from './CVSection';
import { SHOW_INVESTMENT } from '@/site/data';
export default function CVRecognition() {
  return (
    <CVSection
      id="recognition"
      phase="now"
      eyebrow="Recognition · 2026"
      title={<>Recognition in 2026, at <span className="age">18</span>.</>}
      lead={
        <>
          Rokib Al Dhin Raadh&apos;s recognition in 2026, at 18, spans joining Foresight Institute as a Technical
          Grant Advisor, a peer-reviewed DeepMath 2026 paper, reviewer roles at IEEE TNNLS and at NeurIPS 2026 and
          AAAI-27 workshops, invited talks, independent rankings and venture-programme selections.
        </>
      }
    >
      {/* The year in one list, split the way the record is: research, then
          venture. Each item has its own dated entry further down. */}
      <div className="sx-points is-split">
        <div className="sx-points-col">
          <p className="sx-points-k">In research</p>
          <ul className="sx-points-list">
            <li>
              <b>Foresight Institute:</b> joined as a Technical Grant Advisor for its AI for Science &amp; Safety
              grants. Founded in 1986, Foresight awards the Feynman Prize in Nanotechnology.
            </li>
            <li>
              <b>Peer-reviewed paper:</b> sole-authored, accepted after double-blind review at{' '}
              <a href="/deepmath">DeepMath 2026</a> and shown at its poster session at The Ohio State University.
            </li>
            <li>
              <b>Two more sole-authored papers in November:</b> a follow-up on resets and, as a side project, a paper on a{' '}
              <a href="/lunar-fire-safety">fire-safety problem in NASA&apos;s plans for the Moon</a>.
            </li>
            <li>
              <b>Reviewer roles:</b> IEEE Transactions on Neural Networks and Learning Systems, the NeurIPS 2026
              Workshop on Trustworthy AI for Good, and the 2nd MATH4AI Workshop at AAAI-27.
            </li>
            <li>
              <b>Invited talks:</b> Cohere Labs (2 Nov 2026) and ML Collective&apos;s Deep Learning: Classics and
              Trends (4 Dec 2026).
            </li>
            <li>
              <b>Tetr College of Business:</b> offered conditional admission to its BSc in Artificial Intelligence
              (Class of 2031), with the Entrepreneur &amp; Innovation Scholarship, valued at USD 100,000.
            </li>
            <li>
              <b>Johns Hopkins:</b> paid reviewer in the Normativity Lab&apos;s study of AI-assisted peer review
              (Prof. Gillian Hadfield).
            </li>
            <li>
              <b>Iliad Intensive:</b> invited to its online pilot, run with Lens Academy (14&ndash;18 Dec 2026).
            </li>
            <li>
              <b>Cosmos Institute:</b> the highest-ranked application in its review cycle.
            </li>
            <li>
              <b>IARCO 2026:</b> finalist; presented his research proposal online; ranked 24th of 145 in the Junior division.
            </li>
          </ul>
        </div>
        <div className="sx-points-col">
          <p className="sx-points-k">In venture</p>
          <ul className="sx-points-list">
            <li><b>Freshmango:</b> offered OXIEDO a place in its accelerator.</li>
            <li><b>Entrepreneur First:</b> Raadh was a finalist for The Bridge.</li>
            <li><b>The Residency:</b> Raadh reached the final round, in San Francisco.</li>
          </ul>
        </div>
      </div>

      <style>{`
        .rec-card {
          background: var(--pf-surface);
          border: 1px solid var(--pf-border);
          border-radius: 10px;
          padding: 28px 30px;
          transition: border-color 0.3s;
          height: 100%;
        }
        .rec-card:hover { border-color: rgba(var(--pf-ink-rgb), 0.12); }
        .rec-logo-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 18px;
        }
        /* Date stamp — same treatment on every entry, so the section reads
           as a dated record rather than a set of unrelated claims. */
        .rec-date {
          display: inline-flex; align-items: center; gap: 7px; flex-shrink: 0;
          font-size: 10.5px; font-weight: 800; letter-spacing: 1.5px;
          text-transform: uppercase; color: var(--pf-ink-3);
          background: var(--pf-surface-2);
          border: 1px solid var(--pf-border);
          border-radius: 999px; padding: 6px 13px;
        }
        .rec-date svg { opacity: 0.6; }
        .rec-date.is-live {
          color: var(--pf-pos);
          background: rgba(var(--pf-pos-rgb), 0.08);
          border-color: rgba(var(--pf-pos-rgb), 0.32);
        }
        .rec-date-dot {
          width: 6px; height: 6px; border-radius: 50%; background: currentColor;
          animation: recLive 2.2s ease-in-out infinite;
        }
        @keyframes recLive {
          0%, 100% { opacity: 1;   box-shadow: 0 0 0 0 rgba(var(--pf-pos-rgb), 0.45); }
          70%      { opacity: 0.5; box-shadow: 0 0 0 6px rgba(var(--pf-pos-rgb), 0); }
        }
        @media (prefers-reduced-motion: reduce) { .rec-date-dot { animation: none; } }
        .rec-logo-chip {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 58px;
          padding: 12px 20px;
          border-radius: 8px;
        }
        .rec-logo-chip.on-white,
        .rec-logo-chip.on-dark {
          background: var(--pf-surface-2);
          border: 1px solid var(--pf-border);
        }
        .rec-logo-chip img { display: block; height: 34px; width: auto; max-width: 190px; object-fit: contain; }
        .rec-logo-text { display: block; font-family: var(--rx-mono, ui-monospace, monospace); font-size: 15px; font-weight: 700; letter-spacing: .06em; color: #00629b; line-height: 34px; white-space: nowrap; }
        .rec-logo-chip.on-ink { background: #0b2a5b; border: 1px solid #0b2a5b; }
        .rec-logo-chip.on-ink img { height: 44px; max-width: 200px; }
        .rec-tag {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--pf-ink-3);
          margin-bottom: 12px;
        }
        .rec-name {
          font-size: 17px;
          font-weight: 700;
          color: var(--pf-ink);
          margin: 0 0 12px;
          line-height: 1.35;
        }
        .rec-body {
          font-size: 14px;
          line-height: 1.8;
          color: var(--pf-ink-2);
          margin: 0 0 20px;
        }
        .rec-body strong { color: var(--pf-ink); font-weight: 600; }
        .rec-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .rec-stat {
          background: rgba(var(--pf-ink-rgb), 0.04);
          border: 1px solid var(--pf-border);
          border-radius: 6px;
          padding: 8px 14px;
          text-align: center;
          min-width: 76px;
        }
        .rec-stat-val {
          font-size: 15px;
          font-weight: 800;
          color: var(--pf-ink);
          display: block;
          line-height: 1.2;
        }
        .rec-stat-lbl {
          font-size: 10px;
          color: var(--pf-ink-3);
          text-transform: uppercase;
          letter-spacing: 0.8px;
          font-weight: 600;
          display: block;
          margin-top: 3px;
        }
        @media (max-width: 900px) { .rec-grid { grid-template-columns: 1fr !important; } }
        /* Run of months — the section's argument is momentum, so show it
           before any of the individual entries. */
        .rec-run {
          display: grid; grid-template-columns: repeat(6, 1fr);
          gap: 1px; background: var(--pf-border);
          border: 1px solid var(--pf-border);
          border-radius: 10px; overflow: hidden; margin-bottom: 26px;
        }
        @media (max-width: 860px) { .rec-run { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 460px) { .rec-run { grid-template-columns: 1fr; } }
        .rec-run-cell { background: var(--pf-surface); padding: 15px 17px; }
        .rec-run-cell.is-live { background: rgba(var(--pf-pos-rgb), 0.05); }
        .rec-run-cell.is-ahead { background: var(--pf-surface-2); }
        .rec-run-m {
          display: flex; align-items: center; gap: 7px;
          font-size: 14px; font-weight: 800; letter-spacing: -0.2px;
          color: var(--pf-ink); margin-bottom: 6px;
        }
        .rec-run-m span { font-size: 11px; font-weight: 700; color: var(--pf-ink-4); letter-spacing: 0.5px; }
        .rec-run-cell.is-live .rec-run-m { color: var(--pf-pos); }
        .rec-run-who { font-size: 12.5px; font-weight: 700; color: var(--pf-ink-2); margin-bottom: 3px; }
        .rec-run-what { font-size: 11.5px; line-height: 1.5; color: var(--pf-ink-3); }

        .rec-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-bottom: 14px;
        }
        .rec-grid.is-solo { grid-template-columns: 1fr; }
        .rec-grid.is-solo .rec-body, .rec-grid.is-solo .rec-clock { max-width: 72ch; }

        /* Application → first-round call */
        .rec-clock {
          display: grid; grid-template-columns: 1fr auto 1fr;
          gap: 14px; align-items: center;
          background: rgba(var(--pf-accent-rgb), 0.055);
          border: 1px solid rgba(var(--pf-accent-rgb), 0.3);
          border-radius: 10px; padding: 18px 22px; margin: 0 0 20px;
        }
        @media (max-width: 620px) {
          .rec-clock { grid-template-columns: 1fr; gap: 10px; text-align: center; }
        }
        .rec-clock-step { display: flex; flex-direction: column; gap: 4px; }
        .rec-clock-step.is-end { text-align: right; }
        @media (max-width: 620px) { .rec-clock-step.is-end { text-align: center; } }
        .rec-clock-k {
          font-size: 9.5px; font-weight: 700; letter-spacing: 1.5px;
          text-transform: uppercase; color: var(--pf-ink-3);
        }
        .rec-clock-v { font-size: 14px; font-weight: 700; color: var(--pf-ink); line-height: 1.35; }
        .rec-clock-gap { display: flex; align-items: center; gap: 10px; }
        @media (max-width: 620px) { .rec-clock-gap { justify-content: center; } }
        .rec-clock-line { width: 26px; height: 1px; background: rgba(var(--pf-accent-rgb), 0.45); }
        @media (max-width: 620px) { .rec-clock-line { width: 40px; } }
        .rec-clock-num {
          font-size: 20px; font-weight: 800; color: var(--pf-accent);
          letter-spacing: -0.3px; white-space: nowrap;
        }

        /* ── Quiet status line ── */
        .rec-status-head {
          display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
          margin-bottom: 16px;
        }
        .rec-status-meta { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 200px; }
        .rec-status-t { font-size: 18px; font-weight: 800; color: var(--pf-ink); letter-spacing: -0.3px; }
        .rec-status p.rec-status-v { margin: 0 0 12px; }
        .rec-status p.rec-status-v:last-of-type { margin-bottom: 16px; }

        .rec-status {
          display: block;
          background: rgba(var(--pf-ink-rgb), 0.035);
          border: 1px solid var(--pf-border);
          border-left: 2px solid var(--pf-accent);
          border-radius: 0 10px 10px 0;
          padding: 24px 28px; margin-bottom: 24px;
        }
        .rec-status-logo {
          display: inline-flex; align-items: center; justify-content: center;
          flex-shrink: 0; min-height: 52px; padding: 11px 18px; border-radius: 8px;
          background: var(--pf-surface-2); border: 1px solid var(--pf-border);
        }
        .rec-status-logo img { display: block; height: 26px; width: auto; max-width: 170px; object-fit: contain; }
        .rec-status-body {
          display: flex; flex-direction: column; gap: 4px;
          flex: 1; min-width: 220px;
        }
        .rec-status-k {
          font-size: 10px; font-weight: 800; letter-spacing: 1.8px;
          text-transform: uppercase; color: var(--pf-ink-3);
        }
        .rec-status-v { font-size: 14.5px; line-height: 1.75; color: var(--pf-ink-2); }
        .rec-status-v strong { color: var(--pf-ink); font-weight: 600; }
        .rec-status-d {
          font-size: 10px; font-weight: 700; letter-spacing: 1.2px;
          text-transform: uppercase; color: var(--pf-ink-3); flex-shrink: 0;
        }
        /* Stage strip — states where the process stands without narrating the wait. */
        .rec-stages { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; margin-top: 9px; }
        .rec-stage {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 10.5px; font-weight: 700; letter-spacing: 1px;
          text-transform: uppercase; border-radius: 999px; padding: 4px 11px;
          color: var(--pf-ink-2); background: rgba(var(--pf-ink-rgb), 0.07);
          border: 1px solid rgba(var(--pf-ink-rgb), 0.2);
        }
        .rec-stage.is-done { color: var(--pf-ink-2); background: var(--pf-surface-2); border-color: var(--pf-border); }
        .rec-stage.is-live { color: var(--pf-pos); background: rgba(var(--pf-pos-rgb), 0.08); border-color: rgba(var(--pf-pos-rgb), 0.32); }
        .rec-stage-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex-shrink: 0; }
        .rec-stage.is-live .rec-stage-dot { animation: recStagePulse 2.2s ease-in-out infinite; }
        @keyframes recStagePulse {
          0%, 100% { opacity: 1; }
          50%      { opacity: 0.3; }
        }
        @media (prefers-reduced-motion: reduce) {
          .rec-stage.is-live .rec-stage-dot { animation: none; }
        }

        /* Second entry — same build quality; the category is carried by the label,
           not by making the card look provisional. */
        .rec-secondary {
          background: var(--pf-surface);
          border: 1px solid var(--pf-border);
          border-radius: 10px;
          padding: 28px 30px;
          margin-bottom: 24px;
          transition: border-color 0.3s;
        }
        .rec-secondary:hover { border-color: rgba(var(--pf-ink-rgb), 0.12); }
        /* Verification block — the section makes the page's largest claims,
           so it closes by handing the reader the route to check them. */
        .rec-verify {
          display: flex; align-items: center; justify-content: space-between;
          gap: 20px; flex-wrap: wrap;
          background: var(--pf-surface);
          border: 1px solid var(--pf-border);
          border-left: 2px solid var(--pf-accent);
          border-radius: 0 10px 10px 0;
          padding: 18px 24px;
        }
        .rec-verify-body { display: flex; flex-direction: column; gap: 6px; flex: 1; min-width: 280px; }
        .rec-verify-k {
          font-size: 10px; font-weight: 800; letter-spacing: 1.8px;
          text-transform: uppercase; color: var(--pf-accent);
        }
        .rec-verify-t { font-size: 14px; line-height: 1.7; color: var(--pf-ink-2); }
        .rec-verify-t strong { color: var(--pf-ink); font-weight: 600; }
        .rec-verify-cta {
          display: inline-flex; align-items: center; gap: 8px; flex-shrink: 0;
          padding: 10px 17px; border-radius: 7px; text-decoration: none;
          font-size: 12px; font-weight: 700; letter-spacing: 0.3px;
          color: var(--pf-on-accent); background: var(--pf-accent);
          border: 1px solid var(--pf-accent); transition: background .22s;
        }
        .rec-verify-cta:hover { background: var(--pf-accent-2); color: var(--pf-on-accent); }

        .rec-verdict {
          background: rgba(var(--pf-ink-rgb), 0.045);
          border: 1px solid var(--pf-border);
          border-left: 2px solid var(--pf-ink);
          border-radius: 0 8px 8px 0;
          padding: 24px 28px;
          margin-bottom: 24px;
        }
        .rec-verdict-lead {
          font-size: 15.5px;
          line-height: 1.75;
          color: var(--pf-ink);
          font-weight: 600;
          margin: 0 0 14px;
        }
        .rec-verdict-body {
          font-size: 15px;
          line-height: 1.85;
          color: var(--pf-ink-2);
          margin: 0 0 12px;
        }
        .rec-verdict-body:last-child { margin-bottom: 0; }
        .rec-verdict-body strong { color: var(--pf-ink); font-weight: 600; }

        .rec-origin {
          background: var(--pf-surface);
          border: 1px solid var(--pf-border);
          border-radius: 10px;
          padding: 30px 32px;
          margin-bottom: 24px;
        }
        .rec-origin-tag {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--pf-ink-3);
          margin-bottom: 14px;
        }
        .rec-origin-body {
          font-size: 15px;
          line-height: 1.85;
          color: var(--pf-ink-2);
          margin: 0 0 14px;
        }
        .rec-origin-body:last-child { margin-bottom: 0; }
        .rec-origin-body strong { color: var(--pf-ink); font-weight: 600; }

        .rec-qa {
          border: 1px solid var(--pf-border);
          border-radius: 8px;
          overflow: hidden;
        }
        .rec-qa-header {
          padding: 10px 22px;
          background: rgba(var(--pf-ink-rgb), 0.02);
          border-bottom: 1px solid var(--pf-border);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--pf-ink-3);
        }
        .rec-qa-item {
          padding: 20px 22px;
          border-bottom: 1px solid rgba(var(--pf-ink-rgb), 0.04);
        }
        .rec-qa-item:last-child { border-bottom: none; }
        .rec-qa-q {
          font-size: 14px;
          font-weight: 700;
          color: var(--pf-ink);
          margin: 0 0 8px;
        }
        .rec-qa-a {
          font-size: 15px;
          line-height: 1.8;
          color: var(--pf-ink-2);
          margin: 0;
        }
        .rec-qa-a strong { color: var(--pf-ink); font-weight: 600; }

        /* ── Live diary. The section's newest layer: what is actually in the
             calendar this week, sitting above the three-month record. ───── */
        .rec-week {
          border: 1px solid var(--pf-border-2);
          border-top: 3px solid var(--pf-accent);
          border-radius: 10px;
          overflow: hidden;
          background: var(--pf-surface);
          box-shadow: var(--pf-shadow-lg);
          margin-bottom: 26px;
        }
        /* Banner head. The loudest block in the section, but the weight comes
           from the accent rule above it, the type scale and the lift — not from
           inverting the surface. The page stays one light family throughout. */
        .rec-week-banner {
          background: var(--pf-surface-2);
          border-bottom: 1px solid var(--pf-border);
          padding: 27px 30px 25px;
        }
        .rec-week-top {
          display: flex; align-items: center; justify-content: space-between;
          gap: 14px; flex-wrap: wrap; margin-bottom: 17px;
        }
        .rec-week-badge {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 10.5px; font-weight: 800; letter-spacing: 1.8px;
          text-transform: uppercase;
          color: var(--pf-pos);
          background: rgba(var(--pf-pos-rgb), 0.09);
          border: 1px solid rgba(var(--pf-pos-rgb), 0.32);
          border-radius: 999px; padding: 6px 14px;
        }
        .rec-week-badge .rec-date-dot { background: var(--pf-pos); }
        .rec-week-stamp {
          font-size: 10.5px; font-weight: 700; letter-spacing: 1.5px;
          text-transform: uppercase; color: var(--pf-ink-4);
        }
        .rec-week-t {
          font-size: 25px; font-weight: 800; letter-spacing: -0.5px;
          line-height: 1.25; color: var(--pf-ink); margin: 0 0 13px;
        }
        .rec-week-l {
          font-size: 14px; line-height: 1.75; max-width: 90ch;
          color: var(--pf-ink-2); margin: 0 0 22px;
        }
        .rec-week-l strong { color: var(--pf-ink); font-weight: 600; }

        /* Logo wall. Marks sit on light chips rather than on the band itself,
           so a dark wordmark and a light one can share a row. */
        .rec-week-wall {
          display: flex; flex-wrap: wrap; align-items: stretch; gap: 10px;
          padding-top: 21px;
          border-top: 1px solid var(--pf-border);
        }
        .rec-week-mark {
          display: inline-flex; align-items: center; justify-content: center;
          min-height: 54px; padding: 12px 20px;
          background: var(--pf-surface);
          border: 1px solid var(--pf-border);
          border-radius: 8px;
        }
        /* Explicit height, not auto: these marks carry a viewBox with no
           intrinsic width/height, so auto resolves to zero. */
        /* Monochrome wall: one brand colour shouting next to four black marks
           reads as an ad, not a record. Colour returns on hover. */
        .rec-week-mark img {
          display: block; height: 26px; width: auto;
          max-width: 152px; object-fit: contain;
          filter: grayscale(1) contrast(1.05);
          opacity: 0.82;
          transition: filter 0.25s, opacity 0.25s;
        }
        .rec-week-mark:hover img { filter: none; opacity: 1; }
        /* EF's orange desaturates to a mid grey, which reads lighter than the
           black marks beside it — pulled down to match their weight. */
        .rec-week-mark.is-bright img { filter: grayscale(1) brightness(0.4) contrast(1.05); }
        /* EF's lockup is ~14:1 — sized by width so it reads at the same
           optical weight as the squarer marks beside it. */
        .rec-week-mark.is-wide img { height: 13px; max-width: 184px; }
        .rec-week-mark.is-type {
          font-size: 15.5px; font-weight: 800; letter-spacing: -0.2px;
          color: var(--pf-ink);
        }

        .rec-week-row {
          display: grid;
          grid-template-columns: 126px minmax(0, 1fr) auto;
          gap: 18px; align-items: baseline;
          padding: 17px 26px;
          border-bottom: 1px solid rgba(var(--pf-ink-rgb), 0.055);
        }
        .rec-week-row:last-of-type { border-bottom: none; }
        .rec-week-when { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
        .rec-week-d {
          font-size: 11.5px; font-weight: 800; letter-spacing: 1.1px;
          text-transform: uppercase; color: var(--pf-ink);
        }
        .rec-week-h {
          font-size: 11px; font-weight: 600; letter-spacing: 0.4px; color: var(--pf-ink-4);
        }
        .rec-week-body { display: block; min-width: 0; }
        .rec-week-who {
          display: block;
          font-size: 14.5px; font-weight: 700; color: var(--pf-ink);
          line-height: 1.35; margin-bottom: 5px;
        }
        .rec-week-what { display: block; font-size: 13px; line-height: 1.7; color: var(--pf-ink-2); }
        .rec-week-what strong { color: var(--pf-ink); font-weight: 600; }
        .rec-week-pill {
          display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0;
          font-size: 9.5px; font-weight: 800; letter-spacing: 1.2px;
          text-transform: uppercase; white-space: nowrap;
          border-radius: 999px; padding: 5px 11px;
          color: var(--pf-ink-2); background: var(--pf-surface-2);
          border: 1px solid var(--pf-border);
        }
        .rec-week-pill.is-now {
          color: var(--pf-pos);
          background: rgba(var(--pf-pos-rgb), 0.08);
          border-color: rgba(var(--pf-pos-rgb), 0.32);
        }
        .rec-week-foot {
          padding: 13px 26px;
          border-top: 1px solid var(--pf-border);
          background: rgba(var(--pf-ink-rgb), 0.025);
          font-size: 11px; font-weight: 600; letter-spacing: 0.4px;
          color: var(--pf-ink-4);
        }
        @media (max-width: 700px) {
          /* A 190px mark plus the date pill overruns a 390px card, so the
             chips step down rather than pushing the row wide. */
          .rec-logo-row { flex-wrap: wrap; gap: 10px; }
          .rec-logo-chip { min-height: 46px; padding: 10px 14px; }
          .rec-logo-chip img { height: 24px; max-width: 132px; }
          .rec-status-logo { min-height: 44px; padding: 9px 13px; }
          .rec-status-logo img { height: 22px; max-width: 124px; }

          .rec-week-banner { padding: 22px 18px 20px; }
          .rec-week-t { font-size: 21px; }
          .rec-week-mark { min-height: 46px; padding: 10px 15px; }
          .rec-week-mark img { height: 21px; max-width: 118px; }
          .rec-week-mark.is-wide img { height: 11px; max-width: 152px; }
          .rec-week-mark.is-type { font-size: 13.5px; }
          .rec-week-row {
            grid-template-columns: minmax(0, 1fr) auto;
            gap: 9px 14px; padding: 16px 18px;
          }
          /* Date and status share the top line; the entry sits under both,
             so the title never has to wrap around the pill. */
          .rec-week-when {
            grid-column: 1; grid-row: 1;
            flex-direction: row; align-items: baseline; gap: 9px;
          }
          .rec-week-pill { grid-column: 2; grid-row: 1; justify-self: end; }
          .rec-week-body { grid-column: 1 / -1; grid-row: 2; }
          .rec-week-foot { padding: 12px 18px; }
        }
      `}</style>

      <div>

        {/* ── The diary. Runs above the three-month record because it is the
             more current layer: these are live, dated, and named. ──────── */}
        <div className="rec-label">Latest</div>
        <div className="rec-week">
          <div className="rec-week-banner">
            <div className="rec-week-top">
              <span className="rec-week-badge">
                <span className="rec-date-dot" aria-hidden="true" />
                Presented
              </span>
              <span className="rec-week-stamp">29 Oct 2026</span>
            </div>

            <h3 className="rec-week-t">
              Poster presented at DeepMath 2026.
            </h3>
            <div className="rec-week-cols">
            <div className="rec-week-copy">
            <p className="rec-week-l">
              <strong>DeepMath</strong> is the Conference on the Mathematical Theory of Deep Neural Networks,
              hosted this year by <strong>The Ohio State University</strong> in Columbus on 29&ndash;30 October. It
              reviews submissions <strong>double-blind</strong>. Raadh&apos;s sole-authored paper,{' '}
              <em>&ldquo;Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training
              Dynamics&rdquo;</em>, was one of 41 accepted papers and was shown at the poster session on 29 October.
              Invited speakers came from Michigan, Stanford, Penn, Georgia Tech, the University of Washington and Brown.
            </p>
            <p className="rec-week-l">
              Prof. Zhihui Zhu of The Ohio State University printed and displayed the poster. Four days later Raadh
              gave an <strong>invited talk at Cohere Labs</strong> on the same work.
            </p>
            </div>

            <div className="rec-week-wall">
              <span className="rec-week-mark is-type">DeepMath 2026</span>
              <span className="rec-week-mark is-type">The Ohio State University</span>
              <span className="rec-week-mark is-wide is-bright">
                <img src="/assets/images/logos/cohere.svg" alt="Cohere Labs" width="118" height="20" loading="lazy" decoding="async" />
              </span>
              <span className="rec-week-mark is-type">NeurIPS 2026</span>
            </div>
            </div>
          </div>

          {[
            {
              d: '14\u201318 Dec',
              h: 'Online',
              who: 'Iliad Intensive \u00b7 online pilot',
              what: <><strong>Invited to the online pilot</strong> of Iliad&apos;s intensive in the mathematics of AI alignment, run with Lens Academy.</>,
              pill: 'Attending',
              now: true,
            },
            {
              d: 'Dec',
              h: 'Grants',
              who: 'Foresight Institute \u00b7 AI for Science & Safety grants',
              what: <><strong>Joined as Technical Grant Advisor</strong>, reviewing proposals for its AI for Science &amp; Safety grants.</>,
              pill: 'Joined',
              now: true,
            },
            {
              d: 'Dec',
              h: 'AAAI-27',
              who: '2nd MATH4AI Workshop \u00b7 AAAI-27',
              what: <><strong>Reviewer</strong> for &ldquo;Foretelling the Future of AI through Mathematical Foundations&rdquo;, Montr&eacute;al, 22 February 2027.</>,
              pill: 'Reviewer',
              now: true,
            },
            {
              d: '4 Dec',
              h: 'Online',
              who: 'Deep Learning: Classics and Trends \u00b7 ML Collective',
              what: <><strong>Invited talk</strong>: dead channels in published models, what you can prove and what you can only measure. Hosted by Rosanne Liu and Jason Yosinski.</>,
              pill: 'Presented',
              now: false,
            },
            {
              d: 'Nov',
              h: 'San Francisco',
              who: 'The Residency',
              what: <><strong>Final round</strong> of a three-month residency for deep-tech founders and researchers.</>,
              pill: 'Final round',
              now: false,
            },
            {
              d: '22 Nov',
              h: 'Side project',
              who: 'Lunar fire safety',
              what: <><strong>A fire-safety problem in NASA&apos;s plans for the Moon</strong>: the exact rule for carrying fire tests into the 34%-oxygen lunar habitat atmosphere, with predictions registered before the first fire experiment on the Moon. <a href="/lunar-fire-safety">The side project</a>.</>,
              pill: 'Published',
              now: false,
            },
            {
              d: '20 Nov',
              h: 'Paper',
              who: 'Follow-up to the DeepMath paper \u00b7 under review',
              what: <><strong>Dead BatchNorm&ndash;ReLU Units Need Resets</strong>: which resets revive a dead unit, and when repeated resets stay stable.</>,
              pill: 'Published',
              now: false,
            },
            {
              d: '19 Nov',
              h: 'IEEE',
              who: 'IEEE Transactions on Neural Networks and Learning Systems',
              what: <><strong>Recruited as a reviewer at 18</strong> by Associate Editor Prof. Jindong Wang of William &amp; Mary.</>,
              pill: 'Reviewer',
              now: false,
            },
            {
              d: '2 Nov',
              h: 'Online',
              who: 'Cohere Labs \u00b7 Invited talk',
              what: <><strong>When the Update Is Not a Gradient</strong>: input-to-state stability of self-repairing neural network training.</>,
              pill: 'Presented',
              now: false,
            },
            {
              d: '29 Oct',
              h: 'Columbus, Ohio',
              who: 'DeepMath 2026 \u00b7 Mathematical Theory of Deep Neural Networks',
              what: <><strong>Poster session.</strong> Accepted after double-blind review on 30 September; one of 41 accepted papers. <a href="/deepmath">Poster and paper</a>.</>,
              pill: 'Presented',
              now: false,
            },
          ].map((r) => (
            <div className="rec-week-row" key={r.who}>
              <span className="rec-week-when">
                <span className="rec-week-d">{r.d}</span>
                <span className="rec-week-h">{r.h}</span>
              </span>
              <span className="rec-week-body">
                <span className="rec-week-who">{r.who}</span>
                <span className="rec-week-what">{r.what}</span>
              </span>
              <span className={`rec-week-pill${r.now ? ' is-now' : ''}`}>
                {r.now ? <span className="rec-date-dot" aria-hidden="true" /> : null}
                {r.pill}
              </span>
            </div>
          ))}

          <div className="rec-week-foot">
            Status as of December 2026
          </div>
        </div>

        <div className="rec-label">2026, month by month</div>
        <div className="rec-run">
          {[
            { m: 'Jul', y: '2026', who: 'Cosmos Institute', what: 'Highest-ranked application in its cycle', state: 'done' },
            { m: 'Aug', y: '2026', who: 'Entrepreneur First', what: 'First-round interview, London', state: 'done' },
            { m: 'Sep', y: '2026', who: 'DeepMath · NeurIPS workshop · IARCO · Cohere Labs', what: 'Paper accepted, reviewer role, IARCO finalist, Cohere Labs community.', state: 'done' },
            { m: 'Oct', y: '2026', who: 'DeepMath 2026 · ormas-monitor', what: 'Poster presented at Ohio State; monitor released on PyPI', state: 'done' },
            { m: 'Nov', y: '2026', who: 'Cohere Labs · IEEE TNNLS · two papers · The Residency', what: 'Invited talk; recruited as an IEEE TNNLS reviewer; the resets paper and the lunar fire-safety project; final round of The Residency', state: 'done' },
            { m: 'Dec', y: '2026', who: 'DLCT · Foresight · AAAI-27 · Iliad · Tetr', what: 'Invited talk at DLCT; joined Foresight Institute as Technical Grant Advisor; AAAI-27 MATH4AI reviewer; Iliad Intensive pilot; Tetr College of Business offer with a USD 100,000 scholarship; ormas-monitor passes 1,700 downloads', state: 'live' },
          ].map((r) => (
            <div className={`rec-run-cell is-${r.state}`} key={r.m}>
              <div className="rec-run-m">
                {r.state === 'live' ? <span className="rec-date-dot" aria-hidden="true" /> : null}
                {r.m} <span>{r.y}</span>
              </div>
              <div className="rec-run-who">{r.who}</div>
              <div className="rec-run-what">{r.what}</div>
            </div>
          ))}
        </div>

        <div className="rec-label">The selections</div>
        <div className="rec-grid">
          {/* Foresight Institute — technical grant advisor */}
          <div className="rec-card">
            <div className="rec-logo-row">
              <div className="rec-logo-chip on-white">
                <span className="rec-logo-text">Foresight Institute</span>
              </div>
              <span className="rec-date">Dec 2026</span>
            </div>
            <div className="rec-tag">Foresight Institute &middot; Joined December 2026</div>
            <h3 className="rec-name">Technical Grant Advisor, Foresight Institute</h3>
            <p className="rec-body">
              In December 2026 Raadh joined <strong>Foresight Institute</strong> as a Technical Grant Advisor for its{' '}
              <a href="https://foresight.org/grants/grants-ai-for-science-safety/" target="_blank" rel="noreferrer">
                AI for Science &amp; Safety grants
              </a>
              , which fund open AI-for-science and AI safety projects. He reviews the proposals in his area for each
              request for proposals. Founded in 1986, Foresight is the research organization behind the{' '}
              <strong>Feynman Prize in Nanotechnology</strong>.
            </p>
            <div className="rec-stats">
              <div className="rec-stat">
                <span className="rec-stat-val">Dec 2026</span>
                <span className="rec-stat-lbl">Joined</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">1986</span>
                <span className="rec-stat-lbl">Foresight founded</span>
              </div>
            </div>
          </div>
          {/* NeurIPS — AI4GOOD workshop reviewer */}
          <div className="rec-card">
            <div className="rec-logo-row">
              <div className="rec-logo-chip on-white">
                <img src="/assets/images/logos/neurips.svg" alt="NeurIPS" width="60" height="27" loading="lazy" decoding="async" />
              </div>
              <span className="rec-date">2026</span>
            </div>
            <div className="rec-tag">NeurIPS 2026 · Workshop · Reviewer</div>
            <h3 className="rec-name">Reviewer, NeurIPS 2026 Workshop on Trustworthy AI for Good</h3>
            <p className="rec-body">
              Raadh reviewed submissions for <strong>Trustworthy AI for Good</strong>, a NeurIPS 2026 workshop held at
              the Palais des Congrès de Paris on 12 December, on mechanistic interpretability, attribution, model
              auditing and post-deployment monitoring. The workshop lists him on its{' '}
              <a href="https://trustworthy-ai-for-good.github.io/#reviewers" target="_blank" rel="noreferrer">public reviewer list</a>.
            </p>
            <div className="rec-stats">
              <div className="rec-stat">
                <span className="rec-stat-val">NeurIPS</span>
                <span className="rec-stat-lbl">2026 workshop</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">Paris</span>
                <span className="rec-stat-lbl">Palais des Congrès</span>
              </div>
            </div>
          </div>

          {/* IEEE TNNLS — reviewer */}
          <div className="rec-card">
            <div className="rec-logo-row">
              <div className="rec-logo-chip on-white">
                <span className="rec-logo-text">IEEE TNNLS</span>
              </div>
              <span className="rec-date">Nov 2026</span>
            </div>
            <div className="rec-tag">IEEE &middot; Journal &middot; Reviewer</div>
            <h3 className="rec-name">Reviewer, IEEE Transactions on Neural Networks and Learning Systems</h3>
            <p className="rec-body">
              At 18, before starting university and with no institutional affiliation, Raadh was recruited as a reviewer
              for <strong>IEEE Transactions on Neural Networks and Learning Systems</strong> by Associate Editor{' '}
              <strong>Prof. Jindong Wang</strong> of William &amp; Mary. He is reviewing a manuscript for the journal and
              has been added to its reviewer database. Manuscripts under review are confidential, so the paper is not named.
            </p>
            <div className="rec-stats">
              <div className="rec-stat">
                <span className="rec-stat-val">18</span>
                <span className="rec-stat-lbl">Age when recruited</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">TNNLS</span>
                <span className="rec-stat-lbl">Reviewer database</span>
              </div>
            </div>
          </div>

          {/* AAAI-27 — MATH4AI workshop reviewer */}
          <div className="rec-card">
            <div className="rec-logo-row">
              <div className="rec-logo-chip on-white">
                <span className="rec-logo-text">AAAI-27</span>
              </div>
              <span className="rec-date">Dec 2026</span>
            </div>
            <div className="rec-tag">AAAI-27 &middot; Workshop &middot; Reviewer</div>
            <h3 className="rec-name">Reviewer, 2nd MATH4AI Workshop at AAAI-27</h3>
            <p className="rec-body">
              Raadh is a reviewer for{' '}
              <a href="https://sites.google.com/view/math4aiworkshop2027" target="_blank" rel="noreferrer">
                &ldquo;Foretelling the Future of AI through Mathematical Foundations&rdquo;
              </a>
              , the second MATH4AI workshop, at AAAI-27 in Montr&eacute;al on 22 February 2027. It is organised by{' '}
              <strong>Gitta Kutyniok</strong> (LMU Munich), Michael K. Ng (Hong Kong Baptist University), Simon See
              (NVIDIA) and John Sous (Yale).
            </p>
            <div className="rec-stats">
              <div className="rec-stat">
                <span className="rec-stat-val">AAAI</span>
                <span className="rec-stat-lbl">2027 workshop</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">3rd</span>
                <span className="rec-stat-lbl">Reviewer role</span>
              </div>
            </div>
          </div>


        </div>

        {/* Tetr College of Business — admission offer with scholarship */}
        <div className="rec-grid is-solo">
          <div className="rec-card">
            <div className="rec-logo-row">
              <div className="rec-logo-chip on-white">
                <span className="rec-logo-text">Tetr College</span>
              </div>
              <span className="rec-date">17 Dec 2026</span>
            </div>
            <div className="rec-tag">Tetr College of Business &middot; Scholarship &middot; Offer</div>
            <h3 className="rec-name">Entrepreneur &amp; Innovation Scholarship, USD 100,000</h3>
            <p className="rec-body">
              On 17 December 2026 <strong>Tetr College of Business</strong> offered Raadh conditional admission to its{' '}
              <strong>Bachelor of Science in Artificial Intelligence</strong> (Class of 2031), with the Entrepreneur
              &amp; Innovation Scholarship, valued at <strong>USD 100,000</strong> over the four-year programme.
            </p>
            <div className="rec-stats">
              <div className="rec-stat">
                <span className="rec-stat-val">$100,000</span>
                <span className="rec-stat-lbl">Scholarship</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">BSc AI</span>
                <span className="rec-stat-lbl">Class of 2031</span>
              </div>
            </div>
          </div>
        </div>

        {/* An independent ranking and an alignment intensive. */}
        <div className="rec-grid">
          {/* Cosmos Institute */}
          <div className="rec-card">
            <div className="rec-logo-row">
              <div className="rec-logo-chip on-white">
                <img src="/assets/images/logos/cosmos-institute.svg" alt="Cosmos Institute" width="174" height="43" loading="lazy" decoding="async" />
              </div>
              <span className="rec-date">Jul 2026</span>
            </div>
            <div className="rec-tag">Cosmos Institute · Review Cycle</div>
            <h3 className="rec-name">Highest-Ranked Application, Cosmos Institute</h3>
            <p className="rec-body">
              The ORMAS application was the highest-ranked in its Cosmos Institute review cycle, and Raadh was
              invited to the technical track.
            </p>
            <div className="rec-stats">
              <div className="rec-stat">
                <span className="rec-stat-val">Highest</span>
                <span className="rec-stat-lbl">Rank in the cycle</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">Invited</span>
                <span className="rec-stat-lbl">Technical track</span>
              </div>
            </div>
          </div>


          {/* Iliad — online pilot of the Iliad Intensive */}
          <div className="rec-card">
            <div className="rec-logo-row">
              <div className="rec-logo-chip on-white">
                <span className="rec-logo-text">Iliad</span>
              </div>
              <span className="rec-date">14&ndash;18 Dec 2026</span>
            </div>
            <div className="rec-tag">Iliad &middot; Lens Academy &middot; Online pilot</div>
            <h3 className="rec-name">Online Pilot, Iliad Intensive</h3>
            <p className="rec-body">
              Iliad runs month-long intensives in the mathematics of AI alignment and selects for technical depth in
              mathematics, theoretical physics and theoretical computer science. It invited Raadh to the online pilot of
              the Iliad Intensive, run with <strong>Lens Academy</strong>.
            </p>
            <div className="rec-stats">
              <div className="rec-stat">
                <span className="rec-stat-val">5 days</span>
                <span className="rec-stat-lbl">14&ndash;18 December</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">Online</span>
                <span className="rec-stat-lbl">Pilot cohort</span>
              </div>
            </div>
          </div>

        </div>

        {/* Two programme outcomes: an accelerator offer and a residency final round. */}
        <div className="rec-grid">

          {/* Freshmango — accepted, equity-free, unsigned by choice */}
          <div className="rec-card">
            <div className="rec-logo-row">
              <div className="rec-logo-chip on-white">
                <img src="/assets/images/logos/freshmango.png" alt="Freshmango" width="1198" height="189" loading="lazy" decoding="async" />
              </div>
              <span className="rec-date">Sep 2026</span>
            </div>
            <div className="rec-tag">Freshmango &middot; Accelerator &middot; Offer</div>
            <h3 className="rec-name">Offered a Place in the Freshmango Accelerator</h3>
            {/* Investment content: the programme terms show only when SHOW_INVESTMENT is true (data.ts). */}
            {SHOW_INVESTMENT ? (
            <p className="rec-body">
              On 22 September Freshmango offered OXIEDO a place in its equity-free programme, with access to a{' '}
              <strong>5,000-founder network</strong>, <strong>$4M in AI credits</strong> and introductions across{' '}
              <strong>160 venture funds</strong>.
            </p>
            ) : (
            <p className="rec-body">
              On 22 September Freshmango offered OXIEDO a place in its accelerator.
            </p>
            )}
            {SHOW_INVESTMENT && (
            <div className="rec-stats">
              <div className="rec-stat">
                <span className="rec-stat-val">0%</span>
                <span className="rec-stat-lbl">Equity taken</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">$4M</span>
                <span className="rec-stat-lbl">In AI credits</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">160</span>
                <span className="rec-stat-lbl">Venture funds</span>
              </div>
            </div>
            )}
          </div>

          {/* The Residency — final round */}
          <div className="rec-card">
            <div className="rec-logo-row">
              <div className="rec-logo-chip on-white">
                <span className="rec-week-mark is-type">The Residency</span>
              </div>
              <span className="rec-date">Nov 2026</span>
            </div>
            <div className="rec-tag">The Residency &middot; San Francisco &middot; Final round</div>
            <h3 className="rec-name">Final Round, The Residency</h3>
            <p className="rec-body">
              The Residency, a three-month residency in San Francisco for deep-tech founders and researchers, took
              Raadh through its <strong>final round</strong> in November 2026.
            </p>
            <div className="rec-stats">
              <div className="rec-stat">
                <span className="rec-stat-val">3 months</span>
                <span className="rec-stat-lbl">Residency</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">SF</span>
                <span className="rec-stat-lbl">Location</span>
              </div>
            </div>
          </div>

        </div>

        {/* September, continued: a research competition final and a research
            community. Both decided, so both sit in the record. */}
        <div className="rec-grid">

          {/* IARCO 2026 — advanced to the final stage */}
          <div className="rec-card">
            <div className="rec-logo-row">
              <div className="rec-logo-chip on-ink">
                <img src="/assets/images/logos/iarco-424.webp" alt="IARCO — International Academic Research Competition" width="424" height="123" loading="lazy" decoding="async" />
              </div>
              <span className="rec-date">Sep 2026</span>
            </div>
            <div className="rec-tag">IARCO 2026 &middot; International Academic Research Competition &middot; Finalist &middot; Presented online</div>
            <h3 className="rec-name">Finalist, IARCO 2026: Ranked 24th of 145</h3>
            <p className="rec-body">
              The International Academic Research Competition drew <strong>about 500 participants from 60
              countries</strong>. Raadh&apos;s research proposal,{' '}
              <em>&ldquo;Can a Machine&apos;s Own Failure Record Be Read? Evaluating the Human Usability and Reliability
              of Automatically Generated Neural Network Incident Logs&rdquo;</em>, reached the final and ranked{' '}
              <strong>24th of 145 in the Junior division</strong> on IARCO&apos;s{' '}
              <a href="https://iarco.org/2026-winners" target="_blank" rel="noreferrer">published results</a>.
            </p>
            <div className="rec-stats">
              <div className="rec-stat">
                <span className="rec-stat-val">24 / 145</span>
                <span className="rec-stat-lbl">Junior division</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">~500</span>
                <span className="rec-stat-lbl">Participants</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">60</span>
                <span className="rec-stat-lbl">Countries</span>
              </div>
            </div>
          </div>

          {/* Cohere Labs — invited talk and research community */}
          <div className="rec-card">
            <div className="rec-logo-row">
              <div className="rec-logo-chip on-white">
                <img src="/assets/images/logos/cohere.svg" alt="Cohere Labs" width="118" height="20" loading="lazy" decoding="async" />
              </div>
              <span className="rec-date">Nov 2026</span>
            </div>
            <div className="rec-tag">Cohere Labs &middot; Online &middot; Invited talk</div>
            <h3 className="rec-name">Invited Talk, Cohere Labs</h3>
            <p className="rec-body">
              Cohere Labs is the research lab of <strong>Cohere</strong> in Toronto. In September it invited Raadh into
              its research community, describing the development of ORMAS across 383 controlled experiments as showing{' '}
              <strong>&ldquo;remarkable initiative in ML safety and auditability.&rdquo;</strong> On 2 November he gave
              an invited talk there,{' '}
              <em>&ldquo;When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network
              Training.&rdquo;</em>
            </p>
            <div className="rec-stats">
              <div className="rec-stat">
                <span className="rec-stat-val">Invited</span>
                <span className="rec-stat-lbl">Talk, 2 Nov 2026</span>
              </div>
              <div className="rec-stat">
                <span className="rec-stat-val">Member</span>
                <span className="rec-stat-lbl">Research community</span>
              </div>
            </div>
          </div>

        </div>

        <div className="rec-label">Entrepreneur First · London to San Francisco</div>
        <div className="rec-grid is-pair rec-ef-pair">
        {/* Entrepreneur First — deliberately secondary: a screen, not a read */}
        <div className="rec-card rec-secondary">
          <div className="rec-logo-row">
            <div className="rec-logo-chip on-dark">
              <img src="/assets/images/logos/entrepreneur-first.svg" alt="Entrepreneur First" width="300" height="21" loading="lazy" decoding="async" />
            </div>
            <span className="rec-date">Aug 2026</span>
          </div>
          <div className="rec-tag">Entrepreneur First · London · First Screen</div>
          <h3 className="rec-name">Entrepreneur First: First-Round Interview, London</h3>

          <div className="rec-clock">
            <div className="rec-clock-step">
              <span className="rec-clock-k">Application</span>
              <span className="rec-clock-v">Submitted cold</span>
            </div>
            <div className="rec-clock-gap">
              <span className="rec-clock-line" />
              <span className="rec-clock-num">Gate 1</span>
              <span className="rec-clock-line" />
            </div>
            <div className="rec-clock-step is-end">
              <span className="rec-clock-k">Response</span>
              <span className="rec-clock-v">First-round call booked</span>
            </div>
          </div>

          <p className="rec-body">
            An application to Entrepreneur First, one of Europe&apos;s most selective founder programmes, led
            EF&apos;s talent team to invite Raadh to a first-round interview.
          </p>
          <p className="rec-body">
            EF&apos;s first screen assesses how a founder thinks rather than the idea itself. The conversation
            covered why interpretability is an architecture problem rather than a tooling one, and where ORMAS
            goes next.
          </p>
          <p className="rec-body">
            It led to The Bridge.
          </p>
          <div className="rec-stats">
            <div className="rec-stat">
              <span className="rec-stat-val">Cold</span>
              <span className="rec-stat-lbl">Unsolicited application</span>
            </div>
            <div className="rec-stat">
              <span className="rec-stat-val">15 min</span>
              <span className="rec-stat-lbl">First-round interview</span>
            </div>
          </div>
        </div>
        {/* ── Quiet current-status line. Deliberately understated: the people
             running this process may read this page. ────────────────────── */}
        <div className="rec-status">
          <div className="rec-status-head">
            <span className="rec-status-logo">
              <img src="/assets/images/logos/the-bridge.png" alt="The Bridge" width="358" height="79" loading="lazy" decoding="async" />
            </span>
            <span className="rec-status-meta">
              <span className="rec-status-k">Entrepreneur First</span>
              <span className="rec-status-t">The Bridge — San Francisco</span>
            </span>
            <span className="rec-date">
              Aug–Sep 2026 · Finalist
            </span>
          </div>

          <p className="rec-status-v">
            The Bridge is Entrepreneur First&apos;s <strong>eight-week residency in San Francisco</strong> for
            technical founders who have already built something.
          </p>
          <p className="rec-status-v">
            Raadh <strong>completed two interview rounds</strong> and was a <strong>finalist</strong>.
          </p>

          <span className="rec-stages">
            <span className="rec-stage is-done"><span className="rec-stage-dot" />Interview 1</span>
            <span className="rec-stage is-done"><span className="rec-stage-dot" />Interview 2</span>
            <span className="rec-stage is-done"><span className="rec-stage-dot" />Finalist</span>
          </span>
        </div>
        </div>

        <div className="rec-label">What it adds up to</div>
        {/* ── What this actually adds up to ──────────────────────────── */}
        <div className="rec-verdict">
          <p className="rec-verdict-lead">
            What the 2026 record establishes.
          </p>
          <p className="rec-verdict-body">
            <strong>Peer review.</strong> DeepMath 2026 accepted the ORMAS stability result after double-blind
            review, and the poster was shown at The Ohio State University.
          </p>
          <p className="rec-verdict-body">
            <strong>Standing in the field.</strong> Foresight Institute brought him on as a Technical Grant Advisor
            for its AI safety and science grants. Raadh reviewed for a NeurIPS 2026 workshop on interpretability and model
            auditing, the area his own research addresses, and is reviewing for the AAAI-27 workshop on the
            mathematical foundations of AI. He gave invited talks at Cohere Labs and at ML Collective&apos;s Deep
            Learning: Classics and Trends.
          </p>
          <p className="rec-verdict-body">
            <strong>Independent assessment.</strong> His application was the highest-ranked in its Cosmos Institute review cycle, and
            IARCO ranked his proposal 24th of 145.
          </p>
        </div>

        {/* ── Every claim above has a route to check it ─────────────── */}
        <div className="rec-verify">
          <span className="rec-verify-body">
            <span className="rec-verify-k">Made to be checked</span>
            <span className="rec-verify-t">
              Each item above has a named source and a date: the Cosmos correspondence, the NeurIPS reviewer assignment, the
              EF stage records, the Companies House filings. Documentation is available on request, and every claim is listed with its source on the <a href="/evidence">Evidence page</a>.
            </span>
          </span>
          <a
            className="rec-verify-cta"
            href="mailto:raadh@oxiedo.com?subject=Verifying%20a%20claim%20on%20raadh.me"
          >
            <Icon name="mail" size={14} />
            Request documentation
          </a>
        </div>

      </div>
    </CVSection>
  );
}
