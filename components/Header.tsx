import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "../constants";
import { PageName } from "../types";
import { BrandMark } from "./BrandMark";

interface HeaderProps {
  onNavigate?: (page: PageName) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isMenuOpen]);

  const scrollTo = (href: string) => {
    setIsMenuOpen(false);
    setTimeout(() => {
      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    }, 60);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b px-6 transition-all duration-300 md:px-12 ${
          scrolled
            ? "border-white/10 bg-ink/70 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl"
            : "border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#");
            }}
            className="flex items-center gap-3"
            aria-label="Uneed Developer — beranda"
          >
            <BrandMark />
            <span className="font-display text-xl font-semibold tracking-[0.06em] text-chalk">
              UNEED<span className="text-gradient-brand">DEVELOPER</span>
            </span>
          </a>

          {/* Desktop / laptop: right-aligned horizontal navbar */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center justify-end gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="font-display text-sm font-medium tracking-[0.12em] text-mist transition-colors hover:text-lime"
              >
                {link.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => onNavigate?.("login")}
              className="font-sans text-[11px] uppercase tracking-[0.16em] text-mist/70 transition-colors hover:text-chalk"
            >
              Admin
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact");
              }}
              className="inline-flex items-center gap-2 font-display text-sm font-medium tracking-[0.14em] text-chalk transition-colors hover:text-lime"
            >
              LET&apos;S TALK
              <ArrowUpRight className="h-4 w-4 text-lime" />
            </a>
          </nav>

          {/* Mobile only: hamburger */}
          <button
            type="button"
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center text-chalk transition-colors hover:text-lime md:hidden"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile full-screen overlay menu */}
      {isMenuOpen && (
        <nav
          aria-label="Menu mobile"
          className="fixed inset-0 z-30 flex flex-col justify-center bg-ink/95 px-8 backdrop-blur-xl md:hidden"
        >
          <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-5">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="group flex items-baseline gap-6 font-display text-5xl font-semibold tracking-wide text-chalk transition-colors hover:text-lime sm:text-7xl"
              >
                <span className="font-sans text-xs font-normal tracking-widest text-mist">
                  0{idx + 1}
                </span>
                <span>{link.name}</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact");
              }}
              className="mt-8 self-start font-display text-2xl font-medium tracking-[0.14em] text-lime"
            >
              LET&apos;S TALK
            </a>
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onNavigate?.("login");
              }}
              className="mt-4 self-start font-sans text-xs tracking-widest text-mist uppercase transition-colors hover:text-lime"
            >
              Admin Login
            </button>
          </div>
        </nav>
      )}
    </>
  );
};
