const highlights = [
  { title: "Core focus", value: "IT Support & Windows administration" },
  { title: "Daily value", value: "Fast troubleshooting and user support" },
  { title: "Strength", value: "Active Directory, networking and problem solving" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <div className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-sky-400">
        01 // About me
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            Curious builder with a practical mindset.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            I am an aspiring IT Support Engineer who enjoys turning technical
            challenges into simple, reliable solutions. My work focuses on
            Windows environments, user support, device troubleshooting,
            networking fundamentals, and continuous self-development.
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            I am driven by curiosity, consistency, and the desire to learn
            every day while building a strong foundation in systems support and
            modern technology.
          </p>
        </div>

        <div className="space-y-4 rounded-3xl border border-sky-500/20 bg-white/5 p-6 backdrop-blur">
          {highlights.map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <div className="text-sm uppercase tracking-[0.2em] text-slate-400">{item.title}</div>
              <div className="mt-2 text-base text-white">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}