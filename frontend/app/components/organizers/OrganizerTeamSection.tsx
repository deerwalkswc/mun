
import type { TeamSectionConfig } from "./OrganizerTeamData";
import MemberCard from "./OrganizerMemberCard";

export default function TeamSection({
  section,
}: {
  section: TeamSectionConfig;
}) {
  const variantClass =
    section.variant === "secretariat"
      ? " organizer-secretariat-section"
      : "";

  return (
    <section
      className={`mb-11 pb-12${variantClass}`}
      aria-labelledby={`${section.id}-title`}
    >
      {/* Section Heading */}
      <div className="mb-8 border-b border-[rgb(35_108_174_/_22%)] pb-6">
        <p
          className="
            mt-0 mb-[0.45rem]
            flex items-center gap-[0.55rem]
            text-[0.625rem] leading-[1.4]
            font-bold tracking-[0.12rem]
            text-[#176fc4]
          "
        >
          <span
            className="h-[0.12rem] w-[0.9rem] bg-[#3296e2]"
            aria-hidden="true"
          />
          {section.eyebrow}
        </p>

        <h2
          className="
            m-0
            text-[2rem] leading-[1.2]
            font-bold tracking-[-0.045rem]
            text-[#103a79]

            max-[56rem]:text-[1.75rem]
            max-[42rem]:text-[1.5rem]
            max-[24rem]:text-[1.25rem]
          "
          id={`${section.id}-title`}
        >
          {section.title}
        </h2>
      </div>

      {/* Responsive Member Grid */}
      <div
        className="
          grid min-w-0
          grid-cols-2
          items-stretch
          gap-3
          sm:gap-4
          min-[56rem]:grid-cols-4
          min-[56rem]:gap-6
        "
      >
        {section.members.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            showRolePill={section.variant === "secretariat"}
            singleLineName={
              (section.id === "department-leads" &&
                member.id === "abiral-shrestha-pr") ||
              (section.id === "secretariat" &&
                (member.id === "sitashma-parajuli" ||
                  member.id === "abiral-shrestha-executive"))
            }
          />
        ))}
      </div>
    </section>
  );
}
