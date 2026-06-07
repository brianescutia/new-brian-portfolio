import React, { useEffect, useState } from "react";
import { resume } from "../data/profile";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Systems", href: "#systems" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" onClick={() => setOpen(false)}>
          <span className="nav-mark">BE</span>
          <span className="nav-name">Brian Escutia</span>
        </a>

        <nav className={`nav-links ${open ? "nav-links-open" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={resume.href}
            {...(resume.external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="btn btn-primary btn-sm nav-cta"
            onClick={() => setOpen(false)}
          >
            {resume.shortLabel}
          </a>
        </nav>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={open ? "x1" : ""} />
          <span className={open ? "x2" : ""} />
          <span className={open ? "x3" : ""} />
        </button>
      </div>
    </header>
  );
}
