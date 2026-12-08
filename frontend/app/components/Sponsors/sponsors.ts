import type { StaticImageData } from "next/image";
import placeholderLogo from "../../assets/icons/ecofin.webp";

export type Sponsor = {
  id: string;
  name: string;
  tier: "title" | "partner";
  logo: StaticImageData;
};

export const sponsors: Sponsor[] = [
  { id: "sponsor-1", name: "ECOFIN", tier: "partner", logo: placeholderLogo },
  { id: "sponsor-2", name: "ECOFIN", tier: "partner", logo: placeholderLogo },
  {
    id: "sponsor-3",
    name: "Global Market Insights",
    tier: "title",
    logo: placeholderLogo,
  },
  {
    id: "sponsor-4",
    name: "Global Market Insights",
    tier: "title",
    logo: placeholderLogo,
  },
  {
    id: "sponsor-5",
    name: "Sustainable Development Initiatives",
    tier: "partner",
    logo: placeholderLogo,
  },
  {
    id: "sponsor-6",
    name: "Sustainable Development Initiatives",
    tier: "partner",
    logo: placeholderLogo,
  },
];
