import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import excelSeed from "./excel-seed.json";

const dbUrl =
  process.env.POSTGRES_PRISMA_URL?.trim() ||
  process.env.POSTGRES_URL?.trim() ||
  process.env.DATABASE_URL?.trim();

const prisma = new PrismaClient(dbUrl ? { datasourceUrl: dbUrl } : undefined);

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@khoatom.vn";
  const password = process.env.ADMIN_PASSWORD || "admin123";
  const hash = await bcrypt.hash(password, 10);

  // Chỉ tạo admin nếu chưa tồn tại (KHÔNG ghi đè mật khẩu đã đổi trên production)
  await prisma.admin.upsert({
    where: { email },
    update: {},
    create: { email, passwordHash: hash, name: "Quản trị KHOATOM" },
  });

  await prisma.siteSettings.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      companyName: "CÔNG TY TNHH TMDV CÔNG NGHIỆP HÓA KHOATOM",
      brandName: "KHOATOM",
      tagline: "Năng lượng sạch – Tương lai xanh",
      heroTitleBlue: "GIẢI PHÁP ĐIỆN MẶT TRỜI ÁP MÁI",
      heroTitleRed: "& NĂNG LƯỢNG BỀN VỮNG CHO DOANH NGHIỆP",
      heroSubtitle: "Tư vấn – thiết kế – thi công – bảo trì hệ thống điện mặt trời trọn gói tại Khánh Hòa và khu vực Nam Trung Bộ.",
      heroImage: "/hero.png",
      logoUrl: "/logo.jpg",
      phone1: "0856 264 686",
      phone2: "0345 264 686",
      email: "anhkhoa.phr.07@gmail.com",
      address: "Tân Hội, Bảo An, Khánh Hòa",
      website: "www.khoatom.io.vn",
      hours: "Thứ 2 – Thứ 7: 8:00 – 17:30",
      heroHighlights: "Tiết kiệm chi phí điện,Vận hành ổn định,Phát triển bền vững",
      pricingHeroTitle: "Bảng báo giá lắp đặt điện mặt trời",
      pricingHeroSubtitle: "Giải pháp tối ưu chi phí – Hiệu quả dài lâu – Hoàn vốn nhanh",
      specsHeroTitle: "THÔNG SỐ LẮP ĐẶT & CẤU HÌNH HỆ THỐNG",
      specsHeroSubtitle:
        "KHOATOM cung cấp giải pháp điện mặt trời áp mái tối ưu, hiệu suất cao cho doanh nghiệp, nhà xưởng và hộ gia đình.",
      ctaText: "Nhận tư vấn",
    },
  });

  const navDefaults = [
    { label: "Trang chủ", href: "/", sortOrder: 1 },
    { label: "Dịch vụ", href: "/dich-vu", sortOrder: 2 },
    { label: "Dự án", href: "/#du-an", sortOrder: 3 },
    { label: "Báo giá", href: "/bao-gia", sortOrder: 4 },
    { label: "Hồ sơ năng lực", href: "/ho-so-nang-luc", sortOrder: 5 },
    { label: "HSNL TDC", href: "/ho-so-nang-luc-tdc", sortOrder: 6 },
    { label: "Bảo trì", href: "/#bao-tri", sortOrder: 7 },
    { label: "Giới thiệu", href: "/#gioi-thieu", sortOrder: 8 },
    { label: "Liên hệ", href: "/#lien-he", sortOrder: 9 },
  ];

  if ((await prisma.navItem.count()) === 0) {
    await prisma.navItem.createMany({ data: navDefaults });
  }

  if ((await prisma.service.count()) === 0) {
    await prisma.service.createMany({
      data: [
        { title: "Lắp đặt điện mặt trời áp mái", description: "Giải pháp cho nhà xưởng, doanh nghiệp và hộ gia đình.", icon: "home", sortOrder: 1 },
        { title: "Bảo trì hệ thống", description: "Kiểm tra định kỳ, vệ sinh tấm pin, bảo dưỡng inverter.", icon: "wrench", sortOrder: 2 },
        { title: "Giám sát vận hành", description: "Theo dõi online 24/7, cảnh báo sự cố kịp thời.", icon: "monitor", sortOrder: 3 },
        { title: "Solar Farm", description: "Tư vấn, thiết kế và triển khai trang trại năng lượng.", icon: "farm", sortOrder: 4 },
      ],
    });
  }

  if ((await prisma.benefit.count()) === 0) {
    await prisma.benefit.createMany({
      data: [
        { value: "20% - 30%", label: "Tiết kiệm chi phí điện", sortOrder: 1 },
        { value: "99.5%", label: "Vận hành ổn định", sortOrder: 2 },
        { value: "24/7", label: "Bảo trì & hỗ trợ kỹ thuật", sortOrder: 3 },
        { value: "> 85%", label: "Hiệu suất hệ thống tối ưu", sortOrder: 4 },
        { value: "5 - 10 năm", label: "Bảo hành thiết bị chính hãng", sortOrder: 5 },
        { value: "25+ năm", label: "Tuổi thọ tấm pin Tier 1", sortOrder: 6 },
      ],
    });
  }

  if ((await prisma.pricingPackage.count()) === 0) {
    await prisma.pricingPackage.createMany({
      data: [
        {
          name: "Gói Cơ bản",
          kwp: "5 kWp",
          savings: "~1.200.000 đ/tháng",
          price: "85.000.000 đ",
          features: "12 tấm pin 550W\nInverter Huawei\nKhung nhôm chịu lực\nGiám sát online",
          sortOrder: 1,
        },
        {
          name: "Gói Tiêu chuẩn",
          kwp: "10 kWp",
          savings: "~2.400.000 đ/tháng",
          price: "165.000.000 đ",
          features: "20 tấm pin 550W\nInverter Sungrow\nLắp đặt chuyên nghiệp\nBảo hành 5 năm",
          popular: true,
          sortOrder: 2,
        },
        {
          name: "Gói Nâng cao",
          kwp: "20 kWp",
          savings: "~4.800.000 đ/tháng",
          price: "310.000.000 đ",
          features: "40 tấm pin 550W\nHệ thống 3 pha\nPin lưu trữ tùy chọn\nBảo trì 2 năm miễn phí",
          sortOrder: 3,
        },
      ],
    });
  }

  if ((await prisma.comparisonRow.count()) === 0) {
    await prisma.comparisonRow.createMany({
      data: [
        { category: "Công suất (kWp)", col1: "5", col2: "10", col3: "20", sortOrder: 1 },
        { category: "Số tấm pin (550W)", col1: "10", col2: "20", col3: "40", sortOrder: 2 },
        { category: "Inverter", col1: "Huawei 5kW", col2: "Sungrow 10kW", col3: "Sungrow 20kW", sortOrder: 3 },
        { category: "Giá tham khảo", col1: "85 triệu", col2: "165 triệu", col3: "310 triệu", sortOrder: 6 },
      ],
    });
  }

  if ((await prisma.specSection.count()) === 0) {
    const specs = [
      {
        num: 1,
        title: "QUY TRÌNH KHẢO SÁT",
        items: [
          "Tiếp nhận yêu cầu",
          "Khảo sát thực tế & đo đạc",
          "Phân tích dữ liệu & đề xuất giải pháp",
          "Báo giá & hiệu quả đầu tư",
          "Ký kết & triển khai",
        ],
      },
      {
        num: 2,
        title: "CẤU HÌNH HỆ THỐNG MẪU",
        items: [
          "Hệ thống hòa lưới (Grid-tie)",
          "Công suất: 500 kWp",
          "Sản lượng: ~650.000 kWh/năm",
          "Tỷ suất hiệu suất: > 85%",
          "Tuổi thọ tấm pin: 25+ năm",
        ],
      },
      {
        num: 3,
        title: "THIẾT BỊ CHÍNH",
        items: [
          "Tấm pin: JA Solar / Longi (Tier 1)",
          "Inverter: Huawei / Sungrow",
          "Tủ điện AC/DC: Schneider / LS",
        ],
      },
      {
        num: 4,
        title: "YÊU CẦU DIỆN TÍCH MÁI",
        items: [
          "Diện tích khả dụng: ~3.200 m²",
          "Độ dốc mái: 5° – 15°",
          "Kết cấu: Mái tôn / bê tông",
        ],
      },
      {
        num: 5,
        title: "HƯỚNG LẮP ĐẶT TỐI ƯU",
        items: [
          "Hướng Nam (Bắc bán cầu)",
          "Góc nghiêng tối ưu theo vĩ độ",
          "Tránh bóng che từ công trình lân cận",
        ],
      },
      { num: 6, title: "SƠ ĐỒ ĐẤU NỐI", items: [] },
      {
        num: 7,
        title: "TIÊU CHUẨN AN TOÀN",
        items: [
          "IEC 61215 / IEC 61730",
          "TCVN về hệ thống điện mặt trời",
          "Quy trình an toàn khi thi công",
        ],
      },
    ];
    for (const s of specs) {
      await prisma.specSection.create({
        data: { num: s.num, title: s.title, items: JSON.stringify(s.items), sortOrder: s.num },
      });
    }
  }

  const specTableData = [
    { category: "Tấm pin", spec: "Mono 550W, hiệu suất > 21%", note: "Tier 1", sortOrder: 1 },
    { category: "Inverter", spec: "String / Central 3 pha", note: "IP65 trở lên", sortOrder: 2 },
    { category: "Khung giá", spec: "Nhôm / thép mạ kẽm", note: "Chống ăn mòn", sortOrder: 3 },
    { category: "Cáp DC/AC", spec: "Tiêu chuẩn TCVN", note: "Đúng tiết diện", sortOrder: 4 },
    { category: "Giám sát", spec: "Web + Mobile app", note: "Cảnh báo realtime", sortOrder: 5 },
    { category: "Bảo hành", spec: "5–10 năm thiết bị", note: "25 năm tấm pin", sortOrder: 6 },
  ];
  if ((await prisma.specTableRow.count()) === 0) {
    await prisma.specTableRow.createMany({ data: specTableData });
  }

  if ((await prisma.processStep.count()) === 0) {
    await prisma.processStep.createMany({
      data: [
        { stepNumber: 1, title: "Tiếp nhận yêu cầu", sortOrder: 1 },
        { stepNumber: 2, title: "Khảo sát hiện trường", sortOrder: 2 },
        { stepNumber: 3, title: "Bảo trì & sửa chữa", sortOrder: 3 },
        { stepNumber: 4, title: "Bàn giao & hướng dẫn", sortOrder: 4 },
        { stepNumber: 5, title: "Giám sát vận hành", sortOrder: 5 },
      ],
    });
  }

  if ((await prisma.project.count()) === 0) {
    await prisma.project.createMany({
      data: [
        {
          title: "Vệ sinh tấm pin & O&M NMĐMT Sơn Mỹ 3.1 (50 MWp)",
          location: "Sơn Mỹ, Bình Thuận",
          capacity: "50 MWp",
          imageUrl: "/images/sectors/sector-nmdmt.jpg",
          sortOrder: 1,
        },
        {
          title: "Quản lý vận hành & SCADA Cụm ĐMT Trà Co, Bác Ái, Khánh Hòa",
          location: "Bác Ái, Khánh Hòa",
          capacity: "6 Trạm · SCADA",
          imageUrl: "/images/projects/solar-farm-myson.jpg",
          sortOrder: 2,
        },
        {
          title: "Hạ tầng nguồn & Trạm sạc VinFast Bảo An, Khánh Hòa",
          location: "Bảo An, Khánh Hòa",
          capacity: "150 kWp",
          imageUrl: "/images/sketchup/sketchup-solar-canopy.png",
          sortOrder: 3,
        },
        {
          title: "Chung cư CC1 – NMNĐ Vĩnh Tân 4, phường Đông Hải, tỉnh Khánh Hòa",
          location: "Phường Đông Hải, Khánh Hòa",
          capacity: "Đo đếm & O&M",
          imageUrl: "/images/projects/vinh-tan-4.jpg",
          sortOrder: 4,
        },
        {
          title: "Cải tạo hạ tầng Tổ hợp Muối BIM – Quán Thẻ & NMĐMT Thiên Tân 1.4",
          location: "Quán Thẻ, Ninh Thuận / Khánh Hòa",
          capacity: "Hạ tầng & O&M",
          imageUrl: "/images/projects/muoi-bim-quan-the.jpg",
          sortOrder: 5,
        },
        {
          title: "Hệ thống Điện mặt trời Áp mái & Lưu trữ Hybrid Khánh Hòa",
          location: "Cà Ná · Nha Trang, Khánh Hòa",
          capacity: "6.6 – 15 kWp / Hybrid",
          imageUrl: "/images/projects/chu-xuan-ca-na.jpg",
          sortOrder: 6,
        },
      ],
    });
  } else {
    // Đồng bộ tên dự án chuẩn theo hợp đồng thực tế cho các bản ghi seed mặc định cũ (không đụng dự án do admin tự thêm)
    const legacyRenames: {
      oldTitle: string;
      title: string;
      location: string;
      capacity: string;
      imageUrl: string;
    }[] = [
      {
        oldTitle: "Hệ thống điện mặt trời áp mái SM3.1 Sơn Mỹ",
        title: "Vệ sinh tấm pin & O&M NMĐMT Sơn Mỹ 3.1 (50 MWp)",
        location: "Sơn Mỹ, Bình Thuận",
        capacity: "50 MWp",
        imageUrl: "/images/sectors/sector-nmdmt.jpg",
      },
      {
        oldTitle: "Giám sát SCADA & AI Chatbot Solar Trà Cổ",
        title: "Quản lý vận hành & SCADA Cụm ĐMT Trà Co, Bác Ái, Khánh Hòa",
        location: "Bác Ái, Khánh Hòa",
        capacity: "6 Trạm · SCADA",
        imageUrl: "/images/projects/solar-farm-myson.jpg",
      },
      {
        oldTitle: "Trạm sạc VinFast & Năng lượng Bảo An",
        title: "Hạ tầng nguồn & Trạm sạc VinFast Bảo An, Khánh Hòa",
        location: "Bảo An, Khánh Hòa",
        capacity: "150 kWp",
        imageUrl: "/images/sketchup/sketchup-solar-canopy.png",
      },
      {
        oldTitle: "Bảo trì & Vận hành O&M VT4&4E Đông Hải",
        title: "Chung cư CC1 – NMNĐ Vĩnh Tân 4, phường Đông Hải, tỉnh Khánh Hòa",
        location: "Phường Đông Hải, Khánh Hòa",
        capacity: "Đo đếm & O&M",
        imageUrl: "/images/projects/vinh-tan-4.jpg",
      },
      {
        oldTitle: "Hệ thống điện mặt trời khu vực Quán Thẻ",
        title: "Cải tạo hạ tầng Tổ hợp Muối BIM – Quán Thẻ & NMĐMT Thiên Tân 1.4",
        location: "Quán Thẻ, Ninh Thuận / Khánh Hòa",
        capacity: "Hạ tầng & O&M",
        imageUrl: "/images/projects/muoi-bim-quan-the.jpg",
      },
      {
        oldTitle: "Hệ thống Hybrid lưu trữ hộ gia đình Nha Trang",
        title: "Hệ thống Điện mặt trời Áp mái & Lưu trữ Hybrid Khánh Hòa",
        location: "Cà Ná · Nha Trang, Khánh Hòa",
        capacity: "6.6 – 15 kWp / Hybrid",
        imageUrl: "/images/projects/chu-xuan-ca-na.jpg",
      },
    ];

    for (const item of legacyRenames) {
      await prisma.project.updateMany({
        where: { title: item.oldTitle },
        data: {
          title: item.title,
          location: item.location,
          capacity: item.capacity,
          imageUrl: item.imageUrl,
        },
      });
    }
  }

  // Dữ liệu máy tính giá điện từ Excel (chỉ nạp lần đầu khi bảng đang trống)
  if ((await prisma.evnElectricityRate.count()) === 0) {
    await prisma.evnElectricityRate.createMany({ data: excelSeed.evn });
  }
  if ((await prisma.calculatorParam.count()) === 0) {
    await prisma.calculatorParam.createMany({ data: excelSeed.calculatorParams });
  }
  if ((await prisma.calculatorBatteryRow.count()) === 0) {
    await prisma.calculatorBatteryRow.createMany({ data: excelSeed.batteryRows });
  }
  if ((await prisma.customerInputField.count()) === 0) {
    await prisma.customerInputField.createMany({ data: excelSeed.fields });
  }
  if ((await prisma.calculatorDocRow.count()) === 0) {
    await prisma.calculatorDocRow.createMany({ data: excelSeed.docs });
  }

  console.log("✅ Seed check hoàn tất (idempotent — an toàn với dữ liệu hiện có)");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
