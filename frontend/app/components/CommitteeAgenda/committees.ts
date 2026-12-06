import type { StaticImageData } from "next/image";
import ecofinLogo from "../../assets/icons/ecofin.svg";
import unscLogo from "../../assets/icons/unsc.svg";
import unhrcLogo from "../../assets/icons/unhrc.svg";
import unepLogo from "../../assets/icons/unep.svg";
import unicefLogo from "../../assets/icons/unicef.svg";
import unwomenLogo from "../../assets/icons/unwomen.svg";
import ipcLogo from "../../assets/icons/ipc.svg";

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
    logo: unscLogo,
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
    logo: unhrcLogo,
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
    id: "unep",
    name: "UNEP",
    fullName: "United Nations Environment Programme",
    level: "Beginner / Intermediate",
    agenda:
      "Governing Deep-Sea Mining & Protecting Marine Biodiversity Beyond National Jurisdiction",
    description:
      "Evaluates environmental impact thresholds, seabed resource extraction moratoria, and equitable benefit-sharing frameworks.",
    logo: unepLogo,
  },
  {
    id: "unicef",
    name: "UNICEF",
    fullName: "United Nations Children's Fund",
    level: "Beginner / Intermediate",
    agenda:
      "Protecting Education Infrastructure & Preventing Child Recruitment in Active Conflict Zones",
    description:
      "Addresses safe school protocols, humanitarian aid corridors for displaced youth, and post-conflict rehabilitation frameworks.",
    logo: unicefLogo,
  },
  {
    id: "unwomen",
    name: "UN Women",
    fullName: "United Nations Entity for Gender Equality and the Empowerment of Women",
    level: "Beginner / Intermediate",
    agenda:
      "Closing the Algorithmic Gender Gap & Combating Technology-Facilitated Gender-Based Violence",
    description:
      "Examines bias in automated credit and hiring systems, digital safety standards, and equitable access to emerging tech.",
    logo: unwomenLogo,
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
    logo: ipcLogo,
  },
];
