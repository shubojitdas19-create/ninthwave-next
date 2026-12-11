import type { CSSProperties } from "react";
import { ArrowRight, Mail } from "lucide-react";
import SplitText from "@/components/motion/SplitText";
import Magnetic from "@/components/motion/Magnetic";
import LiveClock from "@/components/motion/LiveClock";
import HeroVisual from "@/components/HeroVisual";

const TELEMETRY = [
  { label: "Core architecture", status: "Online", tone: "text-teal" },
  { label: "Client onboarding", status: "Open now", tone: "text-gold" },
  { label: "Full showcase", status: "Compiling", tone: "text-cloud/70" },
];

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden">
      <HeroVisual />
      <div className="hero-parallax relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end gap-10 px-5 pt-32 pb-10 sm:px-8 sm:pb-14 lg:justify-center lg:pt-36">
        <p
          className="hero-fade inline-flex w-fit items-center gap-2.5 rounded-full border border-teal/20 bg-harbour/60 px-3.5 py-1.5 backdrop-blur-md"
          style={d(0)}
        >
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-teal uppercase sm:text-[11px]">
            Technology &amp; Digital Systems · Workshop live
          </span>
        </p>

        <h1 className="font-display max-w-[14ch] text-[clamp(3.4rem,13.5vw,10.5rem)] leading-[0.88] font-semibold tracking-[-0.055em] text-cloud sm:text-[clamp(3.4rem,10.5vw,10.5rem)]">
          <SplitText
            hero
            baseDelay={0.05}
            stagger={0.08}
            segments={[
              { text: "The" },
              { text: "next wave", className: "text-gold" },
              { text: "is compiling." },
            ]}
          />
        </h1>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p
            className="hero-fade max-w-xl text-pretty text-base leading-relaxed text-storm sm:text-lg"
            style={d(0.45)}
          >
            Our full digital home at <span className="text-cloud">ninthwave.in</span> is in
            the workshop — engineered with the same craft we put into every client build.
            Meanwhile, we&apos;re live and shipping websites, custom software, and practical
            automation.
          </p>

          <div className="hero-fade flex flex-col gap-3 sm:flex-row sm:items-center" style={d(0.55)}>
            <Magnetic strength={0.3}>
              <a
                href="https://wa.me/916909792826?text=Hi%20Ninthwave%2C%20I%27d%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Chat"
                className="press group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold py-4 pr-2 pl-7 text-base font-semibold text-navy hover:bg-cloud sm:w-auto"
              >
                <span className="roll">
                  <span>WhatsApp us</span>
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-gold transition-transform duration-500 group-hover:-rotate-45">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                href="mailto:business@ninthwave.in"
                className="press inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-teal/25 bg-harbour/60 px-6 py-4 text-sm font-medium text-cloud backdrop-blur-md hover:border-teal/60 sm:w-auto"
              >
                <Mail className="h-4 w-4 text-teal" aria-hidden="true" />
                business@ninthwave.in
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="hero-fade relative border-t border-teal/10 bg-navy/40 backdrop-blur-md" style={d(0.7)}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 overflow-x-auto px-5 py-4 [scrollbar-width:none] sm:px-8">
          <ul className="flex items-center gap-6 sm:gap-10">
            {TELEMETRY.map((t) => (
              <li key={t.label} className="flex shrink-0 items-center gap-2.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase sm:text-[11px]">
                <span className="text-storm">{t.label}</span>
                <span className={t.tone}>{t.status}</span>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-5 font-mono-tech text-[10px] tracking-[0.16em] text-storm uppercase sm:text-[11px]">
            <LiveClock />
            <span className="scroll-cue relative hidden h-8 w-px overflow-hidden bg-teal/20 sm:block" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
