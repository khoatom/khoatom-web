import fs from "node:fs";
import path from "node:path";

const DEFAULT_HTML = "G:/My Drive/KHOATOM/_00_QuanLy_KHOATOM/DASHBOARD_KHOATOM.html";
const htmlPath = process.argv[2] || DEFAULT_HTML;
const outPath = path.resolve(import.meta.dirname, "../src/data/khoatom-dashboard-data.json");

const raw = fs.readFileSync(htmlPath, "utf8");
const startMarker = "DATA = {";
const idx1 = raw.indexOf(startMarker);
if (idx1 === -1) {
  throw new Error(`Could not find '${startMarker}' in ${htmlPath}`);
}

let idx2 = raw.indexOf(";\n// Compute relative URLs", idx1);
if (idx2 === -1) idx2 = raw.indexOf(";\r\n// Compute relative URLs", idx1);
if (idx2 === -1) idx2 = raw.indexOf(";\nrenderAll();", idx1);
if (idx2 === -1) {
  throw new Error("Could not find end marker for DATA JSON inside DASHBOARD_KHOATOM.html");
}

const jsonStr = raw.slice(idx1 + "DATA = ".length, idx2);
const data = JSON.parse(jsonStr);

data.meta = {
  ...data.meta,
  mode: "web",
  logo: "/logo.jpg",
  hotline: "0856 264 686 · 0876 679 511 · 0333 328 060",
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(data), "utf8");

const stat = fs.statSync(outPath);
console.log(
  JSON.stringify(
    {
      syncedFrom: htmlPath,
      writtenTo: outPath,
      bytes: stat.size,
      updated: data.meta.updated,
      counts: {
        totalFiles: data.meta.totalFiles,
        totalDirs: data.meta.totalDirs,
        blocks: data.blocks?.length ?? 0,
        depts: data.depts?.length ?? 0,
        sops: data.sops?.length ?? 0,
        templates: data.templates?.length ?? 0,
        cashflow: data.cashflow?.length ?? 0,
        invoices: data.invoices?.length ?? 0,
        vbpl: data.vbpl?.length ?? 0,
        contracts: data.contracts?.length ?? 0,
        quotes: data.quotes?.length ?? 0,
        tvTdc: data.tvTdc?.length ?? 0,
        dirs: data.dirs?.length ?? 0,
        files: data.files?.length ?? 0,
      },
    },
    null,
    2,
  ),
);
