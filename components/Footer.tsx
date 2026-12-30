import React from "react";
import { ArrowUp, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { FOOTER_LINKS, SOCIAL_LINKS, STUDIO_DESCRIPTION } from "../constants";

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  Github: <Github className="h-4 w-4" />,
  Linkedin: <Linkedin className="h-4 w-4" />,
  Twitter: <Twitter className="h-4 w-4" />,
  Instagram: <Instagram className="h-4 w-4" />,
};

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-ink/80 pb-10 pt-16 text-mist backdrop-blur-sm">
      <div className="text-scrim text-scrim-wide mx-auto w-full max-w-[1400px] px-6 md:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-2xl font-semibold tracking-[0.06em] text-chalk">
              UNEED<span className="text-gradient-brand">DEVELOPER</span>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed">
              {STUDIO_DESCRIPTION}
            </p>
            <div className="mt-6 flex gap-5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  aria-label={link.name}
                  target={link.href !== "#" ? "_blank" : undefined}
                  rel={link.href !== "#" ? "noopener noreferrer" : undefined}
                  className="text-mist transition-colors hover:text-lime"
                >
                  {SOCIAL_ICONS[link.name]}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-4 font-sans text-[10px] uppercase tracking-[0.22em] text-chalk">
              Layanan
            </h4>
            <ul className="space-y-2.5 text-xs">
              {FOOTER_LINKS.layanan.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-lime"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-4 font-sans text-[10px] uppercase tracking-[0.22em] text-chalk">
              Navigasi
            </h4>
            <ul className="space-y-2.5 text-xs">
              {FOOTER_LINKS.perusahaan.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-lime"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 md:text-right">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.2em] text-mist transition-colors hover:text-lime"
            >
              <ArrowUp className="h-3.5 w-3.5 text-lime" />
              Ke Atas
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-mist/70 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Uneed Developer. All rights
            reserved.
          </p>
          <p className="font-sans uppercase tracking-[0.18em]">
            Website &amp; Mobile App Development · Pontianak, Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
};
