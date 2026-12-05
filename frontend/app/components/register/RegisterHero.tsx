import Image from "next/image";
import heroBg from "@/app/assets/images/bg.png";

export default function RegisterHero() {
  return (
    <section className="relative w-full">
      <div className="relative aspect-[5120/1380] w-full">
        <Image
          src={heroBg}
          alt=""
          priority
          sizes="100vw"
          className="object-cover object-top"
          aria-hidden="true"
        />

        <div className="absolute inset-0 z-[1]">
          <div className="flex h-full w-full flex-col justify-center px-3 pb-10 pt-20 sm:px-4 sm:pb-12 sm:pt-24 md:px-5 lg:px-6">
            <div className="inline-flex w-fit items-center gap-[0.625rem] rounded-full bg-white px-[0.875rem] py-1.5 shadow-[0_0.125rem_0.5rem_rgba(4,48,107,0.08)] sm:px-[1.125rem]">
              <span className="h-[0.625rem] w-[0.625rem] shrink-0 rounded-full bg-[#FFD33D]" />
              <p className="whitespace-nowrap text-[0.6875rem] font-bold uppercase leading-none tracking-[0.06em] text-[#1E63D6]">
                Join the Debate
              </p>
            </div>

            <h1 className="mt-5 text-[clamp(2.75rem,8vw,4rem)] font-bold leading-none tracking-normal">
              <span className="text-white">Regis</span>
              <span className="text-[#1896FC]">tration</span>
            </h1>

            <p className="mt-4 max-w-[30rem] text-[0.875rem] font-medium leading-relaxed text-white/90 sm:text-[0.9375rem]">
              Take part in an enriching Model UN experience. Complete the form
              below to secure your spot.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
