import { withBasePath } from "@/app/utils/withBasePath";

export default function OrganizerHero() {
  return (
    <section
      className="relative isolate flex min-h-[28.125rem] items-center overflow-hidden px-[max(1.5rem,calc((100vw-86rem)/2))] pt-28 pb-24 text-white max-[42rem]:min-h-[22rem] max-[42rem]:px-5 max-[42rem]:pt-[7.5rem] max-[42rem]:pb-[5.5rem]"
      aria-labelledby="team-page-title"
    >
      <img
        className="pointer-events-none absolute -top-[5.0625rem] left-1/2 -z-[1] h-auto w-[max(100%,80.375rem)] max-w-none -translate-x-1/2 max-[42rem]:right-0 max-[42rem]:left-auto max-[42rem]:w-[80.375rem] max-[42rem]:translate-x-0"
        src={withBasePath("/organizers/hero-background.svg")}
        alt=""
        aria-hidden="true"
      />
      <div className="relative z-[2] mx-auto w-[min(100%,86rem)] -translate-y-[1.21875rem] max-[42rem]:translate-y-0">
        <h1
          id="team-page-title"
          className="m-0 ml-[1.8125rem] text-[4.6875rem] leading-[0.98] font-bold tracking-[-0.12rem] text-white max-[56rem]:text-[4rem] max-[42rem]:ml-0 max-[42rem]:text-[3rem] max-[42rem]:tracking-[-0.08rem] max-[24rem]:text-[2.25rem]"
        >
          MEET THE <span className="text-[#309cf0]">TEAM</span>
        </h1>
      </div>
    </section>
  );
}
