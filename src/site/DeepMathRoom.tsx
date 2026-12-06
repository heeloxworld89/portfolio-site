import { links } from "./data";
import "./ux/room.css";

/* DeepMath 2026: who else was on the programme. A small, light strip with the
   names in aligned columns. Every name and affiliation is from the conference
   programme (links.programme). */

type Person = { name: string; where: string };

const speakers: Person[] = [
  { name: "Alfred Hero", where: "University of Michigan" },
  { name: "Renyuan Xu", where: "Stanford" },
  { name: "Yuting Wei", where: "Wharton, UPenn" },
  { name: "Wenjing Liao", where: "Georgia Tech" },
  { name: "Randall Balestriero", where: "Brown" },
  { name: "Mo Zhou", where: "University of Washington" },
];

const session: Person[] = [
  { name: "René Vidal", where: "UPenn" },
  { name: "Richard Baraniuk", where: "Rice" },
  { name: "Laura Balzano", where: "University of Michigan" },
  { name: "Jonathan Keating", where: "Oxford" },
  { name: "Christos Thrampoulidis", where: "UBC" },
  { name: "Zhihui Zhu", where: "Ohio State" },
];

function Group({ label, people }: { label: string; people: Person[] }) {
  return (
    <div className="rx-room-group">
      <h3 className="rx-room-k">{label}</h3>
      <ul className="rx-room-list">
        {people.map((p) => (
          <li key={p.name}><b>{p.name}</b><span>{p.where}</span></li>
        ))}
      </ul>
    </div>
  );
}

export default function DeepMathRoom({ headingId = "rx-room-h" }: { headingId?: string }) {
  return (
    <section className="rx-room" aria-labelledby={headingId}>
      <div className="rx-wrap">
        <div className="rx-room-card">
          <p className="rx-room-eb">DeepMath 2026 · Ohio State · 29–30 Oct</p>
          <div className="rx-room-body">
            <h2 id={headingId}>Who else was on the programme</h2>
            <p>
              One of 41 accepted papers. Prof. Zhihui Zhu of Ohio State displayed the poster in Columbus.
            </p>
            <Group label="Invited talks" people={speakers} />
            <Group label="Papers in the same poster session" people={session} />
            <p className="rx-room-src">
              From the <a href={links.programme} target="_blank" rel="noreferrer">conference programme (PDF)</a>; the
              paper is number 36.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
