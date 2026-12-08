import Link from "next/link";
export default function ClosingBanner() {
  return (
    <section className="mx-auto w-full max-w-[75rem] px-4 pb-[5.5rem] sm:px-[2.25rem]">
      <div className="relative grid min-h-[16.25rem] grid-cols-1 items-center gap-[2rem] overflow-hidden rounded-[0.75rem] border border-[#1E63D6]/60 bg-[linear-gradient(110deg,#0B2E6B_0%,#1E63D6_100%)] px-4 py-6 text-white shadow-[0_0.5rem_1.5rem_rgba(11,46,107,0.14)] sm:px-[3rem] sm:py-[2.5rem] lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="pointer-events-none absolute -bottom-[7rem] -right-[5rem] h-[20rem] w-[20rem] rounded-full bg-[#70BDFF]/10 blur-[4rem]" />

        <div className="relative z-10">
          <p className="mb-[0.5rem] text-[0.625rem] font-bold uppercase tracking-[0.18em] text-[#B3E5FC]">
            THE NEXT HORIZON
          </p>

          <h2 className="max-w-[45rem] text-[clamp(1.5rem,5vw,2rem)] font-bold leading-[1.08] tracking-[-0.035em]">
            Be Part of the Next Chapter — Deerwalk MUN 4.0 awaits your voice.
          </h2>

          <p className="mt-[0.75rem] max-w-[43rem] text-[0.75rem] leading-[1.55] text-[#DCEEFF]">
            Join students from across the country for three days of debate,
            negotiation, and discussions on the global issues that matter.
          </p>
        </div>

        <Link
          href="/register"
          className="relative z-10 inline-flex items-center justify-center gap-[0.5rem] justify-self-start whitespace-nowrap rounded-full bg-[#0B2E6B] px-[1.5rem] py-[0.75rem] text-[0.625rem] font-bold uppercase tracking-[0.08em] text-white shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.18)] transition-colors hover:bg-[#071F4B] lg:justify-self-end"
        >
          REGISTER FOR MUN 4.0
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
