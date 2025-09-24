import { BarChart, Bar, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { type ModalData } from "@/pages/dashboard";
import { useDashboardData } from "@/hooks/use-dashboard-data";
import type { ChartData, Investment } from "@shared/schema";

interface OverviewTabProps {
  onShowModal: (data: ModalData) => void;
}

export default function OverviewTab({ onShowModal }: OverviewTabProps) {
  const { data: chartData, isLoading: chartsLoading } = useDashboardData.useChartData();
  const { data: investments, isLoading: investmentsLoading } = useDashboardData.useInvestments();

  if (chartsLoading || investmentsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  const spendingChart = chartData?.find((chart: ChartData) => chart.chartType === 'spending');
  const departmentChart = chartData?.find((chart: ChartData) => chart.chartType === 'department');

  const handleChartClick = (data: any, chart: ChartData | undefined) => {
    if (!data || !chart) return;
    
    onShowModal({
      chartType: chart.title,
      label: data.name || data.payload?.name || 'Data Point',
      value: data.value || data.payload?.value || 0,
      category: chart.chartType
    });
  };

  const handleInvestmentClick = (investment: Investment) => {
    onShowModal({
      chartType: 'Investment Details',
      label: investment.name,
      value: `$${investment.budget}M`,
      category: 'investment'
    });
  };

  // Prepare spending data for Recharts
  const spendingData = spendingChart?.data?.labels?.map((label: string, index: number) => ({
    quarter: label,
    Actual: spendingChart.data.datasets[0].data[index],
    Budgeted: spendingChart.data.datasets[1].data[index]
  })) || [];

  // Prepare department data for Recharts
  const departmentData = departmentChart?.data?.labels?.map((label: string, index: number) => ({
    name: label,
    value: departmentChart.data.datasets[0].data[index],
    color: departmentChart.data.datasets[0].backgroundColor[index]
  })) || [];

  const getCategoryBadgeColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'software':
        return 'bg-[hsl(217,91%,60%)]/10 text-[hsl(217,91%,60%)]';
      case 'hardware':
        return 'bg-[hsl(45,93%,58%)]/10 text-[hsl(45,93%,58%)]';
      case 'infrastructure':
        return 'bg-[hsl(25,95%,53%)]/10 text-[hsl(25,95%,53%)]';
      default:
        return 'bg-[hsl(142,69%,58%)]/10 text-[hsl(142,69%,58%)]';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'on track':
        return 'bg-[hsl(142,76%,36%)]/10 text-[hsl(142,76%,36%)]';
      case 'in progress':
        return 'bg-[hsl(217,91%,60%)]/10 text-[hsl(217,91%,60%)]';
      case 'planning':
        return 'bg-[hsl(38,92%,50%)]/10 text-[hsl(38,92%,50%)]';
      default:
        return 'bg-[hsl(0,84%,60%)]/10 text-[hsl(0,84%,60%)]';
    }
  };

  const getRiskBadgeColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'low':
        return 'bg-[hsl(142,76%,36%)]/10 text-[hsl(142,76%,36%)]';
      case 'medium':
        return 'bg-[hsl(38,92%,50%)]/10 text-[hsl(38,92%,50%)]';
      case 'high':
        return 'bg-[hsl(0,84%,60%)]/10 text-[hsl(0,84%,60%)]';
      default:
        return 'bg-[hsl(142,76%,36%)]/10 text-[hsl(142,76%,36%)]';
    }
  };

  return (
    <div className="space-y-8">
      {/* Overview Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">Investment Categories</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Software</span>
              <span className="font-semibold text-[hsl(217,91%,60%)]">$185.4M</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Hardware</span>
              <span className="font-semibold text-[hsl(45,93%,58%)]">$142.8M</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Services</span>
              <span className="font-semibold text-[hsl(142,69%,58%)]">$97.3M</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Infrastructure</span>
              <span className="font-semibold text-[hsl(25,95%,53%)]">$59.7M</span>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">Risk Assessment</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Low Risk</span>
              <span className="font-semibold text-[hsl(142,76%,36%)]">1,847 apps</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Medium Risk</span>
              <span className="font-semibold text-[hsl(38,92%,50%)]">724 apps</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">High Risk</span>
              <span className="font-semibold text-[hsl(0,84%,60%)]">276 apps</span>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">Modernization Progress</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-muted-foreground">Cloud Migration</span>
                <span className="text-sm font-medium">74%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-[hsl(217,91%,60%)] h-2 rounded-full" style={{ width: '74%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-muted-foreground">Legacy Retirement</span>
                <span className="text-sm font-medium">58%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-[hsl(142,69%,58%)] h-2 rounded-full" style={{ width: '58%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-muted-foreground">Security Updates</span>
                <span className="text-sm font-medium">91%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-[hsl(142,76%,36%)] h-2 rounded-full" style={{ width: '91%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Spending Trends */}
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Spending Trends (Quarterly)</h3>
            <button className="text-muted-foreground hover:text-foreground">
              <i className="fas fa-expand-alt"></i>
            </button>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={spendingData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar 
                  dataKey="Actual" 
                  fill="hsl(217, 91%, 60%)" 
                  onClick={(data) => handleChartClick(data, spendingChart)}
                  className="cursor-pointer"
                />
                <Bar 
                  dataKey="Budgeted" 
                  fill="hsl(142, 69%, 58%)" 
                  onClick={(data) => handleChartClick(data, spendingChart)}
                  className="cursor-pointer"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Budget by Department</h3>
            <button className="text-muted-foreground hover:text-foreground">
              <i className="fas fa-expand-alt"></i>
            </button>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  onClick={(data) => handleChartClick(data, departmentChart)}
                  className="cursor-pointer"
                >
                  {departmentData.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Analysis Table */}
      <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Investment Portfolio Analysis</h3>
          <div className="flex items-center space-x-2">
            <input 
              type="search" 
              placeholder="Search investments..." 
              className="px-3 py-2 border border-border rounded-md text-sm"
              data-testid="input-search-investments"
            />
            <button 
              className="px-3 py-2 bg-primary text-primary-foreground rounded-md text-sm"
              data-testid="button-filter-investments"
            >
              <i className="fas fa-filter mr-1"></i>Filter
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Investment</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Category</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Budget</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Risk Level</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {investments?.map((investment: Investment) => (
                <tr 
                  key={investment.id}
                  onClick={() => handleInvestmentClick(investment)}
                  className="hover:bg-muted/30 cursor-pointer"
                  data-testid={`row-investment-${investment.id}`}
                >
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium text-foreground">{investment.name}</div>
                      <div className="text-sm text-muted-foreground">{investment.description}</div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${getCategoryBadgeColor(investment.category)}`}>
                      {investment.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium">${investment.budget}M</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusBadgeColor(investment.status)}`}>
                      {investment.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${getRiskBadgeColor(investment.riskLevel)}`}>
                      {investment.riskLevel}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button 
                      className="text-primary hover:text-primary/80 mr-2"
                      data-testid={`button-view-${investment.id}`}
                    >
                      <i className="fas fa-eye"></i>
                    </button>
                    <button 
                      className="text-muted-foreground hover:text-foreground"
                      data-testid={`button-edit-${investment.id}`}
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
