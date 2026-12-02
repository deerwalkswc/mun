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
        id: "ecofin",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    {
        id: "ecofin",
        name: "ECOFIN",
        fullName: "Economic & Financial Committee",
        level: "Beginner / Intermediate",
        agenda: "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
        description:
            "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
        logo: ecofinLogo,
    },
    // Next committee: add its SVG to assets/icons/, import it above,
    // copy the object, change the text, set logo to the new import.
];