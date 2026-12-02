import express from "express";
import { ensureDatabaseSchema } from "./config/db.js";
import { errorHandler } from "./middlewares/authMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

function buildExpressApp() {
  const app = express();
  app.disable("x-powered-by");

  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));

  const apiRouter = express.Router();

  apiRouter.get("/health", async (_req, res, next) => {
    try {
      const pool = await ensureDatabaseSchema();
      await pool.query("SELECT 1");
      res.status(200).json({
        success: true,
        status: "ok",
        database: "pcpdb",
        engine: "express-mvc + mysql2",
      });
    } catch (err) {
      next(err);
    }
  });

  apiRouter.use("/auth", authRoutes);
  apiRouter.use("/", adminRoutes);

  app.use("/api", apiRouter);

  app.use((req, res) => {
    res.status(404).json({
      success: false,
      message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
    });
  });

  app.use(errorHandler);
  return app;
}

export function getExpressApp() {
  if (!globalThis.__pcpExpressApp) {
    globalThis.__pcpExpressApp = buildExpressApp();
  }
  return globalThis.__pcpExpressApp;
}

export default getExpressApp;
