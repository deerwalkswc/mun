import Image from "next/image";
import heroBg from "@/app/assets/images/bg.png";

export default function RegisterHero() {
  return (
    <section className="relative w-full overflow-hidden">
      <Image
        src={heroBg}
        alt=""
        priority
        sizes="100vw"
        className="h-auto w-full"
        aria-hidden="true"
      />

      <div className="absolute inset-0 z-[1] flex flex-col justify-start px-4 pt-24 pb-[22%] sm:px-5 sm:pt-28 sm:pb-[20%] md:px-6 md:pb-[18%] lg:px-8 lg:pt-32 lg:pb-[16%]">
        <div className="inline-flex w-fit max-w-full items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-[0_0.125rem_0.5rem_rgba(4,48,107,0.08)] sm:gap-[0.625rem] sm:px-[1.125rem]">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FFD33D]" />
          <p className="whitespace-nowrap text-[0.625rem] font-bold uppercase leading-none tracking-[0.06em] text-[#1E63D6] sm:text-[0.6875rem]">
            Join the Debate
          </p>
        </div>

        <h1 className="mt-4 break-words text-[clamp(2.25rem,11vw,4rem)] font-bold leading-[1.05] tracking-normal sm:mt-5">
          <span className="text-white">Regis</span>
          <span className="text-[#1896FC]">tration</span>
        </h1>

        <p className="mt-3 max-w-[22rem] text-[0.8125rem] font-medium leading-snug text-white/90 sm:mt-3.5 sm:max-w-[26rem] sm:text-[0.875rem] sm:leading-relaxed md:max-w-[28rem] md:text-[0.9375rem]">
          Take part in an enriching Model UN experience. Complete the form below
          to secure your spot.
        </p>
      </div>
    </section>
  );
}
