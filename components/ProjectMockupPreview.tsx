import React, { useState } from "react";
import { Activity, BarChart2, Database, Globe, Layers, Smartphone } from "lucide-react";
import { PortfolioItem } from "../types";

const SCREENSHOT_SERVICES = [
  (url: string) =>
    `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=900&h=560`,
  (url: string) =>
    `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`,
];

export const hasValidProjectLink = (link: string) =>
  Boolean(link && link !== "#" && link.startsWith("http"));

interface ProjectMockupPreviewProps {
  item: PortfolioItem;
  className?: string;
}

const StylizedCategoryMockup: React.FC<{ item: PortfolioItem }> = ({ item }) => {
  const cat = item.category;

  if (cat === "Mobile App") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-violet-950/90 via-slate-950 to-indigo-950/90 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-36 h-36 bg-violet-500/25 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-cyan-500/20 rounded-full blur-2xl" />

        {/* Dual Floating Phone UI */}
        <div className="relative flex items-center gap-4">
          <div
            className="w-28 sm:w-32 h-44 sm:h-48 rounded-[22px] border-2 border-violet-400/40 bg-slate-900/95 p-2.5 shadow-2xl flex flex-col justify-between"
            style={{ transform: "rotateY(-14deg) rotateZ(-4deg)" }}
          >
            <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto" />
            <div className="space-y-2 my-auto">
              <div className="h-12 rounded-xl bg-gradient-to-r from-violet-600/70 to-indigo-600/70 p-2 flex flex-col justify-end">
                <div className="h-1.5 w-12 bg-white/80 rounded" />
                <div className="h-1 w-8 bg-white/40 rounded mt-1" />
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-9 rounded-lg bg-slate-800 border border-slate-700/70" />
                <div className="h-9 rounded-lg bg-slate-800 border border-slate-700/70" />
              </div>
              <div className="h-5 rounded-lg bg-cyan-500/20 border border-cyan-400/30 flex items-center px-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 mr-1.5" />
                <div className="h-1 w-10 bg-cyan-200/70 rounded" />
              </div>
            </div>
            <div className="flex justify-around pt-1 border-t border-slate-800">
              <div className="w-2 h-2 rounded-full bg-violet-400" />
              <div className="w-2 h-2 rounded-full bg-slate-700" />
              <div className="w-2 h-2 rounded-full bg-slate-700" />
            </div>
          </div>

          <div className="hidden sm:flex flex-col gap-2">
            <div className="px-3 py-2 rounded-xl bg-slate-900/90 border border-violet-500/30 shadow-lg">
              <div className="flex items-center gap-1.5 text-[10px] font-mono-code text-violet-300">
                <Smartphone className="w-3 h-3" />
                iOS &amp; Android
              </div>
              <div className="text-xs font-semibold text-white mt-0.5">60 FPS Native UI</div>
            </div>
            <div className="px-3 py-2 rounded-xl bg-slate-900/90 border border-cyan-500/30 shadow-lg">
              <div className="text-[10px] font-mono-code text-cyan-300">REALTIME SYNC</div>
              <div className="text-xs font-semibold text-white mt-0.5">Cloud Connected</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cat === "Reporting") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-blue-950/90 via-slate-950 to-cyan-950/80 p-4 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/20 rounded-full blur-2xl" />
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono-code text-[10px] text-cyan-300 flex items-center gap-1">
            <BarChart2 className="w-3 h-3" /> LIVE ANALYTICS
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2.5">
          {[
            { label: "Growth", val: "+142%", color: "text-emerald-400" },
            { label: "Export", val: "PDF/XLS", color: "text-cyan-300" },
            { label: "Latency", val: "0.4s", color: "text-indigo-300" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-slate-900/85 border border-white/10 p-2"
            >
              <div className="text-[9px] font-mono-code text-slate-400">{stat.label}</div>
              <div className={`text-xs sm:text-sm font-bold ${stat.color}`}>{stat.val}</div>
            </div>
          ))}
        </div>

        {/* Animated-feel bar chart */}
        <div className="flex-1 rounded-xl bg-slate-900/75 border border-white/10 p-2.5 flex items-end gap-1.5">
          {[38, 62, 48, 82, 68, 94, 76, 88].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md bg-gradient-to-t from-blue-600/80 via-cyan-400/80 to-indigo-300/90 transition-all duration-500 group-hover:brightness-125"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (cat === "Backend & API") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-emerald-950/85 via-slate-950 to-slate-900 p-4 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="font-mono-code text-[10px] text-emerald-300 flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5" /> API CLUSTER · ONLINE
          </span>
          <span className="font-mono-code text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            99.98% SLA
          </span>
        </div>
        <div className="rounded-xl bg-slate-950/90 border border-emerald-500/20 p-3 font-mono-code text-[11px] space-y-1.5 text-slate-300 my-auto">
          <div className="text-emerald-400">GET /api/v2/analytics/stream → 200 OK (12ms)</div>
          <div className="text-cyan-400">POST /api/v2/webhooks/sync → 201 CREATED</div>
          <div className="text-indigo-300">AUTH JWT + Rate Limit Guard → ACTIVE</div>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono-code text-slate-400">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          <span>Microservices • Cloud Auto-Scale</span>
        </div>
      </div>
    );
  }

  if (cat === "Custom System") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-amber-950/80 via-slate-950 to-slate-900 p-4 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-mono-code text-[10px] text-amber-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" /> ENTERPRISE MODULE
          </span>
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
        </div>
        <div className="grid grid-cols-2 gap-2 my-auto">
          {["Inventory Sync", "Order Pipeline", "Role Access", "Audit Trail"].map((mod) => (
            <div
              key={mod}
              className="rounded-xl bg-slate-900/90 border border-amber-500/25 p-2.5 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
              <span className="text-[11px] font-medium text-slate-200 truncate">{mod}</span>
            </div>
          ))}
        </div>
        <div className="text-[10px] font-mono-code text-slate-400">
          Tailored Business Workflow Engine
        </div>
      </div>
    );
  }

  // Default: Web App
  return (
    <div className="w-full h-full bg-gradient-to-br from-indigo-950/90 via-slate-950 to-cyan-950/70 p-4 flex flex-col justify-between relative overflow-hidden">
      <div className="absolute -bottom-8 -right-8 w-36 h-36 bg-indigo-500/25 rounded-full blur-2xl" />
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-400" />
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
        </div>
        <div className="px-2.5 py-0.5 rounded-md bg-slate-900/80 border border-white/10 font-mono-code text-[10px] text-indigo-300 flex items-center gap-1">
          <Globe className="w-2.5 h-2.5" /> app.uneed.dev
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2 flex-1 mt-2.5">
        <div className="col-span-3 rounded-xl bg-slate-900/80 border border-white/10 p-2 space-y-1.5">
          <div className="h-2 w-full rounded bg-indigo-500/40" />
          <div className="h-1.5 w-4/5 rounded bg-slate-700" />
          <div className="h-1.5 w-3/4 rounded bg-slate-700" />
          <div className="h-1.5 w-full rounded bg-slate-800" />
        </div>
        <div className="col-span-9 rounded-xl bg-slate-900/75 border border-white/10 p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-24 rounded bg-gradient-to-r from-indigo-400 to-cyan-400" />
            <div className="h-4 w-12 rounded-md bg-indigo-600/50 border border-indigo-400/30" />
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-2">
            <div className="h-10 rounded-lg bg-indigo-500/15 border border-indigo-400/20" />
            <div className="h-10 rounded-lg bg-cyan-500/15 border border-cyan-400/20" />
            <div className="h-10 rounded-lg bg-purple-500/15 border border-purple-400/20" />
          </div>
          <div className="h-6 rounded-lg bg-slate-800/90 border border-white/5" />
        </div>
      </div>
    </div>
  );
};

export const ProjectMockupPreview: React.FC<ProjectMockupPreviewProps> = ({
  item,
  className = "",
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [serviceIndex, setServiceIndex] = useState(0);
  const [localImageFailed, setLocalImageFailed] = useState(false);

  const hasLocalImage = Boolean(item.imageUrl) && !localImageFailed;
  const showScreenshot = hasValidProjectLink(item.link);
  const allFailed = serviceIndex >= SCREENSHOT_SERVICES.length;
  const currentSrc = hasLocalImage
    ? item.imageUrl!
    : showScreenshot && !allFailed
      ? SCREENSHOT_SERVICES[serviceIndex](item.link)
      : null;

  return (
    <div className={`relative w-full h-full overflow-hidden bg-slate-900 ${className}`}>
      {/* Always render stylized UI behind or as primary */}
      <StylizedCategoryMockup item={item} />

      {currentSrc && (
        <>
          {!imgLoaded && (
            <div className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-950/80 border border-white/10 text-[10px] font-mono-code text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full border border-slate-500 border-t-cyan-400 animate-spin" />
              {hasLocalImage ? "Memuat preview" : "Live preview"}
            </div>
          )}
          <img
            key={currentSrc}
            src={currentSrc}
            alt={item.title}
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              if (hasLocalImage) {
                setLocalImageFailed(true);
              } else {
                setServiceIndex((prev) => prev + 1);
              }
            }}
            className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </>
      )}
    </div>
  );
};
