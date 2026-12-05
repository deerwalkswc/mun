import Image from "next/image";
import type { Committee } from "./committees";
import { playfair } from "./fonts";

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
      className={`flex aspect-5/4 basis-[calc(50%-0.75rem)] flex-col items-center justify-center gap-4 rounded-xl border border-[#B3E5FC99]/50 p-4 shadow-md  transition-all duration-300 ease-out md:basis-[calc(25%-1.125rem)] ${
        isSelected
          ? "bg-[#0b2e6b]"
          : "bg-white/65 hover:-translate-y-1.5 hover:bg-white/75 hover:shadow-xl active:scale-95"
      }`}
    >
      <Image
        src={committee.logo}
        alt={`${committee.name} logo`}
        width={160}
        height={160}
        unoptimized
        className={`h-32 w-32 object-contain transition duration-300 md:h-36 md:w-36 ${
          isSelected ? "opacity-100" : ""
        }`}
      />
      <span
        className={`${playfair.className} text-lg font-bold tracking-wide transition-colors duration-300 ${
          isSelected ? "text-white/60" : "text-[#0b2e6b]"
        }`}
      >
        {committee.name}
      </span>
    </button>
  );
}
