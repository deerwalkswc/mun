import EditionCard, { type EditionData } from "./EditionCard";

const editions: EditionData[] = [
    {
        title: "DeerMUN 1.0",
        editionLabel: "INAUGURAL SUMMIT",
        description:
            "The beginning of a legacy built on diplomacy, debate, and student leadership.",
        date: "Aug 2024",
        committees: "5 Councils",
        delegates: "100 Reps",
        period: "2023–2024",
        glimpsesCaption: "The Genesis Summit",
        leaders: [
            {
                name: "Ritu Pudasaini",
                role: "Secretary-General",
                badge: "SG",
                image: "https://enkoki.github.io/static_images/mun27/ritu.webp",
            },
            {
                name: "Biraj Sangat",
                role: "Deputy Secretary-General",
                badge: "DSG",
                image: "https://enkoki.github.io/static_images/mun27/biraj.webp",
            },
        ],
        gallery: [
            {
                src: "https://enkoki.github.io/static_images/mun27/mun1-01.webp",
                alt: "Chamber debate at DeerMUN 1.0",
            },
            {
                src: "https://enkoki.github.io/static_images/mun27/mun1-02.webp",
                alt: "Inaugural opening ceremony at DeerMUN 1.0",
            },
            {
                src: "https://enkoki.github.io/static_images/mun27/mun1-03.webp",
                alt: "Delegates in an unmoderated bloc caucus at DeerMUN 1.0",
            },
            {
                src: "https://enkoki.github.io/static_images/mun27/mun1-04.webp",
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
        committees: "4 Councils",
        delegates: "130 Reps",
        period: "2024–2025",
        glimpsesCaption: "Regional Expansion",
        leaders: [
            {
                name: "Samyam Bista",
                role: "Secretary-General",
                badge: "SG",
                image: "https://enkoki.github.io/static_images/mun27/samyam.webp",
            },
            {
                name: "Ritu Pudasaini",
                role: "Deputy Secretary-General",
                badge: "DSG",
                image: "https://enkoki.github.io/static_images/mun27/ritu.webp",
            },
        ],
        gallery: [
            {
                src: "https://enkoki.github.io/static_images/mun27/mun2-01.webp",
                alt: "Midnight crisis directive at DeerMUN 2.0",
            },
            {
                src: "https://enkoki.github.io/static_images/mun27/mun2-02.webp",
                alt: "Press Corps interrogation at DeerMUN 2.0",
            },
            {
                src: "https://enkoki.github.io/static_images/mun27/mun2-03.webp",
                alt: "Treaty ratification at DeerMUN 2.0",
            },
            {
                src: "https://enkoki.github.io/static_images/mun27/mun2-04.webp",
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
        committees: "8 Councils",
        delegates: "150 Reps",
        period: "2025–2026",
        glimpsesCaption: "Flagship Apex Edition",
        leaders: [
            {
                name: "Bibisha Adhikari",
                role: "Secretary-General",
                badge: "SG",
                image: "https://enkoki.github.io/static_images/mun27/bibisha.webp",
            },
            {
                name: "Rishab Bhakta Pradhan",
                role: "Deputy Secretary-General",
                badge: "DSG",
                image: "https://enkoki.github.io/static_images/mun27/risab.webp",
            },
        ],
        gallery: [
            {
                src: "https://enkoki.github.io/static_images/mun27/mun3-01.webp",
                alt: "DeerMUN 3.0 secretariat at the closing ceremony",
            },
            {
                src: "https://enkoki.github.io/static_images/mun27/mun3-02.webp",
                alt: "Musical night at DeerMUN 3.0",
            },
            {
                src: "https://enkoki.github.io/static_images/mun27/mun3-03.webp",
                alt: "Delegates in a DeerMUN 3.0 committee session",
            },
            {
                src: "https://enkoki.github.io/static_images/mun27/mun3-04.webp",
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
