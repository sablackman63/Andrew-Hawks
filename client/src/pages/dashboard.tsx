import { useState } from "react";
import Sidebar from "@/components/sidebar";
import HomeTab from "@/components/home-tab";
import OverviewTab from "@/components/overview-tab";
import ChartModal from "@/components/chart-modal";

export type ActiveTab = "home" | "overview";

export interface ModalData {
  chartType: string;
  label: string;
  value: string | number;
  category: string;
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [modalData, setModalData] = useState<ModalData | null>(null);

  const handleShowModal = (data: ModalData) => {
    setModalData(data);
  };

  const handleCloseModal = () => {
    setModalData(null);
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case "home":
        return "Federal Portfolio Dashboard";
      case "overview":
        return "Portfolio Overview";
      default:
        return "Federal Portfolio Dashboard";
    }
  };

  const getBreadcrumb = () => {
    switch (activeTab) {
      case "home":
        return "Dashboard";
      case "overview":
        return "Overview";
      default:
        return "Dashboard";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className={`transition-all duration-300 ease-in-out ${
        sidebarCollapsed ? "ml-[70px]" : "ml-64"
      }`}>
        {/* Header */}
        <header className="bg-card border-b border-border sticky top-0 z-30 shadow-sm">
          <div className="flex items-center justify-between px-8 py-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground" data-testid="page-title">
                {getPageTitle()}
              </h1>
              <p className="text-muted-foreground">
                Comprehensive view of federal IT assets and investments
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                data-testid="button-export-report"
              >
                <i className="fas fa-download mr-2"></i>Export Report
              </button>
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                <i className="fas fa-user text-muted-foreground"></i>
              </div>
            </div>
          </div>
        </header>

        {/* Breadcrumb */}
        <div className="px-8 py-3 bg-muted/50 border-b border-border">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <a href="#" className="text-primary hover:text-primary/80">FUSION</a>
            <i className="fas fa-chevron-right text-xs"></i>
            <span className="text-foreground font-medium" data-testid="breadcrumb-current">
              {getBreadcrumb()}
            </span>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-8">
          {activeTab === "home" && <HomeTab onShowModal={handleShowModal} />}
          {activeTab === "overview" && <OverviewTab onShowModal={handleShowModal} />}
        </div>
      </div>

      {/* Chart Modal */}
      {modalData && (
        <ChartModal
          data={modalData}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
