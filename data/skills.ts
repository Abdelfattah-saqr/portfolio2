import { Monitor, Network, ShieldCheck, Wrench, Server, Laptop, Settings2, Cpu, Smartphone } from "lucide-react";

export type Skill = {
  title: string;
  description: string;
  icon: typeof Monitor;
};

export const skills: Skill[] = [
  {
    title: "Windows Administration",
    description: "Support for Windows 10/11 environments, system setup, and day-to-day troubleshooting.",
    icon: Monitor,
  },
  {
    title: "Active Directory",
    description: "User and group management, directory basics, and support workflows.",
    icon: Server,
  },
  {
    title: "Microsoft 365 Support",
    description: "User support, identity basics, and productivity tools assistance.",
    icon: Laptop,
  },
  {
    title: "Networking",
    description: "TCP/IP, DNS, DHCP, connectivity, and basic network troubleshooting.",
    icon: Network,
  },
  {
    title: "Hardware & Software Troubleshooting",
    description: "Practical issue resolution across devices, drivers, and software environments.",
    icon: Wrench,
  },
  {
    title: "Remote Support",
    description: "Customer-focused support with structured communication and problem resolution.",
    icon: Smartphone,
  },
  {
    title: "PowerShell",
    description: "Basic scripting and task automation for system administration support.",
    icon: Settings2,
  },
  {
    title: "Problem Solving",
    description: "Calm, methodical troubleshooting for fast and reliable issue handling.",
    icon: Cpu,
  },
  {
    title: "Security Awareness",
    description: "Safe support practices and awareness of secure IT operations.",
    icon: ShieldCheck,
  },
];
