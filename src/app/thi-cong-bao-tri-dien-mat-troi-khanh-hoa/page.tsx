import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ClipboardCheck, MapPin, Phone, Shield, Wrench } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactBox } from "@/components/ContactBox";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { ServiceJsonLd } from "@/components/ServiceJsonLd";
import { getSiteData } from "@/lib/data";
import { canonical } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Thi công & bảo trì điện mặt trời Khánh Hòa",
  description:
    "KHOATOM thi công, lắp đặt, bảo trì, vệ sinh pin và sửa inverter hệ thống năng lượng mặt trời tại Khánh Hòa. Khảo sát miễn phí, vận hành ổn định.",
  keywords: [
    "thi công điện mặt trời Khánh Hòa",
    "bảo trì điện mặt trời",
    "vệ sinh tấm pin năng lượng mặt trời",
    "sửa inverter điện mặt trời",
    "bảo dưỡng hệ thống solar",
  ],
  alternates: { canonical: canonical("/thi-cong-bao-tri-dien-mat-troi-khanh-hoa") },
};

const services = [
  "Khảo sát, tư vấn và thiết kế hệ thống điện mặt trời áp mái",
  "Thi công lắp đặt pin, inverter, tủ điện và đấu nối an toàn",
  "Bảo trì định kỳ, kiểm tra sản lượng và hiệu suất vận hành",
  "Vệ sinh tấm pin năng lượng mặt trời, quét nhiệt và phân tích mối nguy",
  "Sửa chữa inverter, xử lý sự cố và tối ưu hiệu suất phát điện",
];

const processSteps = [
  "Tiếp nhận yêu cầu thi công hoặc bảo trì",
  "Khảo sát hiện trường, đánh giá hệ thống",
  "Đề xuất phương án và báo giá chi tiết",
  "Thi công / bảo trì theo quy trình an toàn",
  "Kiểm tra, bàn giao và hướng dẫn vận hành",
  "Theo dõi hiệu suất sau bàn giao",
];

const serviceAreas = ["Khánh Hòa", "Nha Trang", "Cam Ranh", "Cam Lâm", "Ninh Hòa", "Phan Rang"];

const faqs = [
  {
    question: "Bảo trì hệ thống điện mặt trời nên làm bao lâu một lần?",
    answer:
      "Thông thường nên kiểm tra định kỳ 3–6 tháng và vệ sinh tấm pin theo điều kiện môi trường thực tế để duy trì hiệu suất.",
  },
  {
    question: "KHOATOM có nhận bảo trì hệ thống do đơn vị khác lắp không?",
    answer:
      "Có. KHOATOM khảo sát, kiểm tra inverter, dây nối, sản lượng và đề xuất xử lý cho hệ thống đã lắp trước đó.",
  },
  {
    question: "Thi công điện mặt trời tại Khánh Hòa mất bao lâu?",
    answer:
      "Tùy công suất và điều kiện mái. Hệ gia đình 3–10 kWp thường 2–5 ngày; công trình lớn hơn KHOATOM báo tiến độ rõ sau khảo sát.",
  },
  {
    question: "Chi phí bảo trì điện mặt trời tại Khánh Hòa tính như thế nào?",
    answer:
      "Phụ thuộc công suất, số lượng tấm pin, tình trạng inverter và tần suất vệ sinh. KHOATOM khảo sát và báo giá cụ thể trước khi triển khai.",
  },
  {
    question: "Vệ sinh tấm pin năng lượng mặt trời có cần thiết không?",
    answer:
      "Có. Bụi, cát và muối biển tại Khánh Hòa có thể làm giảm sản lượng. Vệ sinh định kỳ giúp duy trì hiệu suất phát điện ổn định.",
  },
  {
    question: "KHOATOM thi công điện mặt trời ở những khu vực nào?",
    answer:
      "KHOATOM phục vụ toàn tỉnh Khánh Hòa: Nha Trang, Cam Ranh, Cam Lâm, Ninh Hòa, Phan Rang và các huyện lân cận.",
  },
];

export default async function ThiCongBaoTriPage() {
  const data = await getSiteData();
  if (!data.settings) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-gray-600">Không tải được dữ liệu. Vui lòng thử lại sau.</p>
        <Link href="/" className="font-semibold text-khoatom-blue">Về trang chủ</Link>
      </div>
    );
  }

  const s = data.settings;
  const phoneHref = s.phone1.replace(/[^\d+]/g, "");

  return (
    <>
      <LocalBusinessJsonLd
        name={s.companyName}
        phone={s.phone1}
        email={s.email}
        address={s.address}
      />
      <FaqJsonLd faqs={faqs} />
      <ServiceJsonLd
        name="Thi công & bảo trì điện mặt trời Khánh Hòa"
        description="Thi công lắp đặt, bảo trì định kỳ, vệ sinh tấm pin và sửa inverter hệ thống điện mặt trời áp mái."
        serviceType="Solar panel installation and maintenance"
        url={canonical("/thi-cong-bao-tri-dien-mat-troi-khanh-hoa")}
        providerName={s.companyName}
        phone={s.phone1}
        areaServed={serviceAreas}
      />
      <Header settings={s} navItems={data.navItems} />

      <section className="relative overflow-hidden">
        <Image
          src="/images/backgrounds/bg-solar-rows-gold.jpg"
          alt="Thi công và bảo trì hệ thống năng lượng mặt trời KHOATOM tại Khánh Hòa"
          fill
          priority
          className="object-cover object-[62%_center] blur-[1.5px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-khoatom-navy/95 via-khoatom-blue/85 to-khoatom-navy/30" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
          <div className="max-w-3xl text-white">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100 backdrop-blur">
              <MapPin className="h-4 w-4" />
              Thi công & bảo trì tại Khánh Hòa
            </p>
            <h1 className="text-3xl font-black leading-tight md:text-5xl">
              Thi công điện mặt trời Khánh Hòa &{" "}
              <span className="text-khoatom-red">bảo trì điện mặt trời Khánh Hòa</span>
            </h1>
            <p className="mt-5 text-base leading-7 text-blue-100 md:text-lg">
              KHOATOM nhận thi công lắp đặt, bảo trì định kỳ, vệ sinh pin và sửa inverter cho hệ thống điện mặt trời
              áp mái tại nhà ở, hộ kinh doanh, homestay và nhà xưởng trên địa bàn Khánh Hòa.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${phoneHref}`}
                className="inline-flex items-center gap-2 rounded-lg bg-khoatom-green px-5 py-3 font-bold text-white hover:bg-green-700"
              >
                <Phone className="h-4 w-4" />
                Gọi tư vấn ngay
              </a>
              <Link
                href="/bao-gia"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white bg-white/10 px-5 py-3 font-bold text-white backdrop-blur hover:bg-white/20"
              >
                Xem báo giá
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-white/20 bg-white/95 p-6 shadow-xl">
            <h2 className="text-xl font-black text-khoatom-blue">Dịch vụ chính</h2>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 4).map((item) => (
                <li key={item} className="flex gap-3 text-sm text-gray-700">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-khoatom-green" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-center gap-3">
            <Wrench className="h-8 w-8 text-khoatom-green" />
            <h2 className="text-2xl font-black text-khoatom-blue md:text-3xl">
              Thi công & bảo trì điện mặt trời trọn gói
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {services.map((item) => (
              <div key={item} className="flex gap-3 rounded-lg border bg-white p-5 shadow-sm">
                <Shield className="mt-0.5 h-5 w-5 shrink-0 text-khoatom-green" />
                <p className="text-sm text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-bold uppercase text-khoatom-green">Khu vực phục vụ</p>
            <h2 className="text-2xl font-black text-khoatom-blue md:text-3xl">
              Thi công & bảo trì tại Nha Trang, Cam Ranh
            </h2>
          </div>
          <div className="space-y-4 text-gray-700">
            <p>
              Khánh Hòa có cường độ bức xạ mặt trời cao, phù hợp lắp điện mặt trời áp mái cho nhà ở, homestay,
              khách sạn và nhà xưởng. Tại <strong>Nha Trang</strong>, nhiều công trình du lịch và kinh doanh dùng
              điện ban ngày — thi công điện mặt trời giúp giảm hóa đơn trong giờ cao điểm.
            </p>
            <p>
              <strong>Cam Ranh</strong> và <strong>Cam Lâm</strong> có nhiều kho bãi, xưởng sản xuất và resort cần
              vận hành ổn định. KHOATOM khảo sát mái, kiểm tra kết cấu và đề xuất phương án thi công hoặc bảo trì
              phù hợp, kể cả hệ thống đã lắp bởi đơn vị khác.
            </p>
            <p>
              Sau bàn giao, KHOATOM theo dõi sản lượng, vệ sinh tấm pin và xử lý sự cố inverter để hệ thống phát
              điện hiệu quả lâu dài. Liên hệ hotline{" "}
              <a href={`tel:${phoneHref}`} className="font-semibold text-khoatom-blue hover:underline">
                {s.phone1}
              </a>{ " "}
              để được khảo sát miễn phí.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-center gap-3">
            <ClipboardCheck className="h-8 w-8 text-khoatom-green" />
            <h2 className="text-2xl font-black text-khoatom-blue md:text-3xl">Quy trình làm việc</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <div key={step} className="rounded-lg border bg-white p-5 shadow-sm">
                <p className="text-sm font-black text-khoatom-red">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-2 font-semibold text-gray-800">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-black text-khoatom-blue md:text-3xl">Khu vực phục vụ</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border bg-white px-4 py-2 text-sm font-semibold text-gray-700"
                >
                  {area}
                </span>
              ))}
            </div>
            <p className="mt-6 text-sm leading-7 text-gray-600">
              Liên hệ KHOATOM để được khảo sát miễn phí, đánh giá hiệu suất hệ thống và nhận phương án thi công hoặc
              bảo trì phù hợp với công trình tại Khánh Hòa.
            </p>
          </div>
          <div>
            <ContactBox settings={s} title="Liên hệ thi công & bảo trì" />
          </div>
        </div>
      </section>

      <section className="border-t bg-white py-14">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-black text-khoatom-blue md:text-3xl">Câu hỏi thường gặp</h2>
          <div className="mt-6 divide-y rounded-lg border">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-5">
                <h3 className="font-bold text-gray-900">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer settings={s} navItems={data.navItems} />
    </>
  );
}
