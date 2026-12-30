import React, { useState } from "react";
import { Button } from "./Button";
import {
  Lock,
  Mail,
  ArrowLeft,
  AlertCircle,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import { AUTH, STORAGE_KEYS, LOGIN_SIMULATION_DELAY } from "../constants";
import { BrandMark } from "./BrandMark";

interface LoginProps {
  onLogin: () => void;
  onBack: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onBack }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    setError("");
    const cleanEmail = email.trim();
    const cleanPass = password.trim();

    if (!cleanEmail || !cleanPass) {
      setError("Email dan password wajib diisi.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      if (cleanEmail === AUTH.EMAIL && cleanPass === AUTH.PASSWORD) {
        localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, "true");
        onLogin();
      } else {
        setError(
          "Email atau password salah. Pastikan tidak ada spasi tambahan.",
        );
        setIsLoading(false);
      }
    }, LOGIN_SIMULATION_DELAY);
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-ink font-sans text-chalk selection:bg-lime selection:text-ink">
      {/* Brand ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-12%] top-[-18%] h-[520px] w-[520px] rounded-full bg-azure/20 blur-[140px]" />
        <div className="absolute bottom-[-22%] right-[-12%] h-[560px] w-[560px] rounded-full bg-forest/20 blur-[150px]" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(244,247,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(244,247,255,0.08) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse at center, black 20%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 20%, transparent 72%)",
          }}
        />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <div className="flex items-center gap-3">
          <BrandMark className="h-9 w-9 shrink-0" />
          <span className="font-display text-xl font-semibold tracking-[0.06em] text-chalk">
            UNEED<span className="text-gradient-brand">DEVELOPER</span>
          </span>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-mist transition-colors hover:text-lime"
        >
          <ArrowLeft className="h-4 w-4" /> Beranda
        </button>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-5 pb-14 pt-4 sm:px-6">
        <div className="w-full max-w-md">
          <div className="mb-6 flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-mist">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Uneed Control Panel
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0B1430]/80 p-7 shadow-[0_24px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-9">
            <div className="mb-7">
              <h1 className="font-display text-4xl font-semibold uppercase leading-[0.98] text-chalk sm:text-5xl">
                <span className="outline-text-accent block">Login</span>
                <span className="block">Admin Panel</span>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-mist">
                Masuk untuk mengelola project, portfolio, tim, dan laporan
                Uneed Developer.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-500/25 bg-red-500/10 p-3.5 text-sm text-red-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-mist"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-mist/60" />
                  <input
                    id="login-email"
                    type="email"
                    required
                    autoComplete="username"
                    autoFocus
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-ink/70 py-3 pl-11 pr-4 text-sm text-chalk placeholder:text-mist/40 outline-none transition-all focus:border-azure focus:ring-2 focus:ring-azure/30"
                    placeholder="admin@uneed.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-mist"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-mist/60" />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-ink/70 py-3 pl-11 pr-12 text-sm text-chalk placeholder:text-mist/40 outline-none transition-all focus:border-azure focus:ring-2 focus:ring-azure/30"
                    placeholder="Masukkan password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? "Sembunyikan password"
                        : "Tampilkan password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-mist/70 transition-colors hover:bg-white/5 hover:text-lime"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                isLoading={isLoading}
                disabled={isLoading}
                className="h-12 w-full py-3 font-display text-sm uppercase tracking-[0.14em]"
              >
                {isLoading ? "Memeriksa..." : "Masuk ke Panel Admin"}
              </Button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/10 pt-5 text-[11px] text-mist/70">
              <ShieldCheck className="h-3.5 w-3.5 text-lime" />
              <span>Akses khusus administrator Uneed Developer</span>
            </div>
          </div>

          <p className="mt-6 text-center font-sans text-[10px] uppercase tracking-[0.22em] text-mist/50">
            Website &amp; Mobile App Development · Pontianak
          </p>
        </div>
      </main>
    </div>
  );
};
