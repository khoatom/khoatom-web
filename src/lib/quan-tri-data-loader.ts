import fs from "node:fs";
import path from "node:path";
import type { KhoatomDashboardData } from "./quan-tri-dashboard";

let cachedData: KhoatomDashboardData | null = null;

export function getQuanTriDashboardData(): KhoatomDashboardData {
  if (cachedData) return cachedData;
  const filePath = path.join(process.cwd(), "src/data/khoatom-dashboard-data.json");
  const raw = fs.readFileSync(filePath, "utf8");
  cachedData = JSON.parse(raw) as KhoatomDashboardData;
  return cachedData;
}
