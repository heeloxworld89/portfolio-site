import { useState } from 'react';
import Icon from '@/components/common/Icon';
import VerticalModal from '@/components/common/VerticalModal';
import CVSection from './CVSection';
import { SHOW_INVESTMENT } from '@/site/data';

/* Bump on every deck recompile so browsers refetch rather than serving cache. */
const DECK_VERSION = '2026-12-01b';

/**
 * OXIEDO, the company. One mission: less compute. One method: open the black
 * box of neural network training. ORMAS and OXIEDO are the same idea, the
 * method and the company that builds it. The detail lives on oxiedo.com.
 */

const position = [
  { k: 'Mission',  v: 'Less compute. A network that can be seen while it trains does not have to pay for the parts that are doing nothing.' },
  { k: 'Method',   v: 'Work toward opening the black box of training: ORMAS watches every layer as the network trains, finds the parts that are failing or dead, repairs them and logs each change with its cause.' },
  { k: 'Evidence', v: '383 ORMAS experiments, every one reproducible from seed; a stability paper accepted after double-blind review at DeepMath 2026; ormas-monitor, which found 18.6% of VGG-19-BN\u2019s compute going to channels that output zero.' },
  { k: 'Team',     v: 'Founder-led: Raadh invented ORMAS and wrote its 16,316-line PyTorch codebase.' + (SHOW_INVESTMENT ? ' The first use of funds is a research engineer.' : '') },
  { k: 'Entity',   v: 'Delaware C-corporation in formation; the ORMAS IP is held by the founder and will be assigned to it.' },
];

export default function CVBusiness() {
  const [deckOpen, setDeckOpen] = useState(false);

  return (
    <CVSection
      id="oxiedo"
      phase="now"
      eyebrow="OXIEDO · Founder & CEO"
      title="OXIEDO is working to open the black box of neural network training, so AI needs less compute."
      lead={
        <>
          ML teams train networks they cannot see inside. ORMAS shows them, while the model trains, which parts are
          learning, which are failing and which are dead weight, and repairs them as it goes. Training that can see
          itself wastes less compute. The same transparency also opens regulated data to training.
        </>
      }
      meta={[
        { k: 'Mission', v: 'Less compute' },
        { k: 'Method', v: 'Transparent training' },
        { k: 'Built on', v: 'ORMAS' },
        { k: 'ormas-monitor', v: '1,700+ downloads' },
      ]}
    >
      <style>{`
        .bz-label {
          display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 14px;
          font-size: 12px; font-weight: 800; letter-spacing: 1.6px; line-height: 1.5;
          text-transform: uppercase; color: var(--pf-ink-2);
          margin: 0 0 14px;
        }
        .bz-step {
          font-family: var(--rx-mono, ui-monospace, monospace); font-weight: 500;
          font-size: 11px; letter-spacing: .08em; color: #fff; background: var(--pf-accent); padding: 3px 8px;
        }
        .bz-gap { height: 48px; }

        .bz-thesis {
          background: var(--pf-surface); border: 1px solid var(--pf-border);
          border-top: 3px solid var(--pf-accent);
          padding: 26px 30px; margin-bottom: 48px;
        }
        .bz-thesis p { font-size: 17px; line-height: 1.7; color: var(--pf-ink-2); margin: 0; max-width: 72ch; }
        .bz-thesis strong { color: var(--pf-ink); font-weight: 700; }


        .bz-pos { display: grid; gap: 1px; background: var(--pf-border); border: 1px solid var(--pf-border); margin-bottom: 32px; }
        .bz-pos-row { display: grid; grid-template-columns: 160px 1fr; gap: 24px; background: var(--pf-surface); padding: 16px 22px; }
        .bz-pos-k {
          font-family: var(--rx-mono, ui-monospace, monospace); font-size: 11.5px; font-weight: 500;
          letter-spacing: .08em; text-transform: uppercase; color: var(--pf-accent); padding-top: 3px;
        }
        .bz-pos-v { font-size: 16px; line-height: 1.65; color: var(--pf-ink-2); max-width: 75ch; }
        @media (max-width: 640px) { .bz-pos-row { grid-template-columns: 1fr; gap: 6px; padding: 16px 18px; } }

        .bz-next { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 14px; }
        @media (max-width: 900px) { .bz-next { grid-template-columns: 1fr; } }

        .bz-deck {
          display: flex; flex-direction: column; align-items: flex-start; gap: 18px;
          background: linear-gradient(135deg, #082f39, #0b404d 55%, #155e5a);
          padding: 26px 28px;
        }
        .bz-deck-t { font-size: 16px; color: rgba(251, 251, 249, .86); line-height: 1.65; }
        .bz-deck-t strong { color: #fbfbf9; font-weight: 700; }
        .rx .bz-deck .bz-deck-b {
          display: inline-flex; width: auto; align-self: flex-start; align-items: center; gap: 10px; cursor: pointer; min-height: 46px;
          padding: 12px 22px; border: 1px solid #d8ee96; background: #d8ee96; color: #0b404d;
          font-size: 13px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase;
          transition: background .2s, color .2s;
        }
        .rx .bz-deck .bz-deck-b:hover { background: transparent; color: #d8ee96; }

        .rx a.bz-cta, .bz-cta {
          display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start;
          gap: 18px; text-decoration: none; color: var(--pf-ink);
          padding: 26px 28px; background: var(--pf-surface);
          border: 1px solid var(--pf-border); border-top: 3px solid var(--pf-accent);
          transition: border-color .2s, background .2s;
        }
        .rx a.bz-cta:hover { background: #fff; border-color: var(--pf-border-2); border-top-color: var(--pf-accent); color: var(--pf-ink); }
        .bz-cta-l { display: block; }
        .bz-cta-h { display: block; font-size: 18px; font-weight: 800; color: var(--pf-ink); margin: 0 0 6px; letter-spacing: -0.2px; }
        .bz-cta-p { display: block; font-size: 15px; line-height: 1.6; color: var(--pf-ink-2); }
        .bz-cta-b {
          display: inline-flex; align-items: center; gap: 9px; min-height: 46px;
          padding: 12px 20px; font-size: 13px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase;
          color: #fff; background: var(--pf-accent); border: 1px solid var(--pf-accent);
          transition: background .2s;
        }
        .bz-cta:hover .bz-cta-b { background: var(--rx-teal-2, #146273); }
      `}</style>

      {/* The company in one list; each point is set out below. */}
      <div className="sx-points">
        <ul className="sx-points-list">
          <li>
            <b>The problem:</b> a neural network is a black box while it trains. Nobody can see which parts are
            working, so compute is spent on parts that do nothing, and failed runs are rerun blind.
          </li>
          <li>
            <b>The method:</b> ORMAS is the first step. It measures every layer during training, repairs the
            parts that fail and records every change with its cause.
          </li>
          <li>
            <b>The mission:</b> less compute than ever before, by training only what is working.
          </li>
          <li>
            <b>Also:</b> a model that can account for what it learned can be trained on regulated data.
          </li>
        </ul>
      </div>

      <p className="bz-label"><span className="bz-step">Why</span>Compute is spent on what cannot be seen</p>
      <div className="bz-thesis">
        <p>
          A trained network can carry parts that output nothing at all. In torchvision&apos;s VGG-19-BN, 292
          channels output exactly zero on 10,000 test photos; removing them changed no answers and saved 18.6% of
          the operations. <strong>You cannot remove what you cannot see. OXIEDO makes training visible, so the
          compute goes only where the network is actually learning.</strong>
        </p>
      </div>

      <p className="bz-label"><span className="bz-step">Position</span>Where OXIEDO is now</p>
      <div className="bz-pos">
        {position.map((p) => (
          <div className="bz-pos-row" key={p.k}>
            <div className="bz-pos-k">{p.k}</div>
            <div className="bz-pos-v">{p.v}</div>
          </div>
        ))}
      </div>

      <div className="bz-next" style={SHOW_INVESTMENT ? undefined : { gridTemplateColumns: '1fr' }}>
        {SHOW_INVESTMENT && (
        <div className="bz-deck">
          <span className="bz-deck-t">
            <strong>Investors:</strong> the round, the six milestones and the full risk register are at
            oxiedo.com/invest. The investor deck (14 slides plus appendix, October 2026) opens here.
          </span>
          <button type="button" className="bz-deck-b" onClick={() => setDeckOpen(true)} aria-haspopup="dialog">
            <Icon name="fileText" size={15} />
            Read the deck
          </button>
        </div>
        )}

        <a className="bz-cta" href="https://oxiedo.com" target="_blank" rel="noreferrer">
          <span className="bz-cta-l">
            <span className="bz-cta-h">The company at oxiedo.com</span>
            <span className="bz-cta-p">
              What OXIEDO is building, and how to work with it, is published on the company site.
            </span>
          </span>
          <span className="bz-cta-b">
            oxiedo.com
            <Icon name="externalLink" size={15} />
          </span>
        </a>
      </div>

      {SHOW_INVESTMENT && (
      <VerticalModal
        open={deckOpen}
        onClose={() => setDeckOpen(false)}
        eyebrow="OXIEDO · Investor Deck"
        title="The deck, in the page"
      >
        <iframe
          src={`/assets/pdf/oxiedo_pitch_deck.pdf?v=${DECK_VERSION}#view=FitH`}
          title="OXIEDO investor pitch deck"
          style={{ width: '100%', height: '70vh', border: '1px solid var(--pf-border)', borderRadius: '8px', background: 'var(--pf-sunk)' }}
        />
        <p style={{ fontSize: '13px', color: 'var(--pf-ink-3)', marginTop: '14px', lineHeight: 1.7 }}>
          If the viewer does not load,{' '}
          <a href={`/assets/pdf/oxiedo_pitch_deck.pdf?v=${DECK_VERSION}`} target="_blank" rel="noreferrer" style={{ color: 'var(--pf-ink)', textDecoration: 'underline' }}>
            open the PDF directly
          </a>.
        </p>
      </VerticalModal>
      )}
    </CVSection>
  );
}
