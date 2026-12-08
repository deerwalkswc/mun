import EditionCard, { type EditionData } from "./EditionCard";

const editions: EditionData[] = [
    {
        title: "DeerMUN 1.0",
        editionLabel: "INAUGURAL SUMMIT",
        description:
            "The beginning of a legacy built on diplomacy, debate, and student leadership.",
        date: "Aug 2024",
        committees: "4 Councils",
        delegates: "120 Reps",
        period: "2023–2024",
        glimpsesCaption: "The Genesis Summit",
        leaders: [
            {
                name: "Ritu Pudasaini",
                role: "Secretary-General",
                badge: "SG",
                image: "/legacy/images/leadership/leader-portrait.jpg",
            },
            {
                name: "Biraj Sangat",
                role: "Deputy Secretary-General",
                badge: "DSG",
                image: "/legacy/images/leadership/leader-portrait.jpg",
            },
        ],
        gallery: [
            {
                src: "/legacy/images/edition-1/chamber-debate.jpg",
                alt: "Chamber debate at DeerMUN 1.0",
            },
            {
                src: "/legacy/images/edition-1/opening-ceremony.jpg",
                alt: "Inaugural opening ceremony at DeerMUN 1.0",
            },
            {
                src: "/legacy/images/edition-1/bloc-caucus.jpg",
                alt: "Delegates in an unmoderated bloc caucus at DeerMUN 1.0",
            },
            {
                src: "/legacy/images/edition-1/valedictory-awards.jpg",
                alt: "Valedictory and awards at DeerMUN 1.0",
            },
        ],
    },
    {
        title: "DeerMUN 2.0",
        editionLabel: "SECOND EDITION",
        description:
            "A growing vision, strengthened by collaboration and a rising community of delegates.",
        date: "May 2025",
        committees: "5 Councils",
        delegates: "130 Reps",
        period: "2024–2025",
        glimpsesCaption: "Regional Expansion",
        leaders: [
            {
                name: "Samyam Bista",
                role: "Secretary-General",
                badge: "SG",
                image: "/legacy/images/leadership/leader-portrait.jpg",
            },
            {
                name: "Ritu Pudasaini",
                role: "Deputy Secretary-General",
                badge: "DSG",
                image: "/legacy/images/leadership/leader-portrait.jpg",
            },
        ],
        gallery: [
            {
                src: "/legacy/images/edition-2/midnight-crisis.jpg",
                alt: "Midnight crisis directive at DeerMUN 2.0",
            },
            {
                src: "/legacy/images/edition-2/press-corps.jpg",
                alt: "Press Corps interrogation at DeerMUN 2.0",
            },
            {
                src: "/legacy/images/edition-2/treaty-ratification.jpg",
                alt: "Treaty ratification at DeerMUN 2.0",
            },
            {
                src: "/legacy/images/edition-2/campus-recess.jpg",
                alt: "Delegates on the Deerwalk campus during DeerMUN 2.0",
            },
        ],
    },
    {
        title: "DeerMUN 3.0",
        editionLabel: "A LANDMARK EDITION",
        description:
            "A landmark edition that welcomed 150+ participants and expanded the scope of debate, diplomacy, and collaboration.",
        date: "Jan 2026",
        committees: "6 Councils",
        delegates: "150 Reps",
        period: "2025–2026",
        glimpsesCaption: "Flagship Apex Edition",
        leaders: [
            {
                name: "Bibisha Adhikari",
                role: "Secretary-General",
                badge: "SG",
                image: "/legacy/images/leadership/leader-portrait.jpg",
            },
            {
                name: "Rishab Bhakta Pradhan",
                role: "Deputy Secretary-General",
                badge: "DSG",
                image: "/legacy/images/leadership/leader-portrait.jpg",
            },
        ],
        gallery: [
            {
                src: "/legacy/images/edition-3/secretariat-group.png",
                alt: "DeerMUN 3.0 secretariat at the closing ceremony",
            },
            {
                src: "/legacy/images/edition-3/musical-night.png",
                alt: "Musical night at DeerMUN 3.0",
            },
            {
                src: "/legacy/images/edition-3/committee-session.png",
                alt: "Delegates in a DeerMUN 3.0 committee session",
            },
            {
                src: "/legacy/images/edition-3/speaker-at-podium.png",
                alt: "Speaker at the DeerMUN 3.0 podium",
            },
        ],
    },
];

export default function EditionSection() {
    return (
        <section className="w-full px-4 pb-14 pt-12 sm:px-[2.25rem] sm:pb-[5.375rem] sm:pt-[4.25rem]">
            <div className="mx-auto flex max-w-[75rem] flex-col gap-16 sm:gap-[5.375rem]">
                {editions.map((edition, index) => (
                    <EditionCard
                        key={edition.title}
                        edition={edition}
                        editionNumber={index + 1}
                    />
                ))}
            </div>
        </section>
    );
}
