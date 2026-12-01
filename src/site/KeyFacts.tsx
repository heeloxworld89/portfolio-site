import type { ReactNode } from "react";

export type KeyFact = {
  /** Short bold lead-in, e.g. "Peer review" or "Result". Optional. */
  k?: string;
  /** One fact, ideally under 25 words, with the number or name first. */
  v: ReactNode;
};

/**
 * The summary block that opens a page: one plain-sentence answer, then a
 * bulleted list of facts. Search engines and AI assistants quote this block,
 * so it is real HTML (an <h2>, a <p> and a <ul>) rendered at build time, and
 * it is always visible. The detail sections that follow are unchanged.
 */
export default function KeyFacts({
  id = "at-a-glance",
  title = "At a glance",
  summary,
  items,
  note,
}: {
  id?: string;
  title?: string;
  summary?: ReactNode;
  items: KeyFact[];
  /** Optional closing line, e.g. "Details and sources below." */
  note?: ReactNode;
}) {
  return (
    <section className="rx-kf" id={id} aria-labelledby={`${id}-h`}>
      <h2 className="rx-kf-h" id={`${id}-h`}>{title}</h2>
      {summary && <p className="rx-kf-sum">{summary}</p>}
      <ul className="rx-kf-list">
        {items.map((it, i) => (
          <li key={i}>
            {it.k && <b>{it.k}:</b>} {it.v}
          </li>
        ))}
      </ul>
      {note && <p className="rx-kf-note">{note}</p>}
    </section>
  );
}
