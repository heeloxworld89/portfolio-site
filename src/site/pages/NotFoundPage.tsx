import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteLayout from "../SiteLayout";

/* Any URL with no route. The build writes it to dist/404.html (noindex, no
   canonical), which Vercel serves with a 404 status for unknown paths. */

const NOT_FOUND_TITLE = "Page not found — Rokib Al Dhin Raadh";

export default function NotFoundPage() {
  // SiteLayout sets the home page's title for paths it does not know, and its
  // effect runs after this one, so set the title once that has happened.
  useEffect(() => {
    const t = setTimeout(() => { document.title = NOT_FOUND_TITLE; }, 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <SiteLayout>
      <section className="rx-page-head" id="not-found">
        <div className="rx-field is-hero" aria-hidden="true" />
        <div className="rx-wrap" style={{ position: "relative" }}>
          <h1>Page not found</h1>
          <p>There is no page at this address. It may have moved, or the link may be mistyped.</p>
          <div className="rx-btns">
            <Link className="rx-btn" to="/">Home</Link>
            <Link className="rx-btn is-ghost" to="/research">Research</Link>
            <Link className="rx-btn is-ghost" to="/work">Work</Link>
            <Link className="rx-btn is-ghost" to="/about">About</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
