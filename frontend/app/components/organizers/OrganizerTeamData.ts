export type TeamMember = {
  id: string;
  name: string;
  role?: string;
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
    portrait: "https://enkoki.github.io/static_images/mun27/Sworup_Dhakal.jpg",
  },
  {
    id: "abiral-shrestha-pr",
    name: "Abiral Shrestha",
    role: "Head of PR & Marketing",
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
    role: "Head of Outreach",
    portrait: "https://enkoki.github.io/static_images/mun27/vizar-panta.jpg",
  },
] satisfies TeamMember[];

const eventOperationsTeam = [
  {
    id: "swornim-raj-subedi",
    name: "Swornim Raj Subedi",
    portrait:
      "https://enkoki.github.io/static_images/deerhack26/volunteers/Swornim Raj Subedi.jpg",
  },
  {
    id: "sushant-poudel",
    name: "Sushant Poudel",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Sushant_Poudel.jpeg",
  },
  {
    id: "anish-bikram-nembang",
    name: "Anish Bikram Nembang",
    portrait:
      "https://enkoki.github.io/static_images/deerhack26/volunteers/Anish Bikram Nembang.jpg",
  },
  {
    id: "sarbesh-shakya",
    name: "Sarbesh Shakya",
    portrait:
      "https://enkoki.github.io/static_images/deerhack26/volunteers/Sarbesh Shakya.jpg",
  },
  {
    id: "hrit-shrestha",
    name: "Hrit Shrestha",
    portrait:
      "https://enkoki.github.io/static_images/deerhack26/volunteers/Hrit Shrestha.png",
  },
] satisfies TeamMember[];

const organizersTeam = [
  {
    id: "aakriti-roka",
    name: "Aakriti Roka",
    portrait: "https://enkoki.github.io/static_images/mun27/Aakriti_Roka.jpeg",
  },
  {
    id: "aashraya-bhattarai",
    name: "Aashraya Bhattarai",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Aashraya_bhattari.jpeg",
  },
  {
    id: "aastik-poudel",
    name: "Aastik Poudel",
    portrait: "https://enkoki.github.io/static_images/mun27/Aastik_Poudel.png",
  },
  {
    id: "aryan-paudel",
    name: "Aryan Paudel",
    portrait: "https://enkoki.github.io/static_images/mun27/Aryan_Poudal.png",
  },
  {
    id: "badal-mudiyari",
    name: "Badal Mudiyari",
    portrait: "https://enkoki.github.io/static_images/mun27/Badal_mudiyari.png",
  },
  {
    id: "bikrant-bohora",
    name: "Bikrant Bohora",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Bikrant_Bohora.jpeg",
  },
  {
    id: "dinisha-kc",
    name: "Dinisha KC",
    portrait: "https://enkoki.github.io/static_images/mun27/Dinisha_KC.jpeg",
  },
  {
    id: "dipana-thapa",
    name: "Dipana Thapa",
    portrait: "https://enkoki.github.io/static_images/mun27/dipana_thapa.jpg",
  },
  {
    id: "erik-singh-bohora",
    name: "Erik Singh Bohora",
    portrait:
      "https://enkoki.github.io/static_images/mun27/erik_singh_bohara.jpg",
  },
  {
    id: "grishma-bhurtel",
    name: "Grishma Bhurtel",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Grishma_Bhurtel.jpeg",
  },
  {
    id: "khamsu-ongdu-sherpa",
    name: "Khamsu Ongdu Sherpa",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Khamsu_Ongdu_Sherpa.jpg",
  },
  {
    id: "medha-shrestha",
    name: "Medha Shrestha",
    portrait: "https://enkoki.github.io/static_images/mun27/Medha_Shrestha.jpg",
  },
  {
    id: "nirupan-bhandari",
    name: "Nirupan Bhandari",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Nirupan_Bhandari.jpg",
  },
  {
    id: "nishma-lamichhane",
    name: "Nishma Lamichhane",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Nishma_Lamichhane.jpeg",
  },
  {
    id: "palisha-dangol",
    name: "Palisha Dangol",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Palisha_Dangol.jpeg",
  },
  {
    id: "pranish-dahal",
    name: "Pranish Dahal",
    portrait: "https://enkoki.github.io/static_images/mun27/Pranish_Dahal.jpg",
  },
  {
    id: "prashish-shrestha",
    name: "Prashish Shrestha",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Prashrish_Shrestha.jpg",
  },
  {
    id: "pratap-tamang",
    name: "Pratap Tamang",
    portrait: "https://enkoki.github.io/static_images/mun27/pratap_tamang.jpeg",
  },
  {
    id: "preshna-gautam",
    name: "Preshna Gautam",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Preshna_Gautam.jpeg",
  },
  {
    id: "salin-shrestha",
    name: "Salin Shrestha",
    portrait: "https://enkoki.github.io/static_images/mun27/Salin_Shrestha.png",
  },
  {
    id: "sandesh-bista",
    name: "Sandesh Bista",
    portrait: "https://enkoki.github.io/static_images/mun27/Sandesh_Bista.png",
  },
  {
    id: "sashwat-karki",
    name: "Sashwat Karki",
    portrait: "https://enkoki.github.io/static_images/mun27/Sashwat_Karki.jpg",
  },
  {
    id: "shiwamsha-adhikary",
    name: "Shiwamsha Adhikary",
    portrait:
      "https://enkoki.github.io/static_images/mun27/shiwamsha_adhikari.png",
  },
  {
    id: "shreeyog-khanal",
    name: "Shreeyog Khanal",
    portrait:
      "https://enkoki.github.io/static_images/mun27/shreeyog_khanal.png",
  },
  {
    id: "shrijak-man-shrestha",
    name: "Shrijak Man Shrestha",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Shrijak_Man_Shrestha.png",
  },
  {
    id: "shubrat-neupane",
    name: "Shubrat Neupane",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Shubrat_Neupane.jpeg",
  },
  {
    id: "shuvan-pyakhurel",
    name: "Shuvan Pyakhurel",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Shuvam_Pyakurel.jpg",
  },
  {
    id: "srijeet-adhikari",
    name: "Srijeet Adhikari",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Srijeet_Adhikari.jpeg",
  },
  {
    id: "suravi-koirala",
    name: "Suravi Koirala",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Suravi_Koirala.jpeg",
  },
  {
    id: "sushan-shrestha",
    name: "Sushan Shrestha",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Sushan_Shrestha.jpg",
  },
  {
    id: "suvigya-jung-adhikari",
    name: "Suvigya Jung Adhikari",
    portrait:
      "https://enkoki.github.io/static_images/mun27/suvigya_jung_adhikari.jpg",
  },
  {
    id: "swornim-ghimire",
    name: "Swornim Ghimire",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Swornim_Ghimire.jpeg",
  },
  {
    id: "tejaswi-koirala",
    name: "Tejaswi Koirala",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Tejaswi_Koirala.jpg",
  },
  {
    id: "tshering-tenzing-sherpa",
    name: "Tshering Tenzing Sherpa",
    portrait:
      "https://enkoki.github.io/static_images/mun27/Tshering_Tenzing_Sherpa.png",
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
    members: eventOperationsTeam,
  },
  {
    id: "organizers",
    eyebrow: "THE ORGANIZING TEAM",
    title: "Organizers Team",
    members: organizersTeam,
  },
] satisfies TeamSectionConfig[];
