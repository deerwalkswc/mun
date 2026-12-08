import { withBasePath } from "@/app/utils/withBasePath";

const BG_IMAGE = withBasePath("/legacy/bg.webp");

export default function LegacyHeader() {
  return (
    <>
      <section className="relative w-full overflow-hidden">
        {/* Full banner so the bottom wave is not cropped by bg-cover */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BG_IMAGE}
          alt=""
          aria-hidden
          className="pointer-events-none block h-auto w-full select-none"
        />

        <div className="absolute inset-0">
          <div className="absolute left-4 top-[6.5rem] flex h-[1.8125rem] items-center gap-[0.625rem] rounded-full bg-white px-[0.875rem] shadow-[0_0.125rem_0.5rem_rgba(4,48,107,0.08)] sm:left-[2.25rem] sm:px-[1.125rem] lg:left-[4.75rem]">
            <span className="h-[0.625rem] w-[0.625rem] shrink-0 rounded-full bg-[#FFD33D]" />
            <p className="whitespace-nowrap text-[0.6875rem] font-bold uppercase leading-none tracking-[0.06em] text-[#1E63D6]">
              DIPLOMATIC ARCHIVE · 3RD EDITION
            </p>
          </div>

          <div className="absolute left-4 top-[10.875rem] sm:left-[2.25rem] lg:left-[4.75rem]">
            <h1 className="text-[clamp(2.5rem,10vw,4rem)] font-bold leading-none tracking-normal">
              <span className="text-white">OUR </span>
              <span className="text-[#1896FC]">LEGACY</span>
            </h1>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[80rem] px-4 pt-[0.75rem] sm:px-[2.25rem]">
        <p className="text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#1E63D6]">
          EXECUTIVE ARCHIVES & VISUAL RETROSPECTIVE
        </p>

        <h2 className="mt-[0.375rem] text-[clamp(1.5rem,5vw,2rem)] font-bold leading-[1.15] tracking-[-0.035em] text-[#0B2E6B]">
          Secretariat Leadership &amp; Edition Glimpses
        </h2>

        <div className="mt-[0.75rem] h-px w-full bg-[#1E63D6]/20" />
      </div>
    </>
  );
}
