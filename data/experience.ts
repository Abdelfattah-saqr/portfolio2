export type ExperienceItem = {
  period: string;
  title: string;
  company: string;
  description: string;
  highlights: string[];
};

export const experienceItems: ExperienceItem[] = [
  {
    period: "Current",
    title: "IT Support / Systems Focus",
    company: "Career Development",
    description:
      "Building a strong foundation in Windows support, networking, Active Directory basics, and practical system administration.",
    highlights: [
      "Focused on practical troubleshooting and support excellence",
      "Developing knowledge in Microsoft-oriented environments",
      "Strengthening daily habits in technical documentation and customer support",
    ],
  },
  {
    period: "Learning Path",
    title: "Help Desk & Infrastructure Learning",
    company: "Self-Directed Study",
    description:
      "Actively expanding technical knowledge through structured study, hands-on practice, and professional growth.",
    highlights: [
      "Studying Windows administration, networking fundamentals, and support processes",
      "Building confidence in problem solving and technical communication",
      "Preparing for a professional career in IT infrastructure support",
    ],
  },
  {
    period: "Upcoming",
    title: "Professional Growth",
    company: "Target Roles",
    description:
      "Preparing for opportunities in IT support, help desk, system administration, and infrastructure-facing roles.",
    highlights: [
      "Focused on reliability, attention to detail, and customer service",
      "Interested in environments that value continuous learning and growth",
      "Ready to contribute with humility and strong technical curiosity",
    ],
  },
];
