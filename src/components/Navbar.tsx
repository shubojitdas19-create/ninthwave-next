"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-teal/10 bg-navy/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#"
          className="flex items-center gap-3 focus:outline-none"
          aria-label="Ninthwave home"
        >
          <Image
            src="/brand/ninthwave-horizontal-color-on-dark.svg"
            alt="Ninthwave"
            width={156}
            height={32}
            priority
            className="h-7 w-auto sm:h-8"
          />
        </a>

        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden items-center gap-2 rounded-full border border-teal/20 bg-harbour/70 px-3 py-1 text-xs text-storm md:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            <span className="font-mono-tech tracking-wide text-cloud/85">
              ninthwave.in
            </span>
            <span className="text-storm/60">·</span>
            <span>studio build active</span>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-xs font-semibold text-navy transition-all duration-200 hover:bg-gold hover:text-navy sm:text-sm"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
