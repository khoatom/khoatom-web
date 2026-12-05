"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Đăng nhập thất bại");
        setLoading(false);
        return;
      }
      router.push("/admin");
    } catch {
      setError("Không thể kết nối máy chủ. Vui lòng thử lại.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-khoatom-blue to-khoatom-navy p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-6 flex flex-col items-center">
          <Image src="/logo.jpg" alt="KHOATOM" width={80} height={80} priority className="mb-3 rounded-lg" />
          <h1 className="text-2xl font-black text-khoatom-red">KHOATOM</h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
            <Lock className="h-3.5 w-3.5 text-khoatom-blue" />
            Cổng đăng nhập quản trị nội bộ
          </p>
        </div>
        {error && <p className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <label className="mb-1 block text-sm font-semibold text-gray-700" htmlFor="admin-email">
          Email quản trị
        </label>
        <input
          id="admin-email"
          type="email"
          autoComplete="username"
          placeholder="Nhập email tài khoản quản trị"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-khoatom-blue focus:outline-none"
          required
        />
        <label className="mb-1 block text-sm font-semibold text-gray-700" htmlFor="admin-password">
          Mật khẩu
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          placeholder="Nhập mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-6 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-khoatom-blue focus:outline-none"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-khoatom-green py-3 font-bold text-white transition hover:bg-green-700 disabled:opacity-60"
        >
          {loading ? "Đang xác thực..." : "Đăng nhập"}
        </button>
        <div className="mt-5 text-center">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-khoatom-blue">
            <ArrowLeft className="h-3.5 w-3.5" />
            Quay về trang chủ KHOATOM
          </Link>
        </div>
      </form>
    </div>
  );
}
