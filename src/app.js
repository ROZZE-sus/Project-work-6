import express from "express";
import cors from "cors";
import { createAuthRoutes } from "./routes/authRoutes.js";

export function createApp(config) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/auth", createAuthRoutes(config));

  return app;
}
