import Image from "next/image";
import {
  ArrowRight,
  Bot,
  Boxes,
  Code2,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Sparkles,
} from "lucide-react";
import WaveCanvas3D from "@/components/WaveCanvas3D";
import Navbar from "@/components/Navbar";
import TiltCard3D from "@/components/TiltCard3D";
import CopyBadge from "@/components/CopyBadge";

const SERVICES = [
  {
    number: "01",
    title: "Digital Experiences",
    tag: "WEB & COMMERCE",
    description:
      "Fast, responsive business websites, online stores with payments, and focused landing pages that open new markets.",
    deliverables: ["Business Websites", "E-Commerce Stores", "Landing Pages"],
    icon: Globe,
  },
  {
    number: "02",
    title: "Software & Business Systems",
    tag: "CUSTOM ENGINEERING",
    description:
      "Custom web applications, ERP modules, client portals, and API integrations built around how your business actually operates.",
    deliverables: ["Custom Web Apps", "ERP & Portals", "Workflow Systems"],
    icon: Code2,
  },
  {
    number: "03",
    title: "AI & Automation",
    tag: "PRACTICAL INTELLIGENCE",
    description:
      "Practical AI and process automation — billing, stock alerts, and follow-ups that run reliably and give your team hours back.",
    deliverables: ["Process Automation", "AI Assistants", "Smart Alerts"],
    icon: Bot,
  },
  {
    number: "04",
    title: "Digital Products",
    tag: "NINTHWAVE LABS",
    description:
      "Ninthwave's own SaaS platforms and reusable business tools, engineered for clarity, maintainability, and long-term scale.",
    deliverables: ["SaaS Platforms", "Reusable Tools", "Cloud Architecture"],
    icon: Boxes,
  },
];

const BUILD_TELEMETRY = [
  { label: "01 · CORE ARCHITECTURE", status: "ONLINE", tone: "teal" },
  { label: "02 · CLIENT ONBOARDING", status: "OPEN NOW", tone: "gold" },
  { label: "03 · FULL SHOWCASE", status: "COMPILING", tone: "storm" },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-navy text-cloud">
      {/* Interactive 3D WebGL Ocean Wave Background */}
      <WaveCanvas3D />

      {/* Subtle architectural grid & vignette over 3D canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-tech-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-gradient-to-b from-navy/55 via-navy/25 to-navy/95"
      />

      {/* Foreground Content */}
      <div className="relative z-20 flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          {/* HERO SECTION */}
          <section className="mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-24">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-teal/25 bg-harbour/80 px-3.5 py-1.5 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                <span className="font-mono-tech text-[11px] font-medium tracking-[0.16em] text-teal uppercase">
                  Technology &amp; Digital Systems · Workshop Live
                </span>
              </div>

              <h1 className="font-display text-4xl font-semibold tracking-tight text-cloud sm:text-6xl sm:leading-[1.06]">
                The <span className="text-gold">next wave</span> is compiling.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-storm sm:text-lg">
                Our full digital home at{" "}
                <span className="font-medium text-cloud">ninthwave.in</span> is
                currently in the workshop — engineered with the same craft we
                put into every client build. Meanwhile, we&apos;re live and
                shipping websites, custom software, and practical automation.
              </p>

              {/* Primary Actions */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://wa.me/916909792826?text=Hi%20Ninthwave%2C%20I%27d%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-navy shadow-lg shadow-teal/15 transition-all duration-200 hover:bg-gold hover:shadow-gold/20"
                >
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp us
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="mailto:business@ninthwave.in"
                  className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-harbour/70 px-6 py-3 text-sm font-medium text-cloud backdrop-blur-md transition-all duration-200 hover:border-teal/60 hover:bg-harbour"
                >
                  <Mail className="h-4 w-4 text-teal" />
                  business@ninthwave.in
                </a>
              </div>

              {/* Designer Build Telemetry Strip */}
              <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {BUILD_TELEMETRY.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-xl border border-teal/15 bg-harbour/65 px-4 py-3 backdrop-blur-md"
                  >
                    <span className="font-mono-tech text-[11px] tracking-wider text-storm">
                      {item.label}
                    </span>
                    <span
                      className={`font-mono-tech text-[11px] font-medium tracking-wider ${
                        item.tone === "gold"
                          ? "text-gold"
                          : item.tone === "teal"
                          ? "text-teal"
                          : "text-cloud/75"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FOUR WAVES OF SERVICE */}
          <section
            id="services"
            className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
          >
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-tech text-xs font-medium tracking-[0.18em] text-teal uppercase">
                  What we build
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-cloud sm:text-4xl">
                  Four waves of service.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-storm">
                Business outcome first, technology second. Every system is
                designed around how your team and customers actually work.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <TiltCard3D
                    key={service.number}
                    className="group rounded-2xl border border-teal/15 bg-harbour/75 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-teal/40 sm:p-7"
                  >
                    <div className="relative z-10 flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tech text-xs font-medium tracking-widest text-gold">
                            {service.number} · {service.tag}
                          </span>
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal/20 bg-navy/80 text-teal transition-colors group-hover:border-gold/40 group-hover:text-gold">
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>

                        <h3 className="font-display mt-5 text-xl font-semibold text-cloud sm:text-2xl">
                          {service.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-storm sm:text-[15px]">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2 border-t border-teal/10 pt-4">
                        {service.deliverables.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-teal/15 bg-navy/70 px-3 py-1 text-xs text-cloud/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard3D>
                );
              })}
            </div>
          </section>

          {/* BRAND STORY / PRINCIPLE STRIP */}
          <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <div className="relative overflow-hidden rounded-2xl border border-teal/15 bg-harbour/70 p-7 backdrop-blur-xl sm:p-10">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <p className="font-mono-tech text-[11px] tracking-[0.18em] text-teal uppercase">
                    Why Ninthwave
                  </p>
                  <p className="font-display mt-2 text-xl font-medium leading-snug text-cloud sm:text-2xl">
                    &ldquo;Technology is not the destination.{" "}
                    <span className="text-gold">Progress is.</span>&rdquo;
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-storm">
                    Named after Aivazovsky&apos;s{" "}
                    <span className="italic text-cloud/80">The Ninth Wave</span>
                    : the biggest wave in the storm, and the light breaking
                    through. We turn technical change into the lift your
                    business rises on.
                  </p>
                </div>

                <div className="shrink-0">
                  <Image
                    src="/brand/ninthwave-icon-color-on-dark.svg"
                    alt="Ninthwave N-wave emblem"
                    width={64}
                    height={64}
                    className="h-14 w-14 opacity-90 sm:h-16 sm:w-16"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* DIRECT CONTACT LAUNCHPAD */}
          <section
            id="contact"
            className="mx-auto max-w-6xl px-5 pt-8 pb-20 sm:px-8 sm:pb-24"
          >
            <div className="rounded-2xl border border-teal/20 bg-harbour/85 p-7 backdrop-blur-xl sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <p className="font-mono-tech text-xs font-medium tracking-[0.18em] text-gold uppercase">
                    Ready when you are
                  </p>
                  <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-cloud sm:text-3xl">
                    Have a project in mind while we finish ours?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-storm sm:text-base">
                    Reach out directly — no forms that go into a void. Tell us
                    what you&apos;re building and we&apos;ll map out the scope,
                    timeline, and clear pricing.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
                  {/* Phone / WhatsApp Card */}
                  <div className="flex flex-col justify-between rounded-xl border border-teal/15 bg-navy/80 p-4 transition-colors hover:border-teal/40">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal">
                        <Phone className="h-3.5 w-3.5" />
                        Call / WhatsApp
                      </span>
                      <CopyBadge label="phone number" value="+91 6909792826" />
                    </div>
                    <a
                      href="tel:+916909792826"
                      className="font-display mt-3 text-lg font-semibold text-cloud hover:text-gold transition-colors"
                    >
                      +91 69097 92826
                    </a>
                    <a
                      href="https://wa.me/916909792826"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 text-xs text-storm hover:text-teal transition-colors"
                    >
                      Chat on WhatsApp →
                    </a>
                  </div>

                  {/* Email Card */}
                  <div className="flex flex-col justify-between rounded-xl border border-teal/15 bg-navy/80 p-4 transition-colors hover:border-teal/40">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal">
                        <Mail className="h-3.5 w-3.5" />
                        Email
                      </span>
                      <CopyBadge label="email" value="business@ninthwave.in" />
                    </div>
                    <a
                      href="mailto:business@ninthwave.in"
                      className="font-display mt-3 truncate text-base font-semibold text-cloud hover:text-gold transition-colors sm:text-lg"
                    >
                      business@ninthwave.in
                    </a>
                    <span className="mt-1 text-xs text-storm">
                      Direct studio inbox
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="border-t border-teal/10 bg-navy/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-7 text-xs text-storm sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-3">
              <Image
                src="/brand/ninthwave-icon-color-on-dark.svg"
                alt="Ninthwave"
                width={20}
                height={20}
                className="h-5 w-5"
              />
              <span>
                <strong className="font-medium text-cloud">Ninthwave</strong> ·
                Technology &amp; Digital Systems
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-teal" />
                Dharmanagar, Tripura, India
              </span>
              <span className="text-storm/40">·</span>
              <span>The technology behind your next wave.</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
