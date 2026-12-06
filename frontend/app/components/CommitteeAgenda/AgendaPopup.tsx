import type { Committee } from "./committees";
import Image from "next/image";

type AgendaPopupProps = {
  committee: Committee | null;
  isOpen: boolean;
  onClose: () => void;
};

export default function AgendaPopup({
  committee,
  isOpen,
  onClose,
}: AgendaPopupProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0b2e6b]/60 px-4 transition-opacity duration-300 ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
    >
      {committee && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`w-full max-w-lg rounded-2xl border border-[#4fc3f7]/70 bg-[#011D5A]/80 p-7 text-white bg-linear shadow-2xl relative overflow-hidden bg-linear-to-b from-[#264987] to-[#0B2E6B]transition-all duration-300 ease-out ${isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-3 scale-95 opacity-0"
            }`}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white transition-colors duration-200 hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <Image
            src={committee.logo}
            alt=""
            aria-hidden
            width={400}
            height={400}
            unoptimized
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 object-contain opacity-15"
          />
          <div className="flex items-start justify-between gap-4 pr-2">
            <h3 className={`text-3xl font-bold`}>
              {committee.name}
            </h3>
            <span className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-[#1e63d6]">
              {committee.level}
            </span>
          </div>
          <p className="mt-3 text-lg font-semibold">{committee.fullName}</p>
          <div className="mt-5 rounded-lg border-l-2 border-[#4fc3f7] bg-[#042E73D6]/60 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest">
              Committee Agenda
            </p>
            <p className="mt-1 text-base font-medium">{committee.agenda}</p>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/85">
            {committee.description}
          </p>
        </div>
      )}
    </div>
  );
}
