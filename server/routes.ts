import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard metrics endpoints
  app.get("/api/metrics", async (req, res) => {
    try {
      const metrics = await storage.getAllMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch metrics" });
    }
  });

  app.get("/api/metrics/:type", async (req, res) => {
    try {
      const { type } = req.params;
      const metrics = await storage.getMetricsByType(type);
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch metrics by type" });
    }
  });

  // Chart data endpoints
  app.get("/api/charts", async (req, res) => {
    try {
      const charts = await storage.getAllChartData();
      res.json(charts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch chart data" });
    }
  });

  app.get("/api/charts/:type", async (req, res) => {
    try {
      const { type } = req.params;
      const chart = await storage.getChartDataByType(type);
      if (!chart) {
        return res.status(404).json({ error: "Chart data not found" });
      }
      res.json(chart);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch chart data" });
    }
  });

  // Investment endpoints
  app.get("/api/investments", async (req, res) => {
    try {
      const investments = await storage.getAllInvestments();
      res.json(investments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch investments" });
    }
  });

  app.get("/api/investments/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const investment = await storage.getInvestmentById(id);
      if (!investment) {
        return res.status(404).json({ error: "Investment not found" });
      }
      res.json(investment);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch investment" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
