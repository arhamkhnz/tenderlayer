import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/main/core/database/schema/index.ts",
  out: "./drizzle",
  // The Studio launcher supplies the development app's resolved database path.
  dbCredentials: process.env.TENDERLAYER_DB_PATH ? { url: process.env.TENDERLAYER_DB_PATH } : undefined,
});
