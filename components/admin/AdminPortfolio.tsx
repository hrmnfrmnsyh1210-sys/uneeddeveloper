import React, { useState } from "react";
import { Plus, Edit3, Trash2, ExternalLink, Image, X, Check, Loader2, Globe, Search } from "lucide-react";
import { PortfolioItem } from "../../types";
import { PORTFOLIO_CATEGORIES } from "../../constants";

interface AdminPortfolioProps {
  portfolioItems: PortfolioItem[];
  showAddPortfolio: boolean;
  editingPortfolioId: string | null;
  newPortfolioItem: Partial<PortfolioItem>;
  setNewPortfolioItem: (item: Partial<PortfolioItem>) => void;
  isSyncing: boolean;
  onSave: () => void;
  onEdit: (item: PortfolioItem) => void;
  onDelete: (id: string) => void;
  onCancel: () => void;
  onAdd: () => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  "Platform / SaaS": "from-azure to-lime",
  Bisnis: "from-forest to-lime",
  Pemerintahan: "from-azure to-forest",
  "Tools & Open Source": "from-lime to-azure",
  "Web App": "from-azure to-forest",
  "Mobile App": "from-forest to-lime",
  Reporting: "from-azure to-lime",
  "Backend & API": "from-lime to-forest",
  "Custom System": "from-azure/80 to-lime/80",
};

const getCategoryColor = (category: string) =>
  CATEGORY_COLORS[category] ?? "from-azure/60 to-lime/60";

export const AdminPortfolio: React.FC<AdminPortfolioProps> = ({
  portfolioItems,
  showAddPortfolio,
  editingPortfolioId,
  newPortfolioItem,
  setNewPortfolioItem,
  isSyncing,
  onSave,
  onEdit,
  onDelete,
  onCancel,
  onAdd,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = portfolioItems.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.description ?? "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-chalk">Manajemen Portfolio</h2>
          <p className="text-mist mt-1">
            Kelola karya terbaik yang ditampilkan di halaman depan website.
          </p>
        </div>
        <button
          onClick={onAdd}
          disabled={isSyncing}
          className="flex items-center gap-2 px-4 py-2.5 bg-azure hover:bg-azure text-chalk rounded-xl font-medium transition-colors disabled:opacity-50 whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Tambah Portfolio
        </button>
      </div>

      {/* Modal Tambah / Edit */}
      {showAddPortfolio && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={onCancel} />
          <div className="relative w-full max-w-lg bg-[#0B1430] border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-chalk">
                {editingPortfolioId ? "Edit Portfolio" : "Tambah Portfolio Baru"}
              </h3>
              <button
                onClick={onCancel}
                className="p-1.5 text-mist hover:text-chalk hover:bg-[#101C40] rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-mist mb-1.5">Judul Project *</label>
                <input
                  type="text"
                  placeholder="Contoh: Finance Dashboard Pro"
                  value={newPortfolioItem.title ?? ""}
                  onChange={(e) => setNewPortfolioItem({ ...newPortfolioItem, title: e.target.value })}
                  className="w-full bg-[#101C40] border border-white/10 rounded-xl px-4 py-2.5 text-chalk placeholder-mist/40 focus:outline-none focus:ring-2 focus:ring-azure"
                />
              </div>

              <div>
                <label className="block text-sm text-mist mb-1.5">Kategori</label>
                <select
                  value={newPortfolioItem.category ?? "Web App"}
                  onChange={(e) => setNewPortfolioItem({ ...newPortfolioItem, category: e.target.value })}
                  className="w-full bg-[#101C40] border border-white/10 rounded-xl px-4 py-2.5 text-chalk focus:outline-none focus:ring-2 focus:ring-azure"
                >
                  {PORTFOLIO_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-mist mb-1.5">Link Project *</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mist/70" />
                <input
                  type="url"
                  placeholder="https://example.com/project"
                  value={newPortfolioItem.link ?? ""}
                  onChange={(e) => setNewPortfolioItem({ ...newPortfolioItem, link: e.target.value })}
                  className="w-full bg-[#101C40] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-chalk placeholder-mist/40 focus:outline-none focus:ring-2 focus:ring-azure"
                />
              </div>
              <p className="text-xs text-mist/70 mt-1">Masukkan URL lengkap (https://...)</p>
            </div>

            <div>
              <label className="block text-sm text-mist mb-1.5">Deskripsi</label>
              <textarea
                placeholder="Jelaskan singkat tentang project ini..."
                rows={3}
                value={newPortfolioItem.description ?? ""}
                onChange={(e) => setNewPortfolioItem({ ...newPortfolioItem, description: e.target.value })}
                className="w-full bg-[#101C40] border border-white/10 rounded-xl px-4 py-2.5 text-chalk placeholder-mist/40 focus:outline-none focus:ring-2 focus:ring-azure resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-mist mb-1.5">
                  Thumbnail (URL, opsional)
                </label>
                <input
                  type="text"
                  placeholder="/projects/nama-project.webp"
                  value={newPortfolioItem.imageUrl ?? ""}
                  onChange={(e) =>
                    setNewPortfolioItem({
                      ...newPortfolioItem,
                      imageUrl: e.target.value,
                    })
                  }
                  className="w-full bg-[#101C40] border border-white/10 rounded-xl px-4 py-2.5 text-chalk placeholder-mist/40 focus:outline-none focus:ring-2 focus:ring-azure"
                />
              </div>
              <div>
                <label className="block text-sm text-mist mb-1.5">
                  Teknologi (pisahkan dengan ·)
                </label>
                <input
                  type="text"
                  placeholder="React · Vite · Vercel"
                  value={newPortfolioItem.tech ?? ""}
                  onChange={(e) =>
                    setNewPortfolioItem({
                      ...newPortfolioItem,
                      tech: e.target.value,
                    })
                  }
                  className="w-full bg-[#101C40] border border-white/10 rounded-xl px-4 py-2.5 text-chalk placeholder-mist/40 focus:outline-none focus:ring-2 focus:ring-azure"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={onCancel}
                className="flex items-center gap-2 px-4 py-2 text-mist hover:text-chalk hover:bg-[#101C40] rounded-xl transition-colors"
              >
                Batal
              </button>
              <button
                onClick={onSave}
                disabled={isSyncing}
                className="flex items-center gap-2 px-5 py-2 bg-azure hover:bg-azure text-chalk rounded-xl font-medium transition-colors disabled:opacity-50"
              >
                {isSyncing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Check className="w-4 h-4" />
                )}
                {editingPortfolioId ? "Simpan Perubahan" : "Simpan"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mist/70" />
        <input
          type="text"
          placeholder="Cari judul, kategori, atau deskripsi..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#0B1430] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-chalk placeholder-mist/40 focus:outline-none focus:ring-2 focus:ring-azure"
        />
      </div>

      {/* List Portfolio */}
      {portfolioItems.length === 0 ? (
        <div className="text-center py-20 bg-[#0B1430]/50 rounded-2xl border border-dashed border-white/10">
          <Image className="w-12 h-12 text-mist/50 mx-auto mb-4" />
          <p className="text-mist font-medium">Belum ada portfolio</p>
          <p className="text-mist/70 text-sm mt-1">
            Klik "Tambah Portfolio" untuk menambahkan karya pertamamu.
          </p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-[#0B1430]/50 rounded-2xl border border-dashed border-white/10">
          <Search className="w-10 h-10 text-mist/50 mx-auto mb-3" />
          <p className="text-mist font-medium">Tidak ada hasil</p>
          <p className="text-mist/70 text-sm mt-1">
            Tidak ada portfolio yang cocok dengan "{searchQuery}".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#0B1430] border border-white/10 rounded-2xl overflow-hidden group hover:border-white/15 transition-colors"
            >
              {/* Color Banner */}
              <div className={`h-3 w-full bg-gradient-to-r ${getCategoryColor(item.category)}`} />

              {item.imageUrl && (
                <div className="h-36 w-full overflow-hidden bg-ink border-b border-white/10">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                    onError={(e) => {
                      (e.currentTarget.parentElement as HTMLElement).style.display =
                        "none";
                    }}
                  />
                </div>
              )}

              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-azure uppercase tracking-wide">
                      {item.category}
                    </span>
                    <h4 className="text-chalk font-bold text-lg leading-tight mt-0.5 truncate">
                      {item.title}
                    </h4>
                  </div>
                  <div className="flex gap-1.5 shrink-0 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-1.5 text-mist hover:text-azure hover:bg-[#101C40] rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="p-1.5 text-mist hover:text-red-400 hover:bg-[#101C40] rounded-lg transition-colors"
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {item.description && (
                  <p className="text-mist text-sm line-clamp-2">{item.description}</p>
                )}

                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-azure hover:text-azure/80 font-medium transition-colors truncate max-w-full"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.link}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {portfolioItems.length > 0 && (
        <p className="text-center text-mist/70 text-sm">
          {portfolioItems.length} item portfolio · Ditampilkan di halaman depan website
        </p>
      )}
    </div>
  );
};
