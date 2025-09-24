import { PieChart, Pie, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { type ModalData } from "@/pages/dashboard";
import { useDashboardData } from "@/hooks/use-dashboard-data";
import type { ChartData, DashboardMetric } from "@shared/schema";

interface HomeTabProps {
  onShowModal: (data: ModalData) => void;
}

export default function HomeTab({ onShowModal }: HomeTabProps) {
  const { data: metrics, isLoading: metricsLoading } = useDashboardData.useMetrics();
  const { data: chartData, isLoading: chartsLoading } = useDashboardData.useChartData();

  if (metricsLoading || chartsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  const budgetChart = chartData?.find((chart: ChartData) => chart.chartType === 'budget');
  const techChart = chartData?.find((chart: ChartData) => chart.chartType === 'technology');
  const statusChart = chartData?.find((chart: ChartData) => chart.chartType === 'status');

  const handleMetricClick = (metric: DashboardMetric) => {
    onShowModal({
      chartType: 'Key Metrics',
      label: metric.title,
      value: metric.value,
      category: metric.metricType
    });
  };

  const handleChartClick = (data: any, chart: ChartData | undefined) => {
    if (!data || !chart) return;
    
    onShowModal({
      chartType: chart.title,
      label: data.name || data.payload?.name || 'Data Point',
      value: data.value || data.payload?.value || 0,
      category: chart.chartType
    });
  };

  // Prepare data for Recharts
  const budgetData = budgetChart?.data?.labels?.map((label: string, index: number) => ({
    name: label,
    value: budgetChart.data.datasets[0].data[index],
    color: budgetChart.data.datasets[0].backgroundColor[index]
  })) || [];

  const techData = techChart?.data?.labels?.map((label: string, index: number) => ({
    name: label,
    value: techChart.data.datasets[0].data[index],
    color: techChart.data.datasets[0].backgroundColor[index]
  })) || [];

  const statusData = statusChart?.data?.labels?.map((label: string, index: number) => ({
    month: label,
    Active: statusChart.data.datasets[0].data[index],
    Maintenance: statusChart.data.datasets[1].data[index],
    Retired: statusChart.data.datasets[2].data[index]
  })) || [];

  return (
    <div className="space-y-8">
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics?.map((metric: DashboardMetric) => (
          <div
            key={metric.id}
            onClick={() => handleMetricClick(metric)}
            className="metric-card bg-card p-6 rounded-xl border border-border shadow-sm cursor-pointer hover:shadow-lg transition-all duration-200"
            data-testid={`card-metric-${metric.metricType}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">{metric.title}</p>
                <p className="text-3xl font-bold text-foreground">{metric.value}</p>
                <p className={`text-sm ${metric.changeType === 'positive' ? 'text-[hsl(142,76%,36%)]' : 'text-[hsl(0,84%,60%)]'}`}>
                  <i className={`fas ${metric.changeType === 'positive' ? 'fa-arrow-up' : 'fa-arrow-down'} mr-1`}></i>
                  {metric.changeType === 'positive' ? '+' : ''}{metric.change}%
                </p>
              </div>
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ 
                  backgroundColor: `${metric.color}1a`,
                  color: metric.color 
                }}
              >
                <i className={`${metric.icon} text-xl`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Budget Allocation Chart */}
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Budget Allocation by Category</h3>
            <button className="text-muted-foreground hover:text-foreground">
              <i className="fas fa-ellipsis-h"></i>
            </button>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={budgetData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  onClick={(data) => handleChartClick(data, budgetChart)}
                  className="cursor-pointer"
                >
                  {budgetData.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Technology Distribution */}
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Technology Distribution</h3>
            <button className="text-muted-foreground hover:text-foreground">
              <i className="fas fa-ellipsis-h"></i>
            </button>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={techData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  onClick={(data) => handleChartClick(data, techChart)}
                  className="cursor-pointer"
                >
                  {techData.map((entry: any, index: number) => (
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

      {/* Applications Status */}
      <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Application Portfolio Status</h3>
          <div className="flex items-center space-x-2">
            <select className="px-3 py-1 border border-border rounded-md text-sm">
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>Last year</option>
            </select>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={statusData}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="Active" 
                stroke="hsl(142, 69%, 58%)" 
                strokeWidth={2}
                onClick={(data) => handleChartClick(data, statusChart)}
                className="cursor-pointer"
              />
              <Line 
                type="monotone" 
                dataKey="Maintenance" 
                stroke="hsl(38, 92%, 50%)" 
                strokeWidth={2}
                onClick={(data) => handleChartClick(data, statusChart)}
                className="cursor-pointer"
              />
              <Line 
                type="monotone" 
                dataKey="Retired" 
                stroke="hsl(0, 84%, 60%)" 
                strokeWidth={2}
                onClick={(data) => handleChartClick(data, statusChart)}
                className="cursor-pointer"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
