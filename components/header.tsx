"use client";

import Link from "next/link";
import { useState } from "react";
import Brand from "@/components/brand";

const links = [
  ["About Us", "/about"],
  ["Services", "/services"],
  ["Dedicated Developers", "/dedicated-developers"],
  ["Industries", "/industries"],
  ["Portfolio", "/portfolio"],
  ["Blog", "/blog"],
  ["Careers", "/careers"],
  ["Contact Us", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Brand />
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? "✕" : "☰"}
        </button>
        <nav className={open ? "main-nav open" : "main-nav"} aria-label="Main navigation">
          {links.map(([name, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{name}</Link>
          ))}
          <Link className="button" href="/contact" onClick={() => setOpen(false)}>Get a Free Quote ↗</Link>
        </nav>
      </div>
    </header>
  );
}
