"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  BarChart3,
  Check,
  Copy,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Folder,
  FolderOpen,
  FolderTree,
  Lock,
  LogOut,
  Receipt,
  Scale,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  buildDriveSearchUrl,
  formatTrieu,
  formatVnd,
  normalizeSearchText,
  TAX_RULES,
  type DashboardDirRow,
  type DashboardFileRow,
  type KhoatomDashboardData,
} from "@/lib/quan-tri-dashboard";
import { ScenicBackdrop } from "@/components/ScenicBackdrop";

type DashTab = "overview" | "sop" | "invoices" | "search" | "contracts" | "tree";
type BrandTheme = "cobalt" | "crimson" | "dark";
type LawCat = "all" | "penalty" | "vat" | "cit" | "filing";

interface TreeNode extends DashboardDirRow {
  children: TreeNode[];
}

function getTypeBadgeStyle(g: string, isDark: boolean): string {
  if (isDark) {
    switch (g) {
      case "PDF":
        return "bg-red-950/80 text-red-300";
      case "Excel":
        return "bg-emerald-950/80 text-emerald-300";
      case "Word":
        return "bg-sky-950/80 text-sky-300";
      case "HTML":
        return "bg-purple-950/80 text-purple-300";
      case "XML":
        return "bg-amber-950/80 text-amber-300";
      default:
        return "bg-slate-800 text-slate-200";
    }
  }
  switch (g) {
    case "PDF":
      return "bg-red-100 text-red-700";
    case "Excel":
      return "bg-emerald-100 text-emerald-700";
    case "Word":
      return "bg-sky-100 text-sky-800";
    case "HTML":
      return "bg-purple-100 text-purple-800";
    case "XML":
      return "bg-amber-100 text-amber-800";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

function FileActions({
  fileName,
  relPath,
  isDark,
  copiedKey,
  onCopy,
}: {
  fileName: string;
  relPath: string;
  isDark: boolean;
  copiedKey: string | null;
  onCopy: (relPath: string) => void;
}) {
  const fullDisplay = `KHOATOM\\${relPath}`;
  const isCopied = copiedKey === relPath;
  const btnCls = isDark
    ? "border-slate-600 bg-slate-800 text-slate-200 hover:border-sky-400 hover:text-sky-300"
    : "border-slate-200 bg-slate-100 text-slate-700 hover:border-khoatom-blue hover:text-khoatom-blue";

  return (
    <div className="inline-flex items-center gap-1 whitespace-nowrap">
      <button
        type="button"
        onClick={() => onCopy(relPath)}
        title={`Sao chép đường dẫn: ${fullDisplay}`}
        className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-bold transition ${
          isCopied
            ? "border-emerald-500 bg-emerald-600 text-white"
            : btnCls
        }`}
      >
        {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
        <span>{isCopied ? "Đã chép" : "Copy path"}</span>
      </button>
      <a
        href={buildDriveSearchUrl(fileName)}
        target="_blank"
        rel="noopener noreferrer"
        title={`Tìm "${fileName}" trên Google Drive`}
        className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-bold transition ${btnCls}`}
      >
        <ExternalLink className="h-3 w-3" />
        <span>Drive</span>
      </a>
    </div>
  );
}

export function QuanTriPortalClient({
  initialAuthenticated,
  initialData,
}: {
  initialAuthenticated: boolean;
  initialData: KhoatomDashboardData | null;
}) {
  const [data, setData] = useState<KhoatomDashboardData | null>(
    initialAuthenticated ? initialData : null,
  );
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [theme, setTheme] = useState<BrandTheme>("cobalt");
  const [activeTab, setActiveTab] = useState<DashTab>("overview");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Filters: SOP & BM
  const [qSop, setQSop] = useState("");
  const [fSopDept, setFSopDept] = useState("");

  // Filters: Cashflow, Laws & Invoices
  const [cfYear, setCfYear] = useState("");
  const [cfVatMode, setCfVatMode] = useState<"excl" | "incl">("excl");
  const [activeLawCat, setActiveLawCat] = useState<LawCat>("all");
  const [qLaw, setQLaw] = useState("");
  const [fVbplCat, setFVbplCat] = useState("");
  const [qInv, setQInv] = useState("");
  const [fInvKind, setFInvKind] = useState("");
  const [fInvStatus, setFInvStatus] = useState("");

  // Filters: Global file search
  const [qSearch, setQSearch] = useState("");
  const [fBlock, setFBlock] = useState("");
  const [fDept, setFDept] = useState("");
  const [fType, setFType] = useState("");
  const [fSort, setFSort] = useState<"date" | "size" | "name">("date");
  const [searchLimit, setSearchLimit] = useState(120);

  // Folder Tree expansion control
  const [treeExpandSignal, setTreeExpandSignal] = useState<{
    mode: "default" | "all" | "none";
    version: number;
  }>({ mode: "default", version: 0 });

  useEffect(() => {
    const saved = window.localStorage.getItem("khoatom_quantri_theme") as BrandTheme | null;
    if (saved === "cobalt" || saved === "crimson" || saved === "dark") {
      setTheme(saved);
    }
  }, []);

  function handleThemeChange(next: BrandTheme) {
    setTheme(next);
    window.localStorage.setItem("khoatom_quantri_theme", next);
  }

  async function handleCopyPath(relPath: string) {
    const text = `KHOATOM\\${relPath}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored cleanly
    }
    setCopiedKey(relPath);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === relPath ? null : prev));
    }, 1800);
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const authRes = await fetch("/api/quan-tri/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!authRes.ok) {
        const err = await authRes.json().catch(() => ({}));
        setAuthError(err.error || "Mật khẩu Quản trị không đúng.");
        setAuthLoading(false);
        return;
      }

      const dataRes = await fetch("/api/quan-tri/data", { cache: "no-store" });
      if (!dataRes.ok) {
        setAuthError("Đã xác thực nhưng không tải được dữ liệu Dashboard.");
        setAuthLoading(false);
        return;
      }
      const loaded: KhoatomDashboardData = await dataRes.json();
      setData(loaded);
      setPassword("");
    } catch {
      setAuthError("Lỗi kết nối máy chủ. Vui lòng thử lại.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/quan-tri/auth", { method: "DELETE" }).catch(() => undefined);
    setData(null);
    setPassword("");
    setAuthError("");
  }

  function jumpToFilter(block: string, dept: string, query = "") {
    setFBlock(block);
    setFDept(dept);
    setQSearch(query);
    setSearchLimit(120);
    setActiveTab("search");
  }

  // Indexed files for fast diacritic-insensitive lookup
  const indexedFiles = useMemo(() => {
    if (!data) return [];
    return data.files.map((f) => ({
      ...f,
      _n: normalizeSearchText(`${f.n} ${f.f}`),
    }));
  }, [data]);

  const cashflowYears = useMemo(() => {
    if (!data) return [];
    return [...new Set(data.cashflow.map((x) => x.year))].sort((a, b) => b - a);
  }, [data]);

  const sopDepts = useMemo(() => {
    if (!data) return [];
    return [...new Set(data.sops.map((x) => x.c))].sort();
  }, [data]);

  const vbplCats = useMemo(() => {
    if (!data) return [];
    return [...new Set(data.vbpl.map((x) => x.c))].sort();
  }, [data]);

  const deptList = useMemo(() => {
    if (!data) return [];
    return [...new Set(data.files.map((f) => f.u).filter(Boolean))].sort();
  }, [data]);

  const dirRoots = useMemo(() => {
    if (!data) return [];
    const map = new Map<string, TreeNode>();
    const roots: TreeNode[] = [];
    data.dirs.forEach((d) => map.set(d.p, { ...d, children: [] }));
    data.dirs.forEach((d) => {
      const node = map.get(d.p);
      if (!node) return;
      const idx = d.p.lastIndexOf("\\");
      if (idx === -1) {
        roots.push(node);
      } else {
        const parent = map.get(d.p.slice(0, idx));
        if (parent) parent.children.push(node);
        else roots.push(node);
      }
    });
    return roots;
  }, [data]);

  // LOCKED GATE VIEW (Never exposes dashboard data before password verification)
  if (!data) {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b1437] via-[#152063] to-[#005a94] px-4 py-14 sm:py-20">
        <ScenicBackdrop preset="quanTriPortal" tone="dark" blurClass="blur-[2px]" opacityClass="opacity-30" priority />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-red-500/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-md rounded-3xl border border-white/15 bg-white p-7 shadow-2xl sm:p-9">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 rounded-2xl border border-slate-100 bg-white p-2 shadow-sm">
              <Image src="/logo.jpg" alt="KHOATOM" width={72} height={72} priority className="h-16 w-16 object-contain" />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold tracking-wider text-khoatom-blue uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              Khu vực Quản trị Nội bộ
            </span>
            <h1 className="mt-2.5 text-2xl font-black tracking-tight text-slate-900">
              Dashboard Quản trị KHOATOM
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Vui lòng nhập mật khẩu quản trị để mở khóa.
            </p>
          </div>

          {authError && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="quantri-password" className="mb-1.5 block text-xs font-bold text-slate-700 uppercase">
                Mật khẩu truy cập
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="quantri-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Nhập mật khẩu Quản trị..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pr-11 pl-10 text-sm font-semibold text-slate-900 transition focus:border-khoatom-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  required
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-khoatom-blue to-[#0077be] py-3 text-sm font-extrabold text-white shadow-lg shadow-blue-900/20 transition hover:brightness-110 disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              {authLoading ? "Đang xác thực..." : "Mở khóa Dashboard Quản trị"}
            </button>
          </form>

          <p className="mt-5 text-center text-[11px] text-slate-400">
            Dữ liệu đồng bộ từ hệ thống Quản trị Drive
          </p>
        </div>
      </section>
    );
  }

  // AUTHENTICATED DASHBOARD VIEW
  const isDark = theme === "dark";
  const isCrimson = theme === "crimson";

  const hdrGradient = isDark
    ? "from-[#0b1437] via-[#17275e] to-[#0c4a6e]"
    : isCrimson
      ? "from-[#152063] via-[#8f1726] to-[#d92327]"
      : "from-[#152063] via-[#1e2b7a] to-[#0077be]";

  const pageBg = isDark ? "bg-[#0c1222] text-[#eef3fc]" : "bg-[#f3f6fb] text-[#141e38]";
  const cardCls = isDark
    ? "border-[#263861] bg-[#131d36] shadow-lg"
    : "border-[#d9e2f0] bg-white shadow-sm";
  const subSurfaceCls = isDark ? "bg-[#1b294a] border-[#263861]" : "bg-[#edf2f9] border-[#d9e2f0]";
  const mutedCls = isDark ? "text-[#98aac9]" : "text-[#5a6884]";
  const inputCls = isDark
    ? "border-[#263861] bg-[#0f172a] text-[#eef3fc] placeholder-[#64748b]"
    : "border-[#d9e2f0] bg-white text-[#141e38] placeholder-slate-400";
  const thCls = isDark ? "bg-[#1b294a] text-[#eef3fc]" : "bg-[#edf2f9] text-[#141e38]";
  const rowBorderCls = isDark ? "border-[#263861]" : "border-[#d9e2f0]";
  const brandTitleCls = isDark ? "text-[#4da3ff]" : isCrimson ? "text-[#c91d22]" : "text-[#1e2b7a]";

  // Compute latest year Cashflow KPI
  const latestYr = cashflowYears[0] || 2026;
  const cfLatest = data.cashflow.filter((x) => x.year === latestYr);
  const banYr = cfLatest.reduce((s, x) => s + x.ban, 0);
  const muaYr = cfLatest.reduce((s, x) => s + x.mua, 0);
  const diffYr = banYr - muaYr;

  const kpis = [
    {
      lbl: "Tổng tài liệu KHOATOM",
      val: data.meta.totalFiles.toLocaleString("vi-VN"),
      sub: `${data.meta.totalDirs} thư mục • ${data.meta.totalGB} GB`,
      tone: "brand" as const,
    },
    {
      lbl: `Bán ra ${latestYr} (tờ khai GTGT)`,
      val: formatTrieu(banYr),
      sub: `Mua vào: ${formatTrieu(muaYr)} (${cfLatest.length} quý đã kê khai)`,
      tone: "ok" as const,
    },
    {
      lbl: `Chênh lệch dòng tiền ${latestYr}`,
      val: `${diffYr >= 0 ? "+" : ""}${formatTrieu(diffYr)}`,
      sub: "Bán ra − Mua vào (trước VAT)",
      tone: diffYr >= 0 ? ("ok" as const) : ("red" as const),
    },
    {
      lbl: "Hoạt động 7 / 30 ngày",
      val: `${data.meta.recent7} / ${data.meta.recent30}`,
      sub: "Tệp mới hoặc vừa chỉnh sửa",
      tone: "brand" as const,
    },
    {
      lbl: "SOP & Biểu mẫu 2026",
      val: `${data.sops.length} SOP / ${data.templates.length} BM`,
      sub: "Bộ quy trình & hợp đồng chuẩn 2026",
      tone: "ok" as const,
    },
    {
      lbl: "Hóa đơn & Kho 1. VBPL",
      val: `${data.meta.invTotal} HĐ / ${data.meta.vbplTotal} VB`,
      sub:
        data.meta.invWarn === 0
          ? "100% hóa đơn chuẩn tên YYMMDD"
          : `${data.meta.invWarn} hóa đơn cần kiểm tra tên`,
      tone: data.meta.invWarn === 0 ? ("ok" as const) : ("red" as const),
    },
  ];

  // Quick picks matching DASHBOARD_KHOATOM.html
  const quickPicks = [
    {
      f: data.files.find((x) => x.n.toLowerCase().includes("gioi_thieu_cong_ty") && x.e === ".mp4"),
      title: "Video Giới Thiệu KHOATOM 60s",
      sub: "Tài sản thương hiệu mới (MP4)",
      border: "border-l-[#e52528]",
    },
    {
      f: data.files.find((x) => x.n === "00_MUC_LUC_BO_QUY_TRINH_SOP_KHOATOM_2026.html"),
      title: "Mục lục Quy trình SOP 2026",
      sub: `${data.sops.length} quy trình chuẩn toàn công ty`,
      border: "border-l-[#139b48]",
    },
    {
      f: data.files.find((x) => x.n === "00_MUC_LUC_UPDATE_BM2026_KHOATOM.html"),
      title: "Mục lục Biểu mẫu 2026",
      sub: `${data.templates.length} biểu mẫu & hợp đồng mẫu`,
      border: "border-l-[#139b48]",
    },
    {
      f: data.files.find((x) => x.n.toLowerCase().includes("cong_cu_bao_gia_tu_dong_2026")),
      title: "Công cụ Báo giá Solar 2026",
      sub: "Bảng giá & tính toán tự động",
      border: "border-l-[#0088d1]",
    },
    {
      f: data.files.find((x) => x.n.toLowerCase().includes("gcn") && x.f.includes("1. Phap ly DN")),
      title: "GCN ĐKDN KHOATOM",
      sub: "Hồ sơ pháp lý doanh nghiệp",
      border: "border-l-[#0088d1]",
    },
  ].filter((p): p is { f: DashboardFileRow; title: string; sub: string; border: string } => Boolean(p.f));

  const maxBlockMb = Math.max(1, ...data.blocks.map((b) => b.mb));
  const maxDeptMb = Math.max(1, ...data.depts.map((d) => d.mb));

  // Filtered SOPs & Templates
  const qSopNorm = normalizeSearchText(qSop.trim());
  const filteredSops = data.sops.filter(
    (x) => (!fSopDept || x.c === fSopDept) && (!qSopNorm || normalizeSearchText(`${x.c} ${x.n}`).includes(qSopNorm)),
  );
  const filteredTemplates = data.templates.filter(
    (x) => !qSopNorm || normalizeSearchText(`${x.n} ${x.g}`).includes(qSopNorm),
  );

  // Filtered Cashflow
  const cfRows = data.cashflow.filter((x) => !cfYear || String(x.year) === cfYear);
  const inclVat = cfVatMode === "incl";
  const sumBan = cfRows.reduce((s, x) => s + (inclVat ? x.ban + x.vatBan : x.ban), 0);
  const sumMua = cfRows.reduce((s, x) => s + (inclVat ? x.mua + x.vatMua : x.mua), 0);
  const sumDiff = sumBan - sumMua;
  const sumTaxPay = cfRows.reduce((s, x) => s + x.phaiNop, 0);

  // SVG dimensions for Cashflow chart
  const svgW = Math.max(760, cfRows.length * 118 + 90);
  const svgH = 290;
  const padL = 70;
  const padR = 24;
  const padT = 30;
  const padB = 52;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const allVals: number[] = [];
  cfRows.forEach((r) => {
    const b = inclVat ? r.ban + r.vatBan : r.ban;
    const m = inclVat ? r.mua + r.vatMua : r.mua;
    allVals.push(b, m, b - m);
  });
  const maxCf = Math.max(1e6, ...allVals.map((v) => Math.max(0, v)));
  const minCf = Math.min(0, ...allVals);
  const spanCf = maxCf - minCf || 1;
  const yOf = (v: number) => padT + ((maxCf - v) / spanCf) * plotH;
  const yZero = yOf(0);
  const slotW = cfRows.length > 0 ? plotW / cfRows.length : plotW;
  const barW = Math.min(24, Math.max(12, slotW * 0.22));

  // Filtered Laws & VBPL
  const qLawNorm = normalizeSearchText(qLaw.trim());
  const filteredRules = TAX_RULES.filter(
    (r) =>
      (activeLawCat === "all" || r.cat === activeLawCat) &&
      (!qLawNorm || normalizeSearchText(`${r.title} ${r.fine} ${r.desc} ${r.basis}`).includes(qLawNorm)),
  );
  const filteredVbpl = data.vbpl.filter(
    (v) =>
      (!fVbplCat || v.c === fVbplCat) &&
      (!qLawNorm || normalizeSearchText(`${v.c} ${v.n} ${v.f}`).includes(qLawNorm)),
  );

  // Filtered Invoices
  const qInvNorm = normalizeSearchText(qInv.trim());
  const filteredInvoices = data.invoices.filter(
    (x) =>
      (!fInvKind || x.k === fInvKind) &&
      (!fInvStatus || (fInvStatus === "ok" ? x.s === "Chuẩn" : x.s !== "Chuẩn")) &&
      (!qInvNorm || normalizeSearchText(`${x.n} ${x.f}`).includes(qInvNorm)),
  );

  // Filtered Global Search
  const qSearchNorm = normalizeSearchText(qSearch.trim());
  const searchTokens = qSearchNorm ? qSearchNorm.split(/\s+/).filter(Boolean) : [];
  let filteredSearch = indexedFiles.filter(
    (f) =>
      (!fBlock || f.b === fBlock) &&
      (!fDept || f.u === fDept) &&
      (!fType || f.g === fType) &&
      (searchTokens.length === 0 || searchTokens.every((tok) => f._n.includes(tok))),
  );
  if (fSort === "size") {
    filteredSearch = [...filteredSearch].sort((a, b) => b.mb - a.mb);
  } else if (fSort === "name") {
    filteredSearch = [...filteredSearch].sort((a, b) => a.n.localeCompare(b.n, "vi"));
  }

  const tabs: { key: DashTab; label: string; icon: typeof BarChart3 }[] = [
    { key: "overview", label: "Tổng quan điều hành", icon: BarChart3 },
    { key: "sop", label: "SOP & Biểu mẫu 2026", icon: FileSpreadsheet },
    { key: "invoices", label: "Hóa đơn, Dòng tiền & Thuế (VBPL)", icon: Receipt },
    { key: "search", label: "Tra cứu tài liệu", icon: Search },
    { key: "contracts", label: "Hợp đồng, Chào giá & TV TDC", icon: Database },
    { key: "tree", label: "Cây thư mục KHOATOM", icon: FolderTree },
  ];

  const tvTotalFiles = data.tvTdc.reduce((s, x) => s + x.files, 0);

  return (
    <div className={`min-h-screen transition-colors ${pageBg}`}>
      {/* Branded Dashboard Banner */}
      <div className={`relative overflow-hidden border-b-4 border-[#e52528] bg-gradient-to-r ${hdrGradient} px-4 py-4 text-white shadow-md`}>
        <ScenicBackdrop preset="quanTriPortal" tone="dark" blurClass="blur-[2px]" opacityClass="opacity-20" />
        <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow">
              <Image src="/logo.jpg" alt="Logo KHOATOM" width={48} height={48} className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-blue-100 uppercase">
                CÔNG TY TNHH TMDV CÔNG NGHIỆP HÓA
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-black tracking-wide sm:text-2xl">KHOATOM</h1>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-extrabold">
                  PORTAL QUẢN TRỊ BẢO MẬT
                </span>
              </div>
              <p className="mt-0.5 text-xs text-blue-100/90">
                Cập nhật: {data.meta.updated} • Tài khoản: {data.meta.userEmail} • Hotline: {data.meta.hotline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://drive.google.com/drive/search?q=KHOATOM"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 bg-white/15 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/25"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Mở Google Drive KHOATOM
            </a>
            <select
              value={theme}
              onChange={(e) => handleThemeChange(e.target.value as BrandTheme)}
              aria-label="Chọn bảng màu Dashboard"
              className="rounded-lg border border-white/30 bg-white/15 px-3 py-2 text-xs font-bold text-white focus:outline-none"
            >
              <option value="cobalt" className="bg-white text-slate-900">
                Màu Xanh Công Nghiệp (Mặc định)
              </option>
              <option value="crimson" className="bg-white text-slate-900">
                Màu Đỏ – Xanh KHOATOM
              </option>
              <option value="dark" className="bg-white text-slate-900">
                Chế độ Tối (Dark Mode)
              </option>
            </select>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#e52528] px-3 py-2 text-xs font-bold text-white shadow transition hover:brightness-110"
            >
              <LogOut className="h-3.5 w-3.5" />
              Khóa lại
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-5 pb-16">
        {/* KPI Strip */}
        <section className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {kpis.map((k) => {
            const topBorder =
              k.tone === "ok"
                ? "border-t-[#139b48]"
                : k.tone === "red"
                  ? "border-t-[#e52528]"
                  : "border-t-[#1e2b7a]";
            const valCls =
              k.tone === "ok"
                ? isDark
                  ? "text-emerald-400"
                  : "text-[#139b48]"
                : k.tone === "red"
                  ? isDark
                    ? "text-red-400"
                    : "text-[#e52528]"
                  : brandTitleCls;

            return (
              <div key={k.lbl} className={`rounded-xl border border-t-[3px] p-3.5 ${cardCls} ${topBorder}`}>
                <div className={`text-[11px] font-bold tracking-wide uppercase ${mutedCls}`}>{k.lbl}</div>
                <div className={`my-1 text-2xl font-black ${valCls}`}>{k.val}</div>
                <div className={`text-xs ${mutedCls}`}>{k.sub}</div>
              </div>
            );
          })}
        </section>

        {/* Dashboard Sub-Tabs */}
        <nav
          role="tablist"
          aria-label="Phân hệ Dashboard Quản trị KHOATOM"
          className={`mb-5 flex flex-wrap gap-1.5 border-b-2 pb-2.5 ${rowBorderCls}`}
        >
          {tabs.map(({ key, label, icon: Icon }) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(key)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? isDark
                      ? "bg-[#4da3ff] text-slate-950 shadow"
                      : isCrimson
                        ? "bg-[#c91d22] text-white shadow"
                        : "bg-[#1e2b7a] text-white shadow"
                    : isDark
                      ? "text-[#98aac9] hover:bg-[#1b294a] hover:text-white"
                      : "text-[#5a6884] hover:bg-[#edf2f9] hover:text-[#141e38]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-4">
            {quickPicks.length > 0 && (
              <div className={`rounded-xl border p-4 ${cardCls}`}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className={`text-base font-extrabold ${brandTitleCls}`}>
                    Truy cập nhanh Tài sản &amp; Công cụ mới 2026
                  </h2>
                  <span className={`text-xs ${mutedCls}`}>{quickPicks.length} lối tắt nổi bật</span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                  {quickPicks.map((p) => (
                    <div
                      key={p.f.r}
                      className={`flex flex-col justify-between gap-2 rounded-xl border border-l-4 p-3 transition ${subSurfaceCls} ${p.border}`}
                    >
                      <div>
                        <div className={`text-sm font-extrabold ${brandTitleCls}`}>{p.title}</div>
                        <div className={`mt-0.5 text-xs ${mutedCls}`}>
                          {p.sub} • {p.f.d.slice(0, 10)}
                        </div>
                      </div>
                      <FileActions
                        fileName={p.f.n}
                        relPath={p.f.r}
                        isDark={isDark}
                        copiedKey={copiedKey}
                        onCopy={handleCopyPath}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className={`rounded-xl border p-4 ${cardCls}`}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className={`text-base font-extrabold ${brandTitleCls}`}>Phân bố theo Khối nghiệp vụ</h2>
                  <span className={`text-xs ${mutedCls}`}>Nhấn để lọc tài liệu</span>
                </div>
                <div className="space-y-2">
                  {data.blocks.map((b) => {
                    const pct = Math.max(2, Math.round((b.mb / maxBlockMb) * 100));
                    return (
                      <button
                        key={b.name}
                        type="button"
                        onClick={() => jumpToFilter(b.name, "")}
                        className={`block w-full cursor-pointer rounded-lg p-2 text-left transition ${
                          isDark ? "hover:bg-[#1b294a]" : "hover:bg-[#edf2f9]"
                        }`}
                      >
                        <div className="mb-1 flex justify-between gap-2 text-xs sm:text-sm">
                          <strong className="truncate">{b.name}</strong>
                          <span className={`shrink-0 ${mutedCls}`}>
                            {b.files} tệp • {b.mb.toLocaleString("vi-VN")} MB • {b.latest}
                          </span>
                        </div>
                        <div className={`h-2.5 overflow-hidden rounded-full ${isDark ? "bg-[#0f172a]" : "bg-[#edf2f9]"}`}>
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#1e2b7a] to-[#0088d1]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={`rounded-xl border p-4 ${cardCls}`}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className={`text-base font-extrabold ${brandTitleCls}`}>Phân bố theo 4 Phòng ban (3. Quan ly)</h2>
                  <span className={`text-xs ${mutedCls}`}>Nhấn để lọc</span>
                </div>
                <div className="space-y-2">
                  {data.depts.map((d) => {
                    const pct = Math.max(2, Math.round((d.mb / maxDeptMb) * 100));
                    return (
                      <button
                        key={d.name}
                        type="button"
                        onClick={() => jumpToFilter("3. Quan ly", d.name)}
                        className={`block w-full cursor-pointer rounded-lg p-2 text-left transition ${
                          isDark ? "hover:bg-[#1b294a]" : "hover:bg-[#edf2f9]"
                        }`}
                      >
                        <div className="mb-1 flex justify-between gap-2 text-xs sm:text-sm">
                          <strong className="truncate">{d.name}</strong>
                          <span className={`shrink-0 ${mutedCls}`}>
                            {d.files} tệp • {d.mb.toLocaleString("vi-VN")} MB • {d.latest}
                          </span>
                        </div>
                        <div className={`h-2.5 overflow-hidden rounded-full ${isDark ? "bg-[#0f172a]" : "bg-[#edf2f9]"}`}>
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#1e2b7a] to-[#0088d1]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className={`rounded-xl border p-4 ${cardCls}`}>
              <h2 className={`mb-3 text-base font-extrabold ${brandTitleCls}`}>
                Hoạt động mới nhất (20 tệp cập nhật gần đây)
              </h2>
              <div className={`max-h-[480px] overflow-auto rounded-xl border ${rowBorderCls}`}>
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className={thCls}>
                      <th className="sticky top-0 p-2.5 font-bold whitespace-nowrap">Thời gian</th>
                      <th className="sticky top-0 p-2.5 font-bold">Tên tệp</th>
                      <th className="sticky top-0 p-2.5 font-bold whitespace-nowrap">Khối / Phòng</th>
                      <th className="sticky top-0 p-2.5 text-right font-bold whitespace-nowrap">MB</th>
                      <th className="sticky top-0 p-2.5 font-bold whitespace-nowrap">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.files.slice(0, 20).map((f) => (
                      <tr key={f.r} className={`border-b ${rowBorderCls}`}>
                        <td className="p-2.5 whitespace-nowrap">{f.d}</td>
                        <td className="p-2.5">
                          <div className="font-bold">{f.n}</div>
                          <div className={`text-xs ${mutedCls}`}>{f.f}</div>
                        </td>
                        <td className="p-2.5 whitespace-nowrap">
                          <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${getTypeBadgeStyle("", isDark)}`}>
                            {f.b}
                            {f.u ? ` / ${f.u}` : ""}
                          </span>
                        </td>
                        <td className="p-2.5 text-right tabular-nums">{f.mb.toFixed(2)}</td>
                        <td className="p-2.5">
                          <FileActions
                            fileName={f.n}
                            relPath={f.r}
                            isDark={isDark}
                            copiedKey={copiedKey}
                            onCopy={handleCopyPath}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SOP & BIỂU MẪU 2026 */}
        {activeTab === "sop" && (
          <div className="space-y-4">
            <div className={`rounded-xl border p-4 ${cardCls}`}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className={`text-base font-extrabold ${brandTitleCls}`}>Bộ Quy trình SOP KHOATOM 2026</h2>
                <span className={`text-xs ${mutedCls}`}>
                  Hiển thị {filteredSops.length} / {data.sops.length} quy trình
                </span>
              </div>
              <div className="mb-3 flex flex-wrap gap-2.5">
                <input
                  type="search"
                  value={qSop}
                  onChange={(e) => setQSop(e.target.value)}
                  placeholder="Tìm nhanh quy trình SOP hoặc biểu mẫu 2026 (VD: PTDA, KHVT, QLHC, TCKT, thanh toan, bao gia...)"
                  className={`min-w-[240px] flex-1 rounded-lg border px-3 py-2 text-sm focus:outline-none ${inputCls}`}
                />
                <select
                  value={fSopDept}
                  onChange={(e) => setFSopDept(e.target.value)}
                  className={`rounded-lg border px-3 py-2 text-sm ${inputCls}`}
                >
                  <option value="">Tất cả nhóm SOP ({data.sops.length})</option>
                  {sopDepts.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className={`max-h-[380px] overflow-auto rounded-xl border ${rowBorderCls}`}>
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className={thCls}>
                      <th className="sticky top-0 p-2.5 font-bold">Nhóm / Phòng ban</th>
                      <th className="sticky top-0 p-2.5 font-bold">Tên Quy trình SOP</th>
                      <th className="sticky top-0 p-2.5 text-right font-bold">MB</th>
                      <th className="sticky top-0 p-2.5 font-bold">Cập nhật</th>
                      <th className="sticky top-0 p-2.5 font-bold">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSops.length === 0 ? (
                      <tr>
                        <td colSpan={5} className={`p-4 text-center ${mutedCls}`}>
                          Không có quy trình SOP nào khớp bộ lọc.
                        </td>
                      </tr>
                    ) : (
                      filteredSops.map((x) => (
                        <tr key={x.r} className={`border-b ${rowBorderCls}`}>
                          <td className="p-2.5">
                            <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${getTypeBadgeStyle("", isDark)}`}>
                              {x.c}
                            </span>
                          </td>
                          <td className="p-2.5 font-bold">{x.n}</td>
                          <td className="p-2.5 text-right tabular-nums">{x.mb.toFixed(2)}</td>
                          <td className="p-2.5 whitespace-nowrap">{x.d}</td>
                          <td className="p-2.5">
                            <FileActions
                              fileName={x.n}
                              relPath={x.r}
                              isDark={isDark}
                              copiedKey={copiedKey}
                              onCopy={handleCopyPath}
                            />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={`rounded-xl border p-4 ${cardCls}`}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className={`text-base font-extrabold ${brandTitleCls}`}>
                  Bộ Biểu mẫu Chuẩn &amp; Hợp đồng mẫu 2026 (Update BM2026)
                </h2>
                <span className={`text-xs ${mutedCls}`}>
                  Hiển thị {filteredTemplates.length} / {data.templates.length} biểu mẫu
                </span>
              </div>
              <div className={`max-h-[380px] overflow-auto rounded-xl border ${rowBorderCls}`}>
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className={thCls}>
                      <th className="sticky top-0 p-2.5 font-bold">Loại tệp</th>
                      <th className="sticky top-0 p-2.5 font-bold">Tên Biểu mẫu / Hợp đồng mẫu</th>
                      <th className="sticky top-0 p-2.5 text-right font-bold">MB</th>
                      <th className="sticky top-0 p-2.5 font-bold">Cập nhật</th>
                      <th className="sticky top-0 p-2.5 font-bold">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTemplates.length === 0 ? (
                      <tr>
                        <td colSpan={5} className={`p-4 text-center ${mutedCls}`}>
                          Không có biểu mẫu nào khớp bộ lọc.
                        </td>
                      </tr>
                    ) : (
                      filteredTemplates.map((x) => (
                        <tr key={x.r} className={`border-b ${rowBorderCls}`}>
                          <td className="p-2.5">
                            <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${getTypeBadgeStyle(x.g, isDark)}`}>
                              {x.g}
                            </span>
                          </td>
                          <td className="p-2.5 font-bold">{x.n}</td>
                          <td className="p-2.5 text-right tabular-nums">{x.mb.toFixed(2)}</td>
                          <td className="p-2.5 whitespace-nowrap">{x.d}</td>
                          <td className="p-2.5">
                            <FileActions
                              fileName={x.n}
                              relPath={x.r}
                              isDark={isDark}
                              copiedKey={copiedKey}
                              onCopy={handleCopyPath}
                            />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: INVOICES, CASHFLOW & TAX LAW */}
        {activeTab === "invoices" && (
          <div className="space-y-4">
            {/* 3A: Cashflow Chart */}
            <div className={`rounded-xl border p-4 ${cardCls}`}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className={`text-base font-extrabold ${brandTitleCls}`}>
                  Biểu đồ Dòng tiền Hàng quý — Bán ra vs Mua vào (Tờ khai XML 01/GTGT)
                </h2>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={cfYear}
                    onChange={(e) => setCfYear(e.target.value)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${inputCls}`}
                  >
                    <option value="">Tất cả các năm ({cashflowYears.join(", ")})</option>
                    {cashflowYears.map((y) => (
                      <option key={y} value={String(y)}>
                        Năm {y}
                      </option>
                    ))}
                  </select>
                  <select
                    value={cfVatMode}
                    onChange={(e) => setCfVatMode(e.target.value as "excl" | "incl")}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${inputCls}`}
                  >
                    <option value="excl">Giá trị trước thuế (Chỉ tiêu [23] &amp; [34])</option>
                    <option value="incl">Tổng thanh toán gồm VAT ([23+24] &amp; [34+35])</option>
                  </select>
                </div>
              </div>

              <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className={`rounded-xl border border-l-4 border-l-[#139b48] p-3 ${subSurfaceCls}`}>
                  <div className={`text-[11px] font-bold uppercase ${mutedCls}`}>
                    Tổng Bán ra ({cfRows.length} quý)
                  </div>
                  <div className="mt-1 text-lg font-black text-[#139b48]">{formatVnd(sumBan)} ₫</div>
                </div>
                <div className={`rounded-xl border border-l-4 border-l-[#e52528] p-3 ${subSurfaceCls}`}>
                  <div className={`text-[11px] font-bold uppercase ${mutedCls}`}>
                    Tổng Mua vào ({cfRows.length} quý)
                  </div>
                  <div className="mt-1 text-lg font-black text-[#e52528]">{formatVnd(sumMua)} ₫</div>
                </div>
                <div className={`rounded-xl border border-l-4 border-l-[#0088d1] p-3 ${subSurfaceCls}`}>
                  <div className={`text-[11px] font-bold uppercase ${mutedCls}`}>Chênh lệch (Bán − Mua)</div>
                  <div
                    className="mt-1 text-lg font-black"
                    style={{ color: sumDiff >= 0 ? "#139b48" : "#e52528" }}
                  >
                    {sumDiff >= 0 ? "+" : ""}
                    {formatVnd(sumDiff)} ₫
                  </div>
                </div>
                <div className={`rounded-xl border border-l-4 border-l-[#1e2b7a] p-3 ${subSurfaceCls}`}>
                  <div className={`text-[11px] font-bold uppercase ${mutedCls}`}>
                    Thuế GTGT đã phát sinh nộp [40]
                  </div>
                  <div className="mt-1 text-lg font-black">{formatVnd(sumTaxPay)} ₫</div>
                </div>
              </div>

              <div className="mb-2 flex flex-wrap gap-4 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-3 w-3 rounded-xs bg-[#139b48]" />
                  Bán ra (Doanh thu vào)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-3 w-3 rounded-xs bg-[#e52528]" />
                  Mua vào (Chi phí ra)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-3 w-3 rounded-xs bg-[#0088d1]" />
                  Chênh lệch (Bán ra − Mua vào)
                </span>
              </div>

              <div className="w-full overflow-x-auto py-1">
                {cfRows.length === 0 ? (
                  <p className={`text-sm ${mutedCls}`}>Chưa có tệp tờ khai XML 01_GTGT_TT80 cho kỳ đã chọn.</p>
                ) : (
                  <svg viewBox={`0 0 ${svgW} ${svgH}`} className="block max-h-[310px] w-full min-w-[680px]">
                    {[0, 1, 2, 3, 4].map((i) => {
                      const gv = minCf + (spanCf * i) / 4;
                      const gy = yOf(gv);
                      return (
                        <g key={i}>
                          <line
                            x1={padL}
                            y1={gy}
                            x2={svgW - padR}
                            y2={gy}
                            stroke={isDark ? "#263861" : "#d9e2f0"}
                            strokeDasharray="3,3"
                          />
                          <text
                            x={padL - 8}
                            y={gy + 4}
                            textAnchor="end"
                            fontSize="11"
                            fill={isDark ? "#98aac9" : "#5a6884"}
                          >
                            {Math.round(gv / 1e6)} tr
                          </text>
                        </g>
                      );
                    })}
                    <line
                      x1={padL}
                      y1={yZero}
                      x2={svgW - padR}
                      y2={yZero}
                      stroke={isDark ? "#eef3fc" : "#141e38"}
                      strokeWidth="1.4"
                    />
                    {cfRows.map((r, idx) => {
                      const cx = padL + slotW * idx + slotW / 2;
                      const b = inclVat ? r.ban + r.vatBan : r.ban;
                      const m = inclVat ? r.mua + r.vatMua : r.mua;
                      const d = b - m;
                      const yBan = Math.min(yOf(b), yZero);
                      const hBan = Math.max(2, Math.abs(yZero - yOf(b)));
                      const yMua = Math.min(yOf(m), yZero);
                      const hMua = Math.max(2, Math.abs(yZero - yOf(m)));
                      const yDif = Math.min(yOf(d), yZero);
                      const hDif = Math.max(2, Math.abs(yZero - yOf(d)));
                      const dLabelY = d >= 0 ? yOf(d) - 6 : yOf(d) + 13;

                      return (
                        <g key={r.key}>
                          <rect x={cx - barW * 1.6} y={yBan} width={barW} height={hBan} rx="3" fill="#139b48">
                            <title>{`${r.label} Bán ra: ${formatVnd(b)} VNĐ`}</title>
                          </rect>
                          <rect x={cx - barW * 0.5} y={yMua} width={barW} height={hMua} rx="3" fill="#e52528">
                            <title>{`${r.label} Mua vào: ${formatVnd(m)} VNĐ`}</title>
                          </rect>
                          <rect
                            x={cx + barW * 0.6}
                            y={yDif}
                            width={barW}
                            height={hDif}
                            rx="3"
                            fill={d >= 0 ? "#0088d1" : "#f59e0b"}
                          >
                            <title>{`${r.label} Chênh lệch: ${formatVnd(d)} VNĐ`}</title>
                          </rect>
                          <text
                            x={cx + barW * 1.1}
                            y={dLabelY}
                            textAnchor="middle"
                            fontSize="10.5"
                            fontWeight="700"
                            fill={d >= 0 ? "#139b48" : "#e52528"}
                          >
                            {d >= 0 ? "+" : ""}
                            {Math.round(d / 1e6)}tr
                          </text>
                          <text
                            x={cx}
                            y={svgH - 18}
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight="700"
                            fill={isDark ? "#eef3fc" : "#141e38"}
                          >
                            {r.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                )}
              </div>

              <div className={`mt-3 overflow-auto rounded-xl border ${rowBorderCls}`}>
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className={thCls}>
                      <th className="p-2.5 font-bold">Kỳ thuế</th>
                      <th className="p-2.5 font-bold">Loại TK</th>
                      <th className="p-2.5 text-right font-bold">Bán ra [34]</th>
                      <th className="p-2.5 text-right font-bold">Mua vào [23]</th>
                      <th className="p-2.5 text-right font-bold">Chênh lệch</th>
                      <th className="p-2.5 text-right font-bold">VAT Bán [35]</th>
                      <th className="p-2.5 text-right font-bold">VAT Mua [24]</th>
                      <th className="p-2.5 text-right font-bold">Nộp [40] / Còn KT [43]</th>
                      <th className="p-2.5 font-bold">Tờ khai XML</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cfRows.map((r) => {
                      const b = inclVat ? r.ban + r.vatBan : r.ban;
                      const m = inclVat ? r.mua + r.vatMua : r.mua;
                      const d = b - m;
                      return (
                        <tr key={r.key} className={`border-b ${rowBorderCls}`}>
                          <td className="p-2.5 font-extrabold">{r.label}</td>
                          <td className="p-2.5">
                            <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${getTypeBadgeStyle("XML", isDark)}`}>
                              {r.loai} L{r.soLan}
                            </span>
                          </td>
                          <td className="p-2.5 text-right font-bold text-[#139b48] tabular-nums">{formatVnd(b)}</td>
                          <td className="p-2.5 text-right font-bold text-[#e52528] tabular-nums">{formatVnd(m)}</td>
                          <td
                            className="p-2.5 text-right font-extrabold tabular-nums"
                            style={{ color: d >= 0 ? "#139b48" : "#e52528" }}
                          >
                            {d >= 0 ? "+" : ""}
                            {formatVnd(d)}
                          </td>
                          <td className="p-2.5 text-right tabular-nums">{formatVnd(r.vatBan)}</td>
                          <td className="p-2.5 text-right tabular-nums">{formatVnd(r.vatMua)}</td>
                          <td className="p-2.5 text-right whitespace-nowrap">
                            {r.phaiNop > 0 ? (
                              <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                                Nộp: {formatVnd(r.phaiNop)}
                              </span>
                            ) : (
                              <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                                Còn KT: {formatVnd(r.conKt)}
                              </span>
                            )}
                          </td>
                          <td className="p-2.5">
                            <FileActions
                              fileName={r.fileName}
                              relPath={r.relPath}
                              isDark={isDark}
                              copiedKey={copiedKey}
                              onCopy={handleCopyPath}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3B: Tax Law & VBPL */}
            <div className={`rounded-xl border p-4 ${cardCls}`}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className={`inline-flex items-center gap-2 text-base font-extrabold ${brandTitleCls}`}>
                  <Scale className="h-4 w-4" />
                  Tra cứu Quy định Thuế, Xử phạt Thuế &amp; Thư viện 1. VBPL
                </h2>
                <span className={`text-xs ${mutedCls}`}>
                  Đã đồng bộ {data.vbpl.length} văn bản pháp luật từ 1. VBPL
                </span>
              </div>

              <div className="mb-3 flex flex-wrap gap-1.5">
                {(
                  [
                    { key: "all", label: "Tất cả quy định & xử phạt" },
                    { key: "penalty", label: "Xử phạt vi phạm Thuế & Hóa đơn" },
                    { key: "vat", label: "Thuế GTGT & Hóa đơn" },
                    { key: "cit", label: "Thuế TNDN & Chi phí" },
                    { key: "filing", label: "Đăng ký, Kê khai & Nộp thuế" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setActiveLawCat(t.key)}
                    className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                      activeLawCat === t.key
                        ? "border-[#1e2b7a] bg-[#1e2b7a] text-white"
                        : `${rowBorderCls} ${subSurfaceCls} hover:border-[#1e2b7a]`
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <input
                type="search"
                value={qLaw}
                onChange={(e) => setQLaw(e.target.value)}
                placeholder="Tra cứu nhanh mức phạt, quy định hoặc tên văn bản trong 1. VBPL (VD: cham nop, 125/2020, hoa don, tron thue...)"
                className={`mb-3.5 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${inputCls}`}
              />

              <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {filteredRules.map((r) => {
                  const matchDoc = data.vbpl.find((v) =>
                    v.n.toLowerCase().includes(r.matchFile.toLowerCase()),
                  );
                  const borderLeft =
                    r.cls === "penalty"
                      ? "border-l-[#e52528]"
                      : r.cls === "vat"
                        ? "border-l-[#0088d1]"
                        : r.cls === "cit"
                          ? "border-l-[#139b48]"
                          : "border-l-[#1e2b7a]";

                  return (
                    <div
                      key={r.title}
                      className={`flex flex-col justify-between gap-2 rounded-xl border border-l-4 p-3.5 ${subSurfaceCls} ${borderLeft}`}
                    >
                      <div className="space-y-1.5">
                        <h3 className="text-sm font-extrabold">{r.title}</h3>
                        <div className="text-xs font-extrabold text-[#e52528]">{r.fine}</div>
                        <p className={`text-xs leading-relaxed ${mutedCls}`}>{r.desc}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${getTypeBadgeStyle("", isDark)}`}>
                          {r.basis}
                        </span>
                        {matchDoc && (
                          <FileActions
                            fileName={matchDoc.n}
                            relPath={matchDoc.r}
                            isDark={isDark}
                            copiedKey={copiedKey}
                            onCopy={handleCopyPath}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <h3 className={`mb-2 text-sm font-extrabold ${brandTitleCls}`}>
                Danh mục Văn bản Pháp luật trong thư mục <code>3. Quan ly\P.TC-KT\1. VBPL</code>
              </h3>
              <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
                <select
                  value={fVbplCat}
                  onChange={(e) => setFVbplCat(e.target.value)}
                  className={`rounded-lg border px-3 py-1.5 text-sm ${inputCls}`}
                >
                  <option value="">Tất cả nhóm trong 1. VBPL ({data.vbpl.length})</option>
                  {vbplCats.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <span className={`text-xs ${mutedCls}`}>
                  Hiển thị {filteredVbpl.length} / {data.vbpl.length} văn bản pháp luật.
                </span>
              </div>
              <div className={`max-h-[360px] overflow-auto rounded-xl border ${rowBorderCls}`}>
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className={thCls}>
                      <th className="sticky top-0 p-2.5 font-bold">Nhóm VBPL</th>
                      <th className="sticky top-0 p-2.5 font-bold">Tên văn bản pháp luật</th>
                      <th className="sticky top-0 p-2.5 font-bold">Thư mục</th>
                      <th className="sticky top-0 p-2.5 text-right font-bold">MB</th>
                      <th className="sticky top-0 p-2.5 font-bold">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVbpl.map((v) => (
                      <tr key={v.r} className={`border-b ${rowBorderCls}`}>
                        <td className="p-2.5">
                          <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${getTypeBadgeStyle("", isDark)}`}>
                            {v.c}
                          </span>
                        </td>
                        <td className="p-2.5 font-bold">{v.n}</td>
                        <td className={`p-2.5 text-xs ${mutedCls}`}>{v.f}</td>
                        <td className="p-2.5 text-right tabular-nums">{v.mb.toFixed(2)}</td>
                        <td className="p-2.5">
                          <FileActions
                            fileName={v.n}
                            relPath={v.r}
                            isDark={isDark}
                            copiedKey={copiedKey}
                            onCopy={handleCopyPath}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3C: Invoice List */}
            <div className={`rounded-xl border p-4 ${cardCls}`}>
              <h2 className={`mb-3 text-base font-extrabold ${brandTitleCls}`}>
                Danh sách Hóa đơn Mua vào / Bán ra (kiểm tra tự động chuẩn YYMMDD_)
              </h2>
              <div className="mb-2.5 flex flex-wrap gap-2.5">
                <input
                  type="search"
                  value={qInv}
                  onChange={(e) => setQInv(e.target.value)}
                  placeholder="Tìm nhanh hóa đơn (VD: nitatech, greentech, sunvital, 2612...)"
                  className={`min-w-[240px] flex-1 rounded-lg border px-3 py-2 text-sm focus:outline-none ${inputCls}`}
                />
                <select
                  value={fInvKind}
                  onChange={(e) => setFInvKind(e.target.value)}
                  className={`rounded-lg border px-3 py-2 text-sm ${inputCls}`}
                >
                  <option value="">Tất cả Mua &amp; Bán</option>
                  <option value="HĐ Bán ra">HĐ Bán ra</option>
                  <option value="HĐ Mua vào">HĐ Mua vào</option>
                </select>
                <select
                  value={fInvStatus}
                  onChange={(e) => setFInvStatus(e.target.value)}
                  className={`rounded-lg border px-3 py-2 text-sm ${inputCls}`}
                >
                  <option value="">Tất cả trạng thái</option>
                  <option value="warn">Chỉ hiện cảnh báo tên</option>
                  <option value="ok">Chỉ hiện đạt chuẩn</option>
                </select>
              </div>
              <div className={`mb-2 text-xs ${mutedCls}`}>Tổng {filteredInvoices.length} hóa đơn phù hợp.</div>
              <div className={`max-h-[480px] overflow-auto rounded-xl border ${rowBorderCls}`}>
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className={thCls}>
                      <th className="sticky top-0 p-2.5 font-bold">Loại</th>
                      <th className="sticky top-0 p-2.5 font-bold">Tên tệp hóa đơn</th>
                      <th className="sticky top-0 p-2.5 font-bold">Thư mục</th>
                      <th className="sticky top-0 p-2.5 text-right font-bold">MB</th>
                      <th className="sticky top-0 p-2.5 font-bold">Cập nhật</th>
                      <th className="sticky top-0 p-2.5 font-bold">Chuẩn YYMMDD</th>
                      <th className="sticky top-0 p-2.5 font-bold">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInvoices.map((x) => {
                      const ok = x.s === "Chuẩn";
                      return (
                        <tr key={x.r} className={`border-b ${rowBorderCls}`}>
                          <td className="p-2.5">
                            <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${getTypeBadgeStyle("", isDark)}`}>
                              {x.k}
                            </span>
                          </td>
                          <td className="p-2.5 font-bold">{x.n}</td>
                          <td className={`p-2.5 text-xs ${mutedCls}`}>{x.f}</td>
                          <td className="p-2.5 text-right tabular-nums">{x.mb.toFixed(2)}</td>
                          <td className="p-2.5 whitespace-nowrap">{x.d}</td>
                          <td className="p-2.5">
                            <span
                              className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                ok ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {x.s}
                            </span>
                          </td>
                          <td className="p-2.5">
                            <FileActions
                              fileName={x.n}
                              relPath={x.r}
                              isDark={isDark}
                              copiedKey={copiedKey}
                              onCopy={handleCopyPath}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SEARCH */}
        {activeTab === "search" && (
          <div className={`rounded-xl border p-4 ${cardCls}`}>
            <div className="mb-3 flex flex-wrap gap-2">
              <input
                type="search"
                value={qSearch}
                onChange={(e) => {
                  setQSearch(e.target.value);
                  setSearchLimit(120);
                }}
                placeholder="Tìm tên tệp hoặc đường dẫn (hỗ trợ gõ không dấu)..."
                className={`min-w-[240px] flex-1 rounded-lg border px-3 py-2 text-sm focus:outline-none ${inputCls}`}
              />
              <select
                value={fBlock}
                onChange={(e) => {
                  setFBlock(e.target.value);
                  setSearchLimit(120);
                }}
                className={`rounded-lg border px-3 py-2 text-sm ${inputCls}`}
              >
                <option value="">Tất cả Khối</option>
                {data.blocks.map((b) => (
                  <option key={b.name} value={b.name}>
                    {b.name} ({b.files})
                  </option>
                ))}
              </select>
              <select
                value={fDept}
                onChange={(e) => {
                  setFDept(e.target.value);
                  setSearchLimit(120);
                }}
                className={`rounded-lg border px-3 py-2 text-sm ${inputCls}`}
              >
                <option value="">Tất cả Phòng/Nhóm</option>
                {deptList.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select
                value={fType}
                onChange={(e) => {
                  setFType(e.target.value);
                  setSearchLimit(120);
                }}
                className={`rounded-lg border px-3 py-2 text-sm ${inputCls}`}
              >
                <option value="">Tất cả loại tệp</option>
                <option value="PDF">PDF</option>
                <option value="Excel">Excel</option>
                <option value="Word">Word</option>
                <option value="PowerPoint">PowerPoint</option>
                <option value="HTML">HTML / Web</option>
                <option value="XML">XML Thuế</option>
                <option value="Media">Hình ảnh / Video</option>
                <option value="Khác">Khác</option>
              </select>
              <select
                value={fSort}
                onChange={(e) => {
                  setFSort(e.target.value as "date" | "size" | "name");
                  setSearchLimit(120);
                }}
                className={`rounded-lg border px-3 py-2 text-sm ${inputCls}`}
              >
                <option value="date">Mới nhất</option>
                <option value="size">Nặng nhất</option>
                <option value="name">Tên A → Z</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  setQSearch("");
                  setFBlock("");
                  setFDept("");
                  setFType("");
                  setFSort("date");
                  setSearchLimit(120);
                }}
                className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-bold ${rowBorderCls} ${subSurfaceCls}`}
              >
                Đặt lại
              </button>
            </div>

            <div className={`mb-2 text-xs ${mutedCls}`}>
              Tìm thấy {filteredSearch.length.toLocaleString("vi-VN")} tài liệu phù hợp (đang hiển thị{" "}
              {Math.min(searchLimit, filteredSearch.length)}).
            </div>

            <div className={`max-h-[540px] overflow-auto rounded-xl border ${rowBorderCls}`}>
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className={thCls}>
                    <th className="sticky top-0 p-2.5 font-bold">Tên tệp</th>
                    <th className="sticky top-0 p-2.5 font-bold">Loại</th>
                    <th className="sticky top-0 p-2.5 font-bold">Thư mục lưu</th>
                    <th className="sticky top-0 p-2.5 text-right font-bold">MB</th>
                    <th className="sticky top-0 p-2.5 font-bold">Cập nhật</th>
                    <th className="sticky top-0 p-2.5 font-bold">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSearch.slice(0, searchLimit).map((f) => (
                    <tr key={f.r} className={`border-b ${rowBorderCls}`}>
                      <td className="p-2.5 font-bold">{f.n}</td>
                      <td className="p-2.5">
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${getTypeBadgeStyle(f.g, isDark)}`}>
                          {f.g}
                        </span>
                      </td>
                      <td className={`p-2.5 text-xs ${mutedCls}`}>{f.f}</td>
                      <td className="p-2.5 text-right tabular-nums">{f.mb.toFixed(2)}</td>
                      <td className="p-2.5 whitespace-nowrap">{f.d}</td>
                      <td className="p-2.5">
                        <FileActions
                          fileName={f.n}
                          relPath={f.r}
                          isDark={isDark}
                          copiedKey={copiedKey}
                          onCopy={handleCopyPath}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredSearch.length > searchLimit && (
              <div className="mt-3 text-center">
                <button
                  type="button"
                  onClick={() => setSearchLimit((n) => n + 150)}
                  className={`cursor-pointer rounded-lg border px-4 py-2 text-xs font-bold ${rowBorderCls} ${subSurfaceCls}`}
                >
                  Xem thêm kết quả
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: CONTRACTS, QUOTES & TV TDC */}
        {activeTab === "contracts" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className={`rounded-xl border p-4 ${cardCls}`}>
                <h2 className={`mb-3 text-base font-extrabold ${brandTitleCls}`}>Sổ theo dõi Hợp đồng (2. Hop dong)</h2>
                <div className={`max-h-[480px] overflow-auto rounded-xl border ${rowBorderCls}`}>
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className={thCls}>
                        <th className="sticky top-0 p-2.5 font-bold">Nhóm HĐ</th>
                        <th className="sticky top-0 p-2.5 font-bold">Dự án / Giai đoạn</th>
                        <th className="sticky top-0 p-2.5 text-right font-bold">Tệp</th>
                        <th className="sticky top-0 p-2.5 text-right font-bold">MB</th>
                        <th className="sticky top-0 p-2.5 font-bold">Mới nhất</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.contracts.map((r) => (
                        <tr
                          key={`${r.g}-${r.s}`}
                          onClick={() => jumpToFilter("2. Hop dong", r.g, r.s === "(Hồ sơ chung)" ? "" : r.s)}
                          className={`cursor-pointer border-b transition ${rowBorderCls} ${
                            isDark ? "hover:bg-[#192b52]" : "hover:bg-[#eaf3ff]"
                          }`}
                        >
                          <td className="p-2.5 font-bold">{r.g}</td>
                          <td className="p-2.5">{r.s}</td>
                          <td className="p-2.5 text-right tabular-nums">{r.files}</td>
                          <td className="p-2.5 text-right tabular-nums">{r.mb.toFixed(1)}</td>
                          <td className="p-2.5 whitespace-nowrap">{r.latest}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className={`rounded-xl border p-4 ${cardCls}`}>
                <h2 className={`mb-3 text-base font-extrabold ${brandTitleCls}`}>Sổ theo dõi Chào giá (1. Chao gia)</h2>
                <div className={`max-h-[480px] overflow-auto rounded-xl border ${rowBorderCls}`}>
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className={thCls}>
                        <th className="sticky top-0 p-2.5 font-bold">Mảng</th>
                        <th className="sticky top-0 p-2.5 font-bold">Khách hàng / Hạng mục</th>
                        <th className="sticky top-0 p-2.5 text-right font-bold">Tệp</th>
                        <th className="sticky top-0 p-2.5 text-right font-bold">MB</th>
                        <th className="sticky top-0 p-2.5 font-bold">Mới nhất</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.quotes.map((r) => (
                        <tr
                          key={`${r.g}-${r.s}`}
                          onClick={() => jumpToFilter("1. Chao gia", r.g, r.s === "(Hồ sơ chung)" ? "" : r.s)}
                          className={`cursor-pointer border-b transition ${rowBorderCls} ${
                            isDark ? "hover:bg-[#192b52]" : "hover:bg-[#eaf3ff]"
                          }`}
                        >
                          <td className="p-2.5 font-bold">{r.g}</td>
                          <td className="p-2.5">{r.s}</td>
                          <td className="p-2.5 text-right tabular-nums">{r.files}</td>
                          <td className="p-2.5 text-right tabular-nums">{r.mb.toFixed(1)}</td>
                          <td className="p-2.5 whitespace-nowrap">{r.latest}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className={`rounded-xl border p-4 ${cardCls}`}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className={`text-base font-extrabold ${brandTitleCls}`}>Khối Thư viện &amp; Tư vấn TV TDC</h2>
                <span className={`text-xs ${mutedCls}`}>
                  {tvTotalFiles.toLocaleString("vi-VN")} tệp trong {data.tvTdc.length} nhánh dự án (nhấn để lọc tài liệu)
                </span>
              </div>
              <div className={`max-h-[420px] overflow-auto rounded-xl border ${rowBorderCls}`}>
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className={thCls}>
                      <th className="sticky top-0 p-2.5 font-bold">Nhánh TV TDC</th>
                      <th className="sticky top-0 p-2.5 font-bold">Dự án / Hạng mục</th>
                      <th className="sticky top-0 p-2.5 text-right font-bold">Tệp</th>
                      <th className="sticky top-0 p-2.5 text-right font-bold">MB</th>
                      <th className="sticky top-0 p-2.5 font-bold">Mới nhất</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.tvTdc.map((r) => (
                      <tr
                        key={`${r.g}-${r.s}`}
                        onClick={() => jumpToFilter("TV TDC", r.g, r.s === "(Hồ sơ chung)" ? "" : r.s)}
                        className={`cursor-pointer border-b transition ${rowBorderCls} ${
                          isDark ? "hover:bg-[#192b52]" : "hover:bg-[#eaf3ff]"
                        }`}
                      >
                        <td className="p-2.5 font-bold">{r.g}</td>
                        <td className="p-2.5">{r.s}</td>
                        <td className="p-2.5 text-right tabular-nums">{r.files}</td>
                        <td className="p-2.5 text-right tabular-nums">{r.mb.toFixed(1)}</td>
                        <td className="p-2.5 whitespace-nowrap">{r.latest}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: TREE */}
        {activeTab === "tree" && (
          <div className={`rounded-xl border p-4 ${cardCls}`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className={`text-base font-extrabold ${brandTitleCls}`}>Cây thư mục đầy đủ Công ty KHOATOM</h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTreeExpandSignal((s) => ({ mode: "all", version: s.version + 1 }))
                  }
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold ${rowBorderCls} ${subSurfaceCls}`}
                >
                  Mở rộng tất cả
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTreeExpandSignal((s) => ({ mode: "none", version: s.version + 1 }))
                  }
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold ${rowBorderCls} ${subSurfaceCls}`}
                >
                  Thu gọn
                </button>
              </div>
            </div>
            <div className="space-y-1">
              {dirRoots.map((node) => (
                <DirTreeBranch
                  key={`${node.p}-${treeExpandSignal.version}`}
                  node={node}
                  expandMode={treeExpandSignal.mode}
                  isDark={isDark}
                  rowBorderCls={rowBorderCls}
                  mutedCls={mutedCls}
                  onFilter={(p) => jumpToFilter("", "", p)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DirTreeBranch({
  node,
  expandMode,
  isDark,
  rowBorderCls,
  mutedCls,
  onFilter,
}: {
  node: TreeNode;
  expandMode: "default" | "all" | "none";
  isDark: boolean;
  rowBorderCls: string;
  mutedCls: string;
  onFilter: (pathQuery: string) => void;
}) {
  const defaultOpen =
    expandMode === "all" ? true : expandMode === "none" ? false : node.depth <= 2;

  if (node.children.length === 0) {
    return (
      <div
        className={`ml-6 flex flex-wrap items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm ${
          isDark ? "hover:bg-[#1b294a]" : "hover:bg-[#edf2f9]"
        }`}
      >
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Folder className="h-3.5 w-3.5 text-amber-500" />
          {node.n}
        </span>
        <span className={`inline-flex items-center gap-2 text-xs ${mutedCls}`}>
          <span className={`rounded-full px-2 py-0.5 font-bold ${getTypeBadgeStyle("", isDark)}`}>
            {node.tf} tệp
          </span>
          <span>{node.mb} MB</span>
          <button
            type="button"
            onClick={() => onFilter(node.p)}
            className={`cursor-pointer rounded-md border px-2 py-0.5 text-[11px] font-bold ${rowBorderCls}`}
          >
            Xem tệp
          </button>
        </span>
      </div>
    );
  }

  return (
    <details
      open={defaultOpen}
      className={node.depth > 1 ? `ml-4 border-l border-dashed pl-2.5 ${rowBorderCls}` : ""}
    >
      <summary
        className={`flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm ${
          isDark ? "hover:bg-[#1b294a]" : "hover:bg-[#edf2f9]"
        }`}
      >
        <span className="inline-flex items-center gap-1.5 font-bold">
          <FolderOpen className="h-4 w-4 text-khoatom-blue" />
          {node.n}
        </span>
        <span className={`inline-flex items-center gap-2 text-xs ${mutedCls}`}>
          <span className={`rounded-full px-2 py-0.5 font-bold ${getTypeBadgeStyle("", isDark)}`}>
            {node.tf} tệp
          </span>
          <span>{node.mb} MB</span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onFilter(node.p);
            }}
            className={`cursor-pointer rounded-md border px-2 py-0.5 text-[11px] font-bold ${rowBorderCls}`}
          >
            Lọc
          </button>
        </span>
      </summary>
      <div className="mt-0.5 space-y-0.5">
        {node.children.map((child) => (
          <DirTreeBranch
            key={child.p}
            node={child}
            expandMode={expandMode}
            isDark={isDark}
            rowBorderCls={rowBorderCls}
            mutedCls={mutedCls}
            onFilter={onFilter}
          />
        ))}
      </div>
    </details>
  );
}
