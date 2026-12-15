export type SectorScopeGroup = {
  title: string;
  items: string[];
};

export type EnergySector = {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: "power-plants" | "rooftop" | "technical";
  summary: string;
  detailedOverview: string[];
  highlights: string[];
  scopeGroups: SectorScopeGroup[];
  standards: string[];
  typicalMetrics: { label: string; value: string }[];
  imageUrl: string;
  imageAlt: string;
  badge: string;
  href: string;
};

export const ENERGY_SECTORS: EnergySector[] = [
  {
    id: "nmdmt",
    code: "NMĐMT",
    title: "Quản lý vận hành Nhà máy Điện Mặt Trời (NMĐMT)",
    shortTitle: "NMĐMT – Điện mặt trời",
    category: "power-plants",
    summary:
      "Vận hành & bảo trì O&M toàn diện nhà máy điện mặt trời quy mô MWp theo chuẩn EVN & IEC: kiểm tra tủ AC/DC, trạm nâng áp, quét nhiệt FLIR, đo đường cong I-V và tối ưu tỷ suất hiệu suất PR.",
    detailedOverview: [
      "KHOATOM cung cấp dịch vụ Quản lý Vận hành & Bảo dưỡng (O&M) trọn gói cho các Nhà máy Điện Mặt Trời (NMĐMT) nối lưới trung áp/cao áp tại Khánh Hòa, Ninh Thuận, Bình Thuận và khu vực Nam Trung Bộ. Đội ngũ kỹ sư vận hành nắm vững quy trình thao tác điều độ A0/A2, tối ưu độ khả dụng thiết bị (AF) và tỷ suất hiệu suất (PR).",
      "Bên cạnh trực vận hành 24/7, chúng tôi thực hiện đầy đủ các hạng mục bảo dưỡng phòng ngừa, thí nghiệm định kỳ thiết bị nhất/nhị thứ, cài đặt khung giờ công tơ đo đếm theo QĐ 963/QĐ-BCT & QĐ 2892/QĐ-BCT, phát hiện sớm suy giảm chuỗi pin bằng camera nhiệt FLIR và xử lý sự cố nhanh tại hiện trường.",
    ],
    highlights: [
      "Vận hành ca trực 24/7 & báo cáo sản lượng chuẩn A0/A2",
      "Quét nhiệt hồng ngoại FLIR & phát hiện điểm nóng (Hotspot)",
      "Bảo dưỡng định kỳ Inverter tập trung / String & trạm biến áp",
    ],
    scopeGroups: [
      {
        title: "Vận hành thường xuyên & Giám sát",
        items: [
          "Trực ca vận hành 24/7, theo dõi công suất phát & điều độ giảm phát theo lệnh A0/A2",
          "Kiểm tra tình trạng tủ Combiner Box, Inverter trung tâm/String và trạm biến áp nâng áp",
          "Lập báo cáo sản lượng ngày/tháng, phân tích tổn thất và tỷ suất hiệu suất (PR)",
        ],
      },
      {
        title: "Bảo dưỡng định kỳ & Chẩn đoán kỹ thuật",
        items: [
          "Quét nhiệt hồng ngoại FLIR toàn nhà máy phát hiện lỗi điểm nóng, hỏng diode, lỏng đầu cốt MC4",
          "Đo đường cong I-V, đo điện trở cách điện cáp DC/AC và kiểm định điện trở tiếp địa",
          "Vệ sinh tấm pin PV định kỳ, phát quang thảm thực vật, bảo dưỡng hệ thống hàng rào & camera",
        ],
      },
      {
        title: "Sửa chữa khắc phục & Tuân thủ EVN",
        items: [
          "Thay thế vật tư dự phòng chính hãng: MC4, cầu chì DC, SPD chống sét, quạt làm mát Inverter",
          "Phối hợp đơn vị thí nghiệm kiểm định công tơ đo đếm & cập nhật khung giờ biểu giá mới EVN",
          "Tuân thủ nghiêm ngặt quy trình an toàn điện, PCCC và quy chuẩn HSE nhà máy điện",
        ],
      },
    ],
    standards: [
      "IEC 62446-1 / IEC 61724 (Kiểm định & giám sát hiệu suất PV)",
      "Thông tư 05/2025/TT-BCT & Thông tư 06/2025/TT-BCT (Vận hành & điều độ)",
      "Quyết định 963/QĐ-BCT & 2892/QĐ-BCT (Khung giờ công tơ & biểu giá điện)",
    ],
    typicalMetrics: [
      { label: "Độ khả dụng (AF)", value: "98.5% – 99.5%" },
      { label: "Phản ứng sự cố", value: "< 2 giờ tại chỗ" },
      { label: "Chu kỳ quét nhiệt", value: "Định kỳ 6 tháng" },
      { label: "An toàn HSE", value: "100% tuân thủ" },
    ],
    imageUrl: "/images/sectors/sector-nmdmt.jpg",
    imageAlt: "Kỹ sư KHOATOM vận hành và kiểm tra Nhà máy Điện mặt trời NMĐMT tại Khánh Hòa và Nam Trung Bộ",
    badge: "Solar Farm O&M",
    href: "/linh-vuc/nmdmt",
  },
  {
    id: "nmdg",
    code: "NMĐG",
    title: "Dịch vụ kỹ thuật & O&M Nhà máy Điện Gió (NMĐG)",
    shortTitle: "NMĐG – Điện gió",
    category: "power-plants",
    summary:
      "Hỗ trợ quản lý vận hành, kiểm tra trạm biến áp nâng áp 22/110/220 kV, đường dây truyền tải, hệ thống tiếp địa chống sét và hạ tầng kỹ thuật khu vực tổ hợp năng lượng ven biển.",
    detailedOverview: [
      "Các Nhà máy Điện Gió (NMĐG) trên bờ và ven biển khu vực Nam Trung Bộ (Ninh Thuận, Bình Thuận, Khánh Hòa, Tây Nguyên) vận hành trong điều kiện gió mạnh và độ mặn cao, đòi hỏi quy trình bảo trì điện – cơ – trạm biến áp cực kỳ chặt chẽ để đảm bảo độ khả dụng tua-bin và lưới đấu nối.",
      "Đội ngũ kỹ sư KHOATOM thực hiện dịch vụ kỹ thuật BOP (Balance of Plant): quản lý vận hành trạm biến áp nâng áp 22/110/220 kV, kiểm tra tủ trung thế RMU chân trụ tua-bin, đường dây cáp ngầm/trên không, hệ thống SCADA giám sát tua-bin, chống ăn mòn muối biển và bảo trì hạ tầng đường giao thông nội bộ.",
    ],
    highlights: [
      "Bảo trì trạm nâng áp, tủ RMU, máy cắt & hệ thống rơ-le bảo vệ",
      "Giám sát SCADA & cảnh báo sự cố từ xa liên tục 24/7",
      "Chống ăn mòn muối biển & kiểm định an toàn định kỳ",
    ],
    scopeGroups: [
      {
        title: "Trạm biến áp nâng áp & Lưới đấu nối (BOP)",
        items: [
          "Vận hành, kiểm tra định kỳ máy biến áp lực 110/220 kV, máy cắt SF6, dao cách ly và tủ RMU 22/35 kV",
          "Đo phóng điện cục bộ (PD), đo dòng rò chống sét van và kiểm tra tiếp địa chân trụ tua-bin",
          "Thí nghiệm rơ-le bảo vệ, kiểm tra hệ thống ắc-quy tự dùng DC và máy phát dự phòng",
        ],
      },
      {
        title: "Hạ tầng tua-bin gió & Chống ăn mòn ven biển",
        items: [
          "Kiểm tra kết cấu móng trụ, sơn chống ăn mòn muối biển, hệ thống chiếu sáng & báo không",
          "Hỗ trợ công tác kiểm tra cáp động lực, cáp quang truyền thông giữa các trụ tua-bin về phòng điều khiển",
          "Bảo dưỡng hệ thống điều hòa, hút ẩm tủ điện chân trụ và phòng thiết bị điều khiển",
        ],
      },
      {
        title: "Giám sát điều độ & Bảo trì hạ tầng tổ hợp",
        items: [
          "Theo dõi dữ liệu gió, công suất phát từng trụ trên SCADA và báo cáo vận hành định kỳ",
          "Sửa chữa, gia cố đường công vụ, mương thoát nước và hạ tầng phụ trợ khu vực trang trại gió",
          "Phối hợp kiểm định thiết bị đo đếm điện năng & tuân thủ nghiêm quy định an toàn làm việc trên cao",
        ],
      },
    ],
    standards: [
      "IEC 61400 (Tiêu chuẩn quốc tế về hệ thống tua-bin gió & an toàn vận hành)",
      "QCVN 01:2020/BCT (Quy chuẩn kỹ thuật quốc gia về an toàn điện)",
      "Thông tư 05/2025/TT-BCT (Hệ thống truyền tải, phân phối & đo đếm điện năng)",
    ],
    typicalMetrics: [
      { label: "Cấp điện áp trạm", value: "22 kV – 220 kV" },
      { label: "Độ khả dụng BOP", value: "> 99.0%" },
      { label: "Kiểm tra chống sét", value: "Trước mùa mưa bão" },
      { label: "Khu vực triển khai", value: "Nam Trung Bộ & Tây Nguyên" },
    ],
    imageUrl: "/images/sectors/sector-nmdg.jpg",
    imageAlt: "Kỹ sư nữ và nam người Việt Nam của KHOATOM kiểm tra trạm biến áp tại Nhà máy Điện Gió ven biển",
    badge: "Wind Power & Substation",
    href: "/linh-vuc/nmdg",
  },
  {
    id: "nmnd-nmtd",
    code: "NMNĐ · NMTĐ",
    title: "Bảo trì, Sửa chữa Nhà máy Nhiệt điện (NMNĐ) & Thủy điện (NMTĐ)",
    shortTitle: "NMNĐ & NMTĐ – Nhiệt điện · Thủy điện",
    category: "power-plants",
    summary:
      "Thực hiện hạng mục Tiểu tu – Trung tu – Đại tu hệ thống điện, cơ khí phụ trợ, bơm công nghiệp, hệ thống máng cáp, tủ bảng điện và thí nghiệm đóng điện cho các nhà máy điện truyền thống.",
    detailedOverview: [
      "Kế thừa kinh nghiệm trực tiếp thi công, bảo dưỡng và sửa chữa nhiều hạng mục cơ – điện tại các nhà máy điện lớn như Nhà máy Nhiệt điện Vĩnh Tân 4 và các nhà máy thủy điện khu vực miền Trung – Tây Nguyên, KHOATOM cung cấp giải pháp bảo trì linh hoạt, đúng tiến độ trong các đợt dừng máy Tiểu tu, Trung tu và Đại tu.",
      "Chúng tôi đảm nhận từ bảo dưỡng động cơ điện, bơm chìm công nghiệp, cải tạo hệ thống máng cáp – tủ phân phối động lực, vệ sinh công nghiệp thiết bị điện cho đến thí nghiệm hiệu chỉnh rơ-le, máy biến áp và hỗ trợ cài đặt công tơ giao nhận điện theo quy định mới của EVNEPTC.",
    ],
    highlights: [
      "Kinh nghiệm thực tế bảo trì sửa chữa tại Nhà máy Nhiệt điện Vĩnh Tân 4",
      "Bảo dưỡng bơm chìm, máng cáp, tủ động lực & hệ thống chiếu sáng công nghiệp",
      "Đáp ứng nghiêm ngặt quy trình an toàn HSE & tiến độ dừng máy",
    ],
    scopeGroups: [
      {
        title: "Tiểu tu – Trung tu – Đại tu hệ thống điện",
        items: [
          "Bảo dưỡng, vệ sinh và thí nghiệm tủ hợp bộ trung thế/hạ thế, thanh cái và máy cắt công suất lớn",
          "Cải tạo, thay mới hệ thống máng cáp điện, kéo rải cáp động lực – cáp điều khiển đạt chuẩn chống cháy",
          "Kiểm tra nhiệt độ tiếp xúc, siết lực đầu cốt và hiệu chuẩn thiết bị đo lường, bảo vệ",
        ],
      },
      {
        title: "Cơ khí phụ trợ, Bơm công nghiệp & Hạ tầng nhà máy",
        items: [
          "Bảo dưỡng, đại tu bơm chìm, bơm nước làm mát, van công nghiệp và động cơ truyền động",
          "Sửa chữa cửa cuốn công nghiệp, kết cấu thép phụ trợ, nhà tiền chế và hệ thống thoát nước",
          "Cung cấp vật tư thay thế, phụ tùng cơ điện chính hãng đáp ứng nhanh tiến độ dừng tổ máy",
        ],
      },
      {
        title: "Thí nghiệm đóng điện & An toàn HSE",
        items: [
          "Phối hợp thử nghiệm, kiểm định hệ thống đo đếm và cài đặt khung giờ công tơ theo QĐ 963/QĐ-BCT",
          "Thiết lập biện pháp thi công (MOS), đánh giá rủi ro (JSA) và kiểm soát phiếu công tác chặt chẽ",
          "Bàn giao đầy đủ hồ sơ hoàn công, biên bản thí nghiệm và bảo hành kỹ thuật sau sửa chữa",
        ],
      },
    ],
    standards: [
      "TCVN / IEC về thí nghiệm thiết bị điện trạm biến áp & nhà máy điện",
      "Quy trình an toàn điện Tập đoàn Điện lực Việt Nam (EVN)",
      "Hệ thống kiểm soát chất lượng & an toàn lao động HSE công trường nhiệt điện / thủy điện",
    ],
    typicalMetrics: [
      { label: "Hạng mục thực tế", value: "NMNĐ Vĩnh Tân 4 & cụm NMTĐ" },
      { label: "Chế độ thi công", value: "Tiểu tu · Trung tu · Đại tu" },
      { label: "An toàn công trường", value: "0 sự cố HSE" },
      { label: "Tiến độ bàn giao", value: "Đúng mốc dừng máy" },
    ],
    imageUrl: "/images/sectors/sector-nmnd-nmtd.jpg",
    imageAlt: "Kỹ sư nữ và nam Việt Nam kiểm tra tủ điều khiển tua-bin và thiết bị điện tại Nhà máy Nhiệt điện và Thủy điện",
    badge: "Thermal & Hydro O&M",
    href: "/linh-vuc/nmnd-nmtd",
  },
  {
    id: "rooftop-hybrid",
    code: "ÁP MÁI · HYBRID",
    title: "Điện mặt trời Áp mái & Lưu trữ Hybrid (Lumentree / Deye / Sofar)",
    shortTitle: "Áp mái & Pin lưu trữ Hybrid",
    category: "rooftop",
    summary:
      "Tư vấn, thiết kế và lắp đặt trọn gói hệ thống điện mặt trời áp mái hòa lưới, Hybrid có lưu trữ Lithium và bơm năng lượng mặt trời cho hộ gia đình, cơ sở kinh doanh và nhà xưởng 3 pha.",
    detailedOverview: [
      "KHOATOM là đối tác triển khai chính thức thiết bị chính hãng từ các thương hiệu Inverter và tấm pin hàng đầu thế giới (Huawei, Solis, Sungrow, Deye, Lumentree, Growatt, AIKO, Trina, LONGi, Canadian, JA Solar), đồng hành cùng đối tác phân phối Vietnam Solar — bảo hành/bảo trì lắp đặt 02 năm và hỗ trợ bảo hành thiết bị theo chính sách Nhà sản xuất.",
      "Mọi hệ thống áp mái sau khi nghiệm thu đều được tích hợp giám sát trực quan qua ứng dụng di động và nền tảng Lumentree.app, giúp chủ đầu tư theo dõi sản lượng PV, trạng thái nạp/xả pin Lithium và số tiền tiết kiệm theo biểu giá điện 5 bậc mới của EVN.",
    ],
    highlights: [
      "Giám sát trực quan từng giây trên nền tảng Lumentree / App di động",
      "Cấu hình Hybrid chống mất điện, cắt đỉnh giá điện giờ cao điểm EVN",
      "Hoàn vốn nhanh 3 – 5 năm, bảo hành/bảo trì lắp đặt 02 năm & hỗ trợ BH thiết bị theo NSX",
    ],
    scopeGroups: [
      {
        title: "Hệ thống Hòa lưới bám tải & Hybrid hộ gia đình",
        items: [
          "Cấu hình 5 kWp – 15 kWp tối ưu cho biểu giá điện 5 bậc mới theo QĐ 2892/QĐ-BCT",
          "Pin lưu trữ Lithium 5 kWh – 20 kWh chống cúp điện tức thì (chuyển mạch < 10 ms)",
          "Khung nhôm anod chống ăn mòn muối biển, thẩm mỹ cao trên mái ngói & mái tôn",
        ],
      },
      {
        title: "Hệ thống 3 pha Nhà xưởng, Khách sạn & Bơm Solar",
        items: [
          "Giải pháp 30 kWp – 500 kWp cắt đỉnh giờ cao điểm sản xuất (3.586 đ/kWh) & kinh doanh (5.313 đ/kWh)",
          "Hệ thống bơm năng lượng mặt trời 3 pha 18.5 kW – 30 kW cho trang trại & công nghiệp",
          "Hỗ trợ trọn gói thủ tục thông báo / đăng ký lắp đặt điện mặt trời tự sản tự tiêu",
        ],
      },
      {
        title: "Giám sát thông minh & Hậu mãi minh bạch",
        items: [
          "Bàn giao tài khoản giám sát Lumentree.app / FusionSolar / SolisCloud ngay khi đóng điện",
          "KHOATOM bảo hành/bảo trì lắp đặt 02 năm và hỗ trợ bảo hành thiết bị chính hãng theo Nhà sản xuất",
          "Kiểm tra, vệ sinh tấm pin và khắc phục sửa chữa theo yêu cầu tận nơi tại Khánh Hòa – Ninh Thuận",
        ],
      },
    ],
    standards: [
      "Nghị định về phát triển điện mặt trời mái nhà tự sản tự tiêu",
      "Biểu giá bán lẻ điện mới EVN theo QĐ 2892/QĐ-BCT (từ 01/11/2026)",
      "IEC 61215 / IEC 61730 / IEC 62109 (An toàn tấm pin & biến tần)",
    ],
    typicalMetrics: [
      { label: "Suất đầu tư hòa lưới", value: "10 – 16 triệu/kWp" },
      { label: "Thời gian hoàn vốn", value: "3.0 – 5.0 năm" },
      { label: "BH & bảo trì lắp đặt", value: "02 năm (TB theo NSX)" },
      { label: "Giám sát từ xa", value: "Lumentree / Cloud 24/7" },
    ],
    imageUrl: "/images/sectors/sector-rooftop-hybrid.jpg",
    imageAlt: "Hệ thống điện mặt trời áp mái và biến tần Hybrid lưu trữ do KHOATOM thi công",
    badge: "Rooftop Solar & Storage",
    href: "/du-an",
  },
  {
    id: "scada-occ",
    code: "SCADA · OCC",
    title: "Hệ thống SCADA, Giám sát từ xa & Trạm sạc thông minh",
    shortTitle: "SCADA & Trạm sạc EV",
    category: "technical",
    summary:
      "Thiết kế, lập trình và tích hợp hệ thống SCADA thu thập dữ liệu thời gian thực, cảnh báo AI Chatbot vận hành, kết nối điều độ và thi công hạ tầng trạm sạc xe điện công suất lớn.",
    detailedOverview: [
      "Chuyển đổi số vận hành là chìa khóa giảm tổn thất sản lượng và nhân sự trực ca tại các nhà máy điện mặt trời, điện gió và cụm công trình năng lượng phân tán. KHOATOM triển khai giải pháp SCADA / OCC thu thập dữ liệu thời gian thực (IEC 60870-5-104, Modbus TCP/RTU, MQTT), trực quan hóa sơ đồ một sợi và tích hợp AI Chatbot cảnh báo sự cố tức thời qua Zalo/Telegram.",
      "Song song với mảng SCADA, chúng tôi thiết kế và thi công trọn gói hạ tầng nguồn điện, tủ phân phối, tiếp địa an toàn và lắp đặt các trạm sạc nhanh xe điện (như Trạm sạc VinFast Bảo An) đáp ứng khung biểu giá điện sạc xe điện mới theo Quyết định 2892/QĐ-BCT.",
    ],
    highlights: [
      "Tích hợp SCADA & AI Chatbot cảnh báo bất thường sản lượng theo thời gian thực",
      "Triển khai hạ tầng nguồn & trạm sạc nhanh VinFast chuẩn an toàn",
      "Lưu trữ lịch sử dữ liệu vận hành, phân tích tổn thất & tự động hóa báo cáo",
    ],
    scopeGroups: [
      {
        title: "Tích hợp SCADA & Trung tâm giám sát OCC",
        items: [
          "Lập trình giao diện HMI/SCADA sơ đồ một sợi, giám sát thời gian thực công suất, điện áp, cosφ",
          "Kết nối truyền số liệu về Trung tâm điều độ A0/A2 chuẩn giao thức IEC 60870-5-104 / DNP3",
          "Tích hợp AI Chatbot tự động tổng hợp báo cáo sản lượng & bắn cảnh báo lỗi Inverter/Trip máy cắt",
        ],
      },
      {
        title: "Bảo mật mạng OT & Lưu trữ dữ liệu Historian",
        items: [
          "Thiết kế phân vùng mạng điều khiển công nghiệp (Firewall/Router công nghiệp chuẩn bảo mật)",
          "Lưu trữ chuỗi thời gian (Historian) phục vụ truy vết sự cố SOE và phân tích suy giảm hiệu suất",
          "Hiệu chỉnh đồng bộ thời gian GPS/NTP và kiểm thử liên động tín hiệu SCADA từ hiện trường",
        ],
      },
      {
        title: "Hạ tầng nguồn & Trạm sạc xe điện (EV Charging)",
        items: [
          "Khảo sát phụ tải, thiết kế trạm biến áp/tủ nguồn tổng và cấp nguồn cho trụ sạc nhanh DC/AC",
          "Thi công tiếp địa, chống sét lan truyền, biển báo PCCC và nghiệm thu an toàn vận hành",
          "Tối ưu kết hợp mái che điện mặt trời áp mái + pin lưu trữ cho trạm sạc xe điện",
        ],
      },
    ],
    standards: [
      "IEC 60870-5-104 / IEC 61850 / Modbus TCP-RTU (Truyền thông SCADA điện lực)",
      "Quy định kết nối hệ thống SCADA/EMS & điều khiển công suất tác dụng/phản kháng EVN",
      "Biểu giá điện sạc xe điện mới theo Mục 3.2 QĐ 2892/QĐ-BCT",
    ],
    typicalMetrics: [
      { label: "Độ trễ cập nhật", value: "Thời gian thực (< 2s)" },
      { label: "Cảnh báo thông minh", value: "AI Chatbot 24/7" },
      { label: "Dự án tiêu biểu", value: "SCADA Cụm ĐMT Trà Co · EV Bảo An" },
      { label: "Giao thức hỗ trợ", value: "IEC-104 · Modbus · MQTT" },
    ],
    imageUrl: "/images/sectors/sector-scada-om.jpg",
    imageAlt: "Hai kỹ sư nữ Việt Nam vận hành trung tâm giám sát SCADA điện mặt trời và điện gió",
    badge: "Smart Monitoring",
    href: "/linh-vuc/scada-occ",
  },
  {
    id: "cleaning-testing",
    code: "O&M · VSCN",
    title: "Vệ sinh tấm pin PV, Thí nghiệm hiệu chỉnh & Cải tạo hạ tầng",
    shortTitle: "Vệ sinh PV & Thí nghiệm điện",
    category: "technical",
    summary:
      "Dịch vụ vệ sinh công nghiệp tấm pin năng lượng mặt trời, vệ sinh tủ Inverter, quét nhiệt drone, thí nghiệm hiệu chỉnh thiết bị điện và thi công hoàn thiện hạ tầng công nghiệp – cánh đồng muối.",
    detailedOverview: [
      "Bụi bẩn, phân chim và hơi muối biển tại khu vực duyên hải miền Trung có thể làm suy giảm 12% – 25% sản lượng điện mặt trời và gây điểm nóng (hotspot) làm hỏng vĩnh viễn tấm pin. KHOATOM cung cấp dịch vụ vệ sinh tấm pin PV chuyên nghiệp bằng bàn chải xoay chuyên dụng, nước sạch áp lực kiểm soát và kết hợp bay Drone quét nhiệt hồng ngoại FLIR.",
      "Ngoài ra, đội ngũ kỹ thuật của chúng tôi thực hiện thí nghiệm hiệu chỉnh thiết bị điện công nghiệp, vệ sinh bảo dưỡng tủ Inverter/máy lạnh phòng điện, và thi công xây lắp – cải tạo hạ tầng cho các khu công nghiệp, nhà xưởng và tổ hợp sản xuất muối – năng lượng tái tạo.",
    ],
    highlights: [
      "Tăng 10% – 22% sản lượng sau vệ sinh tấm pin định kỳ vùng bụi/muối biển",
      "Thí nghiệm cách điện, điện trở tiếp địa, camera nhiệt FLIR chuyên dụng",
      "Thi công cải tạo hạ tầng, nhà tiền chế & hệ thống phụ trợ công nghiệp",
    ],
    scopeGroups: [
      {
        title: "Vệ sinh công nghiệp tấm pin PV & Inverter",
        items: [
          "Vệ sinh tấm pin bằng chổi xoay mềm chuyên dụng (không gây xước kính, không tạo vi nứt cell)",
          "Vệ sinh bên trong tủ Inverter, thay lọc bụi, kiểm tra quạt tản nhiệt và bảo dưỡng điều hòa phòng điện",
          "Đo đối chiếu sản lượng trước & sau vệ sinh kèm báo cáo hình ảnh bàn giao minh bạch",
        ],
      },
      {
        title: "Quét nhiệt FLIR Drone & Thí nghiệm hiệu chỉnh",
        items: [
          "Chụp ảnh nhiệt hồng ngoại FLIR bằng máy cầm tay và Drone xác định chính xác vị trí tấm pin lỗi",
          "Đo điện trở cách điện (Megohm), điện trở tiếp địa, dòng rò và kiểm tra chất lượng điện năng",
          "Lập báo cáo chẩn đoán kỹ thuật và phương án khắc phục tối ưu chi phí cho chủ đầu tư",
        ],
      },
      {
        title: "Xây lắp, Sửa chữa & Cải tạo hạ tầng công nghiệp",
        items: [
          "Thi công sửa chữa nhà tiền chế, mương thoát nước, chống sạt lở và cải tạo hạ tầng nhà máy",
          "Hạng mục thi công và bảo trì hạ tầng tại tổ hợp năng lượng tái tạo & sản xuất muối",
          "Đội ngũ kỹ thuật tại chỗ Khánh Hòa – Ninh Thuận sẵn sàng huy động nhanh theo tiến độ",
        ],
      },
    ],
    standards: [
      "IEC TS 62446-3 (Quy trình kiểm tra nhiệt hồng ngoại ngoài trời hệ thống PV)",
      "Quy trình vệ sinh PV an toàn không làm mất bảo hành hãng pin Tier 1",
      "TCVN 4756 / QCVN 01:2020/BCT (An toàn nối đất & thí nghiệm điện)",
    ],
    typicalMetrics: [
      { label: "Phục hồi sản lượng", value: "+10% đến +22%" },
      { label: "Công nghệ chẩn đoán", value: "FLIR Thermal + Drone" },
      { label: "Khách hàng tiêu biểu", value: "Hacom · Bác Ái · BIM · CMX" },
      { label: "Phạm vi phục vụ", value: "Khánh Hòa & Nam Trung Bộ" },
    ],
    imageUrl: "/images/sectors/sector-cleaning-testing.jpg",
    imageAlt: "Kỹ sư nữ Việt Nam điều khiển drone quét nhiệt FLIR và kỹ thuật viên vệ sinh tấm pin mặt trời",
    badge: "PV Cleaning & Testing",
    href: "/linh-vuc/cleaning-testing",
  },
];

export function getEnergySectorBySlug(slug: string): EnergySector | undefined {
  return ENERGY_SECTORS.find((s) => s.id === slug);
}

export type AchievementStat = {
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  sublabel: string;
};

export const ACHIEVEMENT_STATS: AchievementStat[] = [
  {
    target: 4,
    suffix: "+",
    label: "Loại hình nhà máy điện",
    sublabel: "NMĐMT · NMĐG · NMNĐ · NMTĐ",
  },
  {
    target: 98.5,
    suffix: "%",
    decimals: 1,
    label: "Độ khả dụng vận hành (AF)",
    sublabel: "Tiêu chuẩn quản lý O&M chuyên nghiệp",
  },
  {
    target: 100,
    suffix: "%",
    label: "An toàn HSE tuyệt đối",
    sublabel: "0 sự cố mất an toàn nghiêm trọng",
  },
  {
    target: 24,
    suffix: "/7",
    label: "Giám sát SCADA & Lumentree",
    sublabel: "Cảnh báo và xử lý sự cố tại chỗ",
  },
];

export type TimeSlotKey = "morning" | "noon" | "afternoon" | "night";

export type TelemetrySnapshot = {
  timeLabel: string;
  pvKw: number;
  loadKw: number;
  batteryKw: number; // >0: đang nạp (charging), <0: đang xả (discharging)
  batterySoc: number; // %
  gridKw: number; // >0: mua lưới, <0: phát dư/zero-export
  dailyYieldKwh: number;
  selfUseRatio: number; // %
  statusText: string;
};

export type IndustryGroupKey =
  | "all"
  | "industrial"
  | "ev_agri"
  | "hospitality"
  | "commercial_home";

export const INDUSTRY_GROUPS: { key: IndustryGroupKey; label: string }[] = [
  { key: "all", label: "Tất cả lĩnh vực" },
  { key: "industrial", label: "Y tế · Công nghiệp · Mỏ đá" },
  { key: "ev_agri", label: "Trạm sạc EV · Thủy sản · Bơm" },
  { key: "hospitality", label: "Khách sạn · Homestay" },
  { key: "commercial_home", label: "F&B · Hộ gia đình · Nhà phố" },
];

export type InstalledRooftopSystem = {
  id: string;
  name: string;
  shortLabel: string;
  customerType:
    | "Y tế / Bệnh viện"
    | "Công nghiệp / Khai khoáng"
    | "Trạm sạc EV"
    | "Thủy sản / Nông nghiệp"
    | "Khách sạn / Homestay"
    | "Hộ kinh doanh"
    | "Hộ gia đình";
  industryGroup: Exclude<IndustryGroupKey, "all">;
  location: string;
  capacityKwp: number;
  batteryKwh: number;
  inverterModel: string;
  phase: "1 pha" | "3 pha";
  commissionedYear: string;
  monthlyYieldKwh: number;
  monthlySavingsVnd: string;
  co2TonsPerYear: number;
  imageUrl: string;
  videoUrl?: string;
  visualType: "sketchup" | "site" | "sector";
  visualLabel: string;
  sourceBadge: string;
  lumentreeUrl: string;
  telemetryNote: string;
  hourlyCurve: { hour: string; kw: number }[];
  snapshots: Record<TimeSlotKey, TelemetrySnapshot>;
};

export const TIME_SLOTS: { key: TimeSlotKey; label: string; shortLabel: string }[] = [
  { key: "morning", label: "Sáng (08:30)", shortLabel: "08:30 Sáng" },
  { key: "noon", label: "Trưa nắng đỉnh (12:30)", shortLabel: "12:30 Trưa" },
  { key: "afternoon", label: "Chiều (16:30)", shortLabel: "16:30 Chiều" },
  { key: "night", label: "Tối dùng Pin (20:30)", shortLabel: "20:30 Tối" },
];

export const INSTALLED_ROOFTOP_SYSTEMS: InstalledRooftopSystem[] = [
  {
    id: "bv-thai-hoa",
    name: "Hệ thống 3 pha Bệnh viện Thái Hòa",
    shortLabel: "Bệnh viện Thái Hòa",
    customerType: "Y tế / Bệnh viện",
    industryGroup: "industrial",
    location: "Khánh Hòa / Nam Trung Bộ",
    capacityKwp: 50.0,
    batteryKwh: 0,
    inverterModel: "Canadian 715Wp + Inverter Solis 3 pha bám tải",
    phase: "3 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 6450,
    monthlySavingsVnd: "~16,5 triệu đ/tháng",
    co2TonsPerYear: 52.3,
    imageUrl: "/images/projects/rooftop-commercial-done.jpg",
    visualType: "site",
    visualLabel: "Ảnh công trình áp mái thương mại hoàn thiện (Flycam)",
    sourceBadge: "Hồ sơ KHOATOM – Thành viên TDC",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Hệ thống 50 kWp (mở rộng từ giai đoạn 15 kWp) bám tải 3 pha cấp nguồn trực tiếp điều hòa trung tâm & thiết bị y tế ban ngày.",
    hourlyCurve: [
      { hour: "06h", kw: 3.0 },
      { hour: "08h", kw: 21.0 },
      { hour: "10h", kw: 38.5 },
      { hour: "12h", kw: 44.2 },
      { hour: "14h", kw: 36.8 },
      { hour: "16h", kw: 17.5 },
      { hour: "18h", kw: 1.5 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 24.8,
        loadKw: 38.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 13.2,
        dailyYieldKwh: 46.5,
        selfUseRatio: 100,
        statusText: "PV đáp ứng 65% phụ tải khám chữa bệnh buổi sáng",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 43.8,
        loadKw: 48.5,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 4.7,
        dailyYieldKwh: 168.4,
        selfUseRatio: 100,
        statusText: "Nắng đỉnh — tự dùng 100%, cắt mạnh công suất giờ cao điểm",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 15.2,
        loadKw: 35.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 19.8,
        dailyYieldKwh: 218.0,
        selfUseRatio: 100,
        statusText: "Hòa lưới bám tải ổn định, không phát ngược lưới EVN",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 22.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 22.0,
        dailyYieldKwh: 221.5,
        selfUseRatio: 100,
        statusText: "Chế độ chờ đêm — sẵn sàng tự hòa lưới lúc bình minh",
      },
    },
  },
  {
    id: "mo-da-hon-rong",
    name: "Hệ thống Công nghiệp 100 kWp – Mỏ Đá Hòn Rồng",
    shortLabel: "Mỏ Đá Hòn Rồng (100 kWp)",
    customerType: "Công nghiệp / Khai khoáng",
    industryGroup: "industrial",
    location: "Khánh Hòa / Nam Trung Bộ",
    capacityKwp: 100.0,
    batteryKwh: 0,
    inverterModel: "Tấm pin LONGi / Risen + Inverter 3 pha 100kW",
    phase: "3 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 12900,
    monthlySavingsVnd: "~34,2 triệu đ/tháng",
    co2TonsPerYear: 104.7,
    imageUrl: "/images/projects/solar-farm-myson.jpg",
    visualType: "site",
    visualLabel: "Ảnh thực tế trang trại Solar công nghiệp (Flycam)",
    sourceBadge: "Báo giá KHOATOM – Thành viên TDC",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Cấp điện trực tiếp dây chuyền nghiền sàng đá 3 pha hoạt động mạnh ban ngày, hoàn vốn chỉ ~3,1 năm theo QĐ 2892/QĐ-BCT.",
    hourlyCurve: [
      { hour: "06h", kw: 6.0 },
      { hour: "08h", kw: 42.5 },
      { hour: "10h", kw: 77.0 },
      { hour: "12h", kw: 88.5 },
      { hour: "14h", kw: 74.0 },
      { hour: "16h", kw: 34.5 },
      { hour: "18h", kw: 3.0 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 51.0,
        loadKw: 82.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 31.0,
        dailyYieldKwh: 94.0,
        selfUseRatio: 100,
        statusText: "Cấp nguồn trực tiếp trạm nghiền ca sáng",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 88.0,
        loadKw: 95.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 7.0,
        dailyYieldKwh: 336.0,
        selfUseRatio: 100,
        statusText: "Đáp ứng 93% công suất dây chuyền giờ nắng đỉnh",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 31.0,
        loadKw: 72.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 41.0,
        dailyYieldKwh: 432.0,
        selfUseRatio: 100,
        statusText: "Giảm đỉnh công suất giờ cao điểm chiều",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 8.5,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 8.5,
        dailyYieldKwh: 438.0,
        selfUseRatio: 100,
        statusText: "Chiếu sáng bảo vệ bãi mỏ ban đêm",
      },
    },
  },
  {
    id: "tram-sac-vinfast-a-bao",
    name: "Mái che Solar Carport & Trạm sạc VinFast Anh Bảo",
    shortLabel: "Trạm sạc VinFast (50 kWp)",
    customerType: "Trạm sạc EV",
    industryGroup: "ev_agri",
    location: "Bảo An – Khánh Hòa",
    capacityKwp: 50.0,
    batteryKwh: 20.0,
    inverterModel: "Mái che Solar 50kWp 3 pha + Lưu trữ đệm 20kWh",
    phase: "3 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 6500,
    monthlySavingsVnd: "~22,8 triệu đ/tháng",
    co2TonsPerYear: 52.8,
    imageUrl: "/images/sketchup/sketchup-solar-canopy.png",
    videoUrl: "/videos/tram-sac-vinfast.mp4",
    visualType: "sketchup",
    visualLabel: "Bản vẽ 3D SketchUp Mái che Solar Carport",
    sourceBadge: "Thiết kế 3D KHOATOM – TDC",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Kết hợp mái che chống nắng cho ô tô điện và nguồn Solar cắt đỉnh biểu giá sạc xe điện mới (4.212 đ/kWh giờ cao điểm).",
    hourlyCurve: [
      { hour: "06h", kw: 3.1 },
      { hour: "08h", kw: 21.8 },
      { hour: "10h", kw: 39.2 },
      { hour: "12h", kw: 44.8 },
      { hour: "14h", kw: 37.5 },
      { hour: "16h", kw: 18.0 },
      { hour: "18h", kw: 1.6 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 26.2,
        loadKw: 20.0,
        batteryKw: 6.2,
        batterySoc: 72,
        gridKw: 0.0,
        dailyYieldKwh: 49.0,
        selfUseRatio: 100,
        statusText: "Vừa cấp trụ sạc nhanh vừa nạp đầy pin đệm 20 kWh",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 44.5,
        loadKw: 41.0,
        batteryKw: 3.5,
        batterySoc: 98,
        gridKw: 0.0,
        dailyYieldKwh: 172.0,
        selfUseRatio: 100,
        statusText: "Cấp 100% điện sạch cho 3 trụ sạc nhanh ban trưa",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 16.5,
        loadKw: 29.0,
        batteryKw: -12.5,
        batterySoc: 68,
        gridKw: 0.0,
        dailyYieldKwh: 221.0,
        selfUseRatio: 100,
        statusText: "PV + Pin xả cắt đỉnh giá sạc xe điện giờ cao điểm",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 18.0,
        batteryKw: -10.0,
        batterySoc: 32,
        gridKw: 8.0,
        dailyYieldKwh: 224.5,
        selfUseRatio: 96,
        statusText: "Xả pin giảm công suất đỉnh tối, lưới hỗ trợ linh hoạt",
      },
    },
  },
  {
    id: "tom-nam-my",
    name: "Cụm Trại Tôm Nam Mỹ (3 Khu: Khánh Tường · VP · Ốc Hương)",
    shortLabel: "Tôm Nam Mỹ (3 Khu)",
    customerType: "Thủy sản / Nông nghiệp",
    industryGroup: "ev_agri",
    location: "Khánh Tường – Ninh Thuận / Khánh Hòa",
    capacityKwp: 45.0,
    batteryKwh: 0,
    inverterModel: "3 Hệ thống bám tải 3 pha (Khánh Tường · Văn Phòng · Ốc Hương)",
    phase: "3 pha",
    commissionedYear: "2025",
    monthlyYieldKwh: 5850,
    monthlySavingsVnd: "~15,6 triệu đ/tháng",
    co2TonsPerYear: 47.5,
    imageUrl: "/images/projects/wind-farm-real.jpg",
    visualType: "site",
    visualLabel: "Ảnh thực tế vùng năng lượng ven biển Nam Trung Bộ",
    sourceBadge: "HĐTM KHOATOM – Thành viên TDC",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Cấp điện liên tục cho quạt nước sục khí & máy bơm 3 khu nuôi tôm công nghệ cao, vật tư chuẩn chống ăn mòn hơi muối biển.",
    hourlyCurve: [
      { hour: "06h", kw: 2.8 },
      { hour: "08h", kw: 19.4 },
      { hour: "10h", kw: 35.0 },
      { hour: "12h", kw: 40.5 },
      { hour: "14h", kw: 34.0 },
      { hour: "16h", kw: 16.2 },
      { hour: "18h", kw: 1.4 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 23.0,
        loadKw: 31.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 8.0,
        dailyYieldKwh: 43.2,
        selfUseRatio: 100,
        statusText: "Cấp 74% công suất quạt nước & sục khí 3 khu ao",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 40.2,
        loadKw: 42.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 1.8,
        dailyYieldKwh: 155.0,
        selfUseRatio: 100,
        statusText: "Gần như 0đ điện lưới giữa trưa cho toàn bộ 3 khu nuôi",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 14.8,
        loadKw: 30.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 15.2,
        dailyYieldKwh: 199.0,
        selfUseRatio: 100,
        statusText: "Bám tải mượt 3 pha, bảo vệ an toàn hệ thống sục khí",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 24.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 24.0,
        dailyYieldKwh: 202.0,
        selfUseRatio: 100,
        statusText: "Chuyển mượt lưới EVN giờ thấp điểm ban đêm",
      },
    },
  },
  {
    id: "ks-minh-tuan",
    name: "Khách sạn Minh Tuấn – Hệ Hybrid 15 kWp",
    shortLabel: "Khách sạn Minh Tuấn",
    customerType: "Khách sạn / Homestay",
    industryGroup: "hospitality",
    location: "Khánh Hòa",
    capacityKwp: 15.0,
    batteryKwh: 15.0,
    inverterModel: "Hybrid 3 pha 12kW + Pin Lithium 15kWh + Khung giàn cao",
    phase: "3 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 1980,
    monthlySavingsVnd: "~6,4 triệu đ/tháng",
    co2TonsPerYear: 16.1,
    imageUrl: "/images/sketchup/sketchup-ks-minh-tuan.png",
    visualType: "sketchup",
    visualLabel: "Bản vẽ 3D SketchUp KS Minh Tuấn (vượt bồn nước)",
    sourceBadge: "Bản vẽ 3D SketchUp TV TDC",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Thiết kế khung thép mạ kẽm nâng cao vượt bồn nước & máy nước nóng mặt trời, vừa che nắng sân thượng vừa tối ưu diện tích mái.",
    hourlyCurve: [
      { hour: "06h", kw: 0.9 },
      { hour: "08h", kw: 6.4 },
      { hour: "10h", kw: 11.6 },
      { hour: "12h", kw: 13.4 },
      { hour: "14h", kw: 11.2 },
      { hour: "16h", kw: 5.4 },
      { hour: "18h", kw: 0.5 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 7.5,
        loadKw: 4.2,
        batteryKw: 3.3,
        batterySoc: 68,
        gridKw: 0.0,
        dailyYieldKwh: 14.2,
        selfUseRatio: 100,
        statusText: "PV cấp đủ tải phòng khách sạn & nạp pin dự phòng",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 13.2,
        loadKw: 8.8,
        batteryKw: 4.4,
        batterySoc: 99,
        gridKw: 0.0,
        dailyYieldKwh: 51.8,
        selfUseRatio: 100,
        statusText: "Chạy điều hòa toàn khách sạn + giảm nhiệt sân thượng",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 4.2,
        loadKw: 6.8,
        batteryKw: -2.6,
        batterySoc: 86,
        gridKw: 0.0,
        dailyYieldKwh: 68.5,
        selfUseRatio: 99,
        statusText: "Giờ check-in chiều — PV + Pin phối hợp cấp tải êm",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 4.5,
        batteryKw: -4.5,
        batterySoc: 48,
        gridKw: 0.0,
        dailyYieldKwh: 70.1,
        selfUseRatio: 96,
        statusText: "Pin xả cấp điện chiếu sáng & thang máy buổi tối",
      },
    },
  },
  {
    id: "homestay-thai-huy",
    name: "Homestay Thái Huy – Mô hình 3D & Hybrid 12 kWp",
    shortLabel: "Homestay Thái Huy",
    customerType: "Khách sạn / Homestay",
    industryGroup: "hospitality",
    location: "Khánh Hòa / Ninh Thuận",
    capacityKwp: 12.0,
    batteryKwh: 15.0,
    inverterModel: "Lumentree / Deye Hybrid 10kW + Pin Lithium 15kWh",
    phase: "1 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 1620,
    monthlySavingsVnd: "~5,3 triệu đ/tháng",
    co2TonsPerYear: 13.1,
    imageUrl: "/images/sketchup/sketchup-homestay-thai-huy.png",
    visualType: "sketchup",
    visualLabel: "Bản vẽ 3D SketchUp Homestay Thái Huy (23 tấm pin)",
    sourceBadge: "Bản vẽ 3D SketchUp TV TDC",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Bố trí chuẩn 23 tấm pin trên khung mái 12.3m × 6.5m theo bản vẽ 3D SketchUp, tận dụng tối đa hướng nắng biển.",
    hourlyCurve: [
      { hour: "06h", kw: 0.7 },
      { hour: "08h", kw: 5.1 },
      { hour: "10h", kw: 9.2 },
      { hour: "12h", kw: 10.6 },
      { hour: "14h", kw: 8.9 },
      { hour: "16h", kw: 4.3 },
      { hour: "18h", kw: 0.4 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 6.0,
        loadKw: 2.9,
        batteryKw: 3.1,
        batterySoc: 65,
        gridKw: 0.0,
        dailyYieldKwh: 11.2,
        selfUseRatio: 100,
        statusText: "Nạp nhanh pin 15 kWh phục vụ khách lưu trú buổi tối",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 10.5,
        loadKw: 6.2,
        batteryKw: 4.3,
        batterySoc: 98,
        gridKw: 0.0,
        dailyYieldKwh: 41.2,
        selfUseRatio: 100,
        statusText: "Tự chủ 100% điện sạch, chống cúp điện cho Homestay",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 3.3,
        loadKw: 4.8,
        batteryKw: -1.5,
        batterySoc: 88,
        gridKw: 0.0,
        dailyYieldKwh: 55.4,
        selfUseRatio: 98,
        statusText: "Cấp tải mượt cho toàn bộ phòng máy lạnh buổi chiều",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 3.2,
        batteryKw: -3.2,
        batterySoc: 52,
        gridKw: 0.0,
        dailyYieldKwh: 56.9,
        selfUseRatio: 95,
        statusText: "Pin xả cấp điện toàn Homestay — không lo mất điện",
      },
    },
  },
  {
    id: "homestay-hon-do",
    name: "Homestay Hòn Đỏ – Anh Bảo Hoàng (10.4 kWp Hybrid)",
    shortLabel: "Homestay Hòn Đỏ",
    customerType: "Khách sạn / Homestay",
    industryGroup: "hospitality",
    location: "Hòn Đỏ – Ninh Hải / Khánh Hòa",
    capacityKwp: 10.4,
    batteryKwh: 10.2,
    inverterModel: "Hybrid 5.2kW × 2 (10.4 kWp) + Pin lưu trữ 10.2 kWh",
    phase: "1 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 1410,
    monthlySavingsVnd: "~4,5 triệu đ/tháng",
    co2TonsPerYear: 11.4,
    imageUrl: "/images/projects/gio-homestay.jpg",
    visualType: "site",
    visualLabel: "Ảnh thực tế Homestay áp mái năng lượng mặt trời",
    sourceBadge: "HĐ Thi công KHOATOM – TDC",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Lắp đặt trên sàn mái BTCT & mái lợp Poly lầu 3 theo bản vẽ mặt bằng chi tiết, chống ăn mòn muối biển Hòn Đỏ.",
    hourlyCurve: [
      { hour: "06h", kw: 0.6 },
      { hour: "08h", kw: 4.4 },
      { hour: "10h", kw: 8.0 },
      { hour: "12h", kw: 9.2 },
      { hour: "14h", kw: 7.8 },
      { hour: "16h", kw: 3.7 },
      { hour: "18h", kw: 0.3 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 5.1,
        loadKw: 2.5,
        batteryKw: 2.6,
        batterySoc: 63,
        gridKw: 0.0,
        dailyYieldKwh: 9.6,
        selfUseRatio: 100,
        statusText: "Nắng biển dồi dào — đang sạc đầy pin lưu trữ",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 9.1,
        loadKw: 5.3,
        batteryKw: 3.8,
        batterySoc: 97,
        gridKw: 0.0,
        dailyYieldKwh: 35.8,
        selfUseRatio: 100,
        statusText: "Vận hành hoàn toàn bằng năng lượng mặt trời",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 2.9,
        loadKw: 3.9,
        batteryKw: -1.0,
        batterySoc: 89,
        gridKw: 0.0,
        dailyYieldKwh: 48.2,
        selfUseRatio: 98,
        statusText: "Pin xả hỗ trợ điều hòa phòng nghỉ hướng biển",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 2.4,
        batteryKw: -2.4,
        batterySoc: 55,
        gridKw: 0.0,
        dailyYieldKwh: 49.5,
        selfUseRatio: 96,
        statusText: "Điện sạch ban đêm êm ái cho du khách nghỉ dưỡng",
      },
    },
  },
  {
    id: "anh-sang-68kwp",
    name: "Nhà xưởng Anh Sang – Hệ 68 kWp On-grid / Hybrid 30 kWp",
    shortLabel: "Nhà xưởng Anh Sang (68 kWp)",
    customerType: "Công nghiệp / Khai khoáng",
    industryGroup: "industrial",
    location: "Khánh Hòa",
    capacityKwp: 68.0,
    batteryKwh: 32.0,
    inverterModel: "Inverter 50kW 3 pha (Phương án Hybrid 30kWp + Pin 32kWh)",
    phase: "3 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 8800,
    monthlySavingsVnd: "~23,8 triệu đ/tháng",
    co2TonsPerYear: 71.4,
    imageUrl: "/images/projects/rooftop-tien-than.jpg",
    videoUrl: "/videos/tien-than.mp4",
    visualType: "site",
    visualLabel: "Ảnh Flycam hệ thống nhà xưởng 3 pha hoàn thiện",
    sourceBadge: "Hồ sơ Báo giá KHOATOM 2026",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Thiết kế đa phương án (On-grid 68/93 kWp hoặc Hybrid 30 kWp + 32 kWh pin 314Ah) tối ưu chi phí vận hành nhà xưởng 3 pha.",
    hourlyCurve: [
      { hour: "06h", kw: 4.1 },
      { hour: "08h", kw: 28.8 },
      { hour: "10h", kw: 52.5 },
      { hour: "12h", kw: 60.2 },
      { hour: "14h", kw: 50.4 },
      { hour: "16h", kw: 23.6 },
      { hour: "18h", kw: 2.0 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 34.5,
        loadKw: 26.0,
        batteryKw: 8.5,
        batterySoc: 68,
        gridKw: 0.0,
        dailyYieldKwh: 64.0,
        selfUseRatio: 100,
        statusText: "Cấp tải xưởng ca sáng & nạp dự phòng pin 32 kWh",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 59.8,
        loadKw: 52.0,
        batteryKw: 7.8,
        batterySoc: 98,
        gridKw: 0.0,
        dailyYieldKwh: 229.0,
        selfUseRatio: 100,
        statusText: "Công suất đỉnh trưa — tiết kiệm 100% điện sản xuất",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 21.0,
        loadKw: 34.0,
        batteryKw: -13.0,
        batterySoc: 74,
        gridKw: 0.0,
        dailyYieldKwh: 294.0,
        selfUseRatio: 100,
        statusText: "Xả pin 32 kWh bù đỉnh tải giờ cao điểm chiều",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 12.0,
        batteryKw: -12.0,
        batterySoc: 42,
        gridKw: 0.0,
        dailyYieldKwh: 299.0,
        selfUseRatio: 98,
        statusText: "Duy trì chiếu sáng & kho lạnh bằng năng lượng lưu trữ",
      },
    },
  },
  {
    id: "nitatech-bom-18-5",
    name: "Bơm Năng Lượng Mặt Trời 18.5 kW – Nitatech & Sơn Hải",
    shortLabel: "Bơm Solar Nitatech (24 kWp)",
    customerType: "Thủy sản / Nông nghiệp",
    industryGroup: "ev_agri",
    location: "Khánh Hòa / Sơn Hải – Ninh Thuận",
    capacityKwp: 24.0,
    batteryKwh: 0,
    inverterModel: "Biến tần Bơm Solar Veichi / LVTopSun MPPT 3 pha 22kW",
    phase: "3 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 3240,
    monthlySavingsVnd: "~9,5 triệu đ/tháng",
    co2TonsPerYear: 26.3,
    imageUrl: "/images/sectors/sector-cleaning-testing.jpg",
    visualType: "sector",
    visualLabel: "Hệ thống bơm năng lượng mặt trời 3 pha MPPT",
    sourceBadge: "HĐ Solar KHOATOM & TDC",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Vận hành bơm 3 pha 18.5 kW (cùng các gói 2.2 kW Sơn Hải) trực tiếp từ điện mặt trời ban ngày, tự bù lưới khi mây che.",
    hourlyCurve: [
      { hour: "06h", kw: 1.5 },
      { hour: "08h", kw: 10.2 },
      { hour: "10h", kw: 18.4 },
      { hour: "12h", kw: 21.2 },
      { hour: "14h", kw: 17.8 },
      { hour: "16h", kw: 8.6 },
      { hour: "18h", kw: 0.8 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 12.4,
        loadKw: 14.5,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 2.1,
        dailyYieldKwh: 24.5,
        selfUseRatio: 100,
        statusText: "Bơm chạy 3 pha ổn định — PV đáp ứng 86% công suất",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 20.8,
        loadKw: 18.5,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 0.0,
        dailyYieldKwh: 82.4,
        selfUseRatio: 100,
        statusText: "Bơm 18.5 kW chạy 100% bằng năng lượng mặt trời",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 7.4,
        loadKw: 12.0,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 4.6,
        dailyYieldKwh: 112.0,
        selfUseRatio: 100,
        statusText: "Biến tần tự hòa bù lưới mượt khi cường độ nắng giảm",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 0.4,
        batteryKw: 0,
        batterySoc: 0,
        gridKw: 0.4,
        dailyYieldKwh: 114.2,
        selfUseRatio: 100,
        statusText: "Chế độ chờ ban đêm — sẵn sàng tự khởi động lúc bình minh",
      },
    },
  },
  {
    id: "huynh-tai",
    name: "Hệ thống Áp mái Quán Phở Huỳnh Tài & Cơm Gà Chú Ngộ",
    shortLabel: "Quán Phở Huỳnh Tài",
    customerType: "Hộ kinh doanh",
    industryGroup: "commercial_home",
    location: "Khánh Hòa / Nam Trung Bộ",
    capacityKwp: 10.8,
    batteryKwh: 15.0,
    inverterModel: "Lumentree Hybrid 8kW + Pin Lithium 15kWh",
    phase: "1 pha",
    commissionedYear: "2025",
    monthlyYieldKwh: 1480,
    monthlySavingsVnd: "~5,1 triệu đ/tháng",
    co2TonsPerYear: 12.0,
    imageUrl: "/images/projects/my-tan-rooftop.jpg",
    visualType: "site",
    visualLabel: "Ảnh thực tế dàn pin áp mái hộ kinh doanh hoàn thiện",
    sourceBadge: "HĐ Solar KHOATOM (Đã quét nhiệt FLIR)",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Đã nghiệm thu quét nhiệt FLIR toàn bộ chuỗi pin, cắt mạnh giá điện kinh doanh (3.089 – 5.313 đ/kWh theo QĐ 2892).",
    hourlyCurve: [
      { hour: "06h", kw: 0.6 },
      { hour: "08h", kw: 4.5 },
      { hour: "10h", kw: 8.2 },
      { hour: "12h", kw: 9.4 },
      { hour: "14h", kw: 7.9 },
      { hour: "16h", kw: 3.8 },
      { hour: "18h", kw: 0.3 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 5.2,
        loadKw: 3.1,
        batteryKw: 2.1,
        batterySoc: 64,
        gridKw: 0.0,
        dailyYieldKwh: 9.8,
        selfUseRatio: 100,
        statusText: "PV cấp đủ tải bếp & nạp pin lưu trữ",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 9.3,
        loadKw: 5.4,
        batteryKw: 3.9,
        batterySoc: 96,
        gridKw: 0.0,
        dailyYieldKwh: 36.4,
        selfUseRatio: 100,
        statusText: "Nắng đỉnh — tự chủ 100%, bám tải chống phát ngược",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 2.8,
        loadKw: 4.1,
        batteryKw: -1.3,
        batterySoc: 88,
        gridKw: 0.0,
        dailyYieldKwh: 51.2,
        selfUseRatio: 98,
        statusText: "PV + Pin lưu trữ phối hợp bù tải chiều",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 2.6,
        batteryKw: -2.6,
        batterySoc: 54,
        gridKw: 0.0,
        dailyYieldKwh: 52.8,
        selfUseRatio: 96,
        statusText: "Pin Lithium xả cấp tải buổi tối — không mua lưới",
      },
    },
  },
  {
    id: "quynh-anh-chu-dung",
    name: "Nhà phố Quỳnh Anh & Chú Dũng – Mỹ Tân (10 kWp)",
    shortLabel: "Nhà phố Quỳnh Anh · Mỹ Tân",
    customerType: "Hộ gia đình",
    industryGroup: "commercial_home",
    location: "Mỹ Tân – Khánh Hòa / Ninh Thuận",
    capacityKwp: 10.0,
    batteryKwh: 10.2,
    inverterModel: "Lumentree / Deye Hybrid 8kW + Pin Lithium 10.2kWh",
    phase: "1 pha",
    commissionedYear: "2026",
    monthlyYieldKwh: 1360,
    monthlySavingsVnd: "~4,2 triệu đ/tháng",
    co2TonsPerYear: 11.0,
    imageUrl: "/images/sketchup/sketchup-quynh-anh.png",
    visualType: "sketchup",
    visualLabel: "Bản vẽ 3D SketchUp mái nhà phố Quỳnh Anh",
    sourceBadge: "Bản vẽ 3D & HĐ KHOATOM – TDC",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Thiết kế giàn mái che sân thượng nhà phố 3D thẩm mỹ, che mát toàn bộ tum mái và cắt sạch điện sinh hoạt Bậc 4–5 (3.456 – 3.844 đ/kWh).",
    hourlyCurve: [
      { hour: "06h", kw: 0.6 },
      { hour: "08h", kw: 4.2 },
      { hour: "10h", kw: 7.7 },
      { hour: "12h", kw: 8.9 },
      { hour: "14h", kw: 7.4 },
      { hour: "16h", kw: 3.6 },
      { hour: "18h", kw: 0.3 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 4.9,
        loadKw: 2.1,
        batteryKw: 2.8,
        batterySoc: 66,
        gridKw: 0.0,
        dailyYieldKwh: 9.2,
        selfUseRatio: 100,
        statusText: "Đủ tải sinh hoạt & nạp nhanh pin 10.2 kWh",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 8.8,
        loadKw: 4.5,
        batteryKw: 4.3,
        batterySoc: 100,
        gridKw: 0.0,
        dailyYieldKwh: 34.4,
        selfUseRatio: 100,
        statusText: "Pin đầy 100% — làm mát sân thượng nhà phố",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 2.7,
        loadKw: 3.5,
        batteryKw: -0.8,
        batterySoc: 91,
        gridKw: 0.0,
        dailyYieldKwh: 46.8,
        selfUseRatio: 99,
        statusText: "Bù tải nấu ăn & điều hòa buổi chiều không cần lưới",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 2.2,
        batteryKw: -2.2,
        batterySoc: 57,
        gridKw: 0.0,
        dailyYieldKwh: 48.0,
        selfUseRatio: 97,
        statusText: "Cấp điện sạch suốt tối & dự phòng cúp điện 0ms",
      },
    },
  },
  {
    id: "chu-xuan-ca-na",
    name: "Hộ gia đình Cà Ná – Chú Xuân & 34 Lê Quang Đạo",
    shortLabel: "Cà Ná – Chú Xuân · Lê Quang Đạo",
    customerType: "Hộ gia đình",
    industryGroup: "commercial_home",
    location: "Cà Ná · Nha Trang – Khánh Hòa",
    capacityKwp: 6.6,
    batteryKwh: 10.2,
    inverterModel: "Lumentree Hybrid 6kW + Pin Lithium 10.2kWh",
    phase: "1 pha",
    commissionedYear: "2025",
    monthlyYieldKwh: 920,
    monthlySavingsVnd: "~3,1 triệu đ/tháng",
    co2TonsPerYear: 7.5,
    imageUrl: "/images/projects/chu-xuan-ca-na.jpg",
    videoUrl: "/videos/chu-xuan-ca-na.mp4",
    visualType: "site",
    visualLabel: "Ảnh thực tế hệ thống Hybrid Cà Ná – Chú Xuân",
    sourceBadge: "HĐ Solar KHOATOM",
    lumentreeUrl: "https://lumentree.app/",
    telemetryNote:
      "Cấu hình phổ biến nhất cho hộ gia đình ven biển (Cà Ná, 34 Lê Quang Đạo, Lãi Dừa, Chị Hiền Quyên Cảng Cà Ná), giám sát MQTT trực tiếp trên Lumentree.",
    hourlyCurve: [
      { hour: "06h", kw: 0.4 },
      { hour: "08h", kw: 2.9 },
      { hour: "10h", kw: 5.1 },
      { hour: "12h", kw: 5.9 },
      { hour: "14h", kw: 4.8 },
      { hour: "16h", kw: 2.4 },
      { hour: "18h", kw: 0.2 },
    ],
    snapshots: {
      morning: {
        timeLabel: "08:30",
        pvKw: 3.4,
        loadKw: 1.5,
        batteryKw: 1.9,
        batterySoc: 58,
        gridKw: 0.0,
        dailyYieldKwh: 6.2,
        selfUseRatio: 100,
        statusText: "Nắng sớm ổn định — đang nạp đầy pin dự phòng",
      },
      noon: {
        timeLabel: "12:30",
        pvKw: 5.8,
        loadKw: 2.9,
        batteryKw: 2.9,
        batterySoc: 98,
        gridKw: 0.0,
        dailyYieldKwh: 22.8,
        selfUseRatio: 100,
        statusText: "Chạy máy lạnh toàn nhà 0đ điện lưới EVN",
      },
      afternoon: {
        timeLabel: "16:30",
        pvKw: 1.9,
        loadKw: 2.4,
        batteryKw: -0.5,
        batterySoc: 91,
        gridKw: 0.0,
        dailyYieldKwh: 32.1,
        selfUseRatio: 99,
        statusText: "Bù tải mượt bằng pin Lithium lưu trữ",
      },
      night: {
        timeLabel: "20:30",
        pvKw: 0.0,
        loadKw: 1.8,
        batteryKw: -1.8,
        batterySoc: 61,
        gridKw: 0.0,
        dailyYieldKwh: 33.0,
        selfUseRatio: 97,
        statusText: "Chế độ tự dùng ban đêm — chống cúp điện tức thì",
      },
    },
  },
];

export type TdcWorkHighlight = {
  title: string;
  sector: string;
  scope: string;
  imageUrl: string;
  isSketchup?: boolean;
};

export const TDC_KHOATOM_WORK_HIGHLIGHTS: TdcWorkHighlight[] = [
  {
    title: "NMĐMT BIM 2 – Gói 18NX Siết pin 100% & Mái che Inverter",
    sector: "Nhà máy Điện mặt trời (NMĐMT)",
    scope: "Hoàn thành 100% khối lượng siết bu-lông khung pin khu A01–A18, mái che Inverter & xử lý xói mòn.",
    imageUrl: "/images/sketchup/real-bim2-progress.jpg",
    isSketchup: true,
  },
  {
    title: "Bệnh viện Thái Hòa – Hệ thống 50 kWp 3 pha bám tải",
    sector: "Y tế · Công trình dân dụng lớn",
    scope: "Thiết kế mặt bằng, lắp dựng khung giàn thép mái & hệ thống Canadian 715Wp + Solis 3 pha.",
    imageUrl: "/images/projects/rooftop-commercial-done.jpg",
  },
  {
    title: "Khách sạn Minh Tuấn – Bản vẽ 3D SketchUp giàn mái cao",
    sector: "Khách sạn · Du lịch",
    scope: "Mô phỏng 3D vượt bồn nước & máy nước nóng năng lượng mặt trời, tối ưu sản lượng mái đô thị.",
    imageUrl: "/images/sketchup/sketchup-ks-minh-tuan.png",
    isSketchup: true,
  },
  {
    title: "Trạm sạc Ô tô điện & Mái che Solar Carport 50 kWp",
    sector: "Hạ tầng Trạm sạc EV",
    scope: "Thiết kế 3D mái che bãi đỗ xe năng lượng mặt trời cấp nguồn trực tiếp trụ sạc nhanh VinFast.",
    imageUrl: "/images/sketchup/sketchup-solar-canopy.png",
    isSketchup: true,
  },
];

export type ProjectVideoItem = {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
};

/** Thư viện video quay thực tế bằng Flycam & hiện trường từ thư mục công trình KHOATOM */
export const PROJECT_VIDEOS: ProjectVideoItem[] = [
  {
    id: "vid-vinfast",
    title: "Hạ tầng nguồn & Trạm sạc VinFast Bảo An",
    category: "Trạm sạc EV · Công trình thực tế",
    location: "Bảo An, Khánh Hòa",
    description: "Quay thực tế hiện trường thi công và nghiệm thu hạ tầng trạm sạc ô tô điện VinFast do KHOATOM triển khai.",
    videoUrl: "/videos/tram-sac-vinfast.mp4",
    posterUrl: "/images/sketchup/sketchup-solar-canopy.png",
  },
  {
    id: "vid-chu-xuan",
    title: "Hệ thống Hybrid Áp mái – Nhà Chú Xuân (Cà Ná)",
    category: "Hộ gia đình · Hybrid Lưu trữ",
    location: "Cà Ná, Khánh Hòa / Ninh Thuận",
    description: "Toàn cảnh dàn tấm pin áp mái hướng biển Cà Ná vận hành êm ái cùng biến tần Hybrid & pin Lithium Lumentree.",
    videoUrl: "/videos/chu-xuan-ca-na.mp4",
    posterUrl: "/images/projects/chu-xuan-ca-na.jpg",
  },
  {
    id: "vid-tien-than",
    title: "Hệ thống Điện mặt trời Áp mái – Công ty TNHH Tiền Thân",
    category: "Doanh nghiệp · Nhà xưởng 3 pha",
    location: "Khánh Hòa / Nam Trung Bộ",
    description: "Flycam toàn cảnh hệ thống điện mặt trời áp mái thương mại trên mái kho thép Hòa Phát – Công ty TNHH Tiền Thân.",
    videoUrl: "/videos/tien-than.mp4",
    posterUrl: "/images/projects/rooftop-tien-than.jpg",
  },
  {
    id: "vid-nha-may-gao",
    title: "Hệ thống Điện mặt trời 3 pha – Nhà máy Gạo",
    category: "Sản xuất · Công nghiệp 3 pha",
    location: "Nam Trung Bộ",
    description: "Quá trình triển khai và nghiệm thu hệ thống điện mặt trời áp mái phục vụ dây chuyền xay xát công suất cao ban ngày.",
    videoUrl: "/videos/nha-may-gao.mp4",
    posterUrl: "/images/projects/rooftop-commercial-done.jpg",
  },
  {
    id: "vid-anh-trung",
    title: "Hệ thống Điện mặt trời Áp mái – Nhà Anh Trung",
    category: "Hộ gia đình · Áp mái hoàn thiện",
    location: "Khánh Hòa / Ninh Thuận",
    description: "Ghi hình thực tế kết cấu khung giàn, bố trí tấm pin thẩm mỹ và bàn giao vận hành cho gia đình Anh Trung.",
    videoUrl: "/videos/nha-anh-trung.mp4",
    posterUrl: "/images/projects/my-tan-rooftop.jpg",
  },
];
