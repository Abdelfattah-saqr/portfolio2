import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-8 pt-4 text-slate-400">
      <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm">
          © {new Date().getFullYear()} {profile.fullName}. Built with care for modern IT professionals.
        </p>
        <div className="flex items-center gap-4">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="transition hover:text-sky-300">
            <Mail className="h-4 w-4" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-sky-300">
            <FaLinkedin className="h-4 w-4" />
          </a>
          <a href={profile.github || "#"} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-sky-300">
            <FaGithub className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
