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
    id: "unsc",
    name: "UNSC",
    fullName: "United Nations Security Counsil",
    level: "Advanced",
    agenda:
      "Mitigating Asymetric Chokepoint Threats & Maritime Security in Contested Waters",
    description:
      "Address vulnerabolities in commercial corridors, soverign transit rights under UNCLOS, and crisis intercention protocols.",
    logo: ecofinLogo,
  },
  {
    id: "unhrc",
    name: "UNHRC",
    fullName: "United Nations Human Rights Council",
    level: "Intermediate \u2022 Single",
    agenda:
      "Safeguarding Digital Habeas Corpus: Regulating Commercial Spyware & Mass Surveillance",
    description:
      "Formulates international frameworks regulating zero-click surveillance tech, digital privacy infractions, and journalist safety.",
    logo: ecofinLogo,
  },
  {
    id: "ecofin",
    name: "ECOFIN",
    fullName: "Economic & Financial Committee",
    level: "Beginner / Intermediate",
    agenda:
      "Restructuring Sovereign Debt Distress in Developing & Frontier Markets",
    description:
      "Examines debt servicing burdens, conditional liquidity windows, and transparent debt-for-climate swap mechanisms.",
    logo: ecofinLogo,
  },
  {
    id: "disec",
    name: "DIESEC",
    fullName: "Disarmament & International Security",
    level: "Intermediate \u2022 Single",
    agenda:
      "Autonomous Weapon Systems & Algorithmic Warfare Non-Proliferation",
    description:
      "Deliberating treaty limits on AI-driven munitions, lethal autonomous target acquisition, and humanitarian safeguards.",
    logo: ecofinLogo,
  },
  {
    id: "unodc",
    name: "UNODC",
    fullName: "UN Office on Drugs and Crime",
    level: "Intermediate \u2022 Single",
    agenda:
      "Combating Synthetic Drug Trafficking & Transnational Darknet Laundering",
    description:
      "Formulating joint interdiction standards, cryptocurrency financial forensics, and cross- border police cooperations.",
    logo: ecofinLogo,
  },
  {
    id: "ipc",
    name: "IPC",
    fullName: "International Press Corps",
    level: "Specialized",
    agenda:
      "Investigative War Reporting, Editorial Accountability & Live Briefings",
    description:
      "Operating beyond national delegations, journalists interrogate evolving negotiations and hold diplomatic blocs accountable.",
    logo: ecofinLogo,
  },
];
