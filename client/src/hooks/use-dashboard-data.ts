import { useQuery } from "@tanstack/react-query";
import type { DashboardMetric, ChartData, Investment } from "@shared/schema";

export const useDashboardData = {
  useMetrics: () => {
    return useQuery<DashboardMetric[]>({
      queryKey: ["/api/metrics"],
    });
  },

  useMetricsByType: (type: string) => {
    return useQuery<DashboardMetric[]>({
      queryKey: ["/api/metrics", type],
    });
  },

  useChartData: () => {
    return useQuery<ChartData[]>({
      queryKey: ["/api/charts"],
    });
  },

  useChartDataByType: (type: string) => {
    return useQuery<ChartData>({
      queryKey: ["/api/charts", type],
    });
  },

  useInvestments: () => {
    return useQuery<Investment[]>({
      queryKey: ["/api/investments"],
    });
  },

  useInvestmentById: (id: string) => {
    return useQuery<Investment>({
      queryKey: ["/api/investments", id],
    });
  },
};
