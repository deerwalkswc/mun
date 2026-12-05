
import OrganizerHero from "./OrganizerHero";
import TeamSection from "./OrganizerTeamSection";
import { teamSections } from "./OrganizerTeamData";

export default function OrganizerPage() {
  return (
    <main
      className="
        min-h-screen overflow-hidden
        bg-[radial-gradient(ellipse_at_82%_25%,rgb(255_255_255_/_62%),transparent_34rem),linear-gradient(135deg,#e5f3fc,#cce5f7_70%,#d7ecfa)]
        text-[#123b77]
      "
    >
      <OrganizerHero />

      {/* Main Content */}
      <div
        className="
          relative z-[2] mx-auto
          w-[min(calc(100%-3rem),80rem)]
          px-12 pb-14

          max-[56rem]:px-8

          max-[42rem]:w-[min(calc(100%-2rem),76rem)]
          max-[42rem]:px-0
          max-[42rem]:pt-6
        "
      >
        {/* Organization Badges */}
        <div
          className="
            -mt-[1.15rem] mb-12
            flex flex-wrap items-center gap-3.5

            max-[56rem]:mt-0
            max-[56rem]:justify-center
            max-[56rem]:mb-10

            max-[42rem]:mb-9
          "
        >
          <span
            className="
              inline-flex max-w-full items-center gap-2
              rounded-full
              border border-[#c5e0f3]
              bg-[rgb(255_255_255_/_92%)]
              px-[0.85rem] py-[0.5rem]
              text-xs font-medium leading-[1.3]
              text-[#426c99]
              shadow-[0_0.3rem_1rem_rgb(29_86_137_/_6%)]
              sm:text-sm
            "
          >
            <svg
              className="
                h-[0.9rem] w-[0.9rem] shrink-0
                fill-none stroke-[#2782cd]
                [stroke-linecap:round]
                [stroke-linejoin:round]
                [stroke-width:1.4]
              "
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <circle cx="8" cy="8" r="6" />
              <path d="m5.5 8 1.7 1.7L10.8 6" />
            </svg>

            Accredited Student Secretariat
          </span>

          <span
            className="
              inline-flex max-w-full items-center gap-2
              rounded-full
              border border-[#c5e0f3]
              bg-[rgb(255_255_255_/_92%)]
              px-[0.85rem] py-[0.5rem]
              text-xs font-medium leading-[1.3]
              text-[#426c99]
              shadow-[0_0.3rem_1rem_rgb(29_86_137_/_6%)]
              sm:text-sm
            "
          >
            <svg
              className="
                h-[0.9rem] w-[0.9rem] shrink-0
                fill-none stroke-[#2782cd]
                [stroke-linecap:round]
                [stroke-linejoin:round]
                [stroke-width:1.4]
              "
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <path d="M13 6.7c0 3.2-5 7.3-5 7.3S3 9.9 3 6.7a5 5 0 1 1 10 0Z" />
              <circle cx="8" cy="6.5" r="1.5" />
            </svg>

            Kathmandu Valley Directorate
          </span>
        </div>

        {/* Organizer Sections */}
        {teamSections.map((section) => (
          <TeamSection
            key={section.id}
            section={section}
          />
        ))}
      </div>
    </main>
  );
}
