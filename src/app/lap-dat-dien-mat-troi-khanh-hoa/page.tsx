import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ClipboardCheck, MapPin, Phone, Wrench, Zap } from "lucide-react";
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
  title: "Lắp đặt điện mặt trời Khánh Hòa - Khảo sát miễn phí",
  description:
    "KHOATOM lắp đặt điện mặt trời áp mái tại Khánh Hòa cho gia đình, hộ kinh doanh, homestay và nhà xưởng. Tư vấn công suất, thiết kế, thi công, bảo trì trọn gói.",
  keywords: ["lắp đặt điện mặt trời Khánh Hòa", "điện mặt trời áp mái", "thi công điện mặt trời"],
  alternates: {
    canonical: canonical("/lap-dat-dien-mat-troi-khanh-hoa"),
  },
};

const fitItems = [
  "Hộ gia đình có hóa đơn điện cao",
  "Hộ kinh doanh, quán cà phê, nhà hàng, homestay",
  "Nhà xưởng, kho bãi, cơ sở sản xuất",
  "Công trình cần kết hợp pin lưu trữ",
  "Hệ thống cũ cần nâng cấp, bảo trì hoặc sửa lỗi",
];

const processSteps = [
  "Tiếp nhận nhu cầu và hóa đơn tiền điện",
  "Khảo sát mái, hướng nắng, kết cấu và vị trí lắp đặt",
  "Tư vấn công suất, inverter, pin và phương án đấu nối",
  "Báo giá chi tiết theo thiết bị và khối lượng",
  "Thi công, kiểm tra an toàn điện và bàn giao",
  "Hướng dẫn theo dõi sản lượng, vệ sinh và bảo trì định kỳ",
];

const serviceAreas = ["Khánh Hòa", "Nha Trang", "Cam Ranh", "Cam Lâm", "Ninh Hòa", "Phan Rang"];

const faqs = [
  {
    question: "Lắp điện mặt trời áp mái có cần khảo sát trước không?",
    answer:
      "Có. Mỗi công trình có diện tích mái, hướng nắng, kết cấu và nhu cầu dùng điện khác nhau, nên cần khảo sát để tính công suất và phương án lắp đặt phù hợp.",
  },
  {
    question: "Hệ thống điện mặt trời có cần bảo trì không?",
    answer:
      "Có. Hệ thống nên được vệ sinh, kiểm tra đầu nối, inverter và sản lượng định kỳ để duy trì hiệu suất và phát hiện lỗi sớm.",
  },
  {
    question: "KHOATOM có nhận bảo trì hệ thống không phải do mình lắp không?",
    answer:
      "Có. KHOATOM có thể khảo sát, kiểm tra và bảo trì các hệ thống điện mặt trời đã lắp đặt trước đó.",
  },
  {
    question: "Lắp điện mặt trời tại Nha Trang và Cam Ranh mất bao lâu?",
    answer:
      "Hệ gia đình 3–10 kWp thường 2–5 ngày thi công sau khảo sát. Công trình lớn hơn KHOATOM báo tiến độ chi tiết trước khi triển khai.",
  },
  {
    question: "Chi phí lắp điện mặt trời Khánh Hòa phụ thuộc vào gì?",
    answer:
      "Công suất hệ thống, loại inverter, số tấm pin, điều kiện mái và hạng mục đấu nối. KHOATOM báo giá minh bạch sau khảo sát thực tế.",
  },
];

export default async function LapDatDienMatTroiKhanhHoaPage() {
  const data = await getSiteData();
  if (!data.settings) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-gray-600">Không tải được dữ liệu. Vui lòng thử lại sau.</p>
        <Link href="/" className="font-semibold text-khoatom-blue">
          Về trang chủ
        </Link>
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
        name="Lắp đặt điện mặt trời Khánh Hòa"
        description="Tư vấn, thiết kế, thi công và bảo trì hệ thống điện mặt trời áp mái cho gia đình và doanh nghiệp."
        serviceType="Solar panel installation"
        url={canonical("/lap-dat-dien-mat-troi-khanh-hoa")}
        providerName={s.companyName}
        phone={s.phone1}
        areaServed={serviceAreas}
      />
      <Header settings={s} navItems={data.navItems} />

      <section className="relative overflow-hidden">
        <Image
          src="/images/backgrounds/bg-coastal-homeland.jpg"
          alt="Lắp đặt điện mặt trời áp mái KHOATOM tại Khánh Hòa, Nha Trang"
          fill
          priority
          className="animate-pecc2-kenburns object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-khoatom-navy/95 via-khoatom-blue/85 to-khoatom-navy/30" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
          <div className="max-w-3xl text-white">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100 backdrop-blur">
              <MapPin className="h-4 w-4" />
              Phục vụ Khánh Hòa và khu vực Nam Trung Bộ
            </p>
            <h1 className="text-3xl font-black leading-tight md:text-5xl">
              Lắp đặt điện mặt trời áp mái tại <span className="text-khoatom-red">Khánh Hòa</span>
            </h1>
            <p className="mt-5 text-base leading-7 text-blue-100 md:text-lg">
              KHOATOM tư vấn, thiết kế, thi công và bảo trì hệ thống điện mặt trời cho gia đình, hộ kinh doanh,
              homestay, nhà xưởng và cơ sở sản xuất có nhu cầu giảm chi phí điện ban ngày.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${phoneHref}`}
                className="inline-flex items-center gap-2 rounded-lg bg-khoatom-green px-5 py-3 font-bold text-white hover:bg-green-700"
              >
                <Phone className="h-4 w-4" />
                Gọi tư vấn khảo sát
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
            <h2 className="text-xl font-black text-khoatom-blue">Phù hợp với công trình nào?</h2>
            <ul className="mt-5 space-y-3">
              {fitItems.map((item) => (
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
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-bold uppercase text-khoatom-green">Giải pháp địa phương</p>
            <h2 className="text-2xl font-black text-khoatom-blue md:text-3xl">
              Vì sao nên lắp điện mặt trời tại Khánh Hòa?
            </h2>
          </div>
          <div className="space-y-4 text-gray-700">
            <p>
              Khánh Hòa là khu vực có điều kiện nắng tốt, phù hợp với hệ thống điện mặt trời tự sản tự tiêu.
              Với các công trình dùng điện nhiều vào ban ngày như nhà xưởng, homestay, nhà hàng, kho lạnh và hộ
              kinh doanh, điện mặt trời giúp giảm chi phí vận hành hằng tháng.
            </p>
            <p>
              KHOATOM khảo sát thực tế từng công trình tại <strong>Nha Trang</strong>, <strong>Cam Ranh</strong> và
              toàn tỉnh để đề xuất công suất phù hợp, hạn chế lắp dư công suất, tối ưu sản lượng và đảm bảo hệ thống
              vận hành ổn định sau khi bàn giao. Cần bảo trì hoặc nâng cấp hệ cũ, xem thêm{" "}
              <Link href="/thi-cong-bao-tri-dien-mat-troi-khanh-hoa" className="font-semibold text-khoatom-blue hover:underline">
                dịch vụ thi công & bảo trì điện mặt trời Khánh Hòa
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-center gap-3">
            <ClipboardCheck className="h-8 w-8 text-khoatom-green" />
            <h2 className="text-2xl font-black text-khoatom-blue md:text-3xl">Quy trình lắp đặt</h2>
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
            <div className="mb-8 flex items-center gap-3">
              <Wrench className="h-8 w-8 text-khoatom-green" />
              <h2 className="text-2xl font-black text-khoatom-blue md:text-3xl">Dịch vụ đi kèm</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Bảo trì hệ thống điện mặt trời",
                "Vệ sinh tấm pin năng lượng mặt trời",
                "Sửa chữa inverter và kiểm tra lỗi vận hành",
                "Lắp đặt giám sát SCADA và monitoring",
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-lg border p-5">
                  <Zap className="mt-0.5 h-5 w-5 shrink-0 text-khoatom-green" />
                  <p className="font-semibold text-gray-800">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-black text-khoatom-blue md:text-3xl">Khu vực phục vụ</h2>
              <div className="mt-5 flex flex-wrap gap-3">
                {serviceAreas.map((area) => (
                  <span key={area} className="rounded-full border bg-white px-4 py-2 text-sm font-semibold text-gray-700">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <ContactBox settings={s} title="Liên hệ khảo sát miễn phí" />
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
