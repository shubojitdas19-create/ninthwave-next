import type { CSSProperties } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import SplitText from "@/components/motion/SplitText";
import Magnetic from "@/components/motion/Magnetic";
import CopyBadge from "@/components/CopyBadge";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <p data-reveal="up" className="font-mono-tech text-xs tracking-[0.22em] text-gold uppercase">
        Ready when you are
      </p>

      <div className="mt-6 flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
        <h2
          data-reveal="words"
          className="font-display max-w-[12ch] text-[clamp(2.8rem,9vw,8rem)] leading-[0.92] font-semibold tracking-[-0.05em] text-cloud"
        >
          <SplitText
            stagger={0.06}
            segments={[{ text: "Let's build your" }, { text: "next wave.", className: "text-gold" }]}
          />
        </h2>

        <div data-reveal="up" style={d(0.2)} className="flex justify-start lg:justify-end">
          <Magnetic strength={0.4}>
            <a
              href="https://wa.me/916909792826?text=Hi%20Ninthwave%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Go"
              className="press group relative flex h-40 w-40 flex-col items-center justify-center gap-2 overflow-hidden rounded-full bg-teal text-navy sm:h-52 sm:w-52"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full rounded-full bg-gold transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
              />
              <ArrowUpRight className="relative h-7 w-7 transition-transform duration-500 group-hover:rotate-45 sm:h-8 sm:w-8" aria-hidden="true" />
              <span className="relative text-base font-semibold sm:text-lg">Start a project</span>
            </a>
          </Magnetic>
        </div>
      </div>

      <div data-reveal="line" className="mt-10 h-px w-full bg-teal/20 sm:mt-14" />

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        <p data-reveal="up" className="max-w-sm text-pretty text-base leading-relaxed text-storm">
          No forms that go into a void. Tell us what you&apos;re building and we&apos;ll map out
          scope, timeline, and clear pricing.
        </p>

        <div
          data-reveal="up"
          style={d(0.1)}
          className="flex flex-col gap-4 rounded-3xl border border-teal/15 bg-harbour/70 p-6 backdrop-blur-md transition-colors hover:border-teal/40"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-teal">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call / WhatsApp
            </span>
            <CopyBadge label="phone number" value="+91 6909792826" />
          </div>
          <a
            href="tel:+916909792826"
            className="font-display text-2xl font-semibold tracking-tight text-cloud transition-colors hover:text-gold sm:text-3xl"
          >
            +91 69097 92826
          </a>
        </div>

        <div
          data-reveal="up"
          style={d(0.2)}
          className="flex flex-col gap-4 rounded-3xl border border-teal/15 bg-harbour/70 p-6 backdrop-blur-md transition-colors hover:border-teal/40"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-teal">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email
            </span>
            <CopyBadge label="email" value="business@ninthwave.in" />
          </div>
          <a
            href="mailto:business@ninthwave.in"
            className="font-display truncate text-xl font-semibold tracking-tight text-cloud transition-colors hover:text-gold sm:text-2xl"
          >
            business@ninthwave.in
          </a>
        </div>
      </div>
    </section>
  );
}
