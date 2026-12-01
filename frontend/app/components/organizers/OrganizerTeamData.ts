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
    id: "shubhechchha-baral", name: "Shubhechchha Baral",
    role: "Secretary-General", portrait: "/organizers/portraits/shubhechchha-baral.svg",
    description: "Overseeing conference planning, guiding key decisions, and co-managing finances with the DSG.",
  },
  {
    id: "sitashma-parajuli", name: "Sitashma Parajuli",
    role: "Deputy Secretary-General", portrait: "/organizers/portraits/sitashma-parajuli.svg",
    description: "Overseeing departmental progress, coordinating with USGs, and co-managing finances with the SG.",
  },
  {
    id: "vizar-panta-director-general", name: "Vizar Panta",
    role: "Director-General", portrait: "/organizers/portraits/vizar-panta-director-general.svg",
    description:
      "Leading outreach initiatives, building partnerships, and coordinating with relevant USGs to strengthen external engagement.",
  },
  {
    id: "abiral-shrestha-executive", name: "Abiral Shrestha",
    role: "Executive General", portrait: "/organizers/portraits/abiral-shrestha-executive.svg",
    description:
      "Leading PR and marketing initiatives while coordinating with the IT and Creative teams to support conference-wide communications.",
  },
] satisfies TeamMember[];

const departmentLeads = [
  {
    id: "prasil-adhikari-creatives", name: "Prasil Adhikari",
    role: "USG of Creatives & Design", portrait: "/organizers/portraits/prasil-adhikari.png",
  },
  {
    id: "suyog-pant-dais", name: "Suyog Pant",
    role: "USG of Dais Affairs", portrait: "/organizers/portraits/suyog-pant.svg",
  },
  {
    id: "luyash-thapa-delegate-affairs", name: "Luyash Thapa",
    role: "USG of Delegate Affairs", portrait: "/organizers/portraits/luyash-thapa.svg",
  },
  {
    id: "sworup-rijal-logistics", name: "Sworup Rijal",
    role: "USG of Sponsorship & Logistics", portrait: "/organizers/portraits/sworup-rijal.svg",
  },
  {
    id: "bistrit-pandey-pr", name: "Bistrit Pandey",
    role: "USG of PR & Marketing", portrait: "/organizers/portraits/bistrit-pandey-pr.svg",
  },
  {
    id: "abiral-shrestha-pr", name: "Abiral Shrestha",
    role: "USG of PR & Marketing", portrait: "/organizers/portraits/abiral-shrestha.svg",
  },
  {
    id: "reason-dahal-it", name: "Reason Dahal",
    role: "USG of IT & Technical Support", portrait: "/organizers/portraits/reason-dahal.svg",
  },
  {
    id: "bistrit-pandey-photography", name: "Bistrit Pandey",
    role: "Head of Photography", portrait: "/organizers/portraits/bistrit-pandey-photography.svg",
  },
  {
    id: "vizar-panta-outreach", name: "Vizar Panta",
    role: "USG of Outreach", portrait: "/organizers/portraits/vizar-panta-outreach.svg",
  },
] satisfies TeamMember[];

export const teamSections = [
  {
    id: "secretariat", eyebrow: "THE LEADERSHIP",
    title: "Secretariat Board", members: secretariatMembers, variant: "secretariat",
  },
  {
    id: "department-leads", eyebrow: "THE EXECUTIVE TEAM",
    title: "Department Leads & Under-Secretaries-General", members: departmentLeads,
  },
  {
    id: "event-operations", eyebrow: "THE OPERATIONS TEAM",
    title: "Event Operations Team", members: departmentLeads,
  },
] satisfies TeamSectionConfig[];
