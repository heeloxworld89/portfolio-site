import { links } from "./data";
import "./ux/room.css";

/* The DeepMath 2026 programme as a short, plain note: what happened and who
   else was on the programme. Every name is from the conference programme
   (links.programme). Kept deliberately quiet; names are set in a slightly
   darker weight so they can be picked out at a glance, nothing more. */

const N = ({ children }: { children: string }) => <b className="rx-room-n">{children}</b>;

export default function DeepMathRoom({ headingId = "rx-room-h" }: { headingId?: string }) {
  return (
    <section className="rx-room" aria-labelledby={headingId}>
      <div className="rx-wrap">
        <div className="rx-room-card">
          <p className="rx-room-eb">DeepMath 2026 · Ohio State · 29–30 Oct</p>
          <div className="rx-room-body">
            <h2 id={headingId}>The DeepMath 2026 programme</h2>
            <p>
              The paper was one of 41 accepted at DeepMath, the Conference on the Mathematical Theory of Deep Neural
              Networks, now in its eighth year. Prof. <N>Zhihui Zhu</N> of Ohio State printed and displayed the poster
              in Columbus, in a session that also had papers from <N>René Vidal</N>&rsquo;s, <N>Richard Baraniuk</N>
              &rsquo;s and <N>Laura Balzano</N>&rsquo;s groups. The invited talks were given by <N>Alfred Hero</N>,{" "}
              <N>Renyuan Xu</N>, <N>Yuting Wei</N>, <N>Wenjing Liao</N>, <N>Randall Balestriero</N> and <N>Mo Zhou</N>.
            </p>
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
