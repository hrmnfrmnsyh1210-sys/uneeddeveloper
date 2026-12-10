import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { CONTACT, MAINTENANCE_CONFIG } from "../constants";
import { buildWhatsAppURL } from "../utils/helpers";

interface MaintenancePageProps {
  onAdminLogin: () => void;
}

const getWibTime = () =>
  new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "Asia/Jakarta",
  });

export const MaintenancePage: React.FC<MaintenancePageProps> = ({
  onAdminLogin,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [timeWib, setTimeWib] = useState(getWibTime);

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppURL(
        "Halo Uneed Developer, saya melihat web sedang maintenance dan ingin konsultasi proyek."
      ),
    []
  );

  useEffect(() => {
    const timer = window.setInterval(() => setTimeWib(getWibTime()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT.EMAIL}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col justify-between selection:bg-zinc-100 selection:text-zinc-950">
      {/* Top Bar */}
      <header className="border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="font-bold tracking-tight text-base text-white">
              UneedDeveloper<span className="text-zinc-500">_</span>
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs">
            <span className="hidden sm:inline font-mono-code text-zinc-500">
              PONTIANAK · {timeWib} WIB
            </span>
            <button
              type="button"
              onClick={onAdminLogin}
              className="font-mono-code text-zinc-500 hover:text-zinc-100 transition-colors"
            >
              [admin]
            </button>
          </div>
        </div>
      </header>

      {/* Main Editorial Canvas */}
      <main className="flex-1 flex items-center py-16 sm:py-24">
        <div className="max-w-4xl w-full mx-auto px-6">
          <div className="relative border border-zinc-800/80 bg-[#0c0c0f] p-7 sm:p-12 md:p-14">
            {/* Architectural Corner Crosshairs */}
            <span
              aria-hidden="true"
              className="absolute -top-2.5 -left-2 font-mono-code text-xs text-zinc-600 select-none"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="absolute -top-2.5 -right-2 font-mono-code text-xs text-zinc-600 select-none"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-2.5 -left-2 font-mono-code text-xs text-zinc-600 select-none"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-2.5 -right-2 font-mono-code text-xs text-zinc-600 select-none"
            >
              +
            </span>

            {/* Status Line */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-10 pb-6 border-b border-zinc-800/80">
              <div className="inline-flex items-center gap-2.5 font-mono-code text-xs tracking-wider uppercase text-zinc-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                </span>
                <span>Maintenance</span>
              </div>
              <span className="font-mono-code text-xs text-zinc-500">
                UPGRADE {MAINTENANCE_CONFIG.VERSION_TARGET} · {MAINTENANCE_CONFIG.ESTIMATED_NOTE}
              </span>
            </div>

            {/* Hero Copy */}
            <div className="max-w-2xl mb-12">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] leading-[1.08] text-white mb-6">
                Sedang dalam
                <br />
                <span className="text-zinc-500">pemeliharaan.</span>
              </h1>
              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
                Website <span className="text-zinc-200">Uneed Developer</span>{" "}
                sedang kami rombak total agar lebih cepat dan nyaman digunakan.
                Konsultasi serta pengerjaan proyek tetap berjalan normal.
              </p>
            </div>

            {/* Clean Contact Directory */}
            <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 flex items-center justify-between gap-4 transition-colors hover:bg-zinc-900/40 -mx-3 px-3"
              >
                <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                  <span className="font-mono-code text-xs text-zinc-600 group-hover:text-zinc-300 transition-colors">
                    01
                  </span>
                  <div>
                    <span className="text-sm sm:text-base font-medium text-zinc-200 group-hover:text-white transition-colors block">
                      WhatsApp
                    </span>
                    <span className="text-xs text-zinc-500 hidden sm:block">
                      Konsultasi proyek &amp; estimasi
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono-code text-xs sm:text-sm text-zinc-400 group-hover:text-white transition-colors shrink-0">
                  <span>{CONTACT.PHONE_DISPLAY}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>

              <a
                href={CONTACT.INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 flex items-center justify-between gap-4 transition-colors hover:bg-zinc-900/40 -mx-3 px-3"
              >
                <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                  <span className="font-mono-code text-xs text-zinc-600 group-hover:text-zinc-300 transition-colors">
                    02
                  </span>
                  <div>
                    <span className="text-sm sm:text-base font-medium text-zinc-200 group-hover:text-white transition-colors block">
                      Instagram
                    </span>
                    <span className="text-xs text-zinc-500 hidden sm:block">
                      Update progres &amp; portofolio
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono-code text-xs sm:text-sm text-zinc-400 group-hover:text-white transition-colors shrink-0">
                  <span>{CONTACT.INSTAGRAM_HANDLE}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full text-left group py-4 flex items-center justify-between gap-4 transition-colors hover:bg-zinc-900/40 -mx-3 px-3"
              >
                <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                  <span className="font-mono-code text-xs text-zinc-600 group-hover:text-zinc-300 transition-colors">
                    03
                  </span>
                  <div>
                    <span className="text-sm sm:text-base font-medium text-zinc-200 group-hover:text-white transition-colors block">
                      Email
                    </span>
                    <span className="text-xs text-zinc-500 hidden sm:block">
                      Kirim brief atau pertanyaan
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono-code text-xs sm:text-sm text-zinc-400 group-hover:text-white transition-colors shrink-0">
                  <span className={copiedEmail ? "text-emerald-400" : ""}>
                    {copiedEmail ? "Disalin!" : CONTACT.EMAIL}
                  </span>
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-600">
          <span>&copy; {new Date().getFullYear()} Uneed Developer</span>
          <span className="font-mono-code">Web &amp; App Studio · Indonesia</span>
        </div>
      </footer>
    </div>
  );
};
