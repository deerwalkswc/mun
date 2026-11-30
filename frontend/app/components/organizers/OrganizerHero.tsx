export default function OrganizerHero() {
  return (
    <section className="organizer-hero" aria-labelledby="team-page-title">
      <img
        className="organizer-hero-artwork"
        src="/organizers/hero-background.svg"
        alt=""
        aria-hidden="true"
      />
      <div className="organizer-hero-content">
        <h1 id="team-page-title">
          MEET THE <span>TEAM</span>
        </h1>
      </div>
      <style>{`
        .organizer-hero {
          position: relative; isolation: isolate; display: flex;
          min-height: 28.125rem; align-items: center; overflow: hidden;
          padding: 7rem max(1.5rem, calc((100vw - 86rem) / 2)) 6rem;
          color: #fff;
        }
        .organizer-hero-artwork {
          position: absolute; z-index: -1; top: -5.0625rem; left: 50%;
          width: max(100%, 80.375rem);
          height: auto; max-width: none; transform: translateX(-50%);
          pointer-events: none;
        }
        .organizer-hero-content {
          position: relative; z-index: 2; width: min(100%, 86rem);
          margin: 0 auto;
          transform: translateY(-1.21875rem);
        }
        .organizer-hero-content h1 {
          margin: 0 0 0 1.8125rem;
          color: #fff; font-size: 4.6875rem; font-weight: 700;
          letter-spacing: -0.12rem; line-height: 0.98;
        }
        .organizer-hero-content h1 span { color: #309cf0; }
        @media (max-width: 56rem) { .organizer-hero-content h1 { font-size: 4rem; } }
        @media (max-width: 42rem) {
          .organizer-hero { min-height: 22rem; padding: 7.5rem 1.25rem 5.5rem; }
          .organizer-hero-content { transform: none; }
          .organizer-hero-content h1 {
            margin-left: 0; font-size: 3rem;
            letter-spacing: -0.08rem;
          }
          .organizer-hero-artwork {
            right: 0; left: auto; width: 80.375rem; transform: none;
          }
        }
        @media (max-width: 24rem) { .organizer-hero-content h1 { font-size: 2.25rem; } }
      `}</style>
    </section>
  );
}
