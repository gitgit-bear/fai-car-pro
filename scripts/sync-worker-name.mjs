import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const workerName = (process.env.CF_WORKER_NAME || "fai-car-pro").trim();
const wranglerPath = path.join(process.cwd(), "wrangler.jsonc");

if (!workerName) {
  throw new Error("CF_WORKER_NAME is empty. Please provide a valid Worker name.");
}

const raw = await readFile(wranglerPath, "utf8");
const config = JSON.parse(raw);

config.name = workerName;
config.services = Array.isArray(config.services)
  ? config.services.map((svc) =>
      svc?.binding === "WORKER_SELF_REFERENCE" ? { ...svc, service: workerName } : svc
    )
  : [{ binding: "WORKER_SELF_REFERENCE", service: workerName }];

await writeFile(wranglerPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
console.log(`[sync-worker-name] wrangler name and self-reference set to: ${workerName}`);
