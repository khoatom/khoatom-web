import Link from "next/link";
import { KeyRound } from "lucide-react";
import { prisma } from "@/lib/prisma";

const STATUS_LABELS: Record<string, { label: string; cls: string }> = {
  new: { label: "Mới tiếp nhận", cls: "bg-orange-100 text-orange-800" },
  contacted: { label: "Đã liên hệ", cls: "bg-blue-100 text-blue-800" },
  surveyed: { label: "Đã khảo sát", cls: "bg-indigo-100 text-indigo-800" },
  quoted: { label: "Đã báo giá", cls: "bg-purple-100 text-purple-800" },
  won: { label: "Đã chốt HĐ", cls: "bg-green-100 text-green-800" },
  lost: { label: "Đóng / Hủy", cls: "bg-gray-100 text-gray-600" },
};

export default async function AdminDashboardPage() {
  const [projects, newQuotes, totalQuotes, services, pricing] = await Promise.all([
    prisma.project.count(),
    prisma.quoteRequest.count({ where: { status: "new" } }),
    prisma.quoteRequest.count(),
    prisma.service.count(),
    prisma.pricingPackage.count(),
  ]);

  const recentQuotes = await prisma.quoteRequest.findMany({
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-khoatom-blue">Tổng quan quản trị KHOATOM</h1>
          <p className="text-sm text-gray-500">Quản lý nội dung website, bộ tính toán Solar và yêu cầu khách hàng.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/security"
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-sm font-semibold text-amber-800 hover:bg-amber-100"
          >
            <KeyRound className="h-4 w-4" />
            Đổi mật khẩu
          </Link>
          <Link
            href="/"
            target="_blank"
            className="rounded-lg border bg-white px-4 py-2 text-sm font-semibold text-khoatom-blue hover:bg-blue-50"
          >
            Xem website
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Yêu cầu mới / Tổng CRM", value: `${newQuotes} / ${totalQuotes}`, href: "/admin/quotes" },
          { label: "Dự án tiêu biểu", value: String(projects), href: "/admin/projects" },
          { label: "Dịch vụ", value: String(services), href: "/admin/services" },
          { label: "Gói báo giá", value: String(pricing), href: "/admin/pricing" },
        ].map((s) => (
          <Link key={s.label} href={s.href} className="rounded-xl border bg-white p-5 shadow-sm transition hover:border-khoatom-blue">
            <p className="text-3xl font-black text-khoatom-dark">{s.value}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-xl border bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-bold">Yêu cầu liên hệ / báo giá mới nhất</h2>
          <Link href="/admin/quotes" className="text-xs font-semibold text-khoatom-blue hover:underline">
            Mở Mini CRM đầy đủ →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="border-b text-left text-gray-500">
                <th className="pb-2">Họ tên</th>
                <th className="pb-2">SĐT</th>
                <th className="pb-2">Gói / Công suất</th>
                <th className="pb-2">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {recentQuotes.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-gray-500">
                    Chưa có yêu cầu liên hệ — khách gửi form trên website sẽ hiện ở đây.
                  </td>
                </tr>
              ) : null}
              {recentQuotes.map((q) => {
                const st = STATUS_LABELS[q.status] || { label: q.status, cls: "bg-gray-100 text-gray-700" };
                return (
                  <tr key={q.id} className="border-b">
                    <td className="py-2.5 font-medium">{q.fullName}</td>
                    <td className="py-2.5">{q.phone}</td>
                    <td className="py-2.5">{q.capacity || "—"}</td>
                    <td className="py-2.5">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${st.cls}`}>
                        {st.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
