import Image from "next/image";

export default function Preloader() {
  return (
    <div
      aria-hidden="true"
      className="preloader pointer-events-none fixed inset-0 z-[90] flex flex-col items-center justify-center gap-8 bg-navy"
    >
      <Image
        src="/brand/ninthwave-icon-color-on-dark.svg"
        alt=""
        width={72}
        height={72}
        priority
        className="preloader-mark h-16 w-16 sm:h-20 sm:w-20"
      />
      <div className="flex w-48 flex-col items-center gap-3 sm:w-64">
        <div className="h-px w-full overflow-hidden bg-teal/15">
          <div className="preloader-bar h-full w-full bg-gold" />
        </div>
        <span className="preloader-label font-mono-tech text-[10px] tracking-[0.3em] text-storm uppercase">
          Summoning the ninth wave
        </span>
      </div>
    </div>
  );
}
