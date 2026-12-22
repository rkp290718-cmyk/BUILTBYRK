"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "HOME", href: "/" },
  { label: "WORK", href: "/work" },
  { label: "ABOUT", href: "/about" },
  { label: "SERVICES", href: "/service" },
  { label: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-nav">
      <Link href="/" className="brand">
        ROHAN<span>.</span>
      </Link>

      <nav className="desktop-nav">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        {open ? "CLOSE ×" : "MENU ☰"}
      </button>

      {open && (
        <nav className="mobile-nav">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label} ↗
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}