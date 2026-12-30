import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ServiceItem } from "../types";

interface ExtendedServiceItem extends Omit<ServiceItem, "icon"> {
  contactValue: string;
  badge: string;
}

const services: ExtendedServiceItem[] = [
  {
    id: "report",
    contactValue: "report",
    title: "Pelaporan & Dashboard",
    description:
      "Ubah data mentah menjadi wawasan bisnis interaktif melalui dashboard real-time dan sistem ekspor laporan otomatis.",
    badge: "BI & Analytics",
    features: [
      "Real-time Analytics",
      "Export PDF / Excel Otomatis",
      "Data Visualization & Chart",
      "Executive KPI Tracking",
    ],
  },
  {
    id: "web",
    contactValue: "web",
    title: "Web Application",
    description:
      "Aplikasi web modern, responsif, dan cepat dengan antarmuka rapi menggunakan arsitektur React & Next.js.",
    badge: "Fullstack Web",
    features: [
      "React, Next.js & TypeScript",
      "Progressive Web Apps (PWA)",
      "SaaS & Portal Klien",
      "High-Speed SEO Ready",
    ],
  },
  {
    id: "mobile",
    contactValue: "mobile",
    title: "Mobile Application",
    description:
      "Jangkau pelanggan di genggaman dengan aplikasi iOS & Android berperforma native, UI halus, dan sinkronisasi cloud.",
    badge: "iOS & Android",
    features: [
      "Flutter & React Native",
      "Push Notifications",
      "Offline-First Sync",
      "Play Store & App Store Ready",
    ],
  },
  {
    id: "backend",
    contactValue: "custom",
    title: "Backend & API",
    description:
      "Pondasi server tangguh, aman, dan terukur untuk menopang trafik tinggi serta integrasi payment gateway maupun pihak ketiga.",
    badge: "Cloud & API",
    features: [
      "RESTful & GraphQL API",
      "Cloud Infrastructure",
      "Database Optimization",
      "Auth & Security Hardening",
    ],
  },
  {
    id: "custom",
    contactValue: "custom",
    title: "Custom System",
    description:
      "Sistem operasional yang dibangun presisi mengikuti alur kerja unik perusahaan Anda tanpa batasan template.",
    badge: "Enterprise Flow",
    features: [
      "ERP & Inventory Systems",
      "CRM & Sales Pipeline",
      "HRIS & Absensi",
      "Multi-Branch Sync",
    ],
  },
  {
    id: "consult",
    contactValue: "custom",
    title: "Konsultasi IT",
    description:
      "Diskusikan ide produk digital Anda bersama tim engineer kami untuk merumuskan arsitektur, estimasi, dan roadmap rilis.",
    badge: "Tech Advisory",
    features: [
      "Tech Stack Advisory",
      "UI/UX Prototyping",
      "System Architecture",
      "Agile Project Roadmap",
    ],
  },
];

interface ServicesProps {
  onSelectService?: (serviceValue: string, serviceLabel?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [activeId, setActiveId] = useState<string>("web");

  const handleConsultService = (service: ExtendedServiceItem) => {
    onSelectService?.(service.contactValue, service.title);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      data-particle-chapter="2"
      className="relative flex min-h-screen items-center pt-[52vh] pb-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12">
        <div className="text-scrim max-w-xl">
          <div
            data-reveal
            className="mb-8 font-sans text-[11px] uppercase tracking-[0.26em] text-azure"
          >
            02 / Layanan
          </div>

          <h2
            data-reveal
            className="mb-12 font-display text-5xl font-semibold leading-[0.98] text-chalk sm:text-7xl"
          >
            <span className="outline-text block">Web, Mobile</span>
            <span className="block">&amp; Data</span>
          </h2>

          <div className="border-t border-white/15">
            {services.map((service) => {
              const active = activeId === service.id;
              return (
                <div
                  key={service.id}
                  data-reveal
                  onClick={() => setActiveId(service.id)}
                  className="group border-b border-white/10 py-5 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className={`font-display text-2xl font-medium tracking-wide transition-colors sm:text-3xl ${
                        active
                          ? "text-lime"
                          : "text-chalk group-hover:text-azure"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <span className="shrink-0 font-sans text-[10px] uppercase tracking-[0.2em] text-mist">
                      {service.badge}
                    </span>
                  </div>

                  <p
                    className={`mt-2 max-w-lg text-sm leading-relaxed text-mist transition-all duration-300 ${
                      active
                        ? "max-h-40 opacity-100"
                        : "max-h-0 overflow-hidden opacity-0"
                    }`}
                  >
                    {service.description}
                  </p>

                  <div
                    className={`grid transition-all duration-300 ${
                      active
                        ? "mt-4 grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <ul className="overflow-hidden">
                      <li className="mb-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-mist">
                        {service.features.map((feature) => (
                          <span key={feature} className="before:mr-2 before:text-lime before:content-['/']">
                            {feature}
                          </span>
                        ))}
                      </li>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleConsultService(service);
                        }}
                        className="inline-flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-chalk transition-colors hover:text-lime"
                      >
                        Konsultasi Layanan Ini
                        <ArrowUpRight className="h-3.5 w-3.5 text-lime" />
                      </button>
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
