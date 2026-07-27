import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <div className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-sky-400">
        04 // Projects
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="group rounded-3xl border border-sky-500/20 bg-white/5 p-8 backdrop-blur transition hover:-translate-y-1 hover:border-sky-400/60">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm uppercase tracking-[0.2em] text-sky-400">{project.category}</span>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-sky-400" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold text-white">{project.title}</h3>
            <p className="mt-4 text-base leading-7 text-slate-300">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-sm text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
