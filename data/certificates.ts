export type Certificate = {
  title: string;
  issuer: string;
  status: string;
  note: string;
};

export const certificates: Certificate[] = [
  {
    title: "Microsoft 365 / Windows Support Learning",
    issuer: "Self-directed study",
    status: "In progress",
    note: "Focused on practical support and systems knowledge.",
  },
  {
    title: "Network Fundamentals",
    issuer: "Professional learning path",
    status: "Completed",
    note: "Covers core networking concepts, IP addressing, routing, switching, and troubleshooting essentials.",
  },
  {
    title: "Windows Administration Basics",
    issuer: "Hands-on learning",
    status: "In progress",
    note: "Practical knowledge of Windows system administration, users, roles, and troubleshooting workflows.",
  },
  {
    title: "Active Directory Fundamentals",
    issuer: "Professional learning path",
    status: "In progress",
    note: "Focus on directory services, users, groups, policies, and domain management concepts.",
  },
  {
    title: "CompTIA A+ Preparation",
    issuer: "Study track",
    status: "Planned",
    note: "Targeting core IT support knowledge including hardware, software, troubleshooting, and service desk fundamentals.",
  },
  {
    title: "CompTIA Network+ Preparation",
    issuer: "Study track",
    status: "Planned",
    note: "Focused on networking concepts, protocols, infrastructure, and reliable network troubleshooting.",
  },
  {
    title: "IT Support & Networking Fundamentals",
    issuer: "Professional learning path",
    status: "Coming Soon",
    note: "Planned to be added as formal learning milestones are completed.",
  },
];
