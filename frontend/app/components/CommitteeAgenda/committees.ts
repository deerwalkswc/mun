import type { StaticImageData } from "next/image";
import unscLogo from "../../assets/icons/unsc.webp";
import unhrcLogo from "../../assets/icons/unhrc.webp";
import unicefLogo from "../../assets/icons/unicef.webp";
import unwomenLogo from "../../assets/icons/unwomen.webp";
import ipcLogo from "../../assets/icons/ipc.webp";

export type Committee = {
  id: string;
  name: string;
  fullName: string;
  level: string;
  description: string;
  logo: StaticImageData;
};

export const committees: Committee[] = [
  {
    id: "unhrc",
    name: "UNHRC",
    fullName: "United Nations Human Rights Council",
    level: "Beginner",
    description:
      "Addresses international human rights concerns, digital privacy, freedom of expression, surveillance, and the protection of vulnerable communities.",
    logo: unhrcLogo,
  },
  {
    id: "unicef",
    name: "UNICEF",
    fullName: "United Nations Children's Fund",
    level: "Beginner",
    description:
      "Focuses on child protection, access to quality education, healthcare, humanitarian assistance, and the welfare of children in conflict-affected regions.",
    logo: unicefLogo,
  },
  {
    id: "undrr",
    name: "UNDRR",
    fullName: "United Nations Office for Disaster Risk Reduction",
    level: "Beginner",
    description:
      "Explores disaster preparedness, climate resilience, early warning systems, and international cooperation in reducing disaster risks.",
    logo: unscLogo,
  },
  {
    id: "unwomen",
    name: "UN Women",
    fullName:
      "United Nations Entity for Gender Equality and the Empowerment of Women",
    level: "Beginner",
    description:
      "Addresses gender equality, women's political and economic empowerment, gender-based violence, and the protection of women's rights.",
    logo: unwomenLogo,
  },
  {
    id: "unsc",
    name: "UNSC",
    fullName: "United Nations Security Council",
    level: "Advanced",
    description:
      "Debates international peace and security, armed conflicts, geopolitical tensions, sanctions, and mechanisms for conflict resolution.",
    logo: unscLogo,
  },
  {
    id: "unodc",
    name: "UNODC",
    fullName: "United Nations Office on Drugs and Crime",
    level: "Intermediate",
    description:
      "Examines transnational organized crime, drug trafficking, cybercrime, corruption, human trafficking, and international law enforcement cooperation.",
    logo: unscLogo,
  },
  {
    id: "fpn",
    name: "FPN",
    fullName: "Federal Parliament of Nepal",
    level: "Intermediate",
    description:
      "Simulates Nepal's federal legislative proceedings, focusing on national policymaking, parliamentary debate, governance, and constitutional responsibilities.",
    logo: unscLogo,
  },
  {
    id: "ip",
    name: "IP",
    fullName: "International Press",
    level: "Specialized",
    description:
      "Operating beyond national delegations, journalists investigate ongoing negotiations, report on committee proceedings, and hold diplomatic blocs accountable.",
    logo: ipcLogo,
  },
];
