import { Award, Clock, Gauge, ShieldCheck, TrendingDown, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "Tiết kiệm chi phí": TrendingDown,
  "Vận hành ổn định": ShieldCheck,
  "Bảo trì chuyên nghiệp": Clock,
  "Hiệu suất tối ưu": Gauge,
  "Bảo hành dài hạn": Award,
};

function BenefitIcon({ label }: { label: string }) {
  const Icon = ICONS[label] || Zap;
  return <Icon className="h-6 w-6" aria-hidden />;
}

type Benefit = { id: string; value: string; label: string };

export function BenefitsSection({ benefits }: { benefits: Benefit[] }) {
  const gridCols =
    benefits.length === 6 || benefits.length % 3 === 0
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : benefits.length === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2 lg:grid-cols-5";

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-14">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="section-title mb-2">LỢI ÍCH VƯỢT TRỘI KHI CHỌN KHOATOM</h2>
        <p className="mb-10 text-center text-sm text-gray-500">Con số nói thay lời cam kết</p>
      </div>
      <div className={`mx-auto grid max-w-7xl gap-5 px-4 ${gridCols}`}>
        {benefits.map((b) => (
          <div
            key={b.id}
            className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-khoatom-green via-khoatom-blue to-khoatom-red opacity-80" />
            <div className="mb-4 inline-flex rounded-xl bg-khoatom-blue/10 p-3 text-khoatom-blue">
              <BenefitIcon label={b.label} />
            </div>
            <p className="text-2xl font-black leading-tight text-khoatom-blue">{b.value}</p>
            <p className="mt-2 text-sm font-medium text-gray-600">{b.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
