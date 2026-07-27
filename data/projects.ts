export type Project = {
  title: string;
  description: string;
  stack: string[];
  githubUrl?: string;
  demoUrl?: string;
  category: string;
};

export const projects: Project[] = [
  {
    title: "Active Directory Lab",
    description:
      "A practical lab-style project focused on user accounts, groups, and basic directory administration workflows.",
    stack: ["Windows Server", "Active Directory", "Virtual Lab"],
    category: "Infrastructure",
  },
  {
    title: "Windows Deployment Practice",
    description:
      "A structured approach to system deployment, installation workflows, and support readiness for Windows environments.",
    stack: ["Windows 10/11", "Deployment", "Troubleshooting"],
    category: "Systems",
  },
  {
    title: "Help Desk Dashboard",
    description:
      "A concept dashboard focused on ticket tracking, support workflows, and clarity for daily operations.",
    stack: ["Excel", "Process Design", "Support Ops"],
    category: "Operations",
  },
  {
    title: "IT Asset Inventory",
    description:
      "An organized inventory approach for tracking devices, assets, and basic lifecycle support information.",
    stack: ["Spreadsheets", "Asset Tracking", "Documentation"],
    category: "Administration",
  },
];
