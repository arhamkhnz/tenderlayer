import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { app } from "electron";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const drizzleKitEntry = path.join(path.dirname(createRequire(import.meta.url).resolve("drizzle-kit")), "bin.cjs");

// Match the development app rather than opening the installed app's database.
const directory = path.join(app.getPath("appData"), "TenderLayer-Dev");
mkdirSync(directory, { recursive: true, mode: 0o700 });
app.setName("TenderLayer-Dev");
app.setPath("userData", directory);
app.setPath("sessionData", directory);

app
  .whenReady()
  .then(() => {
    const databasePath = process.env.TENDERLAYER_DB_PATH ?? path.join(app.getPath("userData"), "tenderlayer-dev.db");
    const nodeExecutable = process.env.npm_node_execpath ?? process.execPath;
    const studio = spawn(nodeExecutable, [drizzleKitEntry, "studio"], {
      cwd: root,
      env: {
        ...process.env,
        TENDERLAYER_DB_PATH: databasePath,
      },
      stdio: "inherit",
    });

    studio.on("error", (error) => {
      console.error("[db] failed to start Drizzle Studio", error);
      app.exit(1);
    });

    studio.on("exit", (code, signal) => {
      if (signal) {
        app.exit(1);
        return;
      }

      app.exit(code ?? 0);
    });
  })
  .catch((error) => {
    console.error("[db] failed to resolve the application database path", error);
    app.exit(1);
  });
