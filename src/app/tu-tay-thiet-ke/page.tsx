import type { Metadata } from "next";
import Link from "next/link";
import { Box, Calculator, Compass, Phone, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { SolarRoofBuilder } from "@/components/SolarRoofBuilder";
import { ScenicBackdrop } from "@/components/ScenicBackdrop";
import { getSiteData } from "@/lib/data";
import { canonical } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Tự tay thiết kế mái nhà năng lượng 3D (Solar Roof Builder)",
  description:
    "Công cụ xếp hình mái nhà năng lượng mặt trời 3D tương tác của KHOATOM: chọn mái tole/ngói/bê tông/sân, nhập diện tích, độ dốc, số tầng, hướng nhà, kéo thả chướng ngại vật & tấm pin, xem dòng điện chạy trực quan và nhận báo giá tức thì.",
  alternates: { canonical: canonical("/tu-tay-thiet-ke") },
};

export default async function TuTayThietKePage() {
  const data = await getSiteData();
  const s = data.settings;
  const hotline = s?.phone1 || "0856 264 686";
  const phoneClean = hotline.replace(/[^\d+]/g, "");

  return (
    <>
      {s && <Header settings={s} navItems={data.navItems} activeNavLabel="Tự tay thiết kế" />}

      <main id="main-content" className="bg-slate-50/70">
        {/* Hero Header */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#0a1d42] via-[#0f3470] to-[#084c47] py-10 text-white lg:py-12">
          <ScenicBackdrop preset="builderPage" tone="dark" blurClass="blur-[2px]" opacityClass="opacity-35" priority />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl"
          />
          <div className="relative mx-auto max-w-7xl px-4">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <span className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-400/15 px-3.5 py-1 text-xs font-bold tracking-wider text-amber-200 uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                  Solar Roof Builder 3D • Mô phỏng dòng điện &amp; Báo giá trực tiếp
                </span>
                <h1 className="text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                  Tự tay thiết kế mái nhà Năng lượng Mặt trời 3D
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-blue-100 sm:text-base">
                  Chọn loại mái, kích thước, độ dốc, số tầng và hướng nhà — sau đó{" "}
                  <strong className="text-white">xoay 3D &amp; kéo thả trực tiếp</strong> tấm pin, chướng ngại vật
                  (bồn nước, bóng cây, ống thông hơi...), chọn pin lưu trữ để thấy{" "}
                  <strong className="text-emerald-300">dây điện tự động kết nối &amp; dòng điện chạy trực quan</strong>{" "}
                  kèm báo giá trọn gói ngay lập tức.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`tel:${phoneClean}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-khoatom-green px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-green-700"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  Kỹ sư hỗ trợ {hotline}
                </a>
                <Link
                  href="/bao-gia#uoc-tinh-nhanh"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  <Calculator className="h-4 w-4" aria-hidden />
                  Bảng giá trọn gói
                </Link>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 text-xs text-blue-100/90">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 font-semibold">
                <Box className="h-3.5 w-3.5 text-amber-300" aria-hidden />
                4 kiểu mái: Tole • Ngói • Bê tông • Khung giàn trên sân
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 font-semibold">
                <Compass className="h-3.5 w-3.5 text-emerald-300" aria-hidden />
                Tính bóng đổ thực tế theo hướng nhà &amp; giờ nắng
              </span>
            </div>
          </div>
        </section>

        {/* Interactive 3D Builder Workspace */}
        <section className="mx-auto max-w-7xl px-4 py-8 lg:py-10">
          <SolarRoofBuilder hotline={hotline} />
        </section>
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
