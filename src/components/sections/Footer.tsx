import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import SplitText from "@/components/motion/SplitText";
import LiveClock from "@/components/motion/LiveClock";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-teal/10 bg-navy/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 pt-10 sm:px-8">
        <div className="flex flex-col justify-between gap-6 text-sm text-storm sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Image src="/brand/ninthwave-icon-color-on-dark.svg" alt="" width={24} height={24} className="h-6 w-6" />
            <span>
              <strong className="font-medium text-cloud">Ninthwave</strong> · Technology &amp; Digital Systems
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              Dharmanagar, Tripura
            </span>
            <LiveClock />
          </div>
        </div>

        <p
          data-reveal="words"
          className="font-display -mb-[0.18em] text-center text-[clamp(4.5rem,21vw,20rem)] leading-none font-bold tracking-[-0.07em] text-cloud/95"
        >
          <SplitText stagger={0.05} segments={[{ text: "ninthwave" }]} />
        </p>
      </div>
      <div className="relative border-t border-teal/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-xs text-storm sm:flex-row sm:items-center sm:px-8">
          <p>© {new Date().getFullYear()} Ninthwave · The technology behind your next wave.</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/terms" className="transition-colors hover:text-cloud">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-cloud">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="transition-colors hover:text-cloud">
              Refund Policy
            </Link>
            <Link href="/delivery-policy" className="transition-colors hover:text-cloud">
              Delivery Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
