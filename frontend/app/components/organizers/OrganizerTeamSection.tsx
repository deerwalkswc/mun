import type { TeamSectionConfig } from "./teamSections";
import MemberCard from "./OrganizerMemberCard";

export default function TeamSection({
  section,
}: {
  section: TeamSectionConfig;
}) {
  const variantClass =
    section.variant === "secretariat" ? " organizer-secretariat-section" : "";

  return (
    <section
      className={`organizer-team-section${variantClass}`}
      aria-labelledby={`${section.id}-title`}
    >
      <div className="organizer-section-heading">
        <p className="organizer-eyebrow">
          <span aria-hidden="true" />
          {section.eyebrow}
        </p>
        <h2 id={`${section.id}-title`}>{section.title}</h2>
      </div>

      <div className="organizer-team-grid">
        {section.members.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
      <style>{`
        .organizer-team-section {
          margin-bottom: 2.75rem; padding-bottom: 3rem;
          border-bottom: 1px solid rgb(35 108 174 / 22%);
        }
        .organizer-section-heading { margin-bottom: 1.5rem; }
        .organizer-eyebrow {
          display: flex; align-items: center; gap: 0.55rem;
          margin: 0 0 0.45rem;
          color: #176fc4;
          font-size: 0.625rem; font-weight: 700;
          letter-spacing: 0.12rem; line-height: 1.4;
        }
        .organizer-eyebrow span {
          width: 0.9rem; height: 0.12rem;
          background: #3296e2;
        }
        .organizer-section-heading h2 {
          margin: 0;
          color: #103a79;
          font-size: 2rem; font-weight: 700;
          letter-spacing: -0.045rem; line-height: 1.2;
        }
        .organizer-team-grid {
          display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
          align-items: stretch;
          gap: 1.5rem;
        }
        @media (max-width: 56rem) {
          .organizer-section-heading h2 { font-size: 1.75rem; }
          .organizer-team-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
        @media (max-width: 42rem) {
          .organizer-section-heading h2 { font-size: 1.5rem; }
          .organizer-team-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
        }
        @media (max-width: 24rem) {
          .organizer-section-heading h2 { font-size: 1.25rem; }
          .organizer-team-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
