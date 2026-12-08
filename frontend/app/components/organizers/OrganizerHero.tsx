import { withBasePath } from "@/app/utils/withBasePath";

export default function OrganizerHero() {
  return (
    <section
      className="
        relative isolate flex min-h-[28.125rem] items-center
        overflow-hidden
        px-[max(1.5rem,calc((100vw-86rem)/2))]
        pt-28 pb-24 text-white

        max-[64rem]:min-h-[24rem]
        max-[64rem]:px-8
        max-[64rem]:pt-20
        max-[64rem]:pb-16

        max-[42rem]:min-h-[20rem]
        max-[42rem]:px-5
        max-[42rem]:pt-16
        max-[42rem]:pb-12

        max-[24rem]:min-h-[18rem]
      "
      aria-labelledby="team-page-title"
    >
      {/* Original Banner Background */}
      <img
        className="
          pointer-events-none absolute
          -top-[5.0625rem] left-1/2 -z-[1]
          h-auto w-[max(100%,80.375rem)]
          max-w-none -translate-x-1/2

          max-[64rem]:top-0
          max-[64rem]:right-0
          max-[64rem]:left-auto
          max-[64rem]:h-full
          max-[64rem]:w-auto
          max-[64rem]:translate-x-0
        "
        src={withBasePath("/organizers/hero-background.webp")}
        alt=""
        aria-hidden="true"
      />

      {/* Banner Heading */}
      <div
        className="
          relative z-[2] mx-auto
          w-full max-w-[86rem]
          -translate-y-[1.21875rem]
          text-left

          max-[64rem]:translate-y-0
        "
      >
        <h1
          id="team-page-title"
          className="
    m-0 ml-[1.8125rem]
    text-[4.6875rem]
    leading-[0.98]
    font-bold
    tracking-[-0.12rem]
    text-white

    max-[64rem]:ml-4
    max-[64rem]:text-[clamp(2rem,5vw,3.25rem)]
    max-[64rem]:tracking-[-0.06rem]

    max-[42rem]:ml-0
    max-[42rem]:text-[clamp(1.75rem,7vw,2.5rem)]
    max-[42rem]:leading-[1.1]
    max-[42rem]:tracking-[-0.04rem]

    max-[24rem]:text-[1.75rem]
  "
        >
          <span className="mr-3 max-[42rem]:mr-0 max-[42rem]:block">
            MEET THE
          </span>
          <span className="text-[#309cf0] max-[42rem]:block max-[42rem]:mt-2">
            TEAM
          </span>
        </h1>
      </div>
    </section>
  );
}
