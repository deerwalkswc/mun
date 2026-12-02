import type { StaticImageData } from "next/image";
import ecofinLogo from "../../assets/icons/ecofin.svg";

export type Committee = {
    id: string;
    name: string;
    fullName: string;
    level: string;
    agenda: string;
    description: string;
    logo: StaticImageData;
};

export const committees: Committee[] = [
    {
        id: "ecofin-1",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin-2",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin-3",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin-4",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin-5",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin-6",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin-7",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin-8",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
];