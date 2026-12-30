import React, { useState, useEffect, useMemo } from "react";
import { ExternalLink, Eye, Sparkles } from "lucide-react";
import { PortfolioItem } from "../types";
import { STORAGE_KEYS } from "../constants";
import { DEFAULT_PORTFOLIO } from "../constants/portfolioSeed";
import { parseLocalStorage } from "../utils/helpers";
import { ProjectModal } from "./ProjectModal";
import { hasValidProjectLink } from "./ProjectMockupPreview";

const getJsonBinConfig = () => {
  const binId =
    (import.meta.env.VITE_JSONBIN_BIN_ID as string | undefined) ||
    parseLocalStorage<{ binId: string; apiKey: string } | null>(
      STORAGE_KEYS.JSONBIN_CONFIG,
      null
    )?.binId;

  const apiKey =
    (import.meta.env.VITE_JSONBIN_API_KEY as string | undefined) ||
    parseLocalStorage<{ binId: string; apiKey: string } | null>(
      STORAGE_KEYS.JSONBIN_CONFIG,
      null
    )?.apiKey;

  return { binId, apiKey };
};

const fetchPortfolioFromCloud = async (): Promise<PortfolioItem[] | null> => {
  const { binId, apiKey } = getJsonBinConfig();
  if (!binId) return null;
  try {
    const headers: Record<string, string> = {};
    if (apiKey) headers["X-Master-Key"] = apiKey;
    const res = await fetch(`https://api.jsonbin.io/v3/b/${binId}/latest`, {
      headers,
    });
    if (!res.ok) return null;
    const data = await res.json();
    const items: PortfolioItem[] = data?.record?.portfolioItems;
    return Array.isArray(items) ? items : null;
  } catch {
    return null;
  }
};

const readLocalItems = (): PortfolioItem[] => {
  const stored = parseLocalStorage<PortfolioItem[] | null>(
    STORAGE_KEYS.PORTFOLIO_ITEMS,
    null
  );
  return Array.isArray(stored) ? stored : DEFAULT_PORTFOLIO;
};

interface PortfolioProps {
  onRequestSimilarProject?: (item: PortfolioItem) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({
  onRequestSimilarProject,
}) => {
  const [items, setItems] = useState<PortfolioItem[]>(() => readLocalItems());
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [inspectedItem, setInspectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadFromCloud = async () => {
      const cloudItems = await fetchPortfolioFromCloud();
      if (cancelled) return;
      if (cloudItems) {
        setItems(cloudItems);
        localStorage.setItem(
          STORAGE_KEYS.PORTFOLIO_ITEMS,
          JSON.stringify(cloudItems)
        );
      } else {
        setItems(readLocalItems());
      }
      setLoading(false);
    };

    loadFromCloud();

    const refresh = () => {
      fetchPortfolioFromCloud().then((cloudItems) => {
        if (!cancelled) setItems(cloudItems ?? readLocalItems());
      });
    };
    window.addEventListener("portfolio-updated", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      cancelled = true;
      window.removeEventListener("portfolio-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((i) => i.category)));
    return ["Semua", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "Semua") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  return (
    <section
      id="portfolio"
      data-particle-chapter="4"
      className="relative min-h-screen pt-[52vh] pb-24 md:py-28"
    >
      {/* Big horizontally moving project names */}
      {filteredItems.length > 0 && (
        <div className="pointer-events-none select-none overflow-hidden py-4">
          <div className="animate-marquee-slow items-baseline gap-12 whitespace-nowrap">
            {[...filteredItems, ...filteredItems, ...filteredItems].map(
              (item, idx) => (
                <span
                  key={`${item.id}-${idx}`}
                  className={`font-display text-6xl font-semibold tracking-wide sm:text-8xl lg:text-9xl ${
                    idx % 2 === 0 ? "outline-text-accent" : "text-chalk/90"
                  }`}
                >
                  {item.title}
                </span>
              )
            )}
          </div>
        </div>
      )}

      <div className="mx-auto mt-14 w-full max-w-[1400px] px-6 md:px-12">
        <div
          data-reveal
          className="text-scrim text-scrim-wide mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="mb-6 inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.26em] text-azure">
              <Sparkles className="h-3.5 w-3.5 text-lime" />
              04 / Portofolio Project
            </div>
            <h2 className="font-display text-5xl font-semibold leading-[0.98] text-chalk sm:text-7xl">
              <span className="outline-text block">Website &amp; Aplikasi</span>
              <span className="block">yang Kami Bangun</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-mist">
              Jelajahi portofolio kami. Klik project untuk melihat tampilan
              website atau aplikasi pada perangkat.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-white/10 pb-3">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`font-sans text-xs uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "text-lime"
                      : "text-mist hover:text-chalk"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-20 border-b border-white/10 bg-white/[0.02] animate-pulse"
              />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="border-y border-white/10 py-14 text-center text-sm text-mist">
            Belum ada project untuk kategori ini.
          </div>
        ) : (
          <div className="text-scrim text-scrim-wide border-t border-white/10">
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                data-reveal
                onClick={() => setInspectedItem(item)}
                className="group flex flex-col gap-3 border-b border-white/10 py-7 transition-colors hover:border-lime/50 md:flex-row md:items-baseline md:gap-10"
              >
                <span className="font-sans text-[11px] tracking-widest text-mist">
                  #{String(idx + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-3xl font-medium tracking-wide text-chalk transition-colors group-hover:text-lime sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center gap-6 md:shrink-0">
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-azure">
                    {item.category}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setInspectedItem(item);
                    }}
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-chalk transition-colors hover:text-lime"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Lihat Preview
                  </button>
                  {hasValidProjectLink(item.link) && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Kunjungi ${item.title}`}
                      className="text-mist transition-colors hover:text-lime"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        item={inspectedItem}
        onClose={() => setInspectedItem(null)}
        onRequestSimilar={onRequestSimilarProject}
      />
    </section>
  );
};
