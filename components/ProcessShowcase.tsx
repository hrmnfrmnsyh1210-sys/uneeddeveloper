import React, { useState } from "react";
import { Compass, Layers, Cpu, Rocket, CheckCircle2 } from "lucide-react";

interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  icon: React.ReactNode;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Blueprint",
    duration: "Hari 1 – 3",
    summary:
      "Memetakan tujuan bisnis, alur pengguna, kebutuhan integrasi data, serta merancang arsitektur sistem yang scalable.",
    deliverables: [
      "Technical Requirement Spec",
      "Database & API Schema",
      "Estimasi Timeline Transparan",
    ],
    icon: <Compass className="h-5 w-5" />,
  },
  {
    number: "02",
    title: "UI/UX & Prototype",
    duration: "Hari 4 – 8",
    summary:
      "Merancang antarmuka interaktif modern dengan hierarki visual yang memikat agar pengguna langsung paham nilai produk Anda.",
    deliverables: [
      "Interactive Design System",
      "Responsive Mobile & Desktop Flow",
      "Revisi Desain Sebelum Coding",
    ],
    icon: <Layers className="h-5 w-5" />,
  },
  {
    number: "03",
    title: "Agile Engineering",
    duration: "Minggu 2 – 4",
    summary:
      "Pengembangan clean code dengan update progres berkala via staging link sehingga Anda dapat mencoba fitur secara langsung.",
    deliverables: [
      "Frontend & Backend Terintegrasi",
      "Staging Preview Link",
      "Automated Testing & Security",
    ],
    icon: <Cpu className="h-5 w-5" />,
  },
  {
    number: "04",
    title: "Launch & Scale",
    duration: "Go-Live + Support",
    summary:
      "Deploy ke server produksi dengan optimasi performa tinggi, dokumentasi tim, dan garansi pemeliharaan berkelanjutan.",
    deliverables: [
      "Production Deployment & SSL",
      "Panduan Penggunaan Admin",
      "Support & Monitoring 24/7",
    ],
    icon: <Rocket className="h-5 w-5" />,
  },
];

const TECH_STACK = [
  "React 19",
  "Next.js",
  "React Native",
  "TypeScript",
  "Flutter",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "REST & GraphQL",
  "Docker Cloud",
];

export const ProcessShowcase: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROCESS_STEPS[activeIdx];

  return (
    <section
      id="process"
      data-particle-chapter="3"
      className="relative min-h-screen overflow-hidden pt-[52vh] pb-24 md:py-28"
    >
      {/* Giant horizontal marquee: alternating outline & solid */}
      <div className="pointer-events-none select-none overflow-hidden py-4">
        <div className="animate-marquee items-baseline gap-10 whitespace-nowrap">
          {[...TECH_STACK, ...TECH_STACK, ...TECH_STACK, ...TECH_STACK].map(
            (tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className={`font-display text-6xl font-semibold tracking-wide sm:text-8xl lg:text-9xl ${
                  idx % 2 === 0 ? "outline-text" : "text-chalk/90"
                }`}
              >
                {tech}
              </span>
            )
          )}
        </div>
      </div>

      <div className="mx-auto mt-16 w-full max-w-[1400px] px-6 md:px-12">
        <div className="text-scrim mb-14 max-w-2xl">
          <div
            data-reveal
            className="mb-6 font-sans text-[11px] uppercase tracking-[0.26em] text-azure"
          >
            03 / Keahlian
          </div>
          <h2
            data-reveal
            className="font-display text-5xl font-semibold leading-[0.98] text-chalk sm:text-7xl"
          >
            <span className="outline-text-accent block">Dari Ide</span>
            <span className="block">Menjadi Produk Siap Rilis</span>
          </h2>
          <p data-reveal className="mt-6 text-sm leading-relaxed text-mist">
            Pilih setiap fase untuk melihat bagaimana tim kami menjaga kualitas,
            kecepatan, dan transparansi pengerjaan.
          </p>
        </div>

        {/* Skills in thin-lined columns */}
        <div
          data-reveal
          className="text-scrim text-scrim-wide mb-20 grid grid-cols-2 gap-x-10 border-t border-white/10 sm:grid-cols-3 lg:grid-cols-5"
        >
          {TECH_STACK.map((tech, idx) => (
            <div
              key={tech}
              className="flex items-baseline gap-3 border-b border-white/10 py-4"
            >
              <span className="font-sans text-[10px] text-lime">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-lg tracking-wide text-chalk sm:text-xl">
                {tech}
              </span>
            </div>
          ))}
        </div>

        {/* Process steps: borderless editorial rows */}
        <div className="text-scrim text-scrim-wide grid gap-10 lg:grid-cols-12">
          <div className="border-t border-white/10 lg:col-span-6">
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex w-full items-center gap-5 border-b border-white/10 py-5 text-left transition-colors ${
                    isSelected ? "text-lime" : "text-mist hover:text-chalk"
                  }`}
                >
                  <span className="font-display text-2xl font-semibold">
                    {step.number}
                  </span>
                  <span className="flex-1 font-display text-xl tracking-wide sm:text-2xl">
                    {step.title}
                  </span>
                  <span className="shrink-0 font-sans text-[11px] uppercase tracking-wider text-mist">
                    {step.duration}
                  </span>
                </button>
              );
            })}
          </div>

          <div data-reveal className="lg:col-span-6 lg:pl-10">
            <div className="flex items-center gap-3 text-lime">
              {current.icon}
              <span className="font-sans text-[11px] uppercase tracking-[0.22em]">
                Fase {current.number} · {current.duration}
              </span>
            </div>
            <h3 className="mt-4 font-display text-3xl font-semibold text-chalk sm:text-4xl">
              {current.title}
            </h3>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-mist sm:text-base">
              {current.summary}
            </p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="mb-4 font-sans text-[10px] uppercase tracking-[0.22em] text-mist">
                Output &amp; Deliverables
              </div>
              <ul className="space-y-3">
                {current.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-chalk"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-lime" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
