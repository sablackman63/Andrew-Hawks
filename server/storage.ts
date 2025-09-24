import { type User, type InsertUser, type DashboardMetric, type ChartData, type Investment, type InsertMetric, type InsertChartData, type InsertInvestment } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllMetrics(): Promise<DashboardMetric[]>;
  getMetricsByType(type: string): Promise<DashboardMetric[]>;
  createMetric(metric: InsertMetric): Promise<DashboardMetric>;
  
  getAllChartData(): Promise<ChartData[]>;
  getChartDataByType(type: string): Promise<ChartData | undefined>;
  createChartData(chartData: InsertChartData): Promise<ChartData>;
  
  getAllInvestments(): Promise<Investment[]>;
  getInvestmentById(id: string): Promise<Investment | undefined>;
  createInvestment(investment: InsertInvestment): Promise<Investment>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private metrics: Map<string, DashboardMetric>;
  private chartData: Map<string, ChartData>;
  private investments: Map<string, Investment>;

  constructor() {
    this.users = new Map();
    this.metrics = new Map();
    this.chartData = new Map();
    this.investments = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Initialize metrics
    const sampleMetrics: InsertMetric[] = [
      {
        metricType: "applications",
        title: "Total Applications",
        value: "2,847",
        change: 12.5,
        changeType: "positive",
        icon: "fas fa-th-large",
        color: "hsl(217, 91%, 60%)"
      },
      {
        metricType: "budget",
        title: "Annual Budget",
        value: "$485.2M",
        change: -3.2,
        changeType: "negative",
        icon: "fas fa-dollar-sign",
        color: "hsl(142, 69%, 58%)"
      },
      {
        metricType: "compliance",
        title: "Compliance Score",
        value: "92.4%",
        change: 2.1,
        changeType: "positive",
        icon: "fas fa-shield-alt",
        color: "hsl(142, 76%, 36%)"
      },
      {
        metricType: "resources",
        title: "Active Resources",
        value: "15,293",
        change: 8.7,
        changeType: "positive",
        icon: "fas fa-server",
        color: "hsl(25, 95%, 53%)"
      }
    ];

    sampleMetrics.forEach(metric => {
      const id = randomUUID();
      this.metrics.set(id, { 
        ...metric, 
        id,
        change: metric.change ?? null
      });
    });

    // Initialize chart data
    const sampleChartData: InsertChartData[] = [
      {
        chartType: "budget",
        title: "Budget Allocation by Category",
        data: {
          labels: ['Software', 'Hardware', 'Services', 'Infrastructure', 'Facilities', 'Other'],
          datasets: [{
            data: [185.4, 142.8, 97.3, 59.7, 45.2, 35.1],
            backgroundColor: [
              'hsl(217, 91%, 60%)',
              'hsl(45, 93%, 58%)',
              'hsl(142, 69%, 58%)',
              'hsl(25, 95%, 53%)',
              'hsl(262, 83%, 58%)',
              'hsl(0, 84%, 60%)'
            ]
          }]
        }
      },
      {
        chartType: "technology",
        title: "Technology Distribution",
        data: {
          labels: ['Cloud Native', 'Legacy Systems', 'Hybrid', 'SaaS', 'On-Premise'],
          datasets: [{
            data: [38, 25, 20, 12, 5],
            backgroundColor: [
              'hsl(217, 91%, 60%)',
              'hsl(0, 84%, 60%)',
              'hsl(38, 92%, 50%)',
              'hsl(142, 69%, 58%)',
              'hsl(215, 16%, 47%)'
            ]
          }]
        }
      },
      {
        chartType: "status",
        title: "Application Portfolio Status",
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            {
              label: 'Active',
              data: [2234, 2287, 2341, 2398, 2456, 2514],
              backgroundColor: 'hsla(142, 69%, 58%, 0.1)',
              borderColor: 'hsl(142, 69%, 58%)'
            },
            {
              label: 'Maintenance',
              data: [234, 267, 198, 245, 223, 198],
              backgroundColor: 'hsla(38, 92%, 50%, 0.1)',
              borderColor: 'hsl(38, 92%, 50%)'
            },
            {
              label: 'Retired',
              data: [89, 95, 102, 98, 105, 135],
              backgroundColor: 'hsla(0, 84%, 60%, 0.1)',
              borderColor: 'hsl(0, 84%, 60%)'
            }
          ]
        }
      },
      {
        chartType: "spending",
        title: "Spending Trends (Quarterly)",
        data: {
          labels: ['Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023', 'Q1 2024'],
          datasets: [{
            label: 'Actual Spending (M)',
            data: [118.5, 125.3, 119.8, 142.1, 135.7],
            backgroundColor: 'hsla(217, 91%, 60%, 0.8)',
            borderColor: 'hsl(217, 91%, 60%)'
          }, {
            label: 'Budgeted (M)',
            data: [120.0, 128.0, 125.0, 140.0, 138.0],
            backgroundColor: 'hsla(142, 69%, 58%, 0.8)',
            borderColor: 'hsl(142, 69%, 58%)'
          }]
        }
      },
      {
        chartType: "department",
        title: "Budget by Department",
        data: {
          labels: ['Defense', 'Health & Human Services', 'Homeland Security', 'Treasury', 'Veterans Affairs', 'Other'],
          datasets: [{
            data: [142.8, 98.5, 76.3, 54.2, 48.7, 64.7],
            backgroundColor: [
              'hsl(217, 91%, 60%)',
              'hsl(142, 69%, 58%)',
              'hsl(0, 84%, 60%)',
              'hsl(38, 92%, 50%)',
              'hsl(262, 83%, 58%)',
              'hsl(215, 16%, 47%)'
            ]
          }]
        }
      }
    ];

    sampleChartData.forEach(chart => {
      const id = randomUUID();
      this.chartData.set(id, { ...chart, id });
    });

    // Initialize investments
    const sampleInvestments: InsertInvestment[] = [
      {
        name: "CMS Modernization",
        description: "Healthcare Management System",
        category: "Software",
        budget: 24.8,
        status: "On Track",
        riskLevel: "Medium"
      },
      {
        name: "Cloud Infrastructure Upgrade",
        description: "Migration to AWS GovCloud",
        category: "Infrastructure",
        budget: 42.3,
        status: "In Progress",
        riskLevel: "Low"
      },
      {
        name: "Legacy System Retirement",
        description: "Mainframe decommissioning",
        category: "Other",
        budget: 18.5,
        status: "Planning",
        riskLevel: "High"
      }
    ];

    sampleInvestments.forEach(investment => {
      const id = randomUUID();
      this.investments.set(id, { 
        ...investment, 
        id,
        description: investment.description ?? null
      });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllMetrics(): Promise<DashboardMetric[]> {
    return Array.from(this.metrics.values());
  }

  async getMetricsByType(type: string): Promise<DashboardMetric[]> {
    return Array.from(this.metrics.values()).filter(metric => metric.metricType === type);
  }

  async createMetric(insertMetric: InsertMetric): Promise<DashboardMetric> {
    const id = randomUUID();
    const metric: DashboardMetric = { 
      ...insertMetric, 
      id,
      change: insertMetric.change ?? null
    };
    this.metrics.set(id, metric);
    return metric;
  }

  async getAllChartData(): Promise<ChartData[]> {
    return Array.from(this.chartData.values());
  }

  async getChartDataByType(type: string): Promise<ChartData | undefined> {
    return Array.from(this.chartData.values()).find(chart => chart.chartType === type);
  }

  async createChartData(insertChartData: InsertChartData): Promise<ChartData> {
    const id = randomUUID();
    const chartData: ChartData = { ...insertChartData, id };
    this.chartData.set(id, chartData);
    return chartData;
  }

  async getAllInvestments(): Promise<Investment[]> {
    return Array.from(this.investments.values());
  }

  async getInvestmentById(id: string): Promise<Investment | undefined> {
    return this.investments.get(id);
  }

  async createInvestment(insertInvestment: InsertInvestment): Promise<Investment> {
    const id = randomUUID();
    const investment: Investment = { 
      ...insertInvestment, 
      id,
      description: insertInvestment.description ?? null
    };
    this.investments.set(id, investment);
    return investment;
  }
}

export const storage = new MemStorage();
