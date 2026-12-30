import React from "react";
import { TRUST_INDICATORS } from "../constants";

export const About: React.FC = () => {
  return (
    <section
      id="about"
      data-particle-chapter="1"
      className="relative flex min-h-screen items-center pt-[52vh] pb-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12">
        <div className="text-scrim ml-auto max-w-xl md:text-right">
          <div
            data-reveal
            className="mb-8 font-sans text-[11px] uppercase tracking-[0.26em] text-azure"
          >
            01 / Tentang Kami
          </div>

          <p
            data-reveal
            className="text-2xl font-light leading-[1.45] text-mist sm:text-3xl md:text-4xl"
          >
            Studio pengembangan{" "}
            <strong className="font-semibold text-chalk">website</strong> dan{" "}
            <strong className="font-semibold text-gradient-brand">
              aplikasi mobile
            </strong>{" "}
            untuk startup, UMKM, hingga{" "}
            <strong className="font-semibold text-chalk">enterprise</strong> di
            Indonesia.
          </p>

          <div
            data-reveal
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-xs uppercase tracking-[0.18em] text-mist md:justify-end"
          >
            {TRUST_INDICATORS.map((indicator) => (
              <span key={indicator} className="border-l border-lime/70 pl-3">
                {indicator}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
