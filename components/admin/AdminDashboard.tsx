import React, { useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  DollarSign,
  BarChart3,
  LogOut,
  Cloud,
  Menu,
  X,
  Users,
  Image,
} from "lucide-react";
import { AdminTab } from "../../constants";
import { BrandMark } from "../BrandMark";
import { useAdminData } from "./useAdminData";
import { AdminOverview } from "./AdminOverview";
import { AdminProjects } from "./AdminProjects";
import { AdminRevenue } from "./AdminRevenue";
import { AdminTeam } from "./AdminTeam";
import { AdminPortfolio } from "./AdminPortfolio";
import { AdminReports } from "./AdminReports";
import { AdminDatabase } from "./AdminDatabase";

interface AdminDashboardProps {
  onLogout: () => void;
}

const TABS: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-5 h-5" /> },
  { id: "projects", label: "Projects", icon: <FolderKanban className="w-5 h-5" /> },
  { id: "revenue", label: "Pendapatan", icon: <DollarSign className="w-5 h-5" /> },
  { id: "team", label: "Tim", icon: <Users className="w-5 h-5" /> },
  { id: "portfolio", label: "Portfolio", icon: <Image className="w-5 h-5" /> },
  { id: "reports", label: "Laporan", icon: <BarChart3 className="w-5 h-5" /> },
  { id: "database", label: "Database", icon: <Cloud className="w-5 h-5" /> },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const data = useAdminData();

  const handleNavClick = (tab: AdminTab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  const activeTabLabel =
    TABS.find((tab) => tab.id === activeTab)?.label ?? "Overview";

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <AdminOverview
            netProfit={data.netProfit}
            activeProjectsCount={data.activeProjectsCount}
            completedProjectsCount={data.completedProjectsCount}
            transactions={data.transactions}
            getMonthlyRevenue={data.getMonthlyRevenue}
          />
        );
      case "projects":
        return (
          <AdminProjects
            projects={data.projects}
            showAddProject={data.showAddProject}
            editingProjectId={data.editingProjectId}
            newProject={data.newProject}
            setNewProject={data.setNewProject}
            isSyncing={data.isSyncing}
            onSave={data.handleSaveProject}
            onEdit={data.handleEditProjectClick}
            onDelete={data.handleDeleteProject}
            onCancel={data.handleCancelProject}
            onAdd={data.handleOpenAddProject}
          />
        );
      case "revenue":
        return (
          <AdminRevenue
            transactions={data.transactions}
            projects={data.projects}
            teamMembers={data.teamMembers}
            showAddTrans={data.showAddTrans}
            editingTransId={data.editingTransId}
            newTrans={data.newTrans}
            setNewTrans={data.setNewTrans}
            isSyncing={data.isSyncing}
            onSave={data.handleSaveTrans}
            onEdit={data.handleEditTransClick}
            onDelete={data.handleDeleteTrans}
            onCancel={data.handleCancelTrans}
            onAdd={data.handleOpenAddTrans}
          />
        );
      case "team":
        return (
          <AdminTeam
            teamMembers={data.teamMembers}
            showAddMember={data.showAddMember}
            editingMemberId={data.editingMemberId}
            newMember={data.newMember}
            setNewMember={data.setNewMember}
            isSyncing={data.isSyncing}
            onSave={data.handleSaveMember}
            onEdit={data.handleEditMemberClick}
            onDelete={data.handleDeleteMember}
            onCancel={data.handleCancelMember}
            onAdd={data.handleOpenAddMember}
            getMemberRevenue={data.getMemberRevenue}
            getTotalSplitRevenue={data.getTotalSplitRevenue}
          />
        );
      case "portfolio":
        return (
          <AdminPortfolio
            portfolioItems={data.portfolioItems}
            showAddPortfolio={data.showAddPortfolio}
            editingPortfolioId={data.editingPortfolioId}
            newPortfolioItem={data.newPortfolioItem}
            setNewPortfolioItem={data.setNewPortfolioItem}
            isSyncing={data.isSyncing}
            onSave={data.handleSavePortfolio}
            onEdit={data.handleEditPortfolioClick}
            onDelete={data.handleDeletePortfolio}
            onCancel={data.handleCancelPortfolio}
            onAdd={data.handleOpenAddPortfolio}
          />
        );
      case "reports":
        return (
          <AdminReports
            projects={data.projects}
            transactions={data.transactions}
            totalRevenue={data.totalRevenue}
            netProfit={data.netProfit}
            completedProjectsCount={data.completedProjectsCount}
            getMonthlyRevenue={data.getMonthlyRevenue}
            onExport={data.handleExportData}
          />
        );
      case "database":
        return (
          <AdminDatabase
            jsonBinConfig={data.jsonBinConfig}
            setJsonBinConfig={data.setJsonBinConfig}
            syncStatus={data.syncStatus}
            isSyncing={data.isSyncing}
            onSaveConfig={data.saveConfig}
            onCreateBin={data.handleCreateBin}
            onUpload={data.handleUploadToCloud}
            onDownload={data.handleDownloadFromCloud}
          />
        );
    }
  };

  return (
    <div className="admin-shell relative min-h-screen bg-ink flex flex-col md:flex-row text-chalk font-sans selection:bg-lime selection:text-ink">
      {/* Ambient brand glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute right-[-10%] top-[-18%] h-[480px] w-[480px] rounded-full bg-azure/10 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[10%] h-[520px] w-[520px] rounded-full bg-forest/10 blur-[150px]" />
      </div>

      {/* Mobile Header */}
      <div className="md:hidden bg-ink/85 backdrop-blur-xl border-b border-white/10 p-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <BrandMark className="h-8 w-8 shrink-0" />
          <span className="font-display text-lg font-semibold tracking-[0.05em]">
            UNEED<span className="text-gradient-brand">ADMIN</span>
          </span>
        </div>
        <button
          type="button"
          aria-label={isMobileMenuOpen ? "Tutup menu" : "Buka menu"}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-mist hover:text-lime p-1.5 rounded-lg hover:bg-white/5 transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-ink/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#081027]/95 backdrop-blur-xl border-r border-white/10 flex flex-col transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandMark className="h-9 w-9 shrink-0" />
            <div>
              <div className="font-display text-lg font-semibold leading-none tracking-[0.06em]">
                UNEED<span className="text-gradient-brand">ADMIN</span>
              </div>
              <div className="mt-1 font-sans text-[9px] uppercase tracking-[0.22em] text-mist/70">
                Control Panel
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden text-mist hover:text-lime"
            aria-label="Tutup sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNavClick(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-azure/25 via-forest/15 to-lime/10 text-chalk border-lime/25 shadow-[0_10px_30px_-18px_rgba(122,224,58,0.6)]"
                    : "border-transparent text-mist hover:bg-white/5 hover:text-chalk"
                }`}
              >
                <span className={isActive ? "text-lime" : "text-mist/80"}>
                  {tab.id === "database" && data.syncStatus === "success" ? (
                    <Cloud className="w-5 h-5 text-lime" />
                  ) : (
                    tab.icon
                  )}
                </span>
                <span className="font-medium">{tab.label}</span>
                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-lime" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-transparent text-red-300 hover:bg-red-500/10 hover:border-red-500/20 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="relative z-10 flex-1 md:ml-64 p-4 md:p-8 lg:p-10 overflow-y-auto min-h-[calc(100vh-65px)] md:min-h-screen">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="mb-6 hidden items-center gap-3 font-sans text-[10px] uppercase tracking-[0.24em] text-mist/70 md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Panel Admin
            <span className="text-mist/40">/</span>
            <span className="text-chalk/80">{activeTabLabel}</span>
          </div>
          {renderContent()}
        </div>
      </main>
    </div>
  );
};
