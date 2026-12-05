import {
  Activity,
  ClipboardCheck,
  MapPin,
  Phone,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  phone: Phone,
  search: MapPin,
  wrench: Wrench,
  hand: ClipboardCheck,
  chart: Activity,
  zap: Zap,
};

const TITLE_ICONS: Record<string, string> = {
  "Tiếp nhận yêu cầu": "phone",
  "Khảo sát hiện trường": "search",
  "Bảo trì & sửa chữa": "wrench",
  "Bàn giao & hướng dẫn": "hand",
  "Giám sát vận hành": "chart",
};

function StepIcon({ icon, title }: { icon?: string; title: string }) {
  const key = icon && icon !== "zap" ? icon : TITLE_ICONS[title] || "zap";
  const Icon = ICONS[key] || Zap;
  return <Icon className="h-5 w-5" aria-hidden />;
}

const TITLE_DESCRIPTIONS: Record<string, string> = {
  "Tiếp nhận yêu cầu": "Tiếp nhận nhanh qua Hotline & Zalo 24/7",
  "Khảo sát hiện trường": "Đo đạc mái, đánh giá kết cấu & phụ tải điện",
  "Bảo trì & sửa chữa": "Thi công, vệ sinh tấm pin & xử lý sự cố chuẩn kỹ thuật",
  "Bàn giao & hướng dẫn": "Nghiệm thu an toàn, hướng dẫn vận hành chi tiết",
  "Giám sát vận hành": "Theo dõi sản lượng & cảnh báo hiệu suất liên tục",
};

function padStep(n: number) {
  return String(n).padStart(2, "0");
}

type ProcessStep = {
  id: string;
  stepNumber: number;
  title: string;
  description?: string | null;
  icon?: string;
};

export function ProcessSection({ steps }: { steps: ProcessStep[] }) {
  return (
    <section
      id="bao-tri"
      aria-labelledby="process-heading"
      className="section-auto relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#0a1d42] via-[#0f2b63] to-[#0a1d42] py-16 text-white lg:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
            Chuẩn hóa 5 bước O&amp;M
          </span>
          <h2 id="process-heading" className="text-2xl font-black tracking-tight md:text-3xl">
            Quy trình triển khai &amp; bảo trì hệ thống
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-blue-100/90 md:text-base">
            Quy trình khép kín từ tiếp nhận, khảo sát hiện trường đến giám sát vận hành dài hạn.
          </p>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <li
              key={step.id}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xs transition hover:border-emerald-400/40 hover:bg-white/[0.1]"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="inline-flex rounded-xl bg-emerald-500/20 p-2.5 text-emerald-300 ring-1 ring-emerald-400/30">
                  <StepIcon icon={step.icon} title={step.title} />
                </div>
                <span className="text-2xl font-black tracking-tight text-white/25 tabular-nums">
                  {padStep(step.stepNumber)}
                </span>
              </div>
              <h3 className="text-sm font-bold leading-snug text-white">{step.title}</h3>
              {(step.description || TITLE_DESCRIPTIONS[step.title]) && (
                <p className="mt-1.5 text-xs leading-relaxed text-blue-100/80">
                  {step.description || TITLE_DESCRIPTIONS[step.title]}
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
