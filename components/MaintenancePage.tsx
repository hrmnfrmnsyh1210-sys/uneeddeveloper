import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Instagram,
  Loader2,
  LogIn,
  Mail,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { CONTACT, MAINTENANCE_CONFIG, SERVICE_OPTIONS } from "../constants";
import { buildWhatsAppURL } from "../utils/helpers";

interface MaintenancePageProps {
  onAdminLogin: () => void;
}

interface TerminalEntry {
  id: string;
  type: "system" | "command" | "output" | "success" | "warn";
  lines: string[];
}

const BOOT_SEQUENCE: Omit<TerminalEntry, "id">[] = [
  {
    type: "system",
    lines: ["[boot] menginisialisasi Uneed Developer Console v2.0.0-rc1..."],
  },
  {
    type: "success",
    lines: ["[ok]   database, portofolio & konfigurasi aman (100% synced)"],
  },
  {
    type: "warn",
    lines: [
      `[wip]  mode pemeliharaan aktif — proses upgrade ke ${MAINTENANCE_CONFIG.VERSION_TARGET} (${MAINTENANCE_CONFIG.PROGRESS_PERCENT}%)`,
    ],
  },
  {
    type: "output",
    lines: [
      "[info] konsultasi proyek & layanan tetap ONLINE via WhatsApp / IG.",
      '       ketik "help" atau klik perintah cepat di bawah untuk info.',
    ],
  },
];

const QUICK_COMMANDS = ["status", "layanan", "roadmap", "kontak", "clear"] as const;

const STATUS_BADGE: Record<
  "done" | "in_progress" | "queued",
  { label: string; badgeClass: string; icon: React.ReactNode }
> = {
  done: {
    label: "Selesai",
    badgeClass: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    icon: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
  },
  in_progress: {
    label: "Dikerjakan",
    badgeClass: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
    icon: <Loader2 className="w-4 h-4 text-indigo-400 animate-spin shrink-0" />,
  },
  queued: {
    label: "Antrean",
    badgeClass: "bg-slate-800/80 text-slate-400 border-slate-700",
    icon: <Clock className="w-4 h-4 text-slate-500 shrink-0" />,
  },
};

function getCommandResponse(rawCommand: string): Omit<TerminalEntry, "id"> | "CLEAR" {
  const cmd = rawCommand.trim().toLowerCase();

  switch (cmd) {
    case "clear":
    case "cls":
      return "CLEAR";
    case "help":
      return {
        type: "output",
        lines: [
          "Perintah tersedia:",
          "  status   - Cek status pemeliharaan & progres rilis",
          "  layanan  - Lihat daftar layanan Uneed Developer",
          "  roadmap  - Detail tahapan pembaruan website v2.0",
          "  kontak   - Info WhatsApp, Instagram, Email & Studio",
          "  clear    - Bersihkan layar terminal",
        ],
      };
    case "status":
      return {
        type: "success",
        lines: [
          `Status Sistem  : ${MAINTENANCE_CONFIG.STATUS_LABEL}`,
          `Target Rilis   : ${MAINTENANCE_CONFIG.VERSION_TARGET} (${MAINTENANCE_CONFIG.ESTIMATED_NOTE})`,
          `Progres Total  : ${MAINTENANCE_CONFIG.PROGRESS_PERCENT}% selesai`,
          "Layanan Klien  : ONLINE (Konsultasi & Proyek Baru Tetap Buka)",
        ],
      };
    case "layanan":
      return {
        type: "output",
        lines: [
          "Layanan Utama Uneed Developer:",
          ...SERVICE_OPTIONS.map((item, idx) => `  0${idx + 1}. ${item.label}`),
          "  05. UI/UX Redesign & Maintenance Sistem",
        ],
      };
    case "roadmap":
      return {
        type: "output",
        lines: MAINTENANCE_CONFIG.ROADMAP.map((step) => {
          const tag =
            step.status === "done"
              ? "[DONE] "
              : step.status === "in_progress"
                ? "[WIP]  "
                : "[QUEUE]";
          return `${tag} ${step.title} — ${step.detail}`;
        }),
      };
    case "kontak":
      return {
        type: "success",
        lines: [
          `WhatsApp  : ${CONTACT.PHONE_DISPLAY}`,
          `Instagram : ${CONTACT.INSTAGRAM_HANDLE}`,
          `Email     : ${CONTACT.EMAIL}`,
          `Studio    : ${CONTACT.ADDRESS}, Pontianak`,
        ],
      };
    default:
      return {
        type: "warn",
        lines: [
          `Perintah "${rawCommand.trim()}" tidak dikenali. Ketik "help" untuk daftar perintah.`,
        ],
      };
  }
}

export const MaintenancePage: React.FC<MaintenancePageProps> = ({
  onAdminLogin,
}) => {
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState(() =>
    new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Asia/Jakarta",
    })
  );
  const [spotlight, setSpotlight] = useState({ x: 50, y: 30 });

  const terminalEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const whatsappConsultUrl = useMemo(
    () =>
      buildWhatsAppURL(
        "Halo Uneed Developer! Saya melihat website sedang dalam pembaruan, namun saya ingin berkonsultasi mengenai pembuatan proyek digital."
      ),
    []
  );

  // Boot sequence animation
  useEffect(() => {
    const timers: number[] = [];
    BOOT_SEQUENCE.forEach((step, idx) => {
      const timer = window.setTimeout(() => {
        setEntries((prev) => [
          ...prev,
          { id: `boot-${idx}-${Date.now()}`, ...step },
        ]);
      }, 220 * (idx + 1));
      timers.push(timer);
    });
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  // Live WIB clock
  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Asia/Jakarta",
        })
      );
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Auto-scroll terminal to newest entry
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries]);

  const executeCommand = (commandText: string) => {
    const trimmed = commandText.trim();
    if (!trimmed) return;

    const response = getCommandResponse(trimmed);
    if (response === "CLEAR") {
      setEntries([
        {
          id: `clear-${Date.now()}`,
          type: "system",
          lines: ['Terminal dibersihkan. Ketik "help" untuk bantuan.'],
        },
      ]);
      return;
    }

    setEntries((prev) => [
      ...prev,
      {
        id: `cmd-${Date.now()}-${Math.random()}`,
        type: "command",
        lines: [trimmed],
      },
      {
        id: `res-${Date.now()}-${Math.random()}`,
        type: response.type,
        lines: response.lines,
      },
    ]);
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    executeCommand(inputValue);
    setInputValue("");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT.EMAIL}`;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-slate-950 text-slate-50 overflow-hidden flex flex-col justify-between selection:bg-indigo-500 selection:text-white"
    >
      {/* Architectural Grid & Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, rgba(99, 102, 241, 0.14), transparent 65%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-indigo-600/20 blur-[120px] z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-32 -right-24 w-[380px] h-[380px] rounded-full bg-teal-500/15 blur-[120px] z-0"
      />

      {/* Top Navigation / Status Strip */}
      <header className="relative z-10 border-b border-slate-800/70 bg-slate-950/70 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative bg-gradient-to-br from-indigo-500 to-indigo-700 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-600/25">
              <Code2 className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400 border-2 border-slate-950" />
              </span>
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white block leading-none">
                Uneed<span className="text-indigo-400">Developer</span>
              </span>
              <span className="font-mono-code text-[11px] text-slate-400 tracking-wide">
                build.uneed.id • {MAINTENANCE_CONFIG.VERSION_TARGET}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-medium">
              <Wrench className="w-3.5 h-3.5" />
              <span>Maintenance Mode</span>
              <span className="text-amber-500/50">•</span>
              <span className="font-mono-code text-amber-200">{currentTime} WIB</span>
            </div>

            <button
              type="button"
              onClick={onAdminLogin}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all"
            >
              <LogIn className="w-3.5 h-3.5 text-indigo-400" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center py-10 md:py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Narrative, Progress & Direct Channels */}
            <div className="lg:col-span-6 space-y-8">
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 shadow-lg shadow-indigo-950/40">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400" />
                </span>
                <span className="text-xs sm:text-sm font-medium text-indigo-200">
                  {MAINTENANCE_CONFIG.STATUS_LABEL}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono-code text-[11px] font-semibold">
                  {MAINTENANCE_CONFIG.VERSION_TARGET}
                </span>
              </div>

              {/* Headline */}
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl xl:text-[3.4rem] font-extrabold tracking-tight leading-[1.1] text-white">
                  Sedang Meracik{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-teal-400">
                    Pengalaman Digital
                  </span>{" "}
                  Yang Lebih Segar.
                </h1>
                <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
                  Website <strong className="text-slate-200 font-semibold">Uneed Developer</strong>{" "}
                  sedang dalam tahap pemeliharaan &amp; perombakan menyeluruh untuk menghadirkan
                  tampilan baru, performa lebih cepat, dan fitur yang lebih lengkap.
                </p>
              </div>

              {/* Progress & Roadmap Card */}
              <div className="rounded-2xl bg-slate-900/75 border border-slate-800/90 backdrop-blur-xl p-5 sm:p-6 shadow-2xl shadow-black/30 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm font-semibold text-white">
                      Progres Pembaruan Website
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code text-xs text-teal-300 font-semibold">
                      {MAINTENANCE_CONFIG.PROGRESS_PERCENT}%
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700/80">
                      {MAINTENANCE_CONFIG.ESTIMATED_NOTE}
                    </span>
                  </div>
                </div>

                {/* Animated Progress Bar */}
                <div className="relative h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="relative h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-teal-400 transition-all duration-700 overflow-hidden"
                    style={{ width: `${MAINTENANCE_CONFIG.PROGRESS_PERCENT}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                  </div>
                </div>

                {/* Roadmap Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {MAINTENANCE_CONFIG.ROADMAP.map((item) => {
                    const meta = STATUS_BADGE[item.status];
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80"
                      >
                        <div className="mt-0.5">{meta.icon}</div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <p className="text-xs font-semibold text-slate-200 truncate">
                              {item.title}
                            </p>
                          </div>
                          <p className="text-[11px] text-slate-400 leading-snug">
                            {item.detail}
                          </p>
                          <span
                            className={`inline-block mt-2 text-[10px] font-medium px-2 py-0.5 rounded-full border ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action / Contact Bar */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Butuh Konsultasi Proyek Saat Maintenance? Kami Tetap Aktif 24/7
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappConsultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 transition-all hover:-translate-y-0.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Konsultasi via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 opacity-80" />
                  </a>

                  <a
                    href={CONTACT.INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 hover:border-pink-500/40 font-medium text-sm transition-all"
                  >
                    <Instagram className="w-4 h-4 text-pink-400" />
                    <span>{CONTACT.INSTAGRAM_HANDLE}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 font-medium text-sm transition-all"
                    title="Salin alamat email"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-300">Email Disalin!</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4 text-indigo-400" />
                        <span className="hidden sm:inline">{CONTACT.EMAIL}</span>
                        <span className="sm:hidden">Salin Email</span>
                        <Copy className="w-3.5 h-3.5 text-slate-500" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Uneed Build Terminal */}
            <div className="lg:col-span-6">
              <div className="relative group">
                {/* Glow behind terminal */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500/25 via-cyan-500/20 to-teal-500/25 blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div
                  onClick={() => inputRef.current?.focus()}
                  className="relative rounded-2xl bg-[#090d1a]/95 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl cursor-text"
                >
                  {/* Terminal Window Chrome */}
                  <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-rose-500/85" />
                      <span className="w-3 h-3 rounded-full bg-amber-400/85" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/85" />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 font-mono-code">
                      <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                      <span>uneed-cli — upgrade-console</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        executeCommand("clear");
                      }}
                      className="text-slate-500 hover:text-slate-300 transition-colors"
                      title="Bersihkan terminal"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Terminal Body */}
                  <div className="p-5 font-mono-code text-xs sm:text-[13px] leading-relaxed h-[320px] sm:h-[340px] overflow-y-auto space-y-3">
                    {entries.map((entry) => (
                      <div key={entry.id} className="space-y-1">
                        {entry.type === "command" ? (
                          <div className="flex items-center gap-2 text-slate-200">
                            <span className="text-teal-400 font-semibold">
                              visitor@uneed:~$
                            </span>
                            <span>{entry.lines[0]}</span>
                          </div>
                        ) : (
                          entry.lines.map((line, i) => {
                            const colorClass =
                              entry.type === "success"
                                ? "text-emerald-300"
                                : entry.type === "warn"
                                  ? "text-amber-300"
                                  : entry.type === "system"
                                    ? "text-indigo-300"
                                    : "text-slate-300";
                            return (
                              <div
                                key={`${entry.id}-${i}`}
                                className={`${colorClass} whitespace-pre-wrap break-words`}
                              >
                                {line}
                              </div>
                            );
                          })
                        )}
                      </div>
                    ))}
                    <div ref={terminalEndRef} />
                  </div>

                  {/* Interactive Prompt */}
                  <form
                    onSubmit={handleTerminalSubmit}
                    className="px-5 py-3 bg-slate-950/70 border-t border-slate-800/80 flex items-center gap-2 font-mono-code text-xs sm:text-[13px]"
                  >
                    <span className="text-teal-400 font-semibold shrink-0">
                      visitor@uneed:~$
                    </span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder='ketik perintah (contoh: "layanan" atau "help")...'
                      aria-label="Perintah terminal interaktif"
                      className="w-full bg-transparent text-white placeholder-slate-600 focus:outline-none"
                    />
                  </form>

                  {/* Quick Command Chips */}
                  <div className="px-5 py-3 bg-slate-900/60 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] text-slate-500 mr-1">
                      Coba cepat:
                    </span>
                    {QUICK_COMMANDS.map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          executeCommand(cmd);
                        }}
                        className="font-mono-code text-[11px] px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-indigo-600/30 text-slate-300 hover:text-indigo-200 border border-slate-700/80 hover:border-indigo-500/40 transition-all"
                      >
                        ${" "}
                        {cmd}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Service Availability Strip Below Terminal */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-slate-900/70 border border-slate-800/80 p-3 flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-slate-400 truncate">Data Klien</p>
                    <p className="text-xs font-semibold text-emerald-300">Aman 100%</p>
                  </div>
                </div>
                <div className="rounded-xl bg-slate-900/70 border border-slate-800/80 p-3 flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-indigo-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-slate-400 truncate">Konsultasi</p>
                    <p className="text-xs font-semibold text-white">Tetap Buka</p>
                  </div>
                </div>
                <div className="rounded-xl bg-slate-900/70 border border-slate-800/80 p-3 flex items-center gap-2.5">
                  <Wrench className="w-4 h-4 text-amber-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-slate-400 truncate">Web Engine</p>
                    <p className="text-xs font-semibold text-amber-300">Upgrading</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Compact Footer */}
      <footer className="relative z-10 border-t border-slate-800/70 bg-slate-950/70 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} Uneed Developer. Seluruh hak cipta dilindungi.
          </p>
          <p className="text-slate-400">
            {CONTACT.ADDRESS_CITY}
          </p>
        </div>
      </footer>
    </div>
  );
};
