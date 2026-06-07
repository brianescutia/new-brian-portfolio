import React from "react";
import { leadership } from "../data/experience";

// Leadership & community. Open-source work itself lives in Projects +
// Experience; this section keeps only the unique community/leadership signal
// (teamwork, advocacy, communication) so it isn't repeated.
export default function Community() {
  return (
    <section className="section" id="community">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Beyond the Code</span>
          <h2 className="section-title">Leadership &amp; community</h2>
          <p className="section-sub">
            First-gen advocacy, teaching, and team work that sharpen how I communicate
            and collaborate.
          </p>
        </div>

        <div className="beyond-grid">
          {leadership.map((l) => (
            <div key={l.org} className="beyond-item reveal" data-reveal>
              <span className="beyond-org">{l.org}</span>
              <span className="beyond-role">{l.role}</span>
              <span className="beyond-note">{l.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
