"use client";

import { useMemo, useState } from "react";
import { Download, Phone, Search, Trash2 } from "lucide-react";
import { adminFetch } from "@/lib/admin-fetch";

export type QuoteRow = {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  company: string | null;
  address: string | null;
  capacity: string | null;
  message: string | null;
  status: string;
  createdAt: string;
};

const STATUS_OPTIONS = [
  { value: "new", label: "Mới tiếp nhận", cls: "bg-orange-100 text-orange-800" },
  { value: "contacted", label: "Đã liên hệ", cls: "bg-blue-100 text-blue-800" },
  { value: "surveyed", label: "Đã khảo sát", cls: "bg-indigo-100 text-indigo-800" },
  { value: "quoted", label: "Đã gửi báo giá", cls: "bg-purple-100 text-purple-800" },
  { value: "won", label: "Đã chốt HĐ", cls: "bg-green-100 text-green-800" },
  { value: "lost", label: "Đóng / Hủy", cls: "bg-gray-100 text-gray-600" },
] as const;

export function QuotesCrmClient({ initialItems }: { initialItems: QuoteRow[] }) {
  const [items, setItems] = useState<QuoteRow[]>(initialItems);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const s of STATUS_OPTIONS) map[s.value] = 0;
    for (const item of items) map[item.status] = (map[item.status] || 0) + 1;
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!q) return true;
      const hay = [item.fullName, item.phone, item.email, item.company, item.address, item.capacity, item.message]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [items, query, statusFilter]);

  async function updateStatus(id: string, nextStatus: string) {
    setBusyId(id);
    const prev = items;
    setItems((list) => list.map((i) => (i.id === id ? { ...i, status: nextStatus } : i)));
    const { ok } = await adminFetch(`/api/admin/quotes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (!ok) {
      setItems(prev);
      flash("Cập nhật trạng thái thất bại.");
    } else {
      flash("Đã cập nhật trạng thái khách hàng.");
    }
    setBusyId(null);
  }

  async function removeQuote(id: string) {
    if (!confirm("Xóa yêu cầu liên hệ này?")) return;
    setBusyId(id);
    const prev = items;
    setItems((list) => list.filter((i) => i.id !== id));
    const { ok } = await adminFetch(`/api/admin/quotes/${id}`, { method: "DELETE" });
    if (!ok) {
      setItems(prev);
      flash("Xóa thất bại.");
    } else {
      flash("Đã xóa yêu cầu.");
    }
    setBusyId(null);
  }

  function exportCsv() {
    const headers = ["Thời gian", "Họ tên", "SĐT", "Email", "Công ty", "Địa chỉ", "Công suất / Gói", "Ghi chú", "Trạng thái"];
    const escapeCell = (v: string | null) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = filtered.map((r) => [
      escapeCell(new Date(r.createdAt).toLocaleString("vi-VN")),
      escapeCell(r.fullName),
      escapeCell(r.phone),
      escapeCell(r.email),
      escapeCell(r.company),
      escapeCell(r.address),
      escapeCell(r.capacity),
      escapeCell(r.message),
      escapeCell(STATUS_OPTIONS.find((s) => s.value === r.status)?.label || r.status),
    ]);
    const csv = "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `KHOATOM_KhachHang_LienHe_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-khoatom-blue">Quản lý Yêu cầu Liên hệ &amp; Báo giá (Mini CRM)</h1>
          <p className="text-sm text-gray-500">Theo dõi khách hàng từ website, cập nhật trạng thái chăm sóc và xuất Excel.</p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-2 rounded-lg bg-khoatom-green px-4 py-2 text-sm font-bold text-white hover:bg-green-700"
        >
          <Download className="h-4 w-4" />
          Xuất Excel (.csv)
        </button>
      </div>

      {toast && <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-medium text-khoatom-blue">{toast}</div>}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <button
          type="button"
          onClick={() => setStatusFilter("all")}
          className={`rounded-xl border p-3 text-left transition ${statusFilter === "all" ? "border-khoatom-blue bg-blue-50" : "bg-white hover:bg-gray-50"}`}
        >
          <p className="text-xl font-black text-khoatom-dark">{counts.all}</p>
          <p className="text-xs text-gray-500">Tất cả</p>
        </button>
        {STATUS_OPTIONS.slice(0, 5).map((s) => (
          <button
            key={s.value}
            type="button"
            onClick={() => setStatusFilter(s.value)}
            className={`rounded-xl border p-3 text-left transition ${statusFilter === s.value ? "border-khoatom-blue bg-blue-50" : "bg-white hover:bg-gray-50"}`}
          >
            <p className="text-xl font-black text-khoatom-dark">{counts[s.value] || 0}</p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo họ tên, SĐT, công ty, địa chỉ, công suất..."
            className="w-full rounded-lg border bg-white py-2 pr-3 pl-9 text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border bg-white px-3 py-2 text-sm"
        >
          <option value="all">Tất cả trạng thái ({counts.all})</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label} ({counts[s.value] || 0})
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Khách hàng</th>
              <th className="px-4 py-3 text-left">SĐT / Email</th>
              <th className="px-4 py-3 text-left">Công suất / Nhu cầu</th>
              <th className="px-4 py-3 text-left">Trạng thái</th>
              <th className="px-4 py-3 text-left">Thời gian</th>
              <th className="px-4 py-3 text-right">Xóa</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                  {items.length === 0
                    ? "Chưa có yêu cầu — khách gửi form tư vấn hoặc công cụ ước tính nhanh trên website sẽ hiện tại đây."
                    : "Không tìm thấy yêu cầu nào khớp bộ lọc."}
                </td>
              </tr>
            ) : (
              filtered.map((q) => {
                const stMeta = STATUS_OPTIONS.find((s) => s.value === q.status) || STATUS_OPTIONS[0];
                return (
                  <tr key={q.id} className="border-t align-top hover:bg-gray-50/70">
                    <td className="px-4 py-3">
                      <p className="font-bold text-khoatom-dark">{q.fullName}</p>
                      {q.company && <p className="text-xs text-gray-500">{q.company}</p>}
                      {q.address && <p className="text-xs text-gray-400">{q.address}</p>}
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={`tel:${q.phone.replace(/[^\d+]/g, "")}`}
                        className="inline-flex items-center gap-1 font-semibold text-khoatom-blue hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {q.phone}
                      </a>
                      {q.email && <p className="text-xs text-gray-500">{q.email}</p>}
                    </td>
                    <td className="max-w-xs px-4 py-3">
                      <p className="font-medium text-gray-800">{q.capacity || "—"}</p>
                      {q.message && <p className="mt-1 text-xs text-gray-500">{q.message}</p>}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={q.status}
                        disabled={busyId === q.id}
                        onChange={(e) => updateStatus(q.id, e.target.value)}
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${stMeta.cls}`}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s.value} value={s.value} className="bg-white text-gray-800">
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-gray-500">
                      {new Date(q.createdAt).toLocaleString("vi-VN")}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        disabled={busyId === q.id}
                        onClick={() => removeQuote(q.id)}
                        className="rounded p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
                        title="Xóa yêu cầu"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
