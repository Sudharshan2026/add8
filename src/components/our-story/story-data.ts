/* Copy from docs/add8_Company_Profile_v4.pdf (November 2026), sections 02–04. */

export interface CouncilMember {
  name: string;
  initials: string;
  role: string;
  bio: string;
  /** Headshot path once real photos arrive; until then the card shows the initials monogram. */
  photo?: string;
}

export const FOUNDER_CREDENTIALS = [
  {
    area: "Food science",
    detail: "Post Graduate Diploma in Food Science and Technology, IGMPI",
  },
  {
    area: "Research",
    detail:
      "ICMR STS-funded research on the anti-inflammatory properties of Arthrospira platensis (spirulina)",
  },
  {
    area: "Clinical training",
    detail: "Bachelor of Dental Surgery, Tamil Nadu Dr MGR Medical University",
  },
] as const;

export const FOUNDER_EXPERIENCE = [
  "Product innovation and business development across babycare, kids' nutrition and nutraceuticals.",
  "Formulation development, vendor and manufacturer management, and product launch planning.",
  "Research scholar experience at SRM University, applied to evidence-led product design.",
  "Parent validation built into development: the add8 sachet sizes came directly from what parents told us.",
] as const;

export const COUNCIL: readonly CouncilMember[] = [
  {
    name: "Dr Srinivasan",
    initials: "DS",
    role: "Chairperson and Chief Child Health Advisor",
    bio: "A paediatrician with 35 years of experience and a former State Nodal Officer for Child Health. He leads the Council, oversees paediatric safety and guides add8's mission against hidden hunger, including our community nutrition programme with MVKS.",
  },
  {
    name: "Dr Vijayalakshmi Samuel",
    initials: "VS",
    role: "Head of Nutrition Science and Formulation",
    bio: "Head of a pharmacology department and a board-certified nutritionist with 24 years of experience. She ensures every add8 formulation is precisely dosed for each age group, meets recommended nutrient standards and is backed by science.",
  },
  {
    name: "M. Victor James Edward",
    initials: "VE",
    role: "Strategy and Commercial Advisor",
    bio: "He has 40 years of pharma leadership, including launching new divisions at Dr. Reddy's and building rural business models. He steers add8's go-to-market strategy, distribution channels and commercial growth.",
  },
  {
    name: "Ramesh Srinivasalu",
    initials: "RS",
    role: "Brand and Community Advisor",
    bio: "An MMA award-winning brand strategist who has guided over 100,000 students and parents, with deep experience in community development and public-private partnerships. He shapes add8's brand, its outreach to parents and schools, and its community impact.",
  },
  {
    name: "Dr Uma Rajmohan",
    initials: "UR",
    role: "Consumer Insights and Parent Education Advisor",
    bio: "She brings together the science of how people think and the practice of how brands earn trust. Her AC Nielsen studies of Complan and Horlicks gave her first-hand insight into how Indian parents choose health drinks. She leads add8's parent research, educational content and institutional partnerships.",
  },
  {
    name: "CA Aravindh Kumar S",
    initials: "AK",
    role: "Finance, Governance and Compliance Advisor",
    bio: "A Chartered Accountant, Partner at S G & Associates mentored by Shri S. Gurumurthy and co-founder of Growth Matrix Advisors. He specialises in virtual CFO services, GST, internal controls and investment readiness for healthcare and wellness companies, and keeps add8's finances, governance and impact funds transparent and accountable.",
  },
];
