import Image from "next/image";
import type { Committee } from "./committees";

type CardProps = {
  committee: Committee;
  isSelected: boolean;
  onSelect: (id: string) => void;
};

export default function Card({ committee, isSelected, onSelect }: CardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(committee.id)}
      aria-pressed={isSelected}
      className={`flex aspect-square basis-[calc(50%-0.75rem)] flex-col items-center justify-center gap-2 rounded-xl border border-white/50 p-3 shadow-lg shadow-[#0b2e6b]/20 backdrop-blur-sm transition-all duration-300 ease-out md:aspect-5/4 md:basis-[calc(25%-1.125rem)] md:gap-4 md:p-4 ${
        isSelected
          ? "bg-[#0b2e6b]"
          : "bg-white/75 hover:-translate-y-1.5 hover:bg-white/55 hover:shadow-xl hover:shadow-[#0b2e6b]/30 active:scale-95"
      }`}
    >
      <Image
        src={committee.logo}
        alt={`${committee.name} logo`}
        width={160}
        height={160}
        unoptimized
        className={`h-20 w-20 object-contain transition-all duration-300 md:h-36 md:w-36 ${
          isSelected ? "opacity-50 grayscale" : ""
        }`}
      />
      <span
        className={`text-lg font-bold tracking-wide transition-colors duration-300 ${
          isSelected ? "text-white/60" : "text-[#0b2e6b]"
        }`}
      >
        {committee.name}
      </span>
    </button>
  );
}
