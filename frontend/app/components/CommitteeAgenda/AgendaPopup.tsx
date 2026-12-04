import type { Committee } from "./committees";

type AgendaPopupProps = {
    committee: Committee | null;
    isOpen: boolean;
    onClose: () => void;
};

export default function AgendaPopup({ committee, isOpen, onClose }: AgendaPopupProps) {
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
                    className={`w-full max-w-lg rounded-2xl border border-[#4fc3f7]/70 bg-linear-to-br from-[#0b2e6b] to-[#1e63d6] p-7 text-white shadow-2xl transition-all duration-300 ease-out ${isOpen ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-95 opacity-0"
                        }`}
                >
                    <div className="flex items-start justify-between gap-4">
                        <h3 className="text-3xl font-bold">{committee.name}</h3>
                        <span className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-[#1e63d6]">
                            {committee.level}
                        </span>
                    </div>
                    <p className="mt-3 text-lg font-semibold">{committee.fullName}</p>
                    <div className="mt-5 rounded-lg border-l-2 border-[#4fc3f7] bg-[#0b2e6b]/60 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-widest">Committee Agenda</p>
                        <p className="mt-1 text-base font-medium">{committee.agenda}</p>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-white/85">{committee.description}</p>
                </div>
            )}
        </div>
    );
}