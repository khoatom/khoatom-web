export interface DashboardMeta {
  mode: string;
  company: string;
  hotline: string;
  updated: string;
  userEmail: string;
  logo: string;
  totalFiles: number;
  totalDirs: number;
  totalGB: number;
  totalMB: number;
  recent7: number;
  recent30: number;
  invTotal: number;
  invWarn: number;
  vbplTotal: number;
}

export interface DashboardBlockStat {
  name: string;
  files: number;
  mb: number;
  latest: string;
}

export interface DashboardTrackerRow {
  g: string;
  s: string;
  files: number;
  mb: number;
  latest: string;
}

export interface DashboardSopRow {
  c: string;
  n: string;
  g: string;
  r: string;
  mb: number;
  d: string;
}

export interface DashboardTemplateRow {
  n: string;
  g: string;
  r: string;
  mb: number;
  d: string;
}

export interface DashboardCashflowRow {
  key: string;
  label: string;
  year: number;
  quarter: number;
  loai: string;
  soLan: number;
  mua: number;
  vatMua: number;
  ban: number;
  vatBan: number;
  diff: number;
  diffVat: number;
  phaiNop: number;
  conKt: number;
  fileName: string;
  relPath: string;
}

export interface DashboardInvoiceRow {
  k: string;
  n: string;
  f: string;
  r: string;
  mb: number;
  d: string;
  s: string;
}

export interface DashboardVbplRow {
  c: string;
  n: string;
  e: string;
  f: string;
  r: string;
  mb: number;
  d: string;
}

export interface DashboardDirRow {
  p: string;
  n: string;
  depth: number;
  df: number;
  tf: number;
  mb: number;
  latest: string;
}

export interface DashboardFileRow {
  n: string;
  e: string;
  g: string;
  b: string;
  u: string;
  f: string;
  r: string;
  mb: number;
  d: string;
}

export interface KhoatomDashboardData {
  meta: DashboardMeta;
  blocks: DashboardBlockStat[];
  depts: DashboardBlockStat[];
  contracts: DashboardTrackerRow[];
  quotes: DashboardTrackerRow[];
  tvTdc: DashboardTrackerRow[];
  sops: DashboardSopRow[];
  templates: DashboardTemplateRow[];
  cashflow: DashboardCashflowRow[];
  invoices: DashboardInvoiceRow[];
  vbpl: DashboardVbplRow[];
  dirs: DashboardDirRow[];
  files: DashboardFileRow[];
}

export interface TaxRuleItem {
  cat: "penalty" | "vat" | "cit" | "filing";
  cls: string;
  title: string;
  fine: string;
  desc: string;
  basis: string;
  matchFile: string;
}

export const TAX_RULES: TaxRuleItem[] = [
  {
    cat: "penalty",
    cls: "penalty",
    title: "Chậm nộp hồ sơ khai thuế (GTGT, TNDN, TNCN)",
    fine: "Cảnh cáo (1–5 ngày có tình tiết giảm nhẹ) → 2 – 25 triệu đồng (tổ chức)",
    desc: "Quá 1–30 ngày: 2–5 trđ; quá 31–60 ngày: 5–8 trđ; quá 61–90 ngày (hoặc quá 90 ngày không phát sinh thuế): 8–15 trđ; quá >90 ngày có phát sinh số thuế phải nộp (đã nộp đủ trước thanh tra): 15–25 trđ.",
    basis: "Điều 13 NĐ 125/2020/NĐ-CP & NĐ 102/2021/NĐ-CP",
    matchFile: "125_2020_ND-CP",
  },
  {
    cat: "penalty",
    cls: "penalty",
    title: "Tiền chậm nộp tiền thuế (Lãi phạt chậm nộp)",
    fine: "0,03% / ngày tính trên số tiền thuế chậm nộp",
    desc: "Tính liên tục từ ngày tiếp theo ngày hết hạn nộp thuế đến ngày liền kề trước ngày nộp đủ vào NSNN (bao gồm cả ngày lễ, thứ Bảy, Chủ nhật).",
    basis: "Điều 59 Luật Quản lý thuế 38/2019/QH14 & TT 80/2021/TT-BTC",
    matchFile: "38_2019_QH14",
  },
  {
    cat: "penalty",
    cls: "penalty",
    title: "Khai sai dẫn đến thiếu thuế phải nộp hoặc tăng thuế được hoàn",
    fine: "Phạt 20% số tiền thuế khai thiếu + nộp đủ thuế + tiền chậm nộp",
    desc: "Áp dụng khi đã phản ánh đầy đủ nghiệp vụ trên sổ sách, hóa đơn hợp pháp nhưng hạch toán/áp dụng sai dẫn tới thiếu thuế GTGT, TNDN, TNCN.",
    basis: "Điều 16 NĐ 125/2020/NĐ-CP",
    matchFile: "125_2020_ND-CP",
  },
  {
    cat: "penalty",
    cls: "penalty",
    title: "Hành vi trốn thuế (không xuất hóa đơn, dùng hóa đơn không hợp pháp)",
    fine: "Phạt từ 1 đến 3 lần số tiền thuế trốn",
    desc: "Không lập hóa đơn khi bán hàng/dịch vụ, lập hóa đơn sai giá trị thực tế, sử dụng hóa đơn không hợp pháp để giảm thuế phải nộp hoặc tăng thuế được khấu trừ.",
    basis: "Điều 17 NĐ 125/2020/NĐ-CP",
    matchFile: "125_2020_ND-CP",
  },
  {
    cat: "penalty",
    cls: "penalty",
    title: "Vi phạm quy định lập & thời điểm xuất Hóa đơn điện tử",
    fine: "4 – 8 triệu đồng (lập sai thời điểm) | 10 – 20 triệu đồng (không lập HĐ)",
    desc: "Lập hóa đơn không đúng thời điểm nhưng không chậm nghĩa vụ thuế: 3–5 trđ; lập sai thời điểm khác: 4–8 trđ; không lập hóa đơn khi bán hàng hóa/dịch vụ: 10–20 trđ.",
    basis: "Điều 24 NĐ 125/2020/NĐ-CP & NĐ 102/2021/NĐ-CP",
    matchFile: "102_2021_ND-CP",
  },
  {
    cat: "filing",
    cls: "",
    title: "Thời hạn nộp tờ khai thuế theo Quý & Quyết toán Năm",
    fine: "Hạn Quý: Ngày cuối cùng tháng đầu quý sau | Quyết toán năm: 31/03 năm sau",
    desc: "KHOATOM đang kê khai thuế GTGT & TNCN theo Quý (mẫu 01/GTGT & 05/KK-TNCN): Q1 hạn 30/04, Q2 hạn 31/07, Q3 hạn 31/10, Q4 hạn 31/01 năm sau. BCTC & QTT TNDN/TNCN năm hạn 31/03.",
    basis: "Điều 44 Luật 38/2019/QH14 & Điều 8–9 NĐ 126/2020/NĐ-CP",
    matchFile: "126_2020_ND-CP",
  },
  {
    cat: "vat",
    cls: "vat",
    title: "Điều kiện khấu trừ Thuế GTGT đầu vào (HĐ Mua vào)",
    fine: "Bắt buộc: Hóa đơn GTGT hợp pháp + Chứng từ thanh toán không dùng tiền mặt",
    desc: "Mọi hóa đơn mua vào cần kiểm tra MST, tình trạng hoạt động nhà cung cấp, chứng từ chuyển khoản ngân hàng (đối với giao dịch theo ngưỡng quy định) và lưu đủ XML + PDF.",
    basis: "TT 219/2013/TT-BTC, TT 26/2015/TT-BTC & TH GTGT.docx",
    matchFile: "TH GTGT.docx",
  },
  {
    cat: "cit",
    cls: "cit",
    title: "Điều kiện chi phí được trừ khi tính Thuế TNDN",
    fine: "Thực tế phát sinh liên quan SXKD + Đủ HĐ chứng từ hợp pháp + Thanh toán đúng quy định",
    desc: "Các khoản chi dịch vụ, mua vật tư, nhân công, vận tải của KHOATOM cần đầy đủ Hợp đồng, BBNT, Hóa đơn hợp lệ và chứng từ thanh toán ngân hàng để tránh bị loại khi quyết toán thuế.",
    basis: "TT 78/2014/TT-BTC, TT 96/2015/TT-BTC & TH TNDN.docx",
    matchFile: "TH TNDN.docx",
  },
  {
    cat: "filing",
    cls: "",
    title: "Đăng ký thuế, thay đổi thông tin ĐKDN & Lệ phí môn bài",
    fine: "Thông báo thay đổi trong 10 ngày làm việc | Lệ phí môn bài hạn 30/01 hàng năm",
    desc: "Bậc môn bài: Vốn ĐL ≤ 10 tỷ = 2 triệu/năm; > 10 tỷ = 3 triệu/năm. Miễn năm đầu thành lập. Chậm thông báo thay đổi thông tin ĐKT bị phạt từ 500k – 7 triệu đồng.",
    basis: "NĐ 139/2016/NĐ-CP, TT 105/2020/TT-BTC & TH DK-KK Thue.docx",
    matchFile: "105_2020_TT-BTC",
  },
];

export function normalizeSearchText(s: string | null | undefined): string {
  return (s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

export function formatVnd(n: number | null | undefined): string {
  return Math.round(n || 0).toLocaleString("vi-VN");
}

export function formatTrieu(n: number | null | undefined): string {
  return (
    ((n || 0) / 1e6).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " tr"
  );
}

export function buildDriveSearchUrl(fileNameOrQuery: string): string {
  return `https://drive.google.com/drive/search?q=${encodeURIComponent(fileNameOrQuery)}`;
}
