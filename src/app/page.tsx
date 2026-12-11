import Image from "next/image";
import WaveCanvas3D from "@/components/WaveCanvas3D";
import Navbar from "@/components/Navbar";
import ServiceStack from "@/components/ServiceStack";
import Hero from "@/components/sections/Hero";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import MotionRoot from "@/components/motion/MotionRoot";
import Cursor from "@/components/motion/Cursor";
import SoundRoot from "@/components/motion/SoundRoot";
import Preloader from "@/components/motion/Preloader";
import Marquee from "@/components/motion/Marquee";
import SplitText from "@/components/motion/SplitText";
import ScrollWords from "@/components/motion/ScrollWords";

const CAPABILITIES = ["Websites", "E-Commerce", "Custom Software", "ERP & Portals"];
const CAPABILITIES_ALT = ["AI Automation", "SaaS Platforms", "Cloud Architecture", "Smart Alerts"];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-navy text-cloud">
      <Preloader />
      <MotionRoot />
      <SoundRoot />
      <Cursor />
      <WaveCanvas3D />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 bg-tech-grid" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-gradient-to-b from-navy/40 via-navy/10 to-navy/90"
      />
      <div aria-hidden="true" className="grain" />

      <div className="relative z-20 flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          <Hero />

          <section aria-label="Capabilities" className="flex flex-col gap-4 overflow-hidden border-y border-teal/10 bg-navy/50 py-6 backdrop-blur-sm sm:gap-6 sm:py-10">
            <Marquee items={CAPABILITIES} direction={1} />
            <Marquee items={CAPABILITIES_ALT} direction={-1} outline />
          </section>

          <section id="services" className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
            <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-12 lg:flex-row lg:items-end">
              <div>
                <p data-reveal="up" className="font-mono-tech text-xs tracking-[0.22em] text-teal uppercase">
                  What we build
                </p>
                <h2
                  data-reveal="words"
                  className="font-display mt-4 text-[clamp(2.6rem,8vw,7rem)] leading-[0.92] font-semibold tracking-[-0.05em] text-cloud"
                >
                  <SplitText segments={[{ text: "Four waves" }, { text: "of service.", className: "text-storm" }]} />
                </h2>
              </div>
              <p data-reveal="up" className="max-w-sm text-pretty text-base leading-relaxed text-storm">
                Business outcome first, technology second. Every system is designed around how
                your team and customers actually work.
              </p>
            </div>

            <ServiceStack />
          </section>

          <section id="manifesto" className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-24">
            <div className="mb-8 flex items-center gap-4">
              <Image
                src="/brand/ninthwave-icon-color-on-dark.svg"
                alt=""
                width={40}
                height={40}
                className="h-9 w-9 sm:h-10 sm:w-10"
              />
              <span className="font-mono-tech text-xs tracking-[0.22em] text-teal uppercase">
                Why Ninthwave
              </span>
              <span data-reveal="line" className="h-px flex-1 bg-teal/20" />
            </div>

            <ScrollWords
              segments={[
                { text: "Technology is not the destination." },
                { text: "Progress is.", className: "text-gold" },
                { text: "Named after Aivazovsky's" },
                { text: "The Ninth Wave", className: "text-teal" },
                {
                  text: "— the biggest wave in the storm, and the light breaking through. We turn technical change into the lift your business rises on.",
                },
              ]}
            />
          </section>

          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}
