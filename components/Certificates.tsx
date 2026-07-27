import { certificates } from "@/data/certificates";

export default function Certificates() {
  return (
    <section id="certificates" className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <div className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-sky-400">
        05 // Certificates
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {certificates.map((certificate) => (
          <div key={certificate.title} className="rounded-3xl border border-sky-500/20 bg-white/5 p-8 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{certificate.status}</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">{certificate.title}</h3>
            <p className="mt-2 text-sm font-medium text-sky-300">{certificate.issuer}</p>
            <p className="mt-4 text-base leading-7 text-slate-300">{certificate.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
