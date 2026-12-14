import CVResearch from "@/components/common/cv/CVResearch";
import CVCherry from "@/components/common/cv/CVCherry";
import { Link } from "react-router-dom";
import SiteLayout from "../SiteLayout";
import KeyFacts from "../KeyFacts";
import { links } from "../data";
import { OnThisPage, useActiveSection, type TocItem } from "../OnThisPage";
import "../ux/research.css";

const ext = { target: "_blank", rel: "noreferrer" } as const;

/** "On this page": built from the section headings below; every id exists in the DOM at prerender. */
const TOC: TocItem[] = [
  { id: "research", label: "ORMAS overview" },
  { id: "research-results", label: "Results in detail" },
  { id: "research-why", label: "Why ORMAS was built" },
  { id: "research-compare", label: "Silent versus loud failure" },
  {
    id: "research-record",
    label: "Full technical record",
    children: [
      { id: "research-signals", label: "Three learning signals" },
      { id: "research-pathologies", label: "Seven failure modes" },
      { id: "research-glassbox", label: "GlassBox telemetry" },
      { id: "research-experiments", label: "383 experiments" },
      { id: "research-stress", label: "Stress tests" },
      { id: "research-zeroshot", label: "Zero-shot generalisation" },
      { id: "research-stability", label: "Stability result (ISS)" },
      { id: "research-ablations", label: "Ablations" },
      { id: "research-reproducibility", label: "Reproducibility" },
      { id: "research-roadmap", label: "Research roadmap" },
    ],
  },
  { id: "research-synthesis", label: "One decision, three results" },
  {
    id: "cherry",
    label: "Project Cherry",
    children: [
      { id: "cherry-design", label: "How it is designed to work" },
      { id: "cherry-differs", label: "How it differs" },
    ],
  },
  { id: "beyond-ml", label: "Side project: fire safety" },
];

export default function ResearchPage() {
  const active = useActiveSection(TOC);
  return (
    <SiteLayout>
      <section className="rx-page-head">
        <div className="rx-field is-hero" aria-hidden="true" />
        <div className="rx-wrap" style={{ position: "relative" }}>
          <h2 className="rx-label">Research · ORMAS</h2>
          <h1>ORMAS: the self-repairing neural network.</h1>
          <p className="uxr-head-lead">
            ORMAS, invented by Rokib Al Dhin Raadh, is a self-repairing neural network: it monitors each layer during
            training, repairs failing parts and logs every correction with its cause. It is the method behind OXIEDO,
            which is working to open the black box of neural network training, so AI needs less compute.
          </p>
          <p>
            ORMAS recovers to 80.3% accuracy after trained convolutional layers are zeroed mid-training, while standard
            training stays at chance (10.0%). Raadh developed it independently, on one RTX 3090. His stability analysis of
            self-repairing training was accepted after double-blind review at{" "}
            <Link to="/deepmath">DeepMath 2026</Link> (poster). This page covers the method, all 383 reproducible
            experiments, the input-to-state stability analysis and ablations, then Project Cherry, the next architecture, and a side project on fire safety.
          </p>
        </div>
      </section>
      <div className="rx-deep ux-research">
        <div className="rx-wrap">
          <KeyFacts
            id="research-key-results"
            title="Key results"
            items={[
              {
                k: "What it is",
                v: "ORMAS is a self-repairing neural network: it monitors each layer during training, repairs failing parts and logs every correction with its cause.",
              },
              {
                k: "Lesion test",
                v: "After two trained convolutional layers are zeroed at epoch 100, ORMAS recovers to 80.3% accuracy on CIFAR-10; standard training stays at 10.0% (chance) on all three seeds.",
              },
              {
                k: "Sequential learning",
                v: "Taught shape first and colour second, ORMAS keeps 94.6% on the first task, versus 47.3% for a standard ResNet-18.",
              },
              {
                k: "Scale",
                v: "Built alone over 383 controlled experiments on one RTX 3090, each reproducible from seed, without institutional affiliation or external funding.",
              },
              {
                k: "Stability (peer reviewed)",
                v: <>A local, practical input-to-state stability bound for self-repairing training, with a proof that bounded repairs alone cannot revive a dead channel; accepted after double-blind review at <Link to="/deepmath">DeepMath 2026</Link>.</>,
              },
              {
                k: "Resets preprint",
                v: <><a href={links.resets} {...ext}>&ldquo;Dead BatchNorm&ndash;ReLU Units Need Resets&rdquo;</a> (Zenodo, 20 Nov 2026, under review): a dead unit cannot be revived by gradient training or a filter-only redraw; the reset must write BatchNorm.</>,
              },
              {
                k: "Software",
                v: <>ormas-monitor, an open-source PyTorch training monitor built on the DeepMath result: more than 1,700 downloads on <a href={links.monitor} {...ext}>PyPI</a> in its first five weeks (<a href={links.monitorDownloads} {...ext}>pepy.tech</a>).</>,
              },
              {
                k: "Paper, code and DOI",
                v: <><a href={links.preprint} {...ext}>ORMAS preprint</a> on Zenodo (DOI <a href={links.doi} {...ext}>10.5281/zenodo.21730363</a>), with the <a href={links.code} {...ext}>code that reproduces all 383 runs</a> and the <a href={links.archive} {...ext}>results archive</a>.</>,
              },
            ]}
            note="The method, every experimental table, the stability derivation, ablations and Project Cherry follow below."
          />
        </div>
        <div className="rx-wrap uxr-layout">
          <aside className="uxr-rail">
            <OnThisPage toc={TOC} active={active} />
          </aside>
          <div className="uxr-main">
            <CVResearch />
            <CVCherry />
            <section className="uxr-sec" id="beyond-ml" aria-labelledby="beyond-ml-h">
              <h2 className="uxr-h" id="beyond-ml-h">Prior work, a side project: a fire-safety problem in NASA&apos;s plans for the Moon</h2>
              <p className="uxr-p">
                The question behind ORMAS is when an update that is not a gradient keeps training safe. The same question
                sits under NASA&apos;s lunar habitats, planned at 34% oxygen, above most of NASA&apos;s fire data: when does a
                fire test passed in one cabin atmosphere still hold in another? A side project built on the same theory answers it
                exactly, checks the answer against NASA&apos;s White Sands data for 22 materials, and registers predictions
                for FM2, the first fire experiment planned on the Moon, before it flies.
              </p>
              <p className="uxr-p">
                <Link to="/lunar-fire-safety">The side project, its paper and registered predictions →</Link>
              </p>
            </section>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
