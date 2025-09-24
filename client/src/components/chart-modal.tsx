import { type ModalData } from "@/pages/dashboard";

interface ChartModalProps {
  data: ModalData;
  onClose: () => void;
}

export default function ChartModal({ data, onClose }: ChartModalProps) {
  const generateDetailContent = () => {
    const { chartType, label, value, category } = data;
    
    if (category === 'budget') {
      const numValue = typeof value === 'string' ? parseFloat(value.replace(/[$M,]/g, '')) : value;
      return (
        <div className="space-y-4">
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Budget Allocation: {label}</h4>
            <p className="text-2xl font-bold text-primary">${numValue}M</p>
            <p className="text-sm text-muted-foreground mt-2">Annual allocation for {label.toLowerCase()} category</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card border border-border p-4 rounded-lg">
              <h5 className="font-medium mb-2">Utilization Rate</h5>
              <p className="text-xl font-semibold text-[hsl(142,69%,58%)]">87.3%</p>
            </div>
            <div className="bg-card border border-border p-4 rounded-lg">
              <h5 className="font-medium mb-2">Remaining Budget</h5>
              <p className="text-xl font-semibold text-[hsl(38,92%,50%)]">${(numValue * 0.127).toFixed(1)}M</p>
            </div>
          </div>
          <div className="bg-card border border-border p-4 rounded-lg">
            <h5 className="font-medium mb-3">Recent Transactions</h5>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Cloud Infrastructure Upgrade</span>
                <span className="font-medium">-$2.4M</span>
              </div>
              <div className="flex justify-between">
                <span>Software Licensing Renewal</span>
                <span className="font-medium">-$1.8M</span>
              </div>
              <div className="flex justify-between">
                <span>Security Tools Implementation</span>
                <span className="font-medium">-$3.2M</span>
              </div>
            </div>
          </div>
        </div>
      );
    } else if (category === 'technology') {
      const numValue = typeof value === 'number' ? value : parseFloat(value.toString());
      return (
        <div className="space-y-4">
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Technology: {label}</h4>
            <p className="text-2xl font-bold text-primary">{numValue}%</p>
            <p className="text-sm text-muted-foreground mt-2">Percentage of total technology portfolio</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-card border border-border p-4 rounded-lg text-center">
              <h5 className="font-medium mb-2">Applications</h5>
              <p className="text-lg font-semibold">{Math.round(numValue * 28.47)}</p>
            </div>
            <div className="bg-card border border-border p-4 rounded-lg text-center">
              <h5 className="font-medium mb-2">Users</h5>
              <p className="text-lg font-semibold">{Math.round(numValue * 15293 / 100).toLocaleString()}</p>
            </div>
            <div className="bg-card border border-border p-4 rounded-lg text-center">
              <h5 className="font-medium mb-2">Cost/Month</h5>
              <p className="text-lg font-semibold">${(numValue * 4.85).toFixed(1)}M</p>
            </div>
          </div>
        </div>
      );
    } else {
      return (
        <div className="space-y-4">
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">{label}</h4>
            <p className="text-2xl font-bold text-primary">{typeof value === 'number' ? value.toLocaleString() : value}</p>
          </div>
          <div className="bg-card border border-border p-4 rounded-lg">
            <h5 className="font-medium mb-2">Additional Details</h5>
            <p className="text-muted-foreground">Detailed analysis and metrics for this data point would be displayed here in a production environment.</p>
          </div>
        </div>
      );
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={onClose}
      data-testid="modal-overlay"
    >
      <div 
        className="bg-card border border-border rounded-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
        data-testid="modal-content"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground" data-testid="modal-title">
              {data.chartType} - {data.label}
            </h2>
            <button 
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground text-2xl cursor-pointer"
              data-testid="button-close-modal"
            >
              &times;
            </button>
          </div>
          <div data-testid="modal-detail-content">
            {generateDetailContent()}
          </div>
        </div>
      </div>
    </div>
  );
}
