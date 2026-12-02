import nextEnv from "@next/env";
import { ensureDatabaseSchema } from "./config/db.js";
import { getExpressApp } from "./expressApp.js";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd(), process.env.NODE_ENV !== "production");

const PORT = Number(process.env.API_PORT || 5000);

async function startStandaloneApiServer() {
  await ensureDatabaseSchema();
  const app = getExpressApp();
  app.listen(PORT, () => {
    console.log(`PCP Express MVC API running on http://localhost:${PORT}/api`);
  });
}

startStandaloneApiServer().catch((err) => {
  console.error("Failed to start standalone Express API server:", err);
  process.exit(1);
});
