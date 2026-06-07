import React from "react";
import "./App.css";
import useReveal from "./hooks/useReveal";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import TechDepth from "./components/TechDepth";
import Experience from "./components/Experience";
import Community from "./components/Community";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <TechDepth />
        <Experience />
        <Community />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
