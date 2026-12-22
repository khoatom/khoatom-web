import { Award, Clock, Gauge, ShieldCheck, Sun, TrendingDown, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

function resolveBenefitIcon(label: string): LucideIcon {
  const t = label.toLowerCase();
  if (t.includes("tiết kiệm")) return TrendingDown;
  if (t.includes("ổn định")) return ShieldCheck;
  if (t.includes("bảo trì") || t.includes("24/7") || t.includes("hỗ trợ")) return Clock;
  if (t.includes("hiệu suất")) return Gauge;
  if (t.includes("bảo hành")) return Award;
  if (t.includes("tuổi thọ") || t.includes("tấm pin")) return Sun;
  return Zap;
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
    <section
      aria-labelledby="benefits-heading"
      className="section-auto border-y border-white/20 bg-transparent py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 rounded-3xl border border-white/75 bg-white/90 p-6 text-center shadow-lg backdrop-blur-md">
          <span className="section-eyebrow">Giá trị đầu tư thực tế</span>
          <h2 id="benefits-heading" className="section-title">
            Lợi ích vượt trội khi chọn KHOATOM
          </h2>
          <p className="section-subtitle">
            Những chỉ số vận hành và cam kết kỹ thuật minh bạch tạo nên hiệu quả đầu tư dài hạn.
          </p>
        </div>

        <div className={`grid gap-5 ${gridCols}`}>
          {benefits.map((b) => {
            const Icon = resolveBenefitIcon(b.label);
            return (
              <div
                key={b.id}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-khoatom-blue transition group-hover:bg-khoatom-blue group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <div className="min-w-0">
                  <p className="text-2xl font-black tracking-tight text-khoatom-blue tabular-nums sm:text-3xl">
                    {b.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-snug text-slate-700">{b.label}</p>
                  {b.label.toLowerCase().includes("bảo hành") && (
                    <p className="mt-1 text-[11px] font-medium text-slate-500">
                      Lắp đặt 02 năm bởi KHOATOM · Thiết bị theo NSX
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
