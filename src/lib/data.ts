import { unstable_cache } from "next/cache";
import { revalidateTag } from "next/cache";
import { prisma } from "./prisma";

export { parseLines, parseHighlights } from "./parse";

export const SITE_DATA_TAG = "site-data";

const empty = {
  settings: null,
  navItems: [],
  services: [],
  benefits: [],
  projects: [],
  processSteps: [],
  pricingPackages: [],
  comparisonRows: [],
  specSections: [],
  specTableRows: [],
};

async function loadAll() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "main" } });
  if (!settings) return { ...empty, settings: null };

  const [navItems, services, benefits, projects, processSteps, pricingPackages, comparisonRows, specSections, specTableRows] =
    await Promise.all([
      prisma.navItem.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
      prisma.service.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
      prisma.benefit.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.project.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
      prisma.processStep.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.pricingPackage.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
      prisma.comparisonRow.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.specSection.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.specTableRow.findMany({ orderBy: { sortOrder: "asc" } }),
    ]);

  return {
    settings,
    navItems,
    services,
    benefits,
    projects,
    processSteps,
    pricingPackages,
    comparisonRows,
    specSections,
    specTableRows,
  };
}

async function loadAllWithRetry() {
  const maxAttempts = 3;
  let lastErr: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await loadAll();
    } catch (err) {
      lastErr = err;
      console.error(`getSiteData attempt ${attempt}/${maxAttempts}:`, err);
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 400 * attempt));
      }
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error("getSiteData failed after retries");
}

const getCachedSiteData = unstable_cache(loadAllWithRetry, ["khoatom-site-data"], {
  revalidate: 60,
  tags: [SITE_DATA_TAG],
});

/** Tải CMS — cache 60s để chuyển trang nhanh; không lưu cache lỗi khi DB tạm nghẽn. */
export async function getSiteData() {
  try {
    return await getCachedSiteData();
  } catch (err) {
    console.error("getSiteData fallback to empty:", err);
    return empty;
  }
}

/** Làm mới cache trang public — không chặn phản hồi admin. */
export function revalidateSiteData() {
  try {
    revalidateTag(SITE_DATA_TAG);
  } catch (e) {
    console.error("revalidateSiteData:", e);
  }
}
