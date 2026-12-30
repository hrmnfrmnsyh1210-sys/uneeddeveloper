import React from "react";
import { ArrowRight, CheckCircle2, Instagram, Sparkles } from "lucide-react";
import { Button } from "./Button";
import { CONTACT, TRUST_INDICATORS } from "../constants";

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      data-particle-chapter="0"
      className="relative flex min-h-screen items-center pt-[52vh] pb-20 md:pt-28 md:pb-24"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12">
        <div className="text-scrim max-w-2xl">
          <div
            data-reveal
            className="mb-8 inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-mist"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Uneed Developer v2.0 • Open for Projects
          </div>

          <h1
            data-reveal
            className="font-display text-6xl font-semibold leading-[0.94] tracking-[0.01em] text-chalk sm:text-8xl lg:text-[7rem]"
          >
            <span className="outline-text block">Bangun Website</span>
            <span className="block">&amp; Mobile App</span>
            <span className="block">Untuk Bisnis Anda.</span>
          </h1>

          <p
            data-reveal
            className="mt-8 max-w-xl text-sm leading-relaxed text-mist sm:text-base"
          >
            Kami merancang Website Interaktif, Aplikasi Mobile berperforma tinggi,
            dan Sistem Pelaporan Otomatis yang membuat brand Anda tampil
            menonjol dan bekerja jauh lebih cepat.
          </p>

          <div
            data-reveal
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <Button
              variant="primary"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => scrollTo("portfolio")}
              className="h-12 border-0 bg-gradient-to-r from-azure to-lime px-7 text-sm font-semibold tracking-wide text-ink shadow-none transition-opacity hover:opacity-90"
            >
              Lihat Portofolio
            </Button>
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex h-12 items-center gap-2 text-sm font-medium tracking-wide text-chalk transition-colors hover:text-lime"
            >
              <Sparkles className="h-4 w-4 text-azure" />
              Konsultasi Gratis
            </button>
            <a
              href={CONTACT.INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Uneed Developer"
              className="text-mist transition-colors hover:text-lime"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>

          <div
            data-reveal
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs tracking-wide text-mist"
          >
            {TRUST_INDICATORS.map((indicator) => (
              <div key={indicator} className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-lime" />
                <span>{indicator}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-6 hidden font-sans text-[10px] uppercase tracking-[0.28em] text-mist/60 md:block md:right-12"
      >
        Scroll to shape the story ↓
      </div>
    </section>
  );
};
