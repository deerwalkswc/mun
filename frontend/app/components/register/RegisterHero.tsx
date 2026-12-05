import { withBasePath } from "@/app/utils/withBasePath";

export default function RegisterHero() {
  return (
    <section className="relative h-[22rem] w-full overflow-hidden sm:h-[24rem] lg:h-[26rem]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${withBasePath("/legacy/bg.svg")}')`,
        }}
        aria-hidden="true"
      />

      <div className="absolute left-4 top-[6.5rem] flex h-[1.8125rem] items-center gap-[0.625rem] rounded-full bg-white px-[0.875rem] shadow-[0_0.125rem_0.5rem_rgba(4,48,107,0.08)] sm:left-[2.25rem] sm:px-[1.125rem] lg:left-[4.75rem]">
        <span className="h-[0.625rem] w-[0.625rem] shrink-0 rounded-full bg-[#FFD33D]" />
        <p className="whitespace-nowrap text-[0.6875rem] font-bold uppercase leading-none tracking-[0.06em] text-[#1E63D6]">
          Join the Debate
        </p>
      </div>

      <div className="absolute left-4 top-[10.25rem] max-w-[36rem] sm:left-[2.25rem] sm:top-[10.875rem] lg:left-[4.75rem]">
        <h1 className="text-[clamp(2.5rem,10vw,4rem)] font-bold leading-none tracking-normal">
          <span className="text-white">Regis</span>
          <span className="text-[#1896FC]">tration</span>
        </h1>

        <p className="mt-3 max-w-[28rem] text-[0.875rem] font-medium leading-relaxed text-white/90 sm:mt-4 sm:text-[0.9375rem]">
          Take part in an enriching Model UN experience. Complete the form below
          to secure your spot.
        </p>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 leading-[0]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="h-[3.25rem] w-full sm:h-[4rem]"
        >
          <path
            d="M0,48 C180,78 360,18 540,42 C720,66 900,84 1080,54 C1260,24 1350,18 1440,36 L1440,90 L0,90 Z"
            fill="#EAF4FB"
          />
        </svg>
      </div>
    </section>
  );
}
