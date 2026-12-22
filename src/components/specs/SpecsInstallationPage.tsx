import type { ReactNode } from "react";
import Image from "next/image";
import {
  Activity,
  Check,
  Headphones,
  Shield,
  Sun,
  Wrench,
} from "lucide-react";
import type { NavItem, SiteSettings, SpecSection, SpecTableRow } from "@prisma/client";
import { SpecRegisterForm } from "@/components/SpecRegisterForm";
import { TechnicalServicesHub } from "@/components/TechnicalServicesHub";

function parseSpecItems(items: string): string[] {
  try {
    const parsed = JSON.parse(items);
    return Array.isArray(parsed) ? parsed.map(String) : [items];
  } catch {
    return items.split("\n").map((s) => s.trim()).filter(Boolean);
  }
}

function SpecCardHeader({ num, title }: { num: number; title: string }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-khoatom-navy text-xs font-bold text-white">
        {num}
      </span>
      <h3 className="text-sm font-black uppercase tracking-tight text-khoatom-navy">
        {num}. {title.replace(/^\d+\.\s*/, "")}
      </h3>
    </div>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-[13px] leading-snug text-gray-700">
          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-khoatom-green">
            <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function SpecCardShell({
  num,
  title,
  children,
  className = "",
  id,
}: {
  num: number;
  title: string;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      key={id}
      className={`overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm ${className}`}
    >
      <div className="p-4">
        <SpecCardHeader num={num} title={title} />
        {children}
      </div>
    </div>
  );
}

function renderCardContent(sec: SpecSection) {
  const items = parseSpecItems(sec.items);
  const title = sec.title;
  const shellProps = { id: sec.id, title };

  switch (sec.num) {
    case 1:
      return (
        <SpecCardShell num={1} {...shellProps} className="sm:col-span-1">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch">
            <div className="sm:w-[52%]">
              <CheckList items={items} />
            </div>
            <div className="relative min-h-[140px] flex-1 overflow-hidden rounded-md sm:min-h-[160px]">
              <Image
                src={sec.imageUrl || "/specs/03_survey_process_card.png"}
                alt="Khảo sát hiện trường"
                fill
                className="object-cover object-right"
              />
            </div>
          </div>
        </SpecCardShell>
      );
    case 2:
      return (
        <SpecCardShell num={2} {...shellProps}>
          <CheckList items={items} />
        </SpecCardShell>
      );
    case 3:
      return (
        <SpecCardShell num={3} {...shellProps}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="sm:flex-1">
              <CheckList items={items} />
            </div>
            <div className="relative h-28 w-full shrink-0 sm:h-auto sm:w-36">
              <Image
                src={sec.imageUrl || "/specs/05_main_equipment_card.png"}
                alt="Thiết bị"
                fill
                className="object-contain object-center"
              />
            </div>
          </div>
        </SpecCardShell>
      );
    case 4:
      return (
        <SpecCardShell num={4} {...shellProps}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="sm:flex-1">
              <CheckList items={items} />
            </div>
            <div className="relative h-32 w-full sm:w-40">
              <Image
                src={sec.imageUrl || "/specs/06_roof_area_requirement_card.png"}
                alt="Diện tích mái"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </SpecCardShell>
      );
    case 5:
      return (
        <SpecCardShell num={5} {...shellProps}>
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="lg:w-1/2">
              <CheckList items={items} />
            </div>
            <div className="relative h-36 flex-1 lg:h-32">
              <Image
                src={sec.imageUrl || "/specs/07_optimal_orientation_card.png"}
                alt="Hướng lắp đặt"
                fill
                className="object-contain object-center"
              />
            </div>
          </div>
        </SpecCardShell>
      );
    case 6:
      return (
        <SpecCardShell num={6} {...shellProps} className="sm:col-span-2">
          <div className="relative mx-auto aspect-[2.4/1] w-full max-w-3xl">
            <Image
              src={sec.imageUrl || "/specs/08_wiring_diagram_card.png"}
              alt="Sơ đồ đấu nối"
              fill
              className="object-contain"
            />
          </div>
          {items.length > 0 && (
            <ul className="mt-3 flex flex-wrap justify-center gap-4 text-xs text-gray-600">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </SpecCardShell>
      );
    case 7:
      return (
        <SpecCardShell num={7} {...shellProps} className="sm:col-span-2">
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <CheckList items={items} />
            </div>
            <div className="relative h-24 w-24 shrink-0">
              <Image
                src={sec.imageUrl || "/specs/09_safety_standards_card.png"}
                alt="An toàn"
                fill
                className="object-contain object-right"
              />
            </div>
          </div>
        </SpecCardShell>
      );
    default:
      return (
        <SpecCardShell num={sec.num} {...shellProps}>
          <CheckList items={items} />
        </SpecCardShell>
      );
  }
}

export function SpecsInstallationPage({
  settings,
  specSections,
  specTableRows,
}: {
  settings: SiteSettings;
  navItems?: NavItem[];
  specSections: SpecSection[];
  specTableRows: SpecTableRow[];
}) {
  const heroStats = [
    { icon: Activity, label: "Hiệu suất", value: "> 85%" },
    { icon: Wrench, label: "Bảo trì", value: "24/7" },
    { icon: Sun, label: "Giám sát", value: "Online" },
    { icon: Shield, label: "BH lắp đặt / NSX", value: "02 năm / NSX" },
  ];

  const commitments = [
    {
      icon: Sun,
      title: "GIẢI PHÁP TỐI ƯU – HIỆU QUẢ CAO",
      desc: "Thiết kế phù hợp mái, tối đa hóa sản lượng điện.",
    },
    {
      icon: Wrench,
      title: "THI CÔNG CHUYÊN NGHIỆP",
      desc: "Đội ngũ kỹ sư, thợ có chứng chỉ hành nghề.",
    },
    {
      icon: Activity,
      title: "VẬN HÀNH BỀN VỮNG",
      desc: "Giám sát online, bảo trì định kỳ.",
    },
    {
      icon: Headphones,
      title: "ĐỒNG HÀNH DÀI LÂU",
      desc: "Bảo hành/bảo trì lắp đặt 02 năm, hỗ trợ bảo hành theo Nhà sản xuất & sửa chữa theo yêu cầu.",
    },
  ];

  const half = Math.ceil(specTableRows.length / 2);
  const tableLeft = specTableRows.slice(0, half);
  const tableRight = specTableRows.slice(half);

  return (
    <div className="bg-[#eef1f6]">
      {/* Hero */}
      <section className="relative min-h-[300px] overflow-hidden border-b border-gray-200 bg-white">
        <Image
          src="/specs/02_hero_technical_banner.png"
          alt=""
          fill
          className="object-cover object-right"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-10 md:py-14">
          <h1 className="max-w-3xl text-2xl font-black uppercase leading-tight text-khoatom-navy md:text-[2rem]">
            {settings.specsHeroTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-700 md:text-base">
            {settings.specsHeroSubtitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {heroStats.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded-md border border-gray-200 bg-white/90 px-3 py-2 shadow-sm"
              >
                <Icon className="h-5 w-5 text-khoatom-green" />
                <div>
                  <p className="text-[10px] font-medium text-gray-500">{label}</p>
                  <p className="text-sm font-bold text-khoatom-navy">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main + Sidebar */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="min-w-0 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {specSections
                  .sort((a, b) => a.sortOrder - b.sortOrder || a.num - b.num)
                  .map((sec) => renderCardContent(sec))}
              </div>

              {/* Bảng thông số — 2 cột như mockup */}
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                <h2 className="border-b border-gray-100 bg-white py-4 text-center text-sm font-black uppercase tracking-wide text-khoatom-navy">
                  BẢNG THÔNG SỐ KỸ THUẬT THAM KHẢO
                </h2>
                <div className="grid md:grid-cols-2">
                  {[tableLeft, tableRight].map((rows, col) => (
                    <table key={col} className="w-full text-[12px]">
                      <thead>
                        <tr className="bg-khoatom-navy text-white">
                          <th className="px-3 py-2.5 text-left font-semibold">Hạng mục</th>
                          <th className="px-3 py-2.5 text-left font-semibold">Thông số đề xuất</th>
                          <th className="px-3 py-2.5 text-left font-semibold">Ghi chú</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row, i) => (
                          <tr
                            key={row.id}
                            className={i % 2 === 0 ? "bg-[#f0f4fa]" : "bg-white"}
                          >
                            <td className="border-t border-gray-100 px-3 py-2 font-medium text-gray-800">
                              {row.category}
                            </td>
                            <td className="border-t border-gray-100 px-3 py-2 text-gray-700">
                              {row.spec}
                            </td>
                            <td className="border-t border-gray-100 px-3 py-2 text-gray-500">
                              {row.note}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-20 lg:self-start">
              <SpecRegisterForm settings={settings} />
            </aside>
          </div>
          <TechnicalServicesHub />
        </div>
      </section>

      {/* Bottom commitment strip */}
      <section className="border-t border-gray-200 bg-white py-8">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-50">
                <Icon className="h-5 w-5 text-khoatom-green" />
              </div>
              <div>
                <p className="text-xs font-black text-khoatom-navy">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-gray-600">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
