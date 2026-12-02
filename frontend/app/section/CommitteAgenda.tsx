import MainCard from "../components/CommitteeAgenda/MainCard";
import Image from "next/image";
import releaseIcon from "../assets/icons/verified.svg";

// Put the designer's image at frontend/public/images/committee-bg.jpg
const BG_IMAGE = "/images/CommitteeBG.svg";

export default function CommitteAgenda() {
  return (
    <section
      id="committees"
      className="relative overflow-hidden bg-[#4fc3f7]/20 bg-cover bg-center px-6 py-16 md:px-16"
      style={{ backgroundImage: `url(${BG_IMAGE})` }}
    >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#b3e5fc]/50 to-[#1e63d6]/30" />

      <div className="relative mx-auto max-w-10xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-10 bg-[#0b2e6b]" />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#0b2e6b]">
                Deliberative Chambers
              </p>
            </div>
            <h2 className="mt-3 text-4xl font-bold text-[#0b2e6b] md:text-5xl">
              Committees &amp; Agendas
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-linear-to-b from-[#023D95] to-[#011D5A] px-4 py-2 text-ss font-medium text-white">
            <Image src={releaseIcon} alt="" width={16} height={16} unoptimized className="h-4 w-4" />
            Background Guides Release: Dec 15, 2026
          </span>
        </div>
        <MainCard />
      </div>
    </section>
  );
}