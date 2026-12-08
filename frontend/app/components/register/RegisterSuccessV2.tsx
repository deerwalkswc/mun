import MUNLogo from "@/app/assets/icons/MUNLogo";
import Link from "next/link";

export default function RegisterSuccessV2() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#E8F4FC] px-4 py-24">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]"
        aria-hidden="true"
      >
        <MUNLogo
          width={520}
          height={470}
          className="h-[18rem] w-auto sm:h-[22rem] md:h-[26rem]"
        />
      </div>

      <div className="relative z-[1] flex flex-col items-center text-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 sm:h-32 sm:w-32">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-14 w-14 sm:h-16 sm:w-16"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <h1 className="mt-8 text-[clamp(1.75rem,5vw,2.5rem)] font-bold tracking-tight text-[#0B2E6B]">
          You&apos;re registered
        </h1>

        <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-[#5B7394]">
          Payment details and next steps will be emailed to you.
        </p>

        <Link
          href="/"
          className="mt-8 text-sm font-semibold text-[#1E63D6] underline-offset-4 hover:underline"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
