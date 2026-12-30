import React, { useEffect } from "react";
import {
  X,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Monitor,
} from "lucide-react";
import { PortfolioItem } from "../types";
import {
  ProjectMockupPreview,
  hasValidProjectLink,
} from "./ProjectMockupPreview";
import { buildWhatsAppURL } from "../utils/helpers";

interface ProjectModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onRequestSimilar?: (item: PortfolioItem) => void;
}

const CATEGORY_STACKS: Record<string, string[]> = {
  "Web App": ["React / Next.js", "TypeScript", "Tailwind CSS", "Cloud API"],
  "Mobile App": ["Flutter", "iOS & Android", "Push Notifications", "Offline Cache"],
  Reporting: ["Real-time Charts", "PDF / Excel Engine", "SQL Aggregation", "RBAC"],
  "Backend & API": ["Node.js / Go", "PostgreSQL", "JWT & OAuth2", "Docker Cloud"],
  "Custom System": ["Modular ERP", "Role Management", "Audit Logs", "Multi-Branch"],
};

export const ProjectModal: React.FC<ProjectModalProps> = ({
  item,
  onClose,
  onRequestSimilar,
}) => {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const isMobile = item.category === "Mobile App";
  const itemTech = (item.tech ?? "")
    .split("·")
    .map((t) => t.trim())
    .filter(Boolean);
  const stacks =
    itemTech.length > 0
      ? itemTech
      : CATEGORY_STACKS[item.category] ?? CATEGORY_STACKS["Web App"];
  const validLink = hasValidProjectLink(item.link);

  const handleWhatsAppSimilar = () => {
    if (onRequestSimilar) {
      onRequestSimilar(item);
      onClose();
      return;
    }
    const url = buildWhatsAppURL(
      `Halo Uneed Developer, saya tertarik membuat project serupa "${item.title}" (${item.category}).`
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-ink/90 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-2xl border border-white/10 bg-[#0a1024] lg:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup preview project"
          className="absolute right-4 top-4 z-20 rounded-lg border border-white/10 bg-ink/90 p-2 text-mist transition-colors hover:text-lime"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Device mockup preview */}
        <div className="flex min-h-[340px] flex-col items-center justify-center border-b border-white/10 bg-[radial-gradient(circle_at_50%_45%,#121e42,#0a1024_70%)] p-6 sm:min-h-[430px] sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r">
          <div className="mb-6 inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.22em] text-mist">
            {isMobile ? (
              <Smartphone className="h-3.5 w-3.5 text-lime" />
            ) : (
              <Monitor className="h-3.5 w-3.5 text-lime" />
            )}
            Tampilan {isMobile ? "Mobile App" : "Website"}
          </div>

          {isMobile ? (
            <div className="relative h-[390px] w-[205px] rounded-[36px] border border-white/25 bg-[#070B1A] p-[6px] sm:h-[420px] sm:w-[230px]">
              <div className="absolute left-1/2 top-2.5 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-black" />
              <div className="h-full w-full overflow-hidden rounded-[30px] bg-[#070B1A] pt-8">
                <div className="h-full w-full overflow-hidden rounded-t-[20px] border border-white/10">
                  <ProjectMockupPreview item={item} />
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-[440px]">
              <div className="overflow-hidden rounded-t-xl border border-white/25 bg-[#070B1A] p-1.5">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-white/10">
                  <ProjectMockupPreview item={item} />
                </div>
              </div>
              <div className="h-3 w-[108%] -translate-x-[4%] rounded-b-xl bg-gradient-to-b from-white/20 to-white/5" />
            </div>
          )}
        </div>

        {/* Project details */}
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
          <div>
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.18em] text-lime">
              <Sparkles className="h-3 w-3" />
              {item.category}
            </span>

            <h3 className="font-display text-3xl font-semibold text-chalk sm:text-4xl">
              {item.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-mist sm:text-base">
              {item.description ||
                "Solusi digital yang dirancang khusus untuk efisiensi operasional dan pengalaman pengguna yang baik."}
            </p>

            <div className="mt-8">
              <div className="mb-3 font-sans text-[10px] uppercase tracking-[0.22em] text-mist">
                Teknologi &amp; Kapabilitas
              </div>
              <div className="grid grid-cols-2 gap-2">
                {stacks.map((stack) => (
                  <div
                    key={stack}
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-ink/60 px-3 py-2 text-xs text-chalk"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-lime" />
                    <span className="truncate">{stack}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={handleWhatsAppSimilar}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-azure to-lime px-5 py-3.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
            >
              <span>Buat Project Seperti Ini</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {validLink ? (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-chalk transition-colors hover:text-lime"
              >
                <span>Kunjungi Live Website</span>
                <ExternalLink className="h-4 w-4 text-azure" />
              </a>
            ) : (
              <div className="py-1 text-center font-sans text-[10px] uppercase tracking-[0.2em] text-mist/60">
                Private / Enterprise Project
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
