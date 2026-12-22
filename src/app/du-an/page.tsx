import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  BatteryCharging,
  Box,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Film,
  FolderKanban,
  MapPin,
  Phone,
  QrCode,
  Radio,
  Sun,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { RooftopLumentreeShowcase } from "@/components/RooftopLumentreeShowcase";
import { ScenicBackdrop, VerticalScenicStack } from "@/components/ScenicBackdrop";
import { getSiteData } from "@/lib/data";
import {
  INSTALLED_ROOFTOP_SYSTEMS,
  PROJECT_VIDEOS,
  TDC_KHOATOM_WORK_HIGHLIGHTS,
} from "@/lib/rooftop-systems";
import { canonical } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Dự án tiêu biểu & Hệ thống Điện mặt trời Áp mái KHOATOM",
  description:
    "Tổng hợp dự án điện mặt trời quy mô lớn, bảo trì O&M, SCADA, trạm sạc EV và các hệ thống điện mặt trời áp mái lưu trữ Hybrid đã lắp đặt bởi KHOATOM — kết nối giám sát Lumentree.app.",
  alternates: { canonical: canonical("/du-an") },
};

const LUMENTREE_STEPS = [
  {
    step: "01",
    icon: ExternalLink,
    title: "Đăng nhập Lumentree.app",
    desc: "Truy cập https://lumentree.app/ và đăng nhập nhanh bằng tài khoản Google của chủ đầu tư để mở bảng giám sát thời gian thực.",
  },
  {
    step: "02",
    icon: QrCode,
    title: "Thêm thiết bị bằng SN hoặc mã QR",
    desc: "Nhập số Serial Number (SN) trên biến tần hoặc quét mã QR chia sẻ từ ứng dụng Lumentree do kỹ sư KHOATOM bàn giao.",
  },
  {
    step: "03",
    icon: Radio,
    title: "Theo dõi MQTT & đối chiếu EVN",
    desc: "Quan sát công suất PV, nạp/xả pin, điện mua lưới từng giây, thống kê ngày/tháng/năm và tra cứu nhanh 23 mã lỗi E07–E62.",
  },
];

const QUICK_JUMP_ITEMS = [
  { href: "#du-an", label: "Dự án theo hợp đồng" },
  { href: "#ap-mai-lumentree", label: "Hệ thống Áp mái & Lumentree" },
  { href: "#video-thuc-te", label: "Video hiện trường" },
  { href: "#ban-ve-3d", label: "Bản vẽ 3D SketchUp" },
  { href: "#huong-dan-lumentree", label: "Hướng dẫn Lumentree" },
];

export default async function ProjectsUnifiedPage() {
  const data = await getSiteData();
  const s = data.settings;

  const totalKwp = INSTALLED_ROOFTOP_SYSTEMS.reduce((sum, item) => sum + item.capacityKwp, 0);
  const totalBatteryKwh = INSTALLED_ROOFTOP_SYSTEMS.reduce((sum, item) => sum + item.batteryKwh, 0);
  const totalCo2 = INSTALLED_ROOFTOP_SYSTEMS.reduce((sum, item) => sum + item.co2TonsPerYear, 0);
  const phoneClean = s ? s.phone1.replace(/[^\d+]/g, "") : "0856264686";

  return (
    <>
      {s && <Header settings={s} navItems={data.navItems} activeNavLabel="Dự án" />}

      <main id="main-content">
        {/* Hero tổng quan hợp nhất Dự án & Hệ thống Áp mái */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#0a1d42] via-[#0f2f6b] to-[#0a4040] py-12 text-white lg:py-16">
          <ScenicBackdrop preset="projectsPage" tone="dark" scrim="pecc2-left" opacityClass="opacity-95" priority />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-7xl px-4">
            <div className="max-w-3xl">
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-300 uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Dự án thực tế • Áp mái Hybrid • Giám sát Lumentree.app
              </span>
              <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Dự án tiêu biểu &amp; Hệ thống Điện Mặt Trời Áp Mái KHOATOM
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-blue-100 sm:text-base">
                Tổng hợp toàn bộ công trình nhà máy điện mặt trời, bảo trì O&amp;M, hệ thống SCADA, trạm sạc EV và
                các hệ thống điện mặt trời áp mái lưu trữ Hybrid đã nghiệm thu vận hành — kết hợp giám sát thời gian
                thực chuẩn <strong className="text-emerald-300">Lumentree</strong>.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/tu-tay-thiet-ke"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-600"
                >
                  <Box className="h-4 w-4" aria-hidden />
                  Tự tay thiết kế mái 3D
                </Link>
                <a
                  href="https://lumentree.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Mở Lumentree.app
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href="https://lumentree.app/ma-loi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  <AlertTriangle className="h-4 w-4 text-amber-300" aria-hidden />
                  Tra cứu mã lỗi Inverter
                </a>
                <Link
                  href="/bao-gia#uoc-tinh-nhanh"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  <Calculator className="h-4 w-4" aria-hidden />
                  Ước tính chi phí
                </Link>
              </div>
            </div>

            {/* 4 chỉ số tổng quan */}
            <div className="mt-9 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                  <FolderKanban className="h-4 w-4 text-emerald-400" aria-hidden />
                  Dự án &amp; Công trình mẫu
                </p>
                <p className="mt-1.5 text-2xl font-black tabular-nums sm:text-3xl">
                  {data.projects.length + INSTALLED_ROOFTOP_SYSTEMS.length}+ Công trình
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                  <Sun className="h-4 w-4 text-amber-400" aria-hidden />
                  Công suất áp mái mẫu
                </p>
                <p className="mt-1.5 text-2xl font-black tabular-nums sm:text-3xl">
                  {totalKwp.toFixed(1)} kWp
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                  <BatteryCharging className="h-4 w-4 text-emerald-400" aria-hidden />
                  Tổng pin lưu trữ mẫu
                </p>
                <p className="mt-1.5 text-2xl font-black tabular-nums sm:text-3xl">
                  {totalBatteryKwh.toFixed(1)} kWh
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                  <CheckCircle2 className="h-4 w-4 text-sky-300" aria-hidden />
                  Giảm phát thải CO₂
                </p>
                <p className="mt-1.5 text-2xl font-black tabular-nums sm:text-3xl">
                  ~{totalCo2.toFixed(1)} tấn/năm
                </p>
              </div>
            </div>

            {/* Thanh điều hướng nhanh trong trang Dự án */}
            <div className="mt-6 flex flex-wrap gap-2">
              {QUICK_JUMP_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-blue-50 transition hover:bg-white hover:text-khoatom-blue"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Dải ảnh nền full-HD nối tiếp xuyên suốt khi cuộn trang Dự án */}
        <div className="relative overflow-hidden bg-slate-950">
          <VerticalScenicStack
            presets={["tabProjects", "projectsPage", "hsnlKhoatom", "builderPage"]}
          />
          <div className="relative z-10">
            {/* 1. Danh mục Dự án tiêu biểu & Thư viện ảnh tràn viền hợp nhất */}
            <ProjectsShowcase
              projects={data.projects}
              brandName={s?.brandName || "KHOATOM"}
              phone={s?.phone1 || "0856 264 686"}
            />

            {/* 2. Hệ thống Áp mái đã lắp đặt & Giám sát trực quan chuẩn Lumentree */}
            <RooftopLumentreeShowcase />

            {/* 3. Thư viện Video quay thực tế công trình KHOATOM */}
            <section
              id="video-thuc-te"
              aria-labelledby="video-gallery-heading"
              className="scroll-mt-24 border-t border-white/20 bg-transparent py-14"
            >
              <div className="mx-auto max-w-7xl px-4">
                <div className="mb-10 rounded-3xl border border-white/75 bg-white/90 p-6 text-center shadow-lg backdrop-blur-md">
              <span className="section-eyebrow">
                <Film className="h-3.5 w-3.5" aria-hidden />
                Video hiện trường &amp; Flycam thực tế
              </span>
              <h2 id="video-gallery-heading" className="section-title">
                Video thi công &amp; vận hành thực tế các công trình KHOATOM
              </h2>
              <p className="section-subtitle">
                Ghi hình trực tiếp bằng Flycam và hiện trường tại các dự án Trạm sạc VinFast, Nhà máy Gạo,
                Công ty TNHH Tiền Thân, Cà Ná và hộ gia đình tại Khánh Hòa – Ninh Thuận.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PROJECT_VIDEOS.map((vid) => (
                <article
                  key={vid.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/50 shadow-xs transition hover:border-blue-300 hover:shadow-md"
                >
                  <div className="relative aspect-video w-full bg-slate-950">
                    <video
                      src={vid.videoUrl}
                      poster={vid.posterUrl}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="w-fit rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-khoatom-blue">
                      {vid.category}
                    </span>
                    <h3 className="mt-2 text-sm font-extrabold leading-snug text-slate-900">{vid.title}</h3>
                    <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <MapPin className="h-3 w-3 text-khoatom-red" aria-hidden />
                      {vid.location}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{vid.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Thư viện Bản vẽ 3D SketchUp & Hồ sơ thi công thực tế */}
        <section
          id="ban-ve-3d"
          aria-labelledby="tdc-sketchup-heading"
          className="scroll-mt-24 border-t border-white/20 bg-transparent py-14"
        >
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-10 rounded-3xl border border-white/75 bg-white/90 p-6 text-center shadow-lg backdrop-blur-md">
              <span className="section-eyebrow">
                <Box className="h-3.5 w-3.5" aria-hidden />
                Hồ sơ thiết kế 3D SketchUp &amp; Thi công KHOATOM – Đối tác chiến lược TDC
              </span>
              <h2 id="tdc-sketchup-heading" className="section-title">
                Từ bản vẽ kỹ thuật 3D đến công trình vận hành thực tế
              </h2>
              <p className="section-subtitle">
                Mọi dự án từ nhà máy điện mặt trời quy mô lớn (BIM 2, Trung Sơn, CMX) đến bệnh viện, khách sạn,
                trạm sạc EV và hộ gia đình đều được khảo sát, dựng mô hình 3D SketchUp và nghiệm thu chuẩn kỹ thuật.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TDC_KHOATOM_WORK_HIGHLIGHTS.map((work) => (
                <article
                  key={work.title}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                >
                  <div
                    className={`relative aspect-[16/10] overflow-hidden ${
                      work.isSketchup ? "bg-slate-100" : "bg-slate-900"
                    }`}
                  >
                    <Image
                      src={work.imageUrl}
                      alt={work.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={
                        work.isSketchup
                          ? "object-contain p-2"
                          : "object-cover transition duration-300 group-hover:scale-105"
                      }
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-khoatom-blue/90 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {work.sector}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-sm font-extrabold leading-snug text-slate-900">{work.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{work.scope}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Hướng dẫn 3 bước kết nối Lumentree.app cho chủ đầu tư */}
        <section
          id="huong-dan-lumentree"
          aria-labelledby="lumentree-guide-heading"
          className="scroll-mt-24 border-t border-white/20 bg-transparent py-16"
        >
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-10 rounded-3xl border border-white/75 bg-white/90 p-6 text-center shadow-lg backdrop-blur-md">
              <span className="section-eyebrow">Hướng dẫn cho chủ đầu tư</span>
              <h2 id="lumentree-guide-heading" className="section-title">
                3 bước xem thông số thời gian thực trên Lumentree.app
              </h2>
              <p className="section-subtitle">
                Mọi hệ thống Hybrid lắp đặt bởi KHOATOM đều được kỹ sư bàn giao đầy đủ mã QR chia sẻ và
                hướng dẫn giám sát trên điện thoại, máy tính.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {LUMENTREE_STEPS.map(({ step, icon: Icon, title, desc }) => (
                <div
                  key={step}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 shadow-xs"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="rounded-xl bg-emerald-100 p-2.5 text-emerald-700">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <span className="text-2xl font-black text-slate-300 tabular-nums">{step}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-6 text-center">
              <p className="w-full text-sm font-semibold text-slate-700">
                Cần kỹ sư KHOATOM hỗ trợ cấu hình Wi-Fi Inverter, chia sẻ mã QR Lumentree hoặc khảo sát
                lắp đặt mới?
              </p>
              <a
                href={`tel:${phoneClean}`}
                className="inline-flex items-center gap-2 rounded-xl bg-khoatom-green px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-green-700"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Gọi kỹ thuật {s?.phone1 || "0856 264 686"}
              </a>
              <Link
                href="/bao-gia#uoc-tinh-nhanh"
                className="inline-flex items-center gap-2 rounded-xl bg-khoatom-blue px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-khoatom-navy"
              >
                <Calculator className="h-4 w-4" aria-hidden />
                Tự tính chi phí lắp đặt
              </Link>
            </div>
          </div>
        </section>
          </div>
        </div>
      </main>

      {s && (
        <>
          <Footer settings={s} navItems={data.navItems} />
          <FloatingContact settings={s} />
        </>
      )}
    </>
  );
}
