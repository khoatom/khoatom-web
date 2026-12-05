"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { SiteSettings } from "@prisma/client";

export function SpecRegisterForm({ settings }: { settings: SiteSettings }) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    company: "",
    address: "",
    capacity: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSent(true);
        setForm({ fullName: "", phone: "", email: "", company: "", address: "", capacity: "" });
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Không thể gửi đăng ký. Vui lòng thử lại.");
      }
    } catch {
      setError("Lỗi kết nối. Vui lòng gọi trực tiếp Hotline.");
    }
    setSending(false);
  }

  const p1 = settings.phone1.replace(/[^\d]/g, "");
  const p2 = settings.phone2.replace(/[^\d]/g, "");

  return (
    <div className="overflow-hidden rounded-lg border-2 border-khoatom-blue/30 bg-white shadow-md">
      <div className="bg-khoatom-navy px-4 py-3.5 text-center text-[13px] font-bold leading-snug text-white">
        KHẢO SÁT &amp; TƯ VẤN KỸ THUẬT MIỄN PHÍ
      </div>
      {sent ? (
        <div className="bg-green-50 p-6 text-center text-sm font-medium text-khoatom-green">
          <CheckCircle2 className="mx-auto mb-2 h-8 w-8" />
          <p className="font-bold">Đã gửi đăng ký thành công!</p>
          <p className="mt-1 text-xs text-green-800">Đội ngũ kỹ thuật KHOATOM sẽ liên hệ khảo sát sớm nhất.</p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-3 text-xs font-semibold text-khoatom-blue underline"
          >
            Gửi thêm yêu cầu khác
          </button>
        </div>
      ) : (
        <form className="space-y-2.5 bg-[#f8fafc] p-4" onSubmit={submit}>
          {error && <p className="rounded bg-red-50 p-2 text-xs text-red-700">{error}</p>}
          {(
            [
              ["fullName", "Họ và tên *"],
              ["phone", "Số điện thoại / Zalo *"],
              ["email", "Email"],
              ["company", "Tên doanh nghiệp"],
              ["address", "Địa chỉ dự án"],
            ] as const
          ).map(([key, label]) => (
            <input
              key={key}
              type={key === "email" ? "email" : key === "phone" ? "tel" : "text"}
              placeholder={label}
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full rounded border border-gray-300 bg-white px-3 py-2.5 text-sm placeholder:text-gray-400 focus:border-khoatom-blue focus:outline-none"
              required={key === "phone" || key === "fullName"}
            />
          ))}
          <select
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: e.target.value })}
            className="w-full rounded border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-600"
          >
            <option value="">Công suất dự kiến (kWp)</option>
            <option>Dưới 15 kWp (Hộ gia đình)</option>
            <option>15 – 100 kWp (Hộ kinh doanh / Xưởng nhỏ)</option>
            <option>100 – 300 kWp (Nhà xưởng)</option>
            <option>300 – 500 kWp</option>
            <option>500+ kWp (Công nghiệp / Trang trại)</option>
          </select>
          <button
            type="submit"
            disabled={sending}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-khoatom-red py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow transition hover:bg-red-700 disabled:opacity-60"
          >
            {sending ? "Đang gửi..." : "ĐĂNG KÝ NGAY"} <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      )}
      <div className="space-y-1 border-t border-gray-100 bg-white px-4 py-4 text-center">
        <a href={`tel:${p1}`} className="block text-lg font-black text-khoatom-red hover:underline">
          {settings.phone1}
        </a>
        <a
          href={`https://zalo.me/${p2}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-sm font-bold text-[#0068FF] hover:underline"
        >
          Zalo: {settings.phone2}
        </a>
        <p className="text-sm text-gray-600">{settings.email}</p>
        <p className="text-xs font-medium text-khoatom-blue">MST: 4500670190</p>
      </div>
    </div>
  );
}
