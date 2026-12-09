"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader({ hasResume }: { hasResume: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) nav.current?.querySelector("a")?.focus();
  }, [open]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="container nav-row">
        <BrandLogo size="sm" />
        <nav ref={nav} id="site-navigation" aria-label="Main navigation" className={`nav-links ${open ? "open" : ""}`}>
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>;
          })}
          {hasResume ? <a href="/api/resume" onClick={() => setOpen(false)}>Resume</a> : null}
        </nav>
        <div className="nav-controls">
          <ThemeToggle />
          <button ref={toggle} className="nav-toggle" type="button" aria-controls="site-navigation"
            aria-expanded={open} onClick={() => setOpen((visible) => !visible)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
