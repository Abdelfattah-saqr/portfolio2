import { Monitor, Network, ShieldCheck, Wrench, Server, Laptop } from "lucide-react";

const skills = [
  { icon: Monitor, title: "Windows", desc: "Windows 10/11 administration and daily support" },
  { icon: Server, title: "Active Directory", desc: "Users, groups and basic policy management" },
  { icon: Network, title: "Networking", desc: "TCP/IP, DNS, DHCP and connectivity troubleshooting" },
  { icon: Laptop, title: "IT Support", desc: "Hardware and software issue resolution" },
  { icon: Wrench, title: "Troubleshooting", desc: "Structured problem solving and root-cause analysis" },
  { icon: ShieldCheck, title: "Security", desc: "Microsoft security basics and safe support practices" },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-24 sm:py-28">
      <div className="mb-6 text-center text-sm font-medium uppercase tracking-[0.25em] text-sky-400">
        02 // Skills & expertise
      </div>

      <h2 className="text-center text-4xl font-semibold text-white sm:text-5xl">
        Key skills and strengths
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((skill) => {
          const Icon = skill.icon;
          return (
            <div
              key={skill.title}
              className="rounded-3xl border border-sky-500/20 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-sky-400/60"
            >
              <div className="inline-flex rounded-2xl border border-sky-500/20 bg-sky-500/10 p-3 text-sky-400">
                <Icon size={24} />
              </div>

              <h3 className="mt-6 text-2xl font-semibold text-white">{skill.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-300">{skill.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}