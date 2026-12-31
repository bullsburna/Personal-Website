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
        <svg viewBox="0 0 60 36" aria-hidden="true">
          <rect width="60" height="36" fill="white" />
          <path d="M0 9H60M0 27H60" stroke="#65b4e4" strokeWidth="6" />
          {[9, 23, 37, 51].map((x) => (
            <path
              key={x}
              transform={"translate(" + x + " 18)"}
              fill="#d03038"
              d="M0 -5.5 1.3 -2.2 4.8 -2.75 2.6 0 4.8 2.75 1.3 2.2 0 5.5 -1.3 2.2 -4.8 2.75 -2.6 0 -4.8 -2.75 -1.3 -2.2Z"
            />
          ))}
        </svg>
        Chicago, IL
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
