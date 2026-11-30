import type { TeamMember } from "./teamSections";

export default function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="organizer-member-card">
      <div className="organizer-portrait-frame">
        <img
          className="organizer-portrait"
          src={member.portrait}
          alt={`Portrait of ${member.name}`}
          loading="lazy"
        />
      </div>
      <div className="organizer-member-info">
        <div className="organizer-member-name-row">
          <h3>{member.name}</h3>
          <span className="organizer-linkedin-mark" aria-hidden="true">
            in
          </span>
        </div>
        <p className="organizer-member-role">{member.role}</p>
        {member.description && (
          <p className="organizer-member-description">{member.description}</p>
        )}
      </div>
      <style>{`
        .organizer-member-card {
          display: flex; flex-direction: column; gap: 0.25rem;
          min-width: 0; overflow: hidden; padding: 1.25rem;
          border: 1px solid rgb(255 255 255 / 86%); border-radius: 0.75rem;
          background: rgb(255 255 255 / 78%);
          box-shadow:
            0 0.4rem 1.2rem rgb(28 78 128 / 8%),
            0 0.05rem 0.2rem rgb(28 78 128 / 5%);
          transition: transform 180ms ease, box-shadow 180ms ease;
        }
        .organizer-member-card:hover {
          transform: translateY(-0.2rem);
          box-shadow:
            0 0.8rem 1.7rem rgb(28 78 128 / 13%),
            0 0.05rem 0.2rem rgb(28 78 128 / 5%);
        }
        .organizer-portrait-frame {
          overflow: hidden; aspect-ratio: 234 / 263.5;
          border-radius: 0.5rem; background: #d2e7f7;
        }
        .organizer-secretariat-section .organizer-portrait-frame { aspect-ratio: 234 / 293; }
        .organizer-portrait {
          display: block; width: 100%; height: 100%; object-fit: cover;
        }
        .organizer-member-name-row {
          display: flex; align-items: flex-start;
          justify-content: space-between; gap: 0.5rem;
        }
        .organizer-member-name-row h3 {
          max-width: 9.125rem; margin: 0; color: #123d7b;
          font-size: 1.25rem; font-weight: 700; line-height: 1.25;
        }
        .organizer-linkedin-mark {
          display: inline-grid; width: 1rem; height: 1rem; flex: 0 0 auto;
          place-items: center; border: 1px solid #1877bd; border-radius: 0.15rem;
          color: #1877bd; font-size: 0.625rem; font-weight: 700; line-height: 1;
        }
        .organizer-member-role {
          display: inline-block; margin: 0.375rem 0 0; padding: 0.125rem 0.55rem;
          border: 1px solid #c4e0f5; border-radius: 999px; color: #245c94;
          background: #edf7ff; font-size: 0.75rem; font-weight: 500; line-height: 1.3333;
        }
        .organizer-member-description {
          margin: 0.875rem 0 0; padding-top: 0.5rem;
          border-top: 1px solid #e1efff; color: #42566d;
          font-size: 0.75rem; line-height: 1.625;
        }
        @media (max-width: 42rem) {
          .organizer-member-card { padding: 0.4rem; }
          .organizer-member-info { padding: 0.7rem 0.35rem 0.6rem; }
          .organizer-member-name-row h3 { font-size: 0.75rem; }
          .organizer-member-role { font-size: 0.5625rem; }
        }
        @media (max-width: 24rem) {
          .organizer-portrait-frame,
          .organizer-secretariat-section .organizer-portrait-frame { aspect-ratio: 1.35 / 1; }
        }
        @media (prefers-reduced-motion: reduce) { .organizer-member-card { transition: none; } }
      `}</style>
    </article>
  );
}
