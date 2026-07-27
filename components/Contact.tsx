import { Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-24 pt-8 sm:pb-28">
      <div className="rounded-3xl border border-sky-500/20 bg-gradient-to-br from-sky-500/10 to-blue-600/10 p-8 sm:p-10">
        <div className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-sky-400">
          06 // Contact
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Let’s build something reliable together.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              I am interested in opportunities where I can contribute with strong support skills, attention to detail, and a professional mindset in IT environments.
            </p>

            <div className="mt-8 space-y-3">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-slate-300 transition hover:text-sky-300">
                <Mail className="h-4 w-4 text-sky-400" />
                <span>{profile.email}</span>
              </a>
              <a href={`tel:${profile.phone}`} className="flex items-center gap-3 text-slate-300 transition hover:text-sky-300">
                <Phone className="h-4 w-4 text-sky-400" />
                <span>{profile.phone}</span>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-300 transition hover:text-sky-300">
                <FaLinkedin className="h-4 w-4 text-sky-400" />
                <span>LinkedIn Profile</span>
              </a>
              <a href={profile.github || "#"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-300 transition hover:text-sky-300">
                <FaGithub className="h-4 w-4 text-sky-400" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>

          <form className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
            <label className="block text-sm text-slate-400" htmlFor="name">
              Name
            </label>
            <input id="name" name="name" className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white" placeholder="Your name" />

            <label className="mt-4 block text-sm text-slate-400" htmlFor="email">
              Email
            </label>
            <input id="email" name="email" type="email" className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white" placeholder="you@example.com" />

            <label className="mt-4 block text-sm text-slate-400" htmlFor="message">
              Message
            </label>
            <textarea id="message" name="message" rows={5} className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white" placeholder="Tell me about your opportunity" />

            <button type="submit" className="mt-6 inline-flex rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-sm font-semibold text-sky-300 transition hover:bg-sky-500/20">
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
