/** Chuẩn hóa link menu (sửa dữ liệu cũ trong DB). */
export function resolveNavHref(label: string, href: string): string {
  const lower = label.trim().toLowerCase();
  if (label === "Trang chủ") return "/";
  if (label === "Dịch vụ") return "/dich-vu";
  if (href === "/#dich-vu" || href.includes("#dich-vu") || href === "/thong-so") return "/dich-vu";
  if (label === "Báo giá") return "/bao-gia";
  if (href === "/bao-gia" || href.endsWith("/bao-gia")) return "/bao-gia";
  if (
    label === "Dự án" ||
    label === "Áp mái" ||
    lower.includes("áp mái") ||
    href === "/du-an" ||
    href === "/#du-an" ||
    href === "/ap-mai" ||
    href.endsWith("/ap-mai")
  ) {
    return "/du-an";
  }
  if (
    label === "Tự tay thiết kế" ||
    lower.includes("tự tay thiết kế") ||
    href === "/tu-tay-thiet-ke" ||
    href.endsWith("/tu-tay-thiet-ke")
  ) {
    return "/tu-tay-thiet-ke";
  }
  if (
    label === "Đối tác chiến lược" ||
    label === "HSNL TDC" ||
    lower.includes("đối tác chiến lược") ||
    lower.includes("năng lực tdc") ||
    lower.includes("hsnl tdc") ||
    href === "/ho-so-nang-luc-tdc" ||
    href.endsWith("/ho-so-nang-luc-tdc")
  ) {
    return "/ho-so-nang-luc-tdc";
  }
  if (
    label === "Hồ sơ năng lực" ||
    lower === "hsnl" ||
    href === "/ho-so-nang-luc" ||
    href.endsWith("/ho-so-nang-luc")
  ) {
    return "/ho-so-nang-luc";
  }
  if (label === "Quy trình" || label === "Bảo trì" || href === "/#bao-tri" || href === "/#quy-trinh") {
    return "/#quy-trinh";
  }
  if (label === "Giới thiệu") return "/#gioi-thieu";
  if (label === "Liên hệ") return "/#lien-he";
  if (
    label === "Quản trị" ||
    lower === "quản trị" ||
    href === "/quan-tri" ||
    href.endsWith("/quan-tri")
  ) {
    return "/quan-tri";
  }
  return href;
}

export function getHashFromHref(href: string): string | null {
  const i = href.indexOf("#");
  if (i === -1) return null;
  return href.slice(i + 1);
}

export function getPathFromHref(href: string): string {
  const i = href.indexOf("#");
  const path = i === -1 ? href : href.slice(0, i);
  return path || "/";
}

export function isHomeHashLink(href: string): boolean {
  const path = getPathFromHref(href);
  return path === "/" && getHashFromHref(href) !== null;
}
