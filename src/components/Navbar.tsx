"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Music", href: "#music" },
  { label: "Concerts", href: "#concerts" },
  { label: "Gallery", href: "#gallery" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Lessons", href: "#lessons" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a href="#" className="navLogo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
        Yuna Park
      </a>
      <div className="navLinks">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(l.href);
            }}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
