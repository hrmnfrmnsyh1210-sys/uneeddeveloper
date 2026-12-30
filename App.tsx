import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { ProcessShowcase } from "./components/ProcessShowcase";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Login } from "./components/Login";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { MaintenancePage } from "./components/MaintenancePage";
import { CustomCursor } from "./components/CustomCursor";
import { ParticleStoryCanvas } from "./components/three/ParticleStoryCanvas";
import { useScrollReveal } from "./utils/useScrollReveal";
import { MAINTENANCE_CONFIG, STORAGE_KEYS } from "./constants";
import { PageName, PortfolioItem } from "./types";

const CATEGORY_TO_SERVICE: Record<string, string> = {
  "Platform / SaaS": "web",
  Bisnis: "web",
  Pemerintahan: "web",
  "Tools & Open Source": "custom",
  "Web App": "web",
  "Mobile App": "mobile",
  Reporting: "report",
  "Backend & API": "custom",
  "Custom System": "custom",
};

const HomePage: React.FC<{
  onNavigate: (page: PageName) => void;
  onSelectService: (serviceValue: string, serviceLabel?: string) => void;
  prefillService?: string;
  prefillMessage?: string;
  onRequestSimilarProject: (item: PortfolioItem) => void;
}> = ({
  onNavigate,
  onSelectService,
  prefillService,
  prefillMessage,
  onRequestSimilarProject,
}) => {
  useScrollReveal();

  return (
    <div className="relative min-h-screen bg-ink font-sans text-chalk selection:bg-lime selection:text-ink">
      <ParticleStoryCanvas />
      <Header onNavigate={onNavigate} />
      <main className="relative z-10">
        <Hero />
        <About />
        <Services onSelectService={onSelectService} />
        <ProcessShowcase />
        <Portfolio onRequestSimilarProject={onRequestSimilarProject} />
        <Contact
          prefillService={prefillService}
          prefillMessage={prefillMessage}
        />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageName>("home");
  const [prefillService, setPrefillService] = useState<string | undefined>(
    undefined
  );
  const [prefillMessage, setPrefillMessage] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const isAuth = localStorage.getItem(STORAGE_KEYS.IS_AUTHENTICATED);
    if (isAuth === "true") {
      setCurrentPage("admin");
    }
  }, []);

  const handleLoginSuccess = () => setCurrentPage("admin");

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.IS_AUTHENTICATED);
    setCurrentPage("home");
  };

  const handleSelectService = (serviceValue: string, serviceLabel?: string) => {
    setPrefillService(serviceValue);
    if (serviceLabel) {
      setPrefillMessage(
        `Saya tertarik berkonsultasi mengenai layanan ${serviceLabel} untuk bisnis saya.`
      );
    }
  };

  const handleRequestSimilarProject = (item: PortfolioItem) => {
    const mappedService = CATEGORY_TO_SERVICE[item.category] ?? "custom";
    setPrefillService(mappedService);
    setPrefillMessage(
      `Saya tertarik membuat project dengan konsep serupa "${item.title}" (${item.category}).`
    );
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  let pageContent: React.ReactNode;

  if (currentPage === "admin") {
    pageContent = <AdminDashboard onLogout={handleLogout} />;
  } else if (currentPage === "login") {
    pageContent = (
      <Login
        onLogin={handleLoginSuccess}
        onBack={() => setCurrentPage("home")}
      />
    );
  } else if (MAINTENANCE_CONFIG.ENABLED) {
    pageContent = (
      <MaintenancePage onAdminLogin={() => setCurrentPage("login")} />
    );
  } else {
    pageContent = (
      <HomePage
        onNavigate={setCurrentPage}
        onSelectService={handleSelectService}
        prefillService={prefillService}
        prefillMessage={prefillMessage}
        onRequestSimilarProject={handleRequestSimilarProject}
      />
    );
  }

  return (
    <>
      <CustomCursor />
      {pageContent}
    </>
  );
};

export default App;
