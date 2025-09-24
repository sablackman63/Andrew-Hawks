import { type ActiveTab } from "@/pages/dashboard";

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({ 
  activeTab, 
  onTabChange, 
  collapsed, 
  onToggleCollapse 
}: SidebarProps) {
  const navigationItems = [
    { id: "home" as ActiveTab, icon: "fas fa-home", label: "Home", tooltip: "Home" },
    { id: "overview" as ActiveTab, icon: "fas fa-chart-pie", label: "Overview", tooltip: "Overview" },
    { id: "portfolio", icon: "fas fa-briefcase", label: "Portfolio", tooltip: "Portfolio" },
    { id: "applications", icon: "fas fa-th-large", label: "Applications", tooltip: "Applications" },
    { id: "technologies", icon: "fas fa-cog", label: "Technologies", tooltip: "Technologies" },
    { id: "resources", icon: "fas fa-server", label: "Resources", tooltip: "Resources" },
    { id: "analytics", icon: "fas fa-chart-bar", label: "Analytics", tooltip: "Analytics" },
    { id: "reports", icon: "fas fa-file-alt", label: "Reports", tooltip: "Reports" },
    { id: "settings", icon: "fas fa-sliders-h", label: "Settings", tooltip: "Settings" },
  ];

  return (
    <div className={`fixed left-0 top-0 h-full sidebar-gradient text-white transition-all duration-300 ease-in-out z-40 shadow-xl ${
      collapsed ? "w-[70px]" : "w-64"
    }`}>
      {/* Sidebar Header */}
      <div className="flex items-center justify-between p-5 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 bg-white text-primary rounded-lg flex items-center justify-center font-bold text-lg">
            F
          </div>
          <span 
            className={`text-xl font-bold transition-opacity duration-200 ${
              collapsed ? "opacity-0" : "opacity-100"
            }`}
            data-testid="text-logo"
          >
            FUSION
          </span>
        </div>
        <button 
          onClick={onToggleCollapse}
          className="w-8 h-8 bg-white/10 border border-white/20 rounded-md flex items-center justify-center hover:bg-white/20 transition-colors"
          data-testid="button-sidebar-toggle"
        >
          <i className={`fas ${collapsed ? "fa-chevron-right" : "fa-chevron-left"} text-sm`}></i>
        </button>
      </div>
      
      {/* Navigation Menu */}
      <nav className="py-4">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              if (item.id === "home" || item.id === "overview") {
                onTabChange(item.id);
              }
            }}
            className={`w-full flex items-center space-x-3 px-5 py-3 text-white/80 hover:text-white hover:bg-white/10 transition-colors relative ${
              activeTab === item.id ? "bg-white/15 text-white border-r-3 border-white" : ""
            }`}
            data-testid={`button-nav-${item.id}`}
            title={collapsed ? item.tooltip : ""}
          >
            <i className={`${item.icon} text-lg`}></i>
            <span 
              className={`transition-opacity duration-200 ${
                collapsed ? "opacity-0" : "opacity-100"
              }`}
            >
              {item.label}
            </span>
            
            {/* Tooltip for collapsed state */}
            {collapsed && (
              <div className="absolute left-full ml-2 px-3 py-1 bg-gray-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                {item.tooltip}
              </div>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}
