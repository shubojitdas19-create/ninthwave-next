import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import MotionRoot from "@/components/motion/MotionRoot";
import SoundRoot from "@/components/motion/SoundRoot";
import Cursor from "@/components/motion/Cursor";

export interface LegalSection {
  title: string;
  body: (string | { list: string[] })[];
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  effectiveDate: string;
  summary: string;
  sections: LegalSection[];
  activePath: "/terms" | "/privacy" | "/refund-policy" | "/delivery-policy";
}

const LEGAL_NAV = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/delivery-policy", label: "Delivery Policy" },
] as const;

export default function LegalPage({
  eyebrow,
  title,
  effectiveDate,
  summary,
  sections,
  activePath,
}: LegalPageProps) {
  return (
    <div className="relative min-h-screen bg-navy text-cloud">
      <MotionRoot />
      <SoundRoot />
      <Cursor />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 bg-tech-grid" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-gradient-to-b from-navy/60 via-navy/25 to-navy/95"
      />

      <div className="relative z-20 flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto w-full max-w-4xl flex-1 px-5 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-24">
          <Link
            href="/"
            className="press inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] text-teal uppercase transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Ninthwave
          </Link>

          <header className="mt-8 border-b border-teal/15 pb-8">
            <p className="font-mono-tech text-xs tracking-[0.22em] text-gold uppercase">
              {eyebrow}
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-cloud">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-storm sm:text-lg">
              {summary}
            </p>
            <p className="mt-4 font-mono-tech text-[11px] tracking-[0.16em] text-cloud/60 uppercase">
              Last updated: {effectiveDate} · Applicable to Ninthwave (ninthwave.in)
            </p>
          </header>

          <nav
            aria-label="Legal documents"
            className="mt-6 flex flex-wrap gap-2"
          >
            {LEGAL_NAV.map((item) => {
              const active = item.href === activePath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] tracking-[0.1em] uppercase transition-colors ${
                    active
                      ? "border-gold/50 bg-gold/10 text-gold"
                      : "border-teal/15 bg-harbour/50 text-storm hover:border-teal/40 hover:text-cloud"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-10 space-y-8">
            {sections.map((section, idx) => (
              <section
                key={section.title}
                className="rounded-2xl border border-teal/15 bg-harbour/50 p-6 backdrop-blur-sm sm:p-8"
              >
                <h2 className="font-display flex items-baseline gap-3 text-xl font-semibold tracking-tight text-cloud sm:text-2xl">
                  <span className="font-mono-tech text-xs text-gold">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{section.title}</span>
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-storm sm:text-[15px]">
                  {section.body.map((block, bIdx) =>
                    typeof block === "string" ? (
                      <p key={bIdx}>{block}</p>
                    ) : (
                      <ul key={bIdx} className="list-disc space-y-2 pl-5 text-cloud/85">
                        {block.list.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    )
                  )}
                </div>
              </section>
            ))}
          </div>

          <aside className="mt-10 rounded-2xl border border-gold/25 bg-harbour/70 p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-cloud">
              Grievance &amp; Legal Contact
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-storm">
              For questions, billing disputes, refund requests, or data-privacy inquiries under
              Indian law, contact Ninthwave directly:
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 font-mono-tech text-xs text-cloud/90">
              <span>Business Name: Ninthwave</span>
              <span>Location: Dharmanagar, Tripura, India</span>
              <a href="mailto:business@ninthwave.in" className="text-teal hover:text-gold">
                Email: business@ninthwave.in
              </a>
              <a href="tel:+916909792826" className="text-teal hover:text-gold">
                Phone: +91 69097 92826
              </a>
            </div>
          </aside>
        </main>

        <Footer />
      </div>
    </div>
  );
}
