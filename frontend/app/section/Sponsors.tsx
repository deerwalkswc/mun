import SponsorCard from "../components/Sponsors/SponsorCard";
import { sponsors } from "../components/Sponsors/sponsors";
import { withBasePath } from "../utils/withBasePath";

const BG_IMAGE = withBasePath("/images/sponsors-bg.webp");

export default function Sponsors() {
  const titleSponsors = sponsors.filter((s) => s.tier === "title");
  const partners = sponsors.filter((s) => s.tier !== "title");
  const half = Math.ceil(partners.length / 2);
  const leftPartners = partners.slice(0, half);
  const rightPartners = partners.slice(half);

  return (
    <section
      id="sponsors"
      className="relative overflow-hidden bg-[#0b2e6b] px-6 py-16 md:px-16"
    >
      <img
        src={BG_IMAGE}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative mx-auto max-w-10xl">
        <div className="flex items-center gap-3">
          <span className="h-0.5 w-10 bg-[#b3e5fc]" />
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b3e5fc]">
            Collaboration &amp; Support
          </p>
        </div>
        <h2 className="mt-3 text-4xl font-bold text-[#b3e5fc] md:text-5xl">
          Our Sponsors
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Title sponsors: first on mobile, middle on desktop */}
          <div className="flex flex-col items-center gap-4 md:order-2">
            <span className="rounded-full bg-white px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-[#1E63D6]">
              Title Sponsor
            </span>
            {titleSponsors.map((s) => (
              <SponsorCard key={s.id} sponsor={s} />
            ))}
          </div>

          <div className="flex flex-col gap-6 md:order-1 md:pt-11">
            {leftPartners.map((s) => (
              <SponsorCard key={s.id} sponsor={s} />
            ))}
          </div>

          <div className="flex flex-col gap-6 md:order-3 md:pt-11">
            {rightPartners.map((s) => (
              <SponsorCard key={s.id} sponsor={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
