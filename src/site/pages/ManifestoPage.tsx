import type { ReactNode } from "react";
import SiteLayout from "../SiteLayout";
import "../ux/manifesto.css";

/* The OXIEDO manifesto, republished from its original at oxiedo.com/manifesto
   (docs/manifesto-syndication.md in the oxiedo repo). The text is the same as
   the original, word for word, including every limit it states; when the
   original changes, change this copy too. Links that are relative on
   oxiedo.com point there in full.

   Search: the built page carries <link rel="canonical"> to oxiedo.com/manifesto
   (scripts/prerender.mjs), so engines index the original and fold this copy into
   it. It is never in raadh.me's sitemap, and is not noindex as well (a canonical
   on a noindex page sends mixed signals). While SHOW_MANIFESTO is false (the
   original is not live yet) the page is noindex with no cross-site canonical and
   nothing links to it. Part VI (the moonshot) is data-nosnippet, as on the
   original, so no snippet lifted from it reads as a claim about today. */

const OX = "https://oxiedo.com";
const ORIGINAL = `${OX}/manifesto`;

const parts = [
  { id: "black-box", n: "I", label: "The black box" },
  { id: "now", n: "II", label: "What we work on now" },
  { id: "progress", n: "III", label: "How far we have come" },
  { id: "beyond", n: "IV", label: "Beyond compute" },
  { id: "principles", n: "V", label: "What we hold ourselves to" },
  { id: "moonshot", n: "VI", label: "The moonshot" },
];

const locked = [
  {
    title: "Medicine",
    body: "A clinical model is frozen at authorisation, because updating it on the local population degrades what it knew about everyone else and because nobody can evidence what an update changed. Roughly 8% of authorised AI devices are permitted to change at all.",
  },
  {
    title: "Finance",
    body: "A model that cannot be audited component by component cannot be validated, and one that is not validated is not deployed. Institutions retrain on a schedule and book the destroyed prior-regime knowledge as a cost of doing business.",
  },
  {
    title: "Safety-critical systems",
    body: "Software entering a controlled environment must be able to account for its own behaviour. \"It modified itself and we cannot say how\" is not a finding that gets remediated. It ends the programme, and correctly so.",
  },
  {
    title: "Data owned by someone else",
    body: "Contracts increasingly require deletion of training data from model weights, with written attestation. The only exactly compliant method is retraining from scratch, and prevailing practice is to disclose that deletion is not feasible.",
  },
];

const clocks = [
  {
    name: "EU AI Act · Article 12",
    when: "Annex III applies from 2 December 2027",
    body: "High-risk AI systems must keep automatic, immutable records of events across the system lifecycle.",
  },
  {
    name: "SR 26-2 · SS1/23",
    when: "In force",
    body: "The interagency guidance that replaced SR 11-7 in April 2026 keeps the disciplines that matter: model inventory, independent validation and documented change control.",
  },
  {
    name: "GDPR · Article 17",
    when: "In force",
    body: "The right to erasure is being enforced against trained models, not only against databases.",
  },
];

const principles = [
  {
    title: "Publish the mechanism",
    body: "The preprint is public, and the research release that follows it, the code and every experiment behind it, is free for research from that day. Credibility here rests on results anyone can reproduce, which is why every experiment regenerates from seed. If the result is wrong, the field establishing that quickly is the better outcome.",
  },
  {
    title: "Watch before touching anything",
    body: "Read-only is the default posture, not a stripped tier. Nobody sensible lets an unproven system modify weights inside a run that costs six figures, and nothing we build asks them to.",
  },
  {
    title: "State the limit before it is found",
    body: "Every run where it loses is published: adversarial weight injection (−1.0 pp), a 100× weight explosion (−0.9 pp), and ResNet-18, where an uninstrumented network recovers slightly better (92.3% vs 91.6%). Being exact about our own limit is the position rather than a caveat on it.",
  },
  {
    title: "Focus",
    body: "One problem first: the training run that breaks where nobody can see. The wider horizon stays in view, on this page, and it is reached by doing the first job well rather than by announcing the rest.",
  },
];

const figures = [
  { big: "945", unit: "TWh", label: "a year of data-centre electricity projected by 2030, roughly double today", src: "IEA" },
  { big: "2.4×", unit: "a year", label: "growth in the cost of training a frontier model since 2016", src: "Epoch AI" },
  { big: "419", unit: "in 54 days", label: "unexpected interruptions on one frontier pre-training run", src: "Llama 3" },
  { big: "57.7", unit: "million", label: "people living with a limb amputation from traumatic causes (2017)", src: "McDonald et al." },
];

const journey = [
  { k: "A cluster", v: "Training paid for once" },
  { k: "Every network", v: "Learning that never stops" },
  { k: "A chip", v: "Learning where it is used" },
  { k: "A person", v: "A limb that learns its wearer" },
];

const horizons = [
  {
    n: "01",
    title: "Training that is paid for once",
    today: "The cost of training a frontier model has grown about 2.4× a year since 2016, and data centres are projected to use about 945 TWh of electricity a year by 2030. On one frontier pre-training run, 419 unexpected interruptions were logged in 54 days.",
    opened: "A run that names the part that broke is repaired at the step it broke instead of rewound to a checkpoint. The ambition is plain: training under ORMAS becomes the least expensive way to reach a finished model, because no part of it is paid for twice.",
    first: "Lead time over the loss curve, then transformer scale. Neither is measured yet.",
  },
  {
    n: "02",
    title: "Networks that never stop learning",
    today: "Deep networks trained continually lose the ability to learn until they perform no better than a shallow network, a decline the authors tie to dead units and runaway weights. So models are trained once and frozen.",
    opened: "A network that names a unit as it dies can revive it inside a bound and keep learning for as long as it is used. The theory is already in our second preprint: a dead BatchNorm–ReLU unit cannot be revived by redrawing its filter alone, and resets that respect a dwell time keep training stable.",
    first: "Shown on two-task CIFAR sequences (94.6% of the first task kept, no replay). Long task sequences have not been run.",
  },
  {
    n: "03",
    title: "Hardware that learns where it is used",
    today: "Training on the device itself is an open research problem: a microcontroller has kilobytes of memory, and backpropagation needs far more of it than inference. Neuromorphic chips such as Loihi 2 already carry on-chip learning in research settings.",
    opened: "A device that trains in the field has no engineer watching the run. A network that reports the health of every component is that engineer: it can say when a part of itself has failed, and stop, roll back or repair that part alone.",
    first: "Nothing here has run on embedded or neuromorphic hardware. Per-component accounting first has to fit the memory budget of the device.",
  },
  {
    n: "04",
    title: "A prosthetic arm that learns its wearer",
    today: "57.7 million people live with a limb amputation from traumatic causes, and reported rejection of upper-limb prostheses runs from roughly a third to almost half of users. Muscle and neural signals drift, so decoders need recalibrating; intracortical decoders are typically retrained every day. Learning on a person already works in research: one speech neuroprosthesis held 97.5% accuracy over 8.4 months.",
    opened: "A limb that trains in real time with the person wearing it, on the device, where every change the decoder makes to itself is recorded and bounded, and a component that drifts or dies is named and repaired before the wearer feels it. It is also the shape of a medical device that is allowed to change after authorisation, which today roughly 8% are.",
    first: "Oxiedo does not build prosthetics and makes no clinical claim. This needs real-time training on the device, clinical partners and regulatory clearance, and none of them exists yet.",
  },
  {
    n: "05",
    title: "The layer everything else is built on",
    today: "Every lab, start-up and device maker that trains a model rebuilds the same monitoring, debugging and audit tooling around a core that cannot account for itself.",
    opened: "A network that keeps its own account turns that account into infrastructure: the one record that training, deployment, audit and repair all read from. The aim is for ORMAS to be that layer for every team that trains anything, from a frontier run to a chip in a limb.",
    first: "The aim is for ORMAS to attach to any model. Whether a network not built under it keeps enough component independence is the wrapper-viability measurement, not yet run.",
  },
];

const moonSources = [
  { label: "IEA, Energy and AI (2025): data-centre electricity to 2030", href: "https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai" },
  { label: "Cottier et al., The rising costs of training frontier AI models (Epoch AI, 2024)", href: "https://arxiv.org/abs/2405.21015" },
  { label: "The Llama 3 Herd of Models (2024): interruptions during pre-training", href: "https://arxiv.org/abs/2407.21783" },
  { label: "Dohare et al., Loss of plasticity in deep continual learning, Nature (2024)", href: "https://doi.org/10.1038/s41586-024-07711-7" },
  { label: "Machine Learning for Microcontroller-Class Hardware: A Review (2022)", href: "https://arxiv.org/abs/2205.14550" },
  { label: "Real-time Continual Learning on Intel Loihi 2 (2025)", href: "https://arxiv.org/abs/2511.01553" },
  { label: "McDonald et al., Global prevalence of traumatic non-fatal limb amputation (2021)", href: "https://pubmed.ncbi.nlm.nih.gov/33274665/" },
  { label: "Current rates of prosthetic usage in upper-limb amputees (2021)", href: "https://pubmed.ncbi.nlm.nih.gov/33377803/" },
  { label: "Bishop et al., self-recalibrating classifiers for intracortical BCIs, J. Neural Eng. (2014)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4393645/" },
  { label: "Card et al., An accurate and rapidly calibrating speech neuroprosthesis, NEJM (2024)", href: "https://pubmed.ncbi.nlm.nih.gov/39141853/" },
];

function Part({ id, n, eyebrow, title, children }: { id: string; n: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section className="umf-part" id={id} aria-labelledby={`umf-h-${id}`}>
      <div className="umf-mark" aria-hidden="true">{n}</div>
      <div className="umf-body">
        <p className="umf-eyebrow">{eyebrow}</p>
        <h2 className="umf-title" id={`umf-h-${id}`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function ManifestoPage() {
  return (
    <SiteLayout>
      <article className="ux-manifesto">
        <header className="rx-page-head">
          <div className="rx-field is-hero" aria-hidden="true" />
          <div className="rx-wrap" style={{ position: "relative" }}>
            <p className="rx-label">Manifesto</p>
            <h1>We are working to open the black box of neural networks.</h1>
            <p className="umf-source">
              First published by Oxiedo at <a href={ORIGINAL}>oxiedo.com/manifesto</a>, 14 December 2026.
            </p>
          </div>
        </header>

        <div className="rx-wrap">
          <section className="umf-opening">
            <p className="umf-statement">
              A network that cannot say which part of it failed has to be trained again. We are building one that can,
              so ML teams stop paying twice for the same training.
            </p>
            <p className="umf-coda">
              Transparency is how. Compute is where it pays first. Data that cannot be used today is where it pays most.
              Learning that never has to stop is where it leads.
            </p>
            <p className="umf-status">
              A statement of direction, not a product description. What Oxiedo builds and offers today is on{" "}
              <a href={`${OX}/technology`}>Technology</a> and <a href={`${OX}/compute`}>Compute</a>; what it has
              measured, including every run where it loses, is in <a href={`${OX}/technology#results`}>the results</a>.
            </p>
            <nav className="umf-index" aria-label="The six parts">
              <ol>
                {parts.map((p) => (
                  <li key={p.id}>
                    <a href={`#${p.id}`}><span className="umf-n">{p.n}</span>{p.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </section>

          <Part id="black-box" n="I" eyebrow="The black box" title="A network that fails cannot say where.">
            <div className="umf-prose">
              <p>
                Neural networks fail opaquely, and not because anybody built them carelessly: global backpropagation
                diffuses every error signal across every parameter at once, so precise fault localisation is
                mathematically unavailable.
              </p>
              <p>
                This was never a tooling failure. The quantity was not being withheld. In a network where every gradient
                touches every parameter, there is no component whose behaviour can be isolated from the aggregate, so
                there is nothing for a question to be put to. The trail does not go cold. It was never laid.
              </p>
              <p>
                For a decade the field has attacked this as an inference problem, asking what a trained network must have
                been doing. We treat it as a construction problem, and ask what a network would have to be built like in
                order to be able to say.
              </p>
            </div>
            <blockquote className="umf-pull">
              <p>
                Transparency is not something to recover from a finished network. It is something to build into how the
                network trains.
              </p>
            </blockquote>
            <div className="umf-prose">
              <p>
                ORMAS, the training architecture Oxiedo builds, rests on one architectural decision: bounding each
                node's local gradient chain to exactly four operations, which keeps every component individually
                addressable for the whole run. The network then writes its own account as it trains, rather than leaving
                a second procedure to estimate one afterwards.{" "}
                <a href={`${OX}/technology#architecture`}>The bounded chain, in full</a>, is on the technology page.
              </p>
            </div>
          </Part>

          <Part id="now" n="II" eyebrow="What we work on now" title="First, the cost that is already on an invoice.">
            <div className="umf-prose">
              <p>
                Every organisation that builds with machine learning now trains models, from large language models to
                small domain-specific builds, and every one of them pays for the compute. A training run is the most
                expensive thing most AI organisations own, and it is supervised by the one instrument that cannot see
                inside it. When a run breaks, the loss curve, the gradient-norm chart and the checkpoint all report the
                same thing at the same time: something went wrong. None of them names which part, or when it started. So
                the only safe remedy is to discard everything since the last checkpoint and train it again. The same
                training is paid for twice.{" "}
                <a href={`${OX}/compute#evidence`}>The figures large runs publish about themselves</a> are on the compute
                page.
              </p>
              <p>
                That is why we start here. The person who owns the training run does not need to be convinced the problem
                exists: they lost money to it recently, they can name the run, and they can find the invoice. The budget
                is compute, not governance and not compliance. A component that names itself when it fails is worth
                something on the first run, without waiting for a regulation or a contract to change.
              </p>
              <p>
                The aim is precise. A run that breaks is diagnosed by component instead of rewound and rerun, so a
                rollback is sized by the steps that did the harm rather than by the checkpoint interval. That saving is
                the goal and the mechanism, not yet a result. How far ahead of the loss curve the signal fires, which
                decides how much compute is saved, is the next measurement.
              </p>
            </div>
            <p className="umf-lede">The black box was never one problem. It is two questions that were given one name.</p>
            <div className="umf-split">
              <div className="umf-q">
                <p className="umf-q-state">Where we have made progress</p>
                <h3>What did this model do to itself?</h3>
                <p>
                  Which component failed. At which step. By how much. Inside what declared limit. This is not a question
                  about meaning. It is a question about accounting, and once each component's learning path is bounded,
                  the network answers it during training.
                </p>
              </div>
              <div className="umf-q is-open">
                <p className="umf-q-state">Open</p>
                <h3>What does this model know?</h3>
                <p>
                  What a given component encodes. Which concepts live where. Why this input produced that output.
                  Mechanistic interpretability works on this seriously, and it is genuinely hard. Nothing we have built
                  closes it, and we do not claim it.
                </p>
              </div>
            </div>
            <p className="umf-verdict">
              So we have not opened the black box. We are working to open it, starting with the question an account can
              answer.
            </p>
          </Part>

          <Part id="progress" n="III" eyebrow="How far we have come" title="Measured, with the boundary stated in the same place.">
            <div className="umf-prose">
              <p>
                Across 383 controlled experiments on four architecture families, every run reproducible from seed, the
                network names its own failures. When two components were destroyed mid-run, both were named two steps
                later. When a layer was surgically zeroed on a network that had reached 85.1%, it was diagnosed within one
                epoch and recovered to 80.3%, where a parameter-matched standard network stayed at 10.0% on every seed.
                Through a sequential task shift with no replay buffer, it retained 94.6% of the first task against 47.3%
                for a standard ResNet-18. The stability analysis behind it was presented as a poster at DeepMath 2026.
              </p>
              <p>
                Every one of those results is on CIFAR-10 or CIFAR-100. Transformers are a stated target, not a
                demonstrated result. Three published runs finish behind the baseline, and on one rerun a plain reset
                recovered better than ORMAS; all of it is named next to the wins. The conditions for every figure, and
                every run where it loses, are on <a href={`${OX}/technology`}>the technology page</a>.
              </p>
            </div>
          </Part>

          <Part id="beyond" n="IV" eyebrow="Beyond compute" title="Transparency is the advantage nobody else has.">
            <div className="umf-prose">
              <p>
                Compute is where the account pays first. It is not where it pays most. A network that can account for
                itself does not make a better prediction. It makes the prediction admissible, and it makes the data
                behind the prediction releasable.
              </p>
              <p>
                Opacity is the single property standing between deep learning and every domain that requires an account
                of a decision before it will accept the decision. Not a performance ceiling, but an admissibility one.
                Each of the bodies of data below is closed for the same reason, and it is an accounting gate rather than
                a capability one.
              </p>
            </div>
            <div className="umf-grid">
              {locked.map((l) => (
                <div className="umf-cell" key={l.title}>
                  <h3>{l.title}</h3>
                  <p>{l.body}</p>
                </div>
              ))}
            </div>
            <h3 className="umf-sub">The clocks</h3>
            <div className="umf-prose">
              <p>
                Accounting for what a model did with its training data is becoming statutory, with dates attached. Three
                separate regimes now require of a trained model something standard architectures cannot produce.
              </p>
            </div>
            <ul className="umf-clocks">
              {clocks.map((c) => (
                <li key={c.name}>
                  <p className="umf-clock-name">{c.name}</p>
                  <p className="umf-clock-when">{c.when}</p>
                  <p>{c.body}</p>
                </li>
              ))}
            </ul>
            <div className="umf-prose">
              <p>
                An architecture cannot be retrofitted into a model that has already been trained. An institution that
                begins the architecture question after the date is not late by a quarter; it is late by a training cycle.
              </p>
            </div>
            <h3 className="umf-sub">When the record is written</h3>
            <div className="umf-prose">
              <p>
                The market for governing models splits on one question: when was the record written? Model-risk
                management is bought today from vendors who begin work after the run has finished, on a model that has
                already made up its mind. They do that job well, and they are complements rather than casualties. None of
                them claims to account for what training did to the model, and none was built to be present while it
                happened. A method that starts after the run has ended cannot produce that record, however well it is
                built. It is a property of when the work happens, not a verdict on how well it is done.
              </p>
            </div>
            <h3 className="umf-sub">Other jobs for the same account</h3>
            <div className="umf-prose">
              <p>
                A part that has a name can be watched while it trains, protected when it starts to fail, corrected inside
                a limit declared in advance, tied back to the data that produced it, and taken out when a contract says it
                has to go. Several directions follow from that, and we describe them as directions rather than as
                products. The same account could separate mislabelled data from data that is merely hard. It could keep a
                signed, timestamped record of every change a model made to itself, diffable against the version last
                approved. It could remove a named source's contribution without retraining from scratch, record each
                party's contribution to a federated model before the averaging step destroys it, and bound a retrain
                inside a limit declared in advance.
              </p>
              <p>
                None of these is claimed as a result today. Each waits on the same thing the compute work is building: a
                network that keeps its own account.
              </p>
            </div>
          </Part>

          <Part id="principles" n="V" eyebrow="What we hold ourselves to" title="Four commitments, each checkable against the rest of this site.">
            <ol className="umf-principles">
              {principles.map((p, i) => (
                <li key={p.title}>
                  <span className="umf-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ol>
          </Part>

          <section className="umf-part umf-moon" id="moonshot" aria-labelledby="umf-h-moonshot" data-nosnippet="">
            <div className="umf-mark" aria-hidden="true">VI</div>
            <div className="umf-body">
              <p className="umf-eyebrow">The moonshot</p>
              <h2 className="umf-title" id="umf-h-moonshot">
                If the black box opens, learning <em>leaves the data centre.</em>
              </h2>
              <div className="umf-prose">
                <p>
                  Today a neural network is trained once, in a data centre, and then frozen. Not because learning after
                  deployment is useless, but because nobody can watch it: an unattended update can forget what the model
                  knew, a unit can die without a sign, and nobody can say afterwards what the update changed. Opacity
                  keeps learning in one building.
                </p>
                <p>
                  A network that keeps its own account removes the reason. If every component reports its health and
                  every change is recorded and bounded, training can run where the model is used: on a cluster, on a
                  chip, on a person. What follows is ambition, stated as ambition, with what has to be true first written
                  beside every part of it.
                </p>
              </div>

              <ul className="umf-figures">
                {figures.map((f) => (
                  <li key={f.src}>
                    <p className="umf-big">{f.big} <span>{f.unit}</span></p>
                    <p>{f.label}</p>
                    <p className="umf-src">{f.src}</p>
                  </li>
                ))}
              </ul>

              <p className="umf-sub">Where an account that trains with the network can take learning</p>
              <ol className="umf-journey">
                {journey.map((j, i) => (
                  <li key={j.k}>
                    <span className="umf-n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="umf-jk">{j.k}</span>
                    <span>{j.v}</span>
                  </li>
                ))}
              </ol>

              <ol className="umf-horizons">
                {horizons.map((h) => (
                  <li key={h.n}>
                    <span className="umf-n">{h.n}</span>
                    <h3>{h.title}</h3>
                    <dl>
                      <div><dt>Today</dt><dd>{h.today}</dd></div>
                      <div><dt>Opened</dt><dd>{h.opened}</dd></div>
                      <div><dt>First</dt><dd>{h.first}</dd></div>
                    </dl>
                  </li>
                ))}
              </ol>

              <p className="umf-pull-line">
                Every horizon is the same account, carried further. Compute is where it is proven and paid for first.
              </p>
              <div className="umf-prose">
                <p>
                  Each part of the moonshot waits on one property: a network that can say which part of it changed, by how
                  much and at which step, while it trains. Teams that already know what a failed run costs are where that
                  property is earned. None of the five is a result today.
                </p>
              </div>
              <details className="umf-sources">
                <summary>Sources for the figures in this part</summary>
                <ul>
                  {moonSources.map((m) => (
                    <li key={m.href}><a href={m.href} rel="noopener noreferrer" target="_blank">{m.label}</a></li>
                  ))}
                </ul>
              </details>
            </div>
          </section>

          <section className="umf-close">
            <p className="umf-statement">
              The claim is not that a network can now be read. It is that a network can keep its own account as it
              trains, and that the account is worth something on the first run.
            </p>
            <p className="umf-sign">
              <a href={`${OX}/about#founder`} rel="me">Rokib Al Dhin Raadh</a>, Founder &amp; CEO · Oxiedo · First
              published 14 December 2026
            </p>
            <div className="rx-btns">
              <a className="rx-btn" href={`${OX}/contact`}>Start a conversation</a>
              <a className="rx-btn is-ghost" href={`${OX}/compute`}>Where training compute goes →</a>
              <a className="rx-btn is-ghost" href={`${OX}/technology`}>The research →</a>
            </div>
          </section>
        </div>
      </article>
    </SiteLayout>
  );
}
