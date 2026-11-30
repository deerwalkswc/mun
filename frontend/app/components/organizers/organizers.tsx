import OrganizerHero from "./OrganizerHero";
import TeamSection from "./OrganizerTeamSection";
import { teamSections } from "./teamSections";

export default function MeetTheTeamPage() {
  return (
    <main className="organizer-page">
      <OrganizerHero />

      <div className="organizer-team-content">
        <div className="organizer-info-pills">
          <span>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="6" />
              <path d="m5.5 8 1.7 1.7L10.8 6" />
            </svg>
            Accredited Student Secretariat
          </span>
          <span>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M13 6.7c0 3.2-5 7.3-5 7.3S3 9.9 3 6.7a5 5 0 1 1 10 0Z" />
              <circle cx="8" cy="6.5" r="1.5" />
            </svg>
            Kathmandu Valley Directorate
          </span>
        </div>

        {teamSections.map((section) => (
          <TeamSection key={section.id} section={section} />
        ))}
      </div>

      <style>{`
        .organizer-page {
          min-height: 100vh;
          overflow: hidden;
          color: #123b77;
          background:
            radial-gradient(ellipse at 82% 25%, rgb(255 255 255 / 62%), transparent 34rem),
            linear-gradient(135deg, #e5f3fc, #cce5f7 70%, #d7ecfa);
        }
        .organizer-team-content {
          position: relative;
          z-index: 2;
          width: min(calc(100% - 3rem), 80rem);
          margin: 0 auto;
          padding: 0 3rem 3.5rem;
        }
        .organizer-info-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.875rem;
          margin: -1.15rem 0 3rem;
        }
        .organizer-info-pills span {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 0.85rem;
          border: 1px solid #c5e0f3;
          border-radius: 999px;
          color: #426c99;
          background: rgb(255 255 255 / 92%);
          box-shadow: 0 0.3rem 1rem rgb(29 86 137 / 6%);
          font-size: 0.875rem;
          font-weight: 500;
          line-height: 1.3;
        }
        .organizer-info-pills svg {
          width: 0.9rem;
          height: 0.9rem;
          flex: 0 0 auto;
          fill: none;
          stroke: #2782cd;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-width: 1.4;
        }
        @media (max-width: 42rem) {
          .organizer-team-content {
            width: min(calc(100% - 2rem), 76rem);
            padding-right: 0;
            padding-left: 0;
          }
          .organizer-info-pills {
            margin-top: 0;
            margin-bottom: 2.25rem;
          }
        }
      `}</style>
    </main>
  );
}
