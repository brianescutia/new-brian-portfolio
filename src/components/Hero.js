import React from "react";
import { profile, heroChips, resume } from "../data/profile";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-status reveal" data-reveal>
          <span className="hero-status-dot" />
          Open to internships &amp; new grad roles · {profile.graduation}
        </div>

        <h1 className="hero-title reveal" data-reveal>
          {profile.name}
        </h1>
        <p className="hero-role reveal" data-reveal>
          Software Engineer &amp; Honors CS Student at{" "}
          <span className="hero-accent">UC Davis</span>
        </p>

        <p className="hero-tagline reveal" data-reveal>
          {profile.tagline}
        </p>

        <div className="hero-cta reveal" data-reveal>
          <a href="#projects" className="btn btn-primary">
            View Projects <Icon name="arrow" size={16} />
          </a>
          <a
            href={resume.href}
            {...(resume.external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="btn"
          >
            <Icon name={resume.icon} size={16} /> {resume.label}
          </a>
          <a href="#contact" className="btn btn-ghost">
            <Icon name="mail" size={16} /> Contact Me
          </a>
        </div>

        <div className="hero-chips reveal" data-reveal>
          {heroChips.map((chip) => (
            <span key={chip} className="chip">
              <span className="chip-dot" />
              {chip}
            </span>
          ))}
        </div>

        <p className="hero-availability reveal" data-reveal>
          {profile.availability}
        </p>
      </div>
    </section>
  );
}
