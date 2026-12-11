"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Bot, Boxes, Code2, Globe } from "lucide-react";
import { clamp } from "@/lib/motion";
import { sound } from "@/lib/sound";

const SERVICES = [
  {
    number: "01",
    title: "Digital Experiences",
    tag: "Web & Commerce",
    description:
      "Fast, responsive business websites, online stores with payments, and focused landing pages that open new markets.",
    deliverables: ["Business Websites", "E-Commerce Stores", "Landing Pages"],
    icon: Globe,
    image: "/services/web.png",
    alt: "Floating glass browser windows showing storefront layouts lit in teal and gold",
    readout: "render · 98 lighthouse",
  },
  {
    number: "02",
    title: "Software & Business Systems",
    tag: "Custom Engineering",
    description:
      "Custom web applications, ERP modules, client portals, and API integrations built around how your business actually operates.",
    deliverables: ["Custom Web Apps", "ERP & Portals", "Workflow Systems"],
    icon: Code2,
    image: "/services/software.png",
    alt: "Interlocking machined modules connected by glowing teal data channels",
    readout: "modules · synced",
  },
  {
    number: "03",
    title: "AI & Automation",
    tag: "Practical Intelligence",
    description:
      "Practical AI and process automation — billing, stock alerts, and follow-ups that run reliably and give your team hours back.",
    deliverables: ["Process Automation", "AI Assistants", "Smart Alerts"],
    icon: Bot,
    image: "/services/ai.png",
    alt: "A glass cube holding a glowing neural lattice of teal and gold nodes",
    readout: "agents · running",
  },
  {
    number: "04",
    title: "Digital Products",
    tag: "Ninthwave Labs",
    description:
      "Ninthwave's own SaaS platforms and reusable business tools, engineered for clarity, maintainability, and long-term scale.",
    deliverables: ["SaaS Platforms", "Reusable Tools", "Cloud Architecture"],
    icon: Boxes,
    image: "/services/products.png",
    alt: "Stacked slate tiles and frosted glass panels glowing teal between layers",
    readout: "labs · shipping",
  },
];

export default function ServiceStack() {
  const listRef = useRef<HTMLOListElement>(null);
  const slotRefs = useRef<(HTMLLIElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stuck = SERVICES.map(() => false);
    const cardIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const i = Number((entry.target as HTMLElement).dataset.index);
          if (entry.isIntersecting && !stuck[i]) {
            stuck[i] = true;
            entry.target.classList.add("is-live");
            sound.whoosh(i);
          } else if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
            stuck[i] = false;
          }
        });
      },
      { rootMargin: "0px 0px -45% 0px", threshold: 0 },
    );
    cardRefs.current.forEach((c) => c && cardIO.observe(c));

    if (reduced) return () => cardIO.disconnect();

    let raf = 0;
    let inView = false;
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    io.observe(list);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inView) return;
      const vh = window.innerHeight;
      const slots = slotRefs.current;
      for (let i = 0; i < slots.length; i++) {
        const card = cardRefs.current[i];
        const shade = shadeRefs.current[i];
        const media = mediaRefs.current[i];
        const slot = slots[i];
        const next = slots[i + 1];
        if (!card || !slot) continue;
        const a = slot.getBoundingClientRect();
        let overlap = 0;
        if (next) {
          const b = next.getBoundingClientRect();
          overlap = clamp((a.bottom - b.top) / a.height, 0, 1);
        }
        const depth = slots.length - 1 - i;
        const scale = 1 - overlap * (0.05 + depth * 0.012);
        card.style.transform = `scale(${scale.toFixed(4)}) rotateX(${(overlap * 6).toFixed(2)}deg)`;
        if (shade) shade.style.opacity = (overlap * 0.65).toFixed(3);
        if (media) {
          const rel = clamp((a.top + a.height / 2) / vh - 0.5, -1, 1);
          media.style.transform = `translate3d(0, ${(rel * -28).toFixed(2)}px, 0) scale(${(1.14 + overlap * 0.08).toFixed(4)})`;
        }
      }
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      cardIO.disconnect();
    };
  }, []);

  const handleSpot = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <ol ref={listRef} className="flex flex-col gap-[6vh] [perspective:1400px]">
      {SERVICES.map((service, i) => {
        const Icon = service.icon;
        return (
          <li
            key={service.number}
            ref={(el) => {
              slotRefs.current[i] = el;
            }}
            className="sticky"
            style={{ top: `calc(5rem + ${i * 0.9}rem)` }}
          >
            <article
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              data-index={i}
              onPointerMove={handleSpot}
              className="service-card group relative flex origin-top flex-col gap-5 overflow-hidden rounded-[1.75rem] border border-teal/15 bg-harbour/90 p-4 shadow-2xl shadow-navy/60 backdrop-blur-md will-change-transform sm:gap-8 sm:p-8 lg:min-h-[min(32rem,70svh)] lg:flex-row lg:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(114,185,201,0.13), rgba(232,201,139,0.05) 40%, transparent 70%)",
                }}
              />

              <figure className="card-media relative order-first h-44 shrink-0 overflow-hidden rounded-[1.25rem] border border-teal/15 bg-navy sm:h-64 lg:order-last lg:h-auto lg:w-[46%]">
                <div
                  ref={(el) => {
                    mediaRefs.current[i] = el;
                  }}
                  className="absolute inset-0 scale-[1.14] will-change-transform"
                >
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 92vw"
                    className="card-img object-cover"
                  />
                </div>
                <div aria-hidden="true" className="card-grid pointer-events-none absolute inset-0" />
                <div aria-hidden="true" className="card-scan pointer-events-none absolute inset-x-0 h-24" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/20" />

                <span aria-hidden="true" className="card-corner top-3 left-3 border-t border-l" />
                <span aria-hidden="true" className="card-corner top-3 right-3 border-t border-r" />
                <span aria-hidden="true" className="card-corner bottom-3 left-3 border-b border-l" />
                <span aria-hidden="true" className="card-corner right-3 bottom-3 border-r border-b" />

                <figcaption className="font-mono-tech absolute inset-x-4 bottom-3 flex items-center justify-between gap-3 text-[10px] tracking-[0.18em] text-cloud/80 uppercase">
                  <span className="flex items-center gap-2">
                    <span className="live-dot h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                    {service.readout}
                  </span>
                  <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((b) => (
                      <span
                        key={b}
                        className="eq-bar w-[2px] rounded-full bg-teal"
                        data-on="true"
                        style={{ animationDelay: `${b * -0.17 - i * 0.3}s` }}
                      />
                    ))}
                  </span>
                </figcaption>
              </figure>

              <div className="relative flex flex-1 flex-col justify-between gap-6 px-1 pb-1 sm:px-0">
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute -right-2 -bottom-8 text-[clamp(7rem,26vw,16rem)] leading-none font-bold tracking-[-0.06em] text-transparent transition-transform duration-700 [-webkit-text-stroke:1px_rgba(232,201,139,0.16)] group-hover:-translate-y-3 sm:-bottom-12"
                >
                  {service.number}
                </span>

                <div className="relative flex items-start justify-between gap-4">
                  <span className="font-mono-tech text-[11px] font-medium tracking-[0.22em] text-gold uppercase">
                    Wave {service.number} / 04 · {service.tag}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-teal/25 bg-navy/70 text-teal transition-all duration-500 group-hover:rotate-[-12deg] group-hover:border-gold/50 group-hover:text-gold sm:h-14 sm:w-14">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </span>
                </div>

                <div className="relative max-w-2xl">
                  <h3 className="font-display text-balance text-[clamp(1.85rem,5vw,3.6rem)] leading-[1] font-semibold tracking-[-0.035em] text-cloud">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-storm sm:mt-5 sm:text-lg">
                    {service.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2 sm:mt-8">
                    {service.deliverables.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-teal/20 bg-navy/60 px-3 py-1.5 text-xs text-cloud/85 sm:px-3.5 sm:text-sm"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                aria-hidden="true"
                ref={(el) => {
                  shadeRefs.current[i] = el;
                }}
                className="pointer-events-none absolute inset-0 bg-navy opacity-0"
              />
            </article>
          </li>
        );
      })}
    </ol>
  );
}
