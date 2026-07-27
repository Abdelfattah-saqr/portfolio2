import { ArrowRight } from "lucide-react";
import { experienceItems } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <div className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-sky-400">
        03 // Experience & growth
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {experienceItems.map((item) => (
          <div key={item.title} className="rounded-3xl border border-sky-500/20 bg-white/5 p-6 backdrop-blur">
            <div className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">{item.period}</div>
            <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-2 text-sm font-medium text-sky-300">{item.company}</p>
            <p className="mt-4 text-base leading-7 text-slate-300">{item.description}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-400">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
