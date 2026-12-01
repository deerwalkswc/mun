import type { Committee } from "./committees";

type CardProps = {
  committee: Committee;
  isSelected: boolean;
  onSelect: (id: string) => void;
};

export default function Card({ committee, isSelected, onSelect }: CardProps) {
  const { Logo } = committee;
  return (
    <button
      type="button"
      onClick={() => onSelect(committee.id)}
      aria-pressed={isSelected}
      className={`flex aspect-5/4 basis-[calc(50%-0.75rem)] flex-col items-center justify-center gap-4 rounded-xl border border-white/50 p-4 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out md:basis-[calc(25%-1.125rem)] ${isSelected
        ? "bg-[#0b2e6b]"
        : "bg-white/55 hover:-translate-y-1.5 hover:bg-white/75 hover:shadow-xl active:scale-95"
        }`}
    >
      <Logo
        className={`h-24 w-24 transition-colors duration-300 ${isSelected ? "text-white/40" : "text-[#1e63d6]"
          }`}
      />
      <span
        className={`text-lg font-bold tracking-wide transition-colors duration-300 ${isSelected ? "text-white/60" : "text-[#0b2e6b]"
          }`}
      >
        {committee.name}
      </span>
    </button>
  );
}