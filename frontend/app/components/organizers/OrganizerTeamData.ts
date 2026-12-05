export type TeamMember = {
  id: string;
  name: string;
  role: string;
  portrait: string;
  description?: string;
  linkedin?: string;
};

export type TeamSectionConfig = {
  id: string;
  eyebrow: string;
  title: string;
  members: TeamMember[];
  variant?: "secretariat";
};

const secretariatMembers = [
  {
    id: "shubhechchha-baral",
    name: "Shubhechchha Baral",
    role: "Secretary-General",
    portrait:
      "https://enkoki.github.io/static_images/mun27/shubhechchha-baral.jpg",
    description:
      "Overseeing conference planning, guiding key decisions, and co-managing finances with the DSG.",
  },
  {
    id: "sitashma-parajuli",
    name: "Sitashma Parajuli",
    role: "Deputy Secretary-General",
    portrait:
      "https://raw.githubusercontent.com/enkoki/static_images/main/public/mun27/Sitashma%20Parajuli.jpeg",
    description:
      "Overseeing departmental progress, coordinating with USGs, and co-managing finances with the SG.",
  },
  {
    id: "vizar-panta-director-general",
    name: "Vizar Panta",
    role: "Director-General",
    portrait: "https://enkoki.github.io/static_images/mun27/vizar-panta.jpg",
    description:
      "Leading outreach initiatives, building partnerships, and coordinating with relevant USGs to strengthen external engagement.",
  },
  {
    id: "abiral-shrestha-executive",
    name: "Abiral Shrestha",
    role: "Executive General",
    portrait:
      "https://enkoki.github.io/static_images/deerhack26/volunteers/Abiral%20Shrestha.jpg",
    description:
      "Leading PR and marketing initiatives while coordinating with the IT and Creative teams to support conference-wide communications.",
  },
] satisfies TeamMember[];

const departmentLeads = [
  {
    id: "prasil-adhikari-creatives",
    name: "Prasil Adhikari",
    role: "USG of Creatives & Design",
    portrait:
      "https://enkoki.github.io/static_images/deerhack26/volunteers/Prasil%20Adhikari.jpg",
  },
  {
    id: "suyog-pant-dais",
    name: "Suyog Pant",
    role: "USG of Dais Affairs",
    portrait: "https://enkoki.github.io/static_images/mun27/suyog-pant.png",
  },
  {
    id: "luyash-thapa-delegate-affairs",
    name: "Luyash Thapa",
    role: "USG of Delegate Affairs",
    portrait:
      "https://enkoki.github.io/static_images/deerhack26/volunteers/Luyash%20Thapa.jpg",
  },
  {
    id: "sworup-rijal-logistics",
    name: "Sworup Rijal",
    role: "USG of Sponsorship & Logistics",
    portrait: "/organizers/portraits/sworup-rijal.svg",
  },
  {
    id: "bistrit-pandey-pr",
    name: "Bistrit Pandey",
    role: "USG of PR & Marketing",
    portrait: "https://enkoki.github.io/static_images/mun27/Bistrit_Pandey.jpg",
  },
  {
    id: "abiral-shrestha-pr",
    name: "Abiral Shrestha",
    role: "USG of PR & Marketing",
    portrait:
      "https://enkoki.github.io/static_images/deerhack26/volunteers/Abiral%20Shrestha.jpg",
  },
  {
    id: "reason-dahal-it",
    name: "Reason Dahal",
    role: "USG of IT & Technical Support",
    portrait: "https://enkoki.github.io/static_images/mun27/reason-dahal.jpg ",
  },
  {
    id: "bistrit-pandey-photography",
    name: "Bistrit Pandey",
    role: "Head of Photography",
    portrait: "https://enkoki.github.io/static_images/mun27/Bistrit_Pandey.jpg",
  },
  {
    id: "vizar-panta-outreach",
    name: "Vizar Panta",
    role: "USG of Outreach",
    portrait: "https://enkoki.github.io/static_images/mun27/vizar-panta.jpg",
  },
] satisfies TeamMember[];

export const teamSections = [
  {
    id: "secretariat",
    eyebrow: "THE LEADERSHIP",
    title: "Secretariat Board",
    members: secretariatMembers,
    variant: "secretariat",
  },
  {
    id: "department-leads",
    eyebrow: "THE EXECUTIVE TEAM",
    title: "Department Leads & Under-Secretaries-General",
    members: departmentLeads,
  },
  {
    id: "event-operations",
    eyebrow: "THE OPERATIONS TEAM",
    title: "Event Operations Team",
    members: departmentLeads,
  },
] satisfies TeamSectionConfig[];
