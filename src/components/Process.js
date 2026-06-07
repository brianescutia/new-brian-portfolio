import React from "react";
import { process } from "../data/skills";

export default function Process() {
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Approach</span>
          <h2 className="section-title">How I Think Through Projects</h2>
          <p className="section-sub">
            A simple loop that keeps the work tied to real users and real shipping.
          </p>
        </div>

        <div className="process-grid">
          {process.map((p, i) => (
            <div key={p.step} className="process-card card reveal" data-reveal>
              <span className="process-step">{p.step}</span>
              <h3 className="process-title">{p.title}</h3>
              <p className="process-body">{p.body}</p>
              {i < process.length - 1 ? (
                <span className="process-arrow" aria-hidden="true">
                  →
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
