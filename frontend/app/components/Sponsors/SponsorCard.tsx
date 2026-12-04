import Image from "next/image";
import type { Sponsor } from "./sponsors";

export default function SponsorCard({ sponsor }: { sponsor: Sponsor }) {
    return (
        <div className="flex aspect-3/2 w-full flex-col items-center justify-center gap-4 rounded-xl border border-white/30 bg-white/60 p-4 text-center shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/45">
            <Image
                src={sponsor.logo}
                alt={`${sponsor.name} logo`}
                width={166}
                height={166}
                unoptimized
                className="h-32 w-32 object-contain md:h-42 md:w-42"
            />
            <span className="text-lg font-bold text-[#0b2e6b] md:text-base">{sponsor.name}</span>
        </div>
    );
}