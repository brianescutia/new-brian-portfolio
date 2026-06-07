import React from "react";
import { profile, links, heroBadges, headshot, resume } from "../data/profile";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        {/* Left — positioning + CTAs */}
        <div className="hero-main">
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
          </div>

          <div className="hero-social reveal" data-reveal>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              aria-label="GitHub"
            >
              <Icon name="github" size={18} />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn"
            >
              <Icon name="linkedin" size={18} />
            </a>
            <a href={links.mailto} className="hero-social-link" aria-label="Email">
              <Icon name="mail" size={18} />
            </a>
          </div>
        </div>

        {/* Right — profile / headshot card */}
        <aside className="hero-aside reveal" data-reveal>
          <div className="profile-card">
            <span className="profile-flag">
              <span className="profile-flag-dot" /> Open to work
            </span>

            <div className="profile-photo">
              {headshot.available ? (
                <img src={headshot.src} alt={headshot.alt} className="profile-img" />
              ) : (
                <div
                  className="profile-placeholder"
                  role="img"
                  aria-label="Headshot placeholder — add public/headshot.jpg"
                >
                  <span className="profile-monogram">BE</span>
                  <span className="profile-placeholder-label">
                    Add headshot
                    <br />
                    <code>public/headshot.jpg</code>
                  </span>
                </div>
              )}
            </div>

            <div className="profile-meta">
              <span className="profile-name">{profile.name}</span>
              <span className="profile-handle">UC Davis · Computer Science</span>
            </div>

            <ul className="profile-badges">
              {heroBadges.map((b) => (
                <li key={b} className="profile-badge">
                  <Icon name="check" size={13} className="profile-badge-check" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
