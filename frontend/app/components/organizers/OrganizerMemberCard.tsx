
import type { TeamMember } from "./OrganizerTeamData";
import { withBasePath } from "@/app/utils/withBasePath";

export default function MemberCard({
  member,
  showRolePill = false,
  singleLineName = false,
}: {
  member: TeamMember;
  showRolePill?: boolean;
  singleLineName?: boolean;
}) {
  const roleClasses = showRolePill
    ? "mt-1.5 mb-0 inline-block rounded-full border border-[#c4e0f5] bg-[#edf7ff] px-[0.55rem] py-[0.125rem] text-xs leading-[1.3333] font-medium text-[#245c94] max-[42rem]:text-[0.5625rem]"
    : "mt-2 mb-0 text-sm leading-[1.4] font-medium text-[#176fc4]";

  // External images keep their original URLs.
  // Local images use the project's base path.
  const portraitSrc = member.portrait.startsWith("http")
    ? member.portrait
    : withBasePath(member.portrait);

  return (
    <article
      className="
        flex min-w-0 flex-col gap-1 overflow-hidden
        rounded-xl border border-[rgb(255_255_255_/_86%)]
        bg-[rgb(255_255_255_/_78%)]
        p-5
        shadow-[0_0.4rem_1.2rem_rgb(28_78_128_/_8%),0_0.05rem_0.2rem_rgb(28_78_128_/_5%)]
        transition-[transform,box-shadow] duration-[180ms]
        [transition-timing-function:ease]
        hover:[transform:translateY(-0.2rem)]
        hover:shadow-[0_0.8rem_1.7rem_rgb(28_78_128_/_13%),0_0.05rem_0.2rem_rgb(28_78_128_/_5%)]
        max-[42rem]:p-[0.4rem]
        motion-reduce:transition-none
      "
    >
      {/* Member Portrait */}
      <div
        className="
          aspect-[234/263.5]
          overflow-hidden rounded-lg bg-[#d2e7f7]
          [.organizer-secretariat-section_&]:aspect-[234/293]
        "
      >
        <img
          className="block h-full w-full object-cover"
          src={portraitSrc}
          alt={`Portrait of ${member.name}`}
          loading="lazy"
        />
      </div>

      {/* Member Information */}
      <div
        className="
          min-w-0
          max-[42rem]:px-[0.35rem]
          max-[42rem]:pt-[0.7rem]
          max-[42rem]:pb-[0.6rem]
        "
      >
        <div
          className={`flex min-w-0 items-center justify-between ${
            singleLineName ? "gap-1" : "gap-2"
          }`}
        >
          <h3
            className={`
              m-0 min-w-0
              text-xl leading-[1.2] font-bold text-[#123d7b]
              max-[64rem]:text-base
              max-[42rem]:text-xs
              ${
                singleLineName
                  ? "whitespace-nowrap max-[42rem]:text-[0.65rem]"
                  : "break-words"
              }
            `}
          >
            {member.name}
          </h3>

          {/* LinkedIn Icon */}
          {member.linkedin ? (
            <a
              className="
                inline-grid h-3 w-3 shrink-0
                cursor-pointer place-items-center
                rounded-[0.1rem]
                border border-[#0a66c2]
                bg-[#0a66c2]
                font-[Arial,sans-serif]
                text-[0.5rem] leading-none font-bold text-white
                no-underline
                transition-[background] duration-[180ms]
                hover:bg-[#004182]
              "
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name}'s LinkedIn profile`}
              title={`${member.name} on LinkedIn`}
            >
              in
            </a>
          ) : (
            <span
              className="
                inline-grid h-3 w-3 shrink-0
                place-items-center rounded-[0.1rem]
                border border-[#0a66c2]
                bg-[#0a66c2]
                font-[Arial,sans-serif]
                text-[0.5rem] leading-none font-bold text-white
              "
              aria-label="LinkedIn profile not provided"
              title="LinkedIn profile not provided"
            >
              in
            </span>
          )}
        </div>

        <p className={roleClasses}>
          {member.role}
        </p>

        {member.description && (
          <p
            className="
              mt-3.5 mb-0
              border-t border-[#e1efff]
              pt-2
              text-xs leading-[1.5]
              text-[#42566d]
            "
          >
            {member.description}
          </p>
        )}
      </div>
    </article>
  );
}
