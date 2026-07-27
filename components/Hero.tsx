"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const ROLES = [
  "IT Support Engineer",
  "Help Desk Specialist",
  "Windows Administrator",
  "Network Administrator",
  "System Administrator",
];

function useTyping(words: string[], speed = 90, pause = 1400) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout: number | undefined;

    if (!isDeleting) {
      timeout = window.setTimeout(() => {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) {
          timeout = window.setTimeout(() => setDeleting(true), pause);
        }
      }, speed);
    } else {
      timeout = window.setTimeout(() => {
        setText(current.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDeleting(false);
          setIndex((i) => i + 1);
        }
      }, speed / 1.5);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index, words, speed, pause]);

  return text;
}

const statItems = [
  { value: "100+", label: "Issues Solved" },
  { value: "50+", label: "Devices Supported" },
  { value: "1+", label: "Years Learning" },
  { value: "24/7", label: "Problem Solving" },
];

export default function Hero(): React.ReactElement {
  const typed = useTyping(ROLES, 70, 1600);

  const container = useMemo(
    () => ({
      hidden: { opacity: 0, y: 8 },
      show: {
        opacity: 1,
        y: 0,
        transition: { staggerChildren: 0.06, ease: "easeOut" as const },
      },
    }),
    []
  );

  const item = useMemo(
    () => ({
      hidden: { opacity: 0, y: 8, filter: "blur(8px)" },
      show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6 } },
    }),
    []
  );

  const bootLines = [
    "[sys] Secure channel online",
    "[net] Accessing support matrix",
    "[usr] Ready to resolve incidents",
  ];

  return (
    <section id="hero" className="relative overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_30%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />
        <div className="scanline absolute inset-0 opacity-50" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={container}
          className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14"
        >
          <motion.div className="max-w-2xl" variants={item}>
            <div className="terminal-pill mb-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.35em] text-cyan-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              <span>root@portfolio:~$</span>
            </div>

            <h1 className="h1 font-mono text-4xl leading-tight tracking-[0.03em] text-white sm:text-5xl lg:text-6xl terminal-glow">
              <span className="block text-cyan-300/80">Abdel Fattah</span>
              <span className="mt-2 block text-white">Adel Saqr</span>
            </h1>

            <div className="mt-5 rounded-2xl border border-cyan-500/20 bg-slate-950/70 p-4 font-mono text-sm text-slate-300 shadow-[0_0_35px_rgba(34,211,238,0.08)]">
              <div className="text-cyan-300">[status] access granted</div>
              <div className="mt-1 text-slate-300">
                {typed || ROLES[0]}
                <span className="ml-2 inline-block text-cyan-400">█</span>
              </div>
              <div className="mt-3 space-y-1 text-[13px] text-slate-400">
                {bootLines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Passionate about solving technical problems, supporting users, and
              managing Windows environments — Active Directory, networking,
              hardware and software troubleshooting, and Microsoft technologies.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/Abdel-Fattah-CV.pdf"
                download
                className="terminal-btn magnetic"
                aria-label="Download CV"
              >
                <Download size={16} />
                <span>Download CV</span>
              </a>

              <a
                href="mailto:abdelfattah_adel_saqr@outlook.com"
                className="cyber-pill"
                aria-label="Send email"
              >
                <Mail size={16} />
                <span>Email</span>
              </a>

              <a
                href="https://www.linkedin.com/in/abdelfattah-sakr-49a327373"
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-pill"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={16} />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://github.com/Abdelfattah-saqr"
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-pill"
                aria-label="GitHub"
              >
                <FaGithub size={16} />
                <span>GitHub</span>
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {statItems.map((s) => (
                <motion.div
                  key={s.label}
                  variants={item}
                  className="rounded-2xl border border-cyan-500/20 bg-white/5 p-4 text-center glass-card"
                >
                  <div className="stat text-2xl font-semibold">{s.value}</div>
                  <div className="mt-1 text-sm text-slate-400">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="flex justify-center lg:justify-end" variants={item}>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.12, duration: 0.8 }}
              className="hero-frame scanline relative w-[320px] sm:w-[360px] md:w-[420px]"
            >
              <div className="pointer-events-none absolute -inset-2 rounded-2xl bg-gradient-to-br from-cyan-400/10 to-blue-600/10 opacity-70 blur-lg" />

              <Image
                src="/profile.jpg"
                alt="Profile photo of Abdel Fattah Adel Saqr"
                width={840}
                height={1100}
                sizes="(max-width: 768px) 80vw, 420px"
                className="rounded-2xl img-hover"
                priority
              />

              <div className="absolute -bottom-6 left-1/2 w-[86%] -translate-x-1/2 rounded-xl border border-cyan-500/20 bg-slate-950/75 p-3 shadow-[0_0_30px_rgba(34,211,238,0.12)] backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm text-slate-400">Primary tools</div>
                    <div className="text-sm font-medium text-slate-200">Windows · Active Directory · PowerShell</div>
                  </div>
                  <div className="text-sm text-cyan-300">Egypt</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
