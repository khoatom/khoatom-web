"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FileText,
  Landmark,
  MessageCircle,
  Phone,
  Printer,
  Scale,
  Search,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import {
  LEGAL_DOCUMENTS,
  REGISTRATION_FORM_TEMPLATES,
  VNEID_REGISTRATION_STEPS,
  type FormTemplateKey,
  type LegalDocCategory,
  type RegistrationFormTemplate,
} from "@/lib/solar-registration-data";
import { KHOATOM_SUPPORT_ADVISORS } from "@/lib/support-contacts";

function openPrintableForm(template: RegistrationFormTemplate, includeDraft: boolean) {
  if (typeof window === "undefined") return;
  const win = window.open("", "_blank", "width=900,height=1050");
  if (!win) return;

  const recipientsHtml = template.recipients
    .map((r) => `<li>${r}</li>`)
    .join("");
  const rowsHtml = template.rows
    .map(
      (row) => `
      <tr>
        <td style="width:32%;font-weight:700;vertical-align:top;padding:8px 10px;border:1px solid #cbd5e1;background:#f8fafc;">${row.field}</td>
        <td style="padding:8px 10px;border:1px solid #cbd5e1;vertical-align:top;">
          <div style="font-size:13px;color:#0f172a;">${includeDraft ? row.draftExample : row.blankFormat}</div>
          ${includeDraft ? `<div style="margin-top:4px;font-size:11px;color:#047857;font-style:italic;">Hướng dẫn điền: ${row.guideNote}</div>` : ""}
        </td>
      </tr>`,
    )
    .join("");

  const commitsHtml = template.commitments
    .map((c) => `<li style="margin-bottom:4px;">${c}</li>`)
    .join("");

  win.document.write(`<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <title>${template.code} - ${includeDraft ? "Bản nháp hướng dẫn điền" : "Biểu mẫu trống"} - KHOATOM</title>
  <style>
    body { font-family: "Times New Roman", Times, serif; color: #0f172a; margin: 24px 32px; line-height: 1.45; }
    .hdr { text-align: center; margin-bottom: 16px; }
    .hdr h2 { font-size: 14px; margin: 0; text-transform: uppercase; letter-spacing: 0.4px; }
    .hdr p { font-size: 13px; margin: 2px 0 0; font-weight: 700; }
    .line { width: 160px; height: 1px; background: #0f172a; margin: 6px auto 14px; }
    .title { text-align: center; font-size: 15px; font-weight: 700; margin: 10px 0 4px; text-transform: uppercase; }
    .sub { text-align: center; font-size: 12px; color: #475569; margin: 0 0 14px; font-style: italic; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
    .sign { display: flex; justify-content: space-between; margin-top: 28px; text-align: center; font-size: 13px; }
    .ft { margin-top: 32px; padding-top: 8px; border-top: 1px dashed #cbd5e1; font-family: Arial, sans-serif; font-size: 11px; color: #475569; text-align: center; }
    @media print { .no-print { display: none; } body { margin: 12mm; } }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom:14px;text-align:right;font-family:Arial,sans-serif;">
    <button onclick="window.print()" style="background:#003da5;color:#fff;border:none;border-radius:8px;padding:8px 16px;font-weight:700;cursor:pointer;">In / Lưu PDF ngay</button>
  </div>
  <div class="hdr">
    <h2>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</h2>
    <p>Độc lập – Tự do – Hạnh phúc</p>
    <div class="line"></div>
  </div>
  <p style="text-align:right;font-size:12px;font-style:italic;margin:0 0 10px;">
    ${template.code} ${includeDraft ? "(BẢN NHÁP HƯỚNG DẪN ĐIỀN THAM KHẢO)" : "(BIỂU MẪU TRỐNG)"}
  </p>
  <div class="title">${template.documentTitle}</div>
  <p class="sub">(${template.legalBasis})</p>
  <div style="font-size:13px;margin-bottom:10px;">
    <strong>Kính gửi:</strong>
    <ul style="margin:4px 0 0 18px;padding:0;">${recipientsHtml}</ul>
  </div>
  <table><tbody>${rowsHtml}</tbody></table>
  <div style="margin-top:14px;font-size:13px;">
    <strong>Cam kết của Chủ đầu tư:</strong>
    <ul style="margin:6px 0 0 18px;padding:0;">${commitsHtml}</ul>
  </div>
  <div class="sign">
    <div style="width:45%;">
      <strong>ĐƠN VỊ TƯ VẤN / THI CÔNG HỖ TRỢ</strong><br/>
      <span style="font-size:11px;font-style:italic;">(Nếu có ủy quyền kỹ thuật)</span><br/><br/><br/>
      <strong>CÔNG TY TNHH TMDV CÔNG NGHIỆP HÓA KHOATOM</strong>
    </div>
    <div style="width:45%;">
      <em>............, ngày ..... tháng ..... năm 2026</em><br/>
      <strong>CHỦ HỘ GIA ĐÌNH / ĐẠI DIỆN TỔ CHỨC</strong><br/>
      <span style="font-size:11px;font-style:italic;">(Ký, ghi rõ họ tên / đóng dấu)</span>
    </div>
  </div>
  <div class="ft">
    Tài liệu hướng dẫn bởi KHOATOM (www.khoatom.io.vn) • Hỗ trợ soạn hồ sơ &amp; nộp VNeID: 0856 264 686 (Khoa) • 0876 679 511 (Trung) • 0333 328 060 (Vương)
  </div>
</body>
</html>`);
  win.document.close();
}

export function SolarRegistrationView() {
  const [activeFormKey, setActiveFormKey] = useState<FormTemplateKey>("mau-01");
  const [showDraftMode, setShowDraftMode] = useState<boolean>(true);

  const selectedForm =
    REGISTRATION_FORM_TEMPLATES.find((f) => f.key === activeFormKey) ?? REGISTRATION_FORM_TEMPLATES[0];

  return (
    <div className="space-y-8">
      {/* PHẦN A: 5 BƯỚC ĐĂNG KÝ THÔNG BÁO QUA VNeID & EVN */}
      <div className="rounded-2xl border border-white/15 bg-white p-5 text-slate-900 shadow-xl sm:p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-1 text-[11px] font-extrabold text-khoatom-blue">
              <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>Thủ tục trực tuyến qua VNeID cấp độ 2 • Mã TTHC 1.115377 • Lệ phí 0 đ</span>
            </span>
            <h3 className="mt-2 text-lg font-black text-slate-900 sm:text-xl">
              Quy trình 5 bước Đăng ký &amp; Thông báo lắp đặt ĐMTMN tại địa phương
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Áp dụng theo <strong>Nghị định 58/2025/NĐ-CP</strong>, <strong>Nghị định 243/2026/NĐ-CP</strong> (nâng
              trần bán điện dư tối đa 50%) và <strong>Nghị định 57/2025/NĐ-CP</strong> (DPPA). Nộp trước tối thiểu{" "}
              <strong>10 ngày làm việc</strong> trước khi thi công.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a
              href="https://dichvucong.gov.vn/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-khoatom-blue px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-khoatom-navy"
            >
              Mở Cổng DVC Quốc gia (VNeID)
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a
              href="https://cskh.cpc.vn/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-extrabold text-emerald-800 transition hover:bg-emerald-600 hover:text-white"
            >
              EVNCPC CSKH (Khánh Hòa)
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {VNEID_REGISTRATION_STEPS.map((st) => (
            <article
              key={st.step}
              className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-blue-300 hover:bg-white hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-khoatom-blue px-2.5 py-0.5 text-[11px] font-black text-white">
                  BƯỚC {st.step}
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                  {st.badge}
                </span>
              </div>
              <h4 className="mt-2.5 text-sm font-black leading-snug text-slate-900">{st.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{st.summary}</p>
              <ul className="mt-2.5 flex-1 space-y-1.5 border-t border-slate-200/80 pt-2.5">
                {st.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-khoatom-green" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 rounded-xl bg-amber-50/90 px-3 py-2 text-[11px] font-semibold text-amber-900">
                💡 {st.tip}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* PHẦN B: BIỂU MẪU CHUẨN & BẢN NHÁP (DRAFT) HƯỚNG DẪN ĐIỀN THÔNG TIN */}
      <div className="rounded-2xl border border-white/15 bg-white p-5 text-slate-900 shadow-xl sm:p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1 text-[11px] font-extrabold text-emerald-700">
              <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>Biểu mẫu thực tế + Bản nháp (Draft) hướng dẫn điền từng dòng</span>
            </span>
            <h3 className="mt-2 text-lg font-black text-slate-900 sm:text-xl">
              Xem Mẫu Thông báo &amp; Bản Draft hướng dẫn khai báo hồ sơ
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Chọn đúng biểu mẫu (Tự sản tự tiêu Hộ gia đình, Doanh nghiệp, hoặc Thương thảo bán điện dư / DPPA), bật{" "}
              <strong>Bản nháp (Draft)</strong> để xem ví dụ điền chuẩn và in/lưu PDF ngay.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setShowDraftMode(true)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 transition ${
                  showDraftMode ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Bản Draft (Có hướng dẫn điền)
              </button>
              <button
                type="button"
                onClick={() => setShowDraftMode(false)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 transition ${
                  !showDraftMode ? "bg-khoatom-blue text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Form mẫu trống
              </button>
            </div>
            <button
              type="button"
              onClick={() => openPrintableForm(selectedForm, showDraftMode)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-khoatom-red px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-red-700"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden />
              In / Lưu PDF {selectedForm.code}
            </button>
          </div>
        </div>

        {/* 3 nút chọn Biểu mẫu */}
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Chọn biểu mẫu thông báo ĐMTMN">
          {REGISTRATION_FORM_TEMPLATES.map((tpl) => {
            const active = tpl.key === activeFormKey;
            return (
              <button
                key={tpl.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFormKey(tpl.key)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                  active
                    ? "bg-khoatom-blue text-white shadow-sm"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-khoatom-blue hover:text-khoatom-blue"
                }`}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden />
                {tpl.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Khung hiển thị biểu mẫu mô phỏng tờ khai chuẩn */}
        <div className="mt-4 overflow-hidden rounded-2xl border-2 border-slate-200 bg-slate-50/40">
          <div className="border-b border-slate-200 bg-white px-5 py-4 text-center">
            <p className="text-[11px] font-extrabold tracking-wide text-slate-700 uppercase">
              CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
            </p>
            <p className="text-xs font-bold text-slate-700">Độc lập – Tự do – Hạnh phúc</p>
            <div className="mx-auto my-2 h-px w-28 bg-slate-400" />
            <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-[11px] font-black text-khoatom-blue">
              {selectedForm.code} • {showDraftMode ? "BẢN DRAFT ĐIỀN MẪU KÈM HƯỚNG DẪN" : "BIỂU MẪU TRỐNG"}
            </span>
            <h4 className="mt-2 text-sm font-black text-slate-900 sm:text-base">{selectedForm.documentTitle}</h4>
            <p className="mt-0.5 text-[11px] italic text-slate-500">{selectedForm.legalBasis}</p>
            <p className="mt-1.5 text-xs font-semibold text-emerald-800">
              Đối tượng áp dụng: <span className="font-normal text-slate-700">{selectedForm.applicableTo}</span>
            </p>
          </div>

          <div className="border-b border-slate-200 bg-blue-50/40 px-5 py-3 text-xs text-slate-700">
            <p className="font-extrabold text-khoatom-blue">Kính gửi:</p>
            <ul className="mt-1 space-y-0.5 pl-4">
              {selectedForm.recipients.map((rec) => (
                <li key={rec} className="list-disc">
                  {rec}
                </li>
              ))}
            </ul>
          </div>

          <div className="divide-y divide-slate-200 bg-white">
            {selectedForm.rows.map((row) => (
              <div key={row.field} className="grid gap-2 px-4 py-3 sm:grid-cols-12 sm:px-5">
                <div className="text-xs font-extrabold text-slate-800 sm:col-span-4">{row.field}</div>
                <div className="sm:col-span-8">
                  <p
                    className={`rounded-lg px-3 py-2 text-xs leading-relaxed ${
                      showDraftMode
                        ? "border border-emerald-200 bg-emerald-50/60 font-semibold text-slate-900"
                        : "border border-dashed border-slate-300 bg-slate-50 font-mono text-slate-500"
                    }`}
                  >
                    {showDraftMode ? row.draftExample : row.blankFormat}
                  </p>
                  {showDraftMode && (
                    <p className="mt-1 text-[11px] leading-relaxed text-emerald-800">
                      <strong>Cách điền:</strong> {row.guideNote}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 bg-slate-50 px-5 py-3.5">
            <p className="text-xs font-extrabold text-slate-800">Cam kết bắt buộc trong biểu mẫu:</p>
            <ul className="mt-1.5 space-y-1">
              {selectedForm.commitments.map((c) => (
                <li key={c} className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-600">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-khoatom-green" aria-hidden />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Hỗ trợ soạn hồ sơ miễn phí từ 3 kỹ sư KHOATOM */}
        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4 lg:flex-row lg:items-center">
          <div className="text-xs text-slate-700">
            <p className="font-extrabold text-khoatom-blue">
              KHOATOM hỗ trợ soạn miễn phí trọn bộ hồ sơ thông báo, bản vẽ 1 sợi, CO/CQ &amp; hướng dẫn nộp qua VNeID!
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600">
              Nhắn Zalo kỹ sư KHOATOM kèm ảnh hóa đơn tiền điện để nhận ngay bản Draft điền sẵn đúng thông số nhà bạn.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {KHOATOM_SUPPORT_ADVISORS.map((adv) => (
              <a
                key={adv.id}
                href={adv.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0068FF] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-blue-700"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                Zalo {adv.shortName}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const DOC_CATEGORY_LABELS: { key: LegalDocCategory; label: string }[] = [
  { key: "all", label: "Tất cả tài liệu" },
  { key: "law", label: "Luật & Nghị định" },
  { key: "pricing", label: "Giá điện & Thương thảo" },
  { key: "technical", label: "Thông tư & Kỹ thuật" },
  { key: "support", label: "Chính sách hỗ trợ dân" },
];

export function LegalDocumentsView() {
  const [cat, setCat] = useState<LegalDocCategory>("all");
  const [search, setSearch] = useState("");

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LEGAL_DOCUMENTS.filter((doc) => {
      if (cat !== "all" && doc.category !== cat) return false;
      if (!q) return true;
      const hay = `${doc.code} ${doc.title} ${doc.issuedBy} ${doc.summary} ${doc.keyTakeaways.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [cat, search]);

  return (
    <div className="rounded-2xl border border-white/15 bg-white p-5 text-slate-900 shadow-xl sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-1 text-[11px] font-extrabold text-khoatom-blue">
            <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>Thư viện Pháp lý, Giá điện &amp; Chính sách Hỗ trợ Người dân</span>
          </span>
          <h3 className="mt-2 text-lg font-black text-slate-900 sm:text-xl">
            Các tài liệu liên quan về Luật Điện lực, Nghị định, Thông tư &amp; Thương thảo giá điện
          </h3>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Tổng hợp đầy đủ hệ thống văn bản pháp luật hiện hành áp dụng cho điện mặt trời mái nhà tự sản tự tiêu, bán
            điện dư, mua bán điện trực tiếp (DPPA) và biểu giá điện EVN mới nhất.
          </p>
        </div>

        <div className="relative min-w-[240px]">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm: 58/2025, 243/2026, DPPA, 2892..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pr-3 pl-9 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-khoatom-blue focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Bộ lọc theo nhóm tài liệu */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {DOC_CATEGORY_LABELS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setCat(item.key)}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              cat === item.key
                ? "bg-khoatom-blue text-white shadow-xs"
                : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-khoatom-blue hover:text-khoatom-blue"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Danh sách thẻ tài liệu pháp lý */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {filteredDocs.map((doc) => (
          <article
            key={doc.id}
            className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/50 p-4 shadow-xs transition hover:border-blue-300 hover:bg-white hover:shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-lg bg-khoatom-blue px-2.5 py-1 text-[11px] font-black text-white">
                <BookOpen className="h-3 w-3" aria-hidden />
                {doc.code}
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                {doc.effectiveNote}
              </span>
            </div>

            <h4 className="mt-2.5 text-sm font-black leading-snug text-slate-900">{doc.title}</h4>
            <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-slate-500">
              <Landmark className="h-3 w-3 text-khoatom-blue" aria-hidden />
              Cơ quan ban hành: {doc.issuedBy}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{doc.summary}</p>

            <ul className="mt-3 flex-1 space-y-1.5 border-t border-slate-200/80 pt-2.5">
              {doc.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-khoatom-green" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3 pt-2">
              <a
                href={doc.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50/80 px-3 py-1.5 text-[11px] font-extrabold text-khoatom-blue transition hover:bg-khoatom-blue hover:text-white"
              >
                {doc.officialLabel}
                <ExternalLink className="h-3 w-3" aria-hidden />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Ghi chú tư vấn pháp lý & đấu nối trực tiếp */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950">
        <p className="max-w-2xl leading-relaxed">
          <strong>Cần tư vấn cụ thể cho hộ gia đình hoặc nhà xưởng của bạn?</strong> Gọi trực tiếp kỹ sư KHOATOM để
          được giải thích rõ quy định bán điện dư, bám tải Zero-Export và hỗ trợ trọn gói thủ tục đấu nối địa phương.
        </p>
        <div className="flex flex-wrap gap-2">
          {KHOATOM_SUPPORT_ADVISORS.map((adv) => (
            <a
              key={adv.id}
              href={`tel:${adv.phoneDigits}`}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-khoatom-red shadow-xs ring-1 ring-amber-200 hover:bg-khoatom-red hover:text-white"
            >
              <Phone className="h-3 w-3" aria-hidden />
              {adv.shortName}: {adv.phoneDisplay}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
