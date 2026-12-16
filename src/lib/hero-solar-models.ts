export type HeroSolarModel = {
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  imageUrl: string;
};

export const HERO_SOLAR_MODELS: HeroSolarModel[] = [
  {
    id: "rural-ev",
    shortLabel: "1. Nông thôn + Xe điện",
    title: "Nhà ở Nông thôn kết hợp ĐMT & Sạc xe điện",
    subtitle: "Mái ngói mát hơn, tự chủ nguồn điện sinh hoạt & sạc xe điện ngay tại sân nhà",
    imageUrl: "/images/hero-models/model-1-rural-ev.jpg",
  },
  {
    id: "modern-villa",
    shortLabel: "2. Nhà hiện đại",
    title: "Biệt thự / Nhà phố hiện đại Hybrid & Garage xe điện",
    subtitle: "Thiết kế tinh tế, lưu trữ dự phòng chống mất điện cho toàn bộ ngôi nhà thông minh",
    imageUrl: "/images/hero-models/model-2-modern-villa.jpg",
  },
  {
    id: "aquaculture",
    shortLabel: "3. Nuôi tôm cá thủy sản",
    title: "Mô hình Nuôi tôm cá Thủy sản & Kho bãi mái ĐMT",
    subtitle: "Cấp điện ổn định cho quạt oxy, bơm nước ao nuôi — tối ưu chi phí vận hành vùng biển",
    imageUrl: "/images/hero-models/model-3-aquaculture.jpg",
  },
  {
    id: "workshop-ev",
    shortLabel: "4. Xưởng sắt thép/gỗ",
    title: "Nhà xưởng Gia công Sắt thép, Gỗ & Xe tải/xe nâng điện",
    subtitle: "Giảm mạnh tiền điện giờ cao điểm sản xuất, làm mát mái tôn & sạc đội xe điện",
    imageUrl: "/images/hero-models/model-4-workshop-ev.jpg",
  },
  {
    id: "garden-greenhouse",
    shortLabel: "5. Nhà vườn trồng hoa",
    title: "Nhà vườn Trồng hoa, Cây cảnh & Nông nghiệp Công nghệ cao",
    subtitle: "Kết hợp mái che lấy sáng thông minh & cấp điện bơm tưới phun sương tự động",
    imageUrl: "/images/hero-models/model-5-garden-greenhouse.jpg",
  },
  {
    id: "livestock-farm",
    shortLabel: "6. Trang trại chăn nuôi",
    title: "Trang trại Chăn nuôi Gia súc, Gia cầm mái ĐMT",
    subtitle: "Hạ nhiệt mái chuồng trại tự nhiên, duy trì liên tục quạt làm mát & thông gió",
    imageUrl: "/images/hero-models/model-6-livestock-farm.jpg",
  },
  {
    id: "homestay-resort",
    shortLabel: "7. Homestay & Resort",
    title: "Khách sạn, Homestay & Resort ven biển",
    subtitle: "Tối ưu chi phí điện kinh doanh lưu trú, hồ bơi và sạc xe điện du lịch chuẩn ven biển",
    imageUrl: "/images/hero-models/model-7-homestay-resort.jpg",
  },
  {
    id: "ev-charging-cafe",
    shortLabel: "8. Trạm sạc EV + Cafe",
    title: "Trạm sạc Xe điện (Solar Carport) kết hợp Quán Cà phê",
    subtitle: "Mái che năng lượng mặt trời vừa tạo bóng mát vừa gia tăng doanh thu dịch vụ kép",
    imageUrl: "/images/hero-models/model-8-ev-cafe.jpg",
  },
  {
    id: "office-hq",
    shortLabel: "9. Văn phòng công ty",
    title: "Văn phòng Công sở & Tòa nhà Doanh nghiệp xanh",
    subtitle: "Khớp hoàn hảo giờ nắng và giờ làm việc hành chính — giảm sâu hóa đơn điều hòa & chiếu sáng",
    imageUrl: "/images/hero-models/model-9-office.jpg",
  },
  {
    id: "school-kindergarten",
    shortLabel: "10. Trường học / Mẫu giáo",
    title: "Trường học & Trường Mẫu giáo Năng lượng xanh",
    subtitle: "Mái pin chống nóng phòng học, tạo sân chơi râm mát và lan tỏa giáo dục xanh bền vững",
    imageUrl: "/images/hero-models/model-10-school.jpg",
  },
  {
    id: "auto-garage",
    shortLabel: "11. Garage ô tô",
    title: "Garage Sửa chữa, Chăm sóc Ô tô & Trạm dịch vụ EV",
    subtitle: "Cấp điện ổn định cho cầu nâng, máy nén khí, buồng sơn & trạm sạc xe điện ban ngày",
    imageUrl: "/images/hero-models/model-11-auto-garage.jpg",
  },
  {
    id: "supermarket-mall",
    shortLabel: "12. Siêu thị / TTTM",
    title: "Siêu thị & Trung tâm Thương mại mái ĐMT + Bãi xe Solar",
    subtitle: "Cắt đỉnh giá điện kinh doanh cho hệ thống kho lạnh, điều hòa trung tâm và chiếu sáng",
    imageUrl: "/images/hero-models/model-12-supermarket-mall.jpg",
  },
  {
    id: "traditional-market",
    shortLabel: "13. Chợ truyền thống",
    title: "Chợ tập trung & Chợ truyền thống mái Điện mặt trời",
    subtitle: "Hạ nhiệt không gian chợ thoáng mát, tự chủ nguồn điện quạt thông gió và chiếu sáng sạp hàng",
    imageUrl: "/images/hero-models/model-13-market.jpg",
  },
  {
    id: "rural-streetlights",
    shortLabel: "14. Đèn đường NLMT",
    title: "Đường Nông thôn mới & Hệ thống Đèn đường Năng lượng mặt trời",
    subtitle: "Thắp sáng đường quê văn minh, an toàn 0 đồng tiền điện — thi công gọn không cần kéo dây lưới",
    imageUrl: "/images/hero-models/model-14-rural-streetlight.jpg",
  },
];
