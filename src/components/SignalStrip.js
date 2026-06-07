import React from "react";
import { signals } from "../data/signals";
import Icon from "./Icon";

export default function SignalStrip() {
  return (
    <section className="signals" aria-label="Recruiter signals">
      <div className="container">
        <div className="signals-grid">
          {signals.map((s) => (
            <div key={s.label} className="signal-card reveal" data-reveal>
              <span className="signal-icon">
                <Icon name={s.icon} size={18} />
              </span>
              <div className="signal-text">
                <span className="signal-label">{s.label}</span>
                <span className="signal-value">{s.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
