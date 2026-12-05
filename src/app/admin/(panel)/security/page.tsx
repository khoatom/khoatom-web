"use client";

import { useState } from "react";
import { CheckCircle2, KeyRound, ShieldCheck } from "lucide-react";

export default function AdminSecurityPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (newPassword !== confirmPassword) {
      setMsg({ type: "err", text: "Mật khẩu xác nhận không khớp với mật khẩu mới." });
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMsg({ type: "err", text: data.error || "Đổi mật khẩu thất bại." });
        setSaving(false);
        return;
      }
      setMsg({ type: "ok", text: "Đã đổi mật khẩu quản trị thành công! Hãy lưu mật khẩu mới vào nơi an toàn." });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setMsg({ type: "err", text: "Lỗi kết nối máy chủ." });
    }
    setSaving(false);
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-black text-khoatom-blue">
          <KeyRound className="h-6 w-6" />
          Bảo mật &amp; Đổi mật khẩu
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Quản lý bảo mật tài khoản quản trị website KHOATOM.
        </p>
      </div>

      <div className="rounded-xl border border-green-200 bg-green-50/70 p-4 text-sm text-green-900">
        <p className="mb-2 flex items-center gap-2 font-bold">
          <ShieldCheck className="h-4 w-4 text-khoatom-green" />
          Các lớp bảo vệ đã kích hoạt trên bản v2.0:
        </p>
        <ul className="space-y-1 text-xs text-green-800">
          <li className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            Đã xóa email quản trị điền sẵn trên trang <code>/admin/login</code>.
          </li>
          <li className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            Đã chặn Google lập chỉ mục toàn bộ <code>/admin/*</code> (<code>robots.txt</code> + <code>noindex</code>).
          </li>
          <li className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            Tự động khóa tạm 15 phút nếu đăng nhập sai quá 5 lần liên tiếp (chống dò mật khẩu).
          </li>
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="font-bold text-khoatom-dark">Đổi mật khẩu quản trị</h2>
        {msg && (
          <p
            className={`rounded-lg border p-3 text-sm ${
              msg.type === "ok"
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {msg.text}
          </p>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Mật khẩu hiện tại *</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-lg border px-3 py-2.5 text-sm"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Mật khẩu mới * <span className="text-xs font-normal text-gray-400">(tối thiểu 8 ký tự, gồm cả chữ và số)</span>
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-lg border px-3 py-2.5 text-sm"
            minLength={8}
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Nhập lại mật khẩu mới *</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-lg border px-3 py-2.5 text-sm"
            minLength={8}
            required
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-khoatom-blue px-5 py-2.5 text-sm font-bold text-white transition hover:bg-khoatom-navy disabled:opacity-60"
        >
          {saving ? "Đang cập nhật..." : "Cập nhật mật khẩu mới"}
        </button>
      </form>
    </div>
  );
}
