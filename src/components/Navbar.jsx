import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header
      id="hero"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          document.getElementById("menu").focus();
        }
      }}
    >
      <a href="#main" className="skip">
        Skip to content
      </a>
      <a className="logo" href="#hero" aria-label="Brian Jett home">
        BJ<span>.</span>
      </a>
      <nav
        id="navigation"
        className={open ? "open" : ""}
        onClick={() => setOpen(false)}
      >
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="outline btn" href="#resume">
        Résumé <ArrowUpRight />
      </a>
      <button
        id="menu"
        aria-controls="navigation"
        aria-expanded={open}
        aria-label="Navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
