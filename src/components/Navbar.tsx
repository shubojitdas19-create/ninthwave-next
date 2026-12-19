"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/motion/Magnetic";
import SoundToggle from "@/components/motion/SoundToggle";

const LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#manifesto", label: "Manifesto" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 320);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!open) {
      root.style.overflow = "";
      return;
    }
    root.style.overflow = "hidden";
    firstLinkRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = "";
    };
  }, [open]);

  const navHidden = hidden && !open;

  return (
    <>
      <header
        className={`hero-fade fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-5 ${
          navHidden ? "-translate-y-[140%]" : "translate-y-0"
        }`}
        style={{ "--d": "0.1s" } as CSSProperties}
      >
        <div
          className={`mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full border px-3 pl-5 transition-all duration-500 sm:h-16 sm:pl-6 ${
            scrolled || open
              ? "border-teal/15 bg-navy/70 shadow-lg shadow-navy/40 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link href="/" className="flex items-center" aria-label="Ninthwave home" onClick={() => setOpen(false)}>
            <Image
              src="/brand/ninthwave-horizontal-color-on-dark.svg"
              alt="Ninthwave"
              width={156}
              height={32}
              priority
              className="h-6 w-auto sm:h-7"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-cloud/80 transition-colors hover:text-cloud">
                <span className="roll">
                  <span>{link.label}</span>
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <SoundToggle />
            <span className="hidden sm:block">
              <Magnetic strength={0.25}>
                <a
                  href="/#contact"
                  className="press inline-flex items-center gap-1.5 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-navy hover:bg-gold"
                >
                  <span className="roll">
                    <span>Start a project</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>
            </span>

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="press flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-teal/20 bg-harbour/70 md:hidden"
            >
              <span
                className={`h-px w-5 bg-cloud transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-5 bg-cloud transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-navy/95 px-6 pt-28 pb-[max(2rem,env(safe-area-inset-bottom))] backdrop-blur-2xl transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-2">
          {LINKS.map((link, i) => (
            <a
              key={link.href}
              ref={i === 0 ? firstLinkRef : undefined}
              href={link.href}
              onClick={() => setOpen(false)}
              className="press flex items-baseline gap-4 overflow-hidden border-b border-teal/10 py-4"
            >
              <span className="font-mono-tech text-xs text-gold">0{i + 1}</span>
              <span
                className={`font-display block text-5xl font-semibold tracking-[-0.04em] text-cloud transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "translate-y-0" : "translate-y-full"
                }`}
                style={{ transitionDelay: open ? `${0.25 + i * 0.07}s` : "0s" }}
              >
                {link.label}
              </span>
            </a>
          ))}
        </nav>

        <div
          className={`flex flex-col gap-4 transition-opacity duration-500 ${open ? "opacity-100 delay-500" : "opacity-0"}`}
        >
          <a
            href="https://wa.me/916909792826?text=Hi%20Ninthwave%2C%20I%27d%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="press flex items-center justify-center gap-2 rounded-full bg-gold py-4 text-base font-semibold text-navy"
          >
            WhatsApp us
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <div className="flex items-center justify-between text-sm text-storm">
            <a href="mailto:business@ninthwave.in" className="text-cloud">
              business@ninthwave.in
            </a>
            <span className="font-mono-tech text-xs">Tripura, IN</span>
          </div>
        </div>
      </div>
    </>
  );
}
