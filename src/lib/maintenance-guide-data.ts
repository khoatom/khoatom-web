export type WorkflowStepDetail = {
  step: string;
  title: string;
  durationBadge: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  exchangeItems: string[];
  workScope: string[];
  deliverable: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export const FAST_QUOTE_INSTALL_STEPS: WorkflowStepDetail[] = [
  {
    step: "01",
    title: "Tự thiết kế 3D & Dự toán Online trước khảo sát",
    durationBadge: "5 phút Online · Giảm 50% thời gian khảo sát",
    summary:
      "Khách hàng chủ động xếp pin trên tab Tự tay thiết kế 3D hoặc chọn công suất từ Báo giá mẫu / Ước tính nhanh, gửi kèm hóa đơn điện 3 tháng gần nhất qua Zalo.",
    imageUrl: "/images/maintenance/step-remote-intake.jpg",
    imageAlt: "Kỹ sư KHOATOM tiếp nhận bản vẽ 3D và hóa đơn điện tư vấn online",
    exchangeItems: [
      "Khách hàng cung cấp: loại mái (tôn/ngói/bê tông), số tầng, ảnh chụp mái nhà & hóa đơn điện EVN",
      "KHOATOM phân tích biểu đồ tải ngày/đêm, đề xuất cấu hình vừa đủ tối ưu hoàn vốn (On-Grid / Hybrid)",
    ],
    workScope: [
      "Lọc sẵn 2 phương án thiết bị (tấm pin, Inverter, pin lưu trữ) và khoảng ngân sách dự kiến",
      "Kiểm tra sơ bộ hướng nắng, góc nghiêng và nguy cơ bóng che bằng mô hình 3D",
    ],
    deliverable: "Báo giá sơ bộ kèm phương án 3D giúp 2 bên thống nhất 80% cấu hình ngay trước khi hẹn khảo sát.",
    ctaHref: "/tu-tay-thiet-ke",
    ctaLabel: "Mở Tự tay thiết kế 3D",
  },
  {
    step: "02",
    title: "Khảo sát xác nhận nhanh & Chốt bản vẽ thi công",
    durationBadge: "30–45 phút tại công trình",
    summary:
      "Nhờ đã có dữ liệu Bước 1, kỹ sư chỉ cần đến công trình kiểm tra thực tế kết cấu mái, vị trí đặt Inverter/Pin ngoài trời và đường đi dây AC/DC chuẩn an toàn.",
    imageUrl: "/images/maintenance/step-thermal-inspection.jpg",
    imageAlt: "Kỹ sư KHOATOM khảo sát mái nhà, đo kiểm kết cấu và vị trí đấu nối tủ điện",
    exchangeItems: [
      "Hai bên thống nhất chính xác vị trí đặt Inverter, tủ pin Lithium, tủ điện bảo vệ & đường ống luồn dây",
      "Xác nhận vật tư phụ đặc thù (khung sắt nâng mái, chống ăn mòn muối biển, đồng hồ 2 chiều EVN)",
    ],
    workScope: [
      "Đo kích thước mái chính xác, kiểm tra xà gồ chịu lực và hiện trạng chống thấm mái",
      "Đo kiểm nguồn lưới hiện hữu (1 pha/3 pha), tiếp địa an toàn và điểm đấu nối tủ tổng",
    ],
    deliverable: "Bản vẽ bố trí thiết bị cuối cùng, báo giá trọn gói cố định & lịch thi công cam kết.",
    ctaHref: "/bao-gia#uoc-tinh-nhanh",
    ctaLabel: "Xem Báo giá mẫu 2026",
  },
  {
    step: "03",
    title: "Thi công chuẩn IEC/TCVN & Đo kiểm an toàn",
    durationBadge: "1–3 ngày (Hộ gia đình)",
    summary:
      "Triển khai lắp khung nhôm anod chống ăn mòn, đấu nối dây DC/AC bọc ống chống UV, lắp tủ chống sét lan truyền SPD AC/DC và đo kiểm toàn bộ thông số điện trước đóng điện.",
    imageUrl: "/images/projects/chu-xuan-ca-na.jpg",
    imageAlt: "Công trình điện mặt trời áp mái do KHOATOM thi công hoàn thiện",
    exchangeItems: [
      "Cập nhật hình ảnh tiến độ Before–During–After minh bạch qua nhóm Zalo công trình",
      "Kiểm tra chứng từ CO/CQ và số Serial thiết bị (Tấm pin, Inverter, Pin lưu trữ) cùng chủ đầu tư",
    ],
    workScope: [
      "Lắp đặt cơ khí chống dột tuyệt đối, bấm cos MC4 chuyên dụng và dán nhãn cảnh báo DC/AC đầy đủ",
      "Đo điện áp hở mạch Voc từng chuỗi, đo điện trở cách điện (ISO) và kiểm tra tiếp địa < 4 Ω",
    ],
    deliverable: "Hệ thống hoàn thiện thẩm mỹ, đạt chuẩn an toàn điện IEC/TCVN sẵn sàng đóng điện.",
  },
  {
    step: "04",
    title: "Đóng điện, Bàn giao App & Hậu mãi 02 năm",
    durationBadge: "BH lắp đặt 02 năm · Hỗ trợ BH NSX",
    summary:
      "Chạy thử nghiệm chuyển mạch UPS chống cúp điện, cài đặt ứng dụng giám sát (Lumentree / FusionSolar / SolisCloud) và hướng dẫn chủ nhà quy trình vận hành – ngắt nguồn khẩn cấp.",
    imageUrl: "/images/maintenance/step-handover-app.jpg",
    imageAlt: "Kỹ sư KHOATOM bàn giao ứng dụng giám sát và hướng dẫn vận hành hệ thống Hybrid",
    exchangeItems: [
      "Hướng dẫn đọc thông số sản lượng, % pin lưu trữ và cách thao tác tắt/mở CB khi cần thiết",
      "Ký biên bản nghiệm thu, kích hoạt bảo hành lắp đặt 02 năm & kết nối nhóm hỗ trợ kỹ thuật Zalo",
    ],
    workScope: [
      "Kiểm tra chế độ bám tải Zero-Export, test ngắt lưới EVN đo thời gian chuyển mạch UPS < 10 ms",
      "Bàn giao hồ sơ hoàn công, mã QR giám sát Lumentree và danh sách số điện thoại kỹ thuật trực",
    ],
    deliverable: "Bảo hành/bảo trì lắp đặt 02 năm bởi KHOATOM, hỗ trợ BH thiết bị theo NSX & sửa chữa theo yêu cầu.",
  },
];

export const MAINTENANCE_OM_STEPS: WorkflowStepDetail[] = [
  {
    step: "01",
    title: "Tiếp nhận sự cố & Chẩn đoán từ xa qua App / Zalo",
    durationBadge: "Phản hồi nhanh 15–30 phút",
    summary:
      "Chủ đầu tư gửi mã lỗi trên màn hình Inverter, ảnh chụp tủ điện hoặc chia sẻ tài khoản Lumentree/App hãng qua Zalo kỹ thuật để phân loại mức độ lỗi ngay từ xa.",
    imageUrl: "/images/maintenance/step-remote-intake.jpg",
    imageAlt: "Tiếp nhận mã lỗi Inverter và chẩn đoán từ xa qua ứng dụng giám sát",
    exchangeItems: [
      "Khai thác thông tin: mã lỗi hiển thị, thời điểm sụt sản lượng, tình trạng đèn LED Inverter & CB tủ điện",
      "Hướng dẫn chủ nhà kiểm tra nhanh hoặc ngắt nguồn an toàn tức thì nếu có dấu hiệu bất thường",
    ],
    workScope: [
      "Tra cứu lịch sử biểu đồ công suất PV, điện áp AC/DC và log lỗi từ xa trên Cloud",
      "Phân loại lỗi: lỗi lưới EVN tự phục hồi, lỗi cấu hình từ xa hay cần kỹ sư xuống hiện trường",
    ],
    deliverable: "Chẩn đoán sơ bộ nguyên nhân, phương án xử lý và danh mục vật tư dự phòng mang theo (nếu cần).",
  },
  {
    step: "02",
    title: "Khảo sát hiện trường, Quét nhiệt FLIR & Đo kiểm điện",
    durationBadge: "Kiểm tra chuyên sâu tại mái",
    summary:
      "Kỹ sư thực hiện khóa an toàn LOTO, kiểm tra toàn diện bề mặt tấm pin, quét camera nhiệt phát hiện điểm nóng (Hotspot), đo đường cong chuỗi DC và siết kiểm tra điểm đấu nối.",
    imageUrl: "/images/maintenance/step-thermal-inspection.jpg",
    imageAlt: "Kỹ sư quét camera nhiệt FLIR và đo kiểm dòng điện chuỗi tấm pin mặt trời",
    exchangeItems: [
      "Chỉ rõ cho chủ đầu tư các điểm suy giảm sản lượng: tấm pin nứt/bóng che, đầu MC4 oxy hóa hoặc tiếp địa kém",
      "Thống nhất phạm vi sửa chữa/thay thế linh kiện (nếu ngoài bảo hành) và chi phí minh bạch trước khi làm",
    ],
    workScope: [
      "Quét nhiệt FLIR phát hiện Hotspot trên tấm pin, tủ điện AC/DC, đầu cos và CB bị quá nhiệt",
      "Đo điện trở cách điện (Megohmmeter), điện áp chuỗi Voc/Isc và kiểm tra hộp chống sét SPD",
    ],
    deliverable: "Phiếu đánh giá sức khỏe hệ thống kèm hình ảnh đo kiểm thực tế trước bảo trì.",
  },
  {
    step: "03",
    title: "Thay thế thiết bị, linh kiện lỗi & Tấm pin vỡ nứt",
    durationBadge: "Minh bạch vật tư · Hỗ trợ kỹ thuật",
    summary:
      "Sau khi kiểm tra, khoanh vùng chính xác nguyên nhân ở Bước 02, kỹ sư khóa nguồn an toàn LOTO và tiến hành thay thế các thiết bị, linh kiện bị lỗi (CB, SPD, đầu nối MC4, cáp DC/AC, quạt/bo Inverter, mô-đun pin) hoặc thay tấm pin bị vỡ nứt, điểm nóng Hotspot.",
    imageUrl: "/images/sectors/sector-nmnd-nmtd.jpg",
    imageAlt: "Kỹ sư KHOATOM kiểm tra tủ điện và thay thế thiết bị, linh kiện lỗi chuẩn kỹ thuật",
    exchangeItems: [
      "Minh bạch chi phí tùy theo loại sự cố: Thiết bị thuộc bảo hành hãng → KHOATOM hỗ trợ tháo lắp & thủ tục bảo hành theo NSX",
      "Sự cố ngoài bảo hành / tác động ngoại lực (vỡ nứt pin, chuột cắn, sét đánh, hao mòn): Khách hàng chi trả tiền vật tư, KHOATOM hỗ trợ kỹ thuật thi công",
    ],
    workScope: [
      "Tháo thay tấm pin bị vỡ kính, nứt cell/Hotspot đúng thông số điện áp – dòng điện tương thích với chuỗi hiện hữu",
      "Thay đầu nối MC4 chống nước IP68, CB AC/DC, chống sét lan truyền SPD, quạt tản nhiệt/linh kiện Inverter và siết chặt tiếp địa",
    ],
    deliverable: "Xử lý triệt để thiết bị/linh kiện lỗi với chi phí minh bạch, đảm bảo an toàn điện tuyệt đối trước khi đóng điện lại.",
  },
  {
    step: "04",
    title: "Chạy thử phục hồi, Nghiệm thu & Báo cáo Before–After",
    durationBadge: "Minh bạch thông số thực đo",
    summary:
      "Đóng điện lại theo đúng trình tự an toàn, đối chiếu công suất phát thực tế trước và sau khi thay thế/khắc phục sự cố, cập nhật firmware Inverter/BMS và bàn giao biên bản nghiệm thu chi tiết.",
    imageUrl: "/images/maintenance/step-handover-app.jpg",
    imageAlt: "Nghiệm thu sản lượng sau khắc phục sự cố và bàn giao báo cáo cho khách hàng",
    exchangeItems: [
      "Đối chiếu công suất phát (kW), nhiệt độ Inverter và tình trạng cân bằng cell pin Lithium trực tiếp cùng chủ đầu tư",
      "Bàn giao linh kiện cũ đã thay (nếu có), tem bảo hành vật tư mới và ghi nhận nhật ký kỹ thuật công trình",
    ],
    workScope: [
      "Đo kiểm lại dòng điện & điện áp từng string DC, test chuyển mạch chống cúp điện UPS sau khi thay thế thiết bị",
      "Chụp ảnh đối chứng Before–During–After và dán tem kiểm tra an toàn tại tủ điện AC/DC",
    ],
    deliverable: "Báo cáo hình ảnh Before–During–After & Biên bản nghiệm thu xác nhận hệ thống vận hành ổn định trở lại.",
  },
  {
    step: "05",
    title: "Hướng dẫn tự giám sát, Phòng ngừa sự cố & Tối ưu dùng điện",
    durationBadge: "Chủ động vận hành & Tiết kiệm tối đa",
    summary:
      "Hướng dẫn kỹ thuật để Khách hàng tự giám sát hệ thống điện mặt trời tại nhà hoặc qua ứng dụng điện thoại, đưa ra giải pháp phòng ngừa sự cố tương tự, đồng thời tư vấn lịch vệ sinh tấm pin và thói quen sử dụng điện phù hợp với hệ thống hiện có.",
    imageUrl: "/images/sectors/sector-rooftop-hybrid.jpg",
    imageAlt: "Hệ thống điện mặt trời áp mái Hybrid và pin lưu trữ vận hành ổn định tại nhà",
    exchangeItems: [
      "Hướng dẫn chủ nhà tự theo dõi trên màn hình Inverter & App (sản lượng PV, % pin lưu trữ, tải tiêu thụ, điện lấy lưới) để nhận biết sớm dấu hiệu bất thường",
      "Tư vấn thói quen dùng điện thông minh (ưu tiên chạy máy lạnh, máy giặt, máy bơm, sạc xe điện vào khung giờ nắng 9h–15h) phù hợp công suất hệ thống hiện có",
    ],
    workScope: [
      "Đề xuất giải pháp đề phòng sự cố lặp lại: chống chuột/côn trùng tủ điện, tăng thông gió tản nhiệt Inverter, kiểm tra chống sét SPD & cắt tỉa bóng che",
      "Cân nhắc thời điểm vệ sinh tấm pin hợp lý theo môi trường thực tế (3–6 tháng/lần, chỉ rửa sáng sớm hoặc chiều mát — tránh 10h–15h gây sốc nhiệt)",
    ],
    deliverable: "Khách hàng làm chủ hoàn toàn việc theo dõi hệ thống tại nhà, hạn chế tối đa sự cố tái diễn và tối ưu tiền điện tiết kiệm hàng tháng.",
  },
];

export type InverterBrandKey = "all" | "Lumentree" | "Deye" | "Huawei" | "Solis" | "Sungrow" | "Growatt / GoodWe";
export type FaultSeverity = "low" | "medium" | "critical";

export type InverterErrorCode = {
  id: string;
  brand: Exclude<InverterBrandKey, "all">;
  code: string;
  title: string;
  category: "Lưới điện AC" | "Chuỗi pin DC" | "Pin lưu trữ BMS" | "Cách điện / Rò đất" | "Quá nhiệt / Quạt" | "Quá tải";
  severity: FaultSeverity;
  cause: string;
  quickAction: string;
  whenCallTech: string;
};

export const INVERTER_ERROR_CODES: InverterErrorCode[] = [
  {
    id: "lt-e07",
    brand: "Lumentree",
    code: "E07 / E08",
    title: "Điện áp hoặc tần số lưới EVN quá cao / quá thấp",
    category: "Lưới điện AC",
    severity: "low",
    cause: "Lưới điện khu vực chập chờn, sụt áp giờ cao điểm (<180V) hoặc quá áp (>255V), hoặc mất pha AC.",
    quickAction: "Kiểm tra CB AC tổng xem có nhảy không. Hệ thống tự kết nối lại sau 1–3 phút khi lưới EVN ổn định.",
    whenCallTech: "Nếu lưới nhà vẫn sáng bình thường nhưng Inverter báo lỗi liên tục >15 phút (kiểm tra dây AC hoặc cài đặt dải áp).",
  },
  {
    id: "lt-e12",
    brand: "Lumentree",
    code: "E12 / E15",
    title: "Quá tải ngõ ra Backup (EPS) hoặc quá nhiệt Inverter",
    category: "Quá tải",
    severity: "medium",
    cause: "Đang chạy chế độ chống cúp điện (UPS) nhưng bật nhiều thiết bị công suất lớn cùng lúc (bếp từ, máy nước nóng, điều hòa); hoặc Inverter lắp nơi bí gió.",
    quickAction: "Tắt bớt thiết bị tải lớn trong nhà, kiểm tra khe gió quạt làm mát không bị che chắn, chờ máy nguội 5–10 phút rồi khởi động lại.",
    whenCallTech: "Nếu quạt không quay, máy nóng bất thường dù tải nhẹ hoặc lỗi lặp lại liên tục.",
  },
  {
    id: "lt-e22",
    brand: "Lumentree",
    code: "E22 / E35",
    title: "Mất giao tiếp BMS hoặc điện áp Pin lưu trữ thấp/cao",
    category: "Pin lưu trữ BMS",
    severity: "medium",
    cause: "Cáp mạng giao tiếp BMS (CAN/RS485) lỏng, CB pin lưu trữ bị ngắt, hoặc pin xả sâu dưới ngưỡng bảo vệ.",
    quickAction: "Kiểm tra đèn nguồn & CB trên tủ Pin lưu trữ có đang ON không; cắm chặt lại dây cáp BMS (tắt nguồn trước khi thao tác).",
    whenCallTech: "Nếu tủ pin báo đèn đỏ Alarm hoặc mất kết nối BMS sau khi đã kiểm tra dây cáp.",
  },
  {
    id: "lt-e51",
    brand: "Lumentree",
    code: "E51 / E58",
    title: "Lỗi cách điện PV (Rò đất) hoặc lỗi cảm biến dòng CT",
    category: "Cách điện / Rò đất",
    severity: "critical",
    cause: "Dây DC trên mái bị chuột cắn, trầy xước vỏ chạm khung sắt/ẩm nước mưa; hoặc kẹp cảm biến bám tải CT bị lỏng/đứt dây.",
    quickAction: "Với lỗi rò đất: KHÔNG tự chạm khung giàn khi trời mưa — ngắt CB AC, tắt Pin, xoay DC Isolator về OFF và gọi kỹ thuật ngay.",
    whenCallTech: "Bắt buộc kỹ sư đo cách điện Megohmmeter kiểm tra từng chuỗi pin trên mái.",
  },
  {
    id: "deye-f13",
    brand: "Deye",
    code: "F13 / F35",
    title: "Thay đổi chế độ làm việc / Không phát hiện lưới AC (No AC Grid)",
    category: "Lưới điện AC",
    severity: "low",
    cause: "Mất điện lưới EVN hoặc nhảy CB cấp nguồn AC vào Inverter; F13 xuất hiện ngắn khi vừa đổi cài đặt.",
    quickAction: "Kiểm tra CB nguồn lưới AC vào Inverter. Khi có điện lưới trở lại máy sẽ tự đồng bộ.",
    whenCallTech: "Nếu nhà vẫn có điện lưới nhưng Inverter vẫn báo F35 (đứt dây AC hoặc hỏng relay lưới).",
  },
  {
    id: "deye-f18",
    brand: "Deye",
    code: "F18 / F20",
    title: "Quá dòng phần cứng AC hoặc DC (AC/DC Over Current)",
    category: "Quá tải",
    severity: "critical",
    cause: "Chạm chập tải ngõ ra Backup, tải khởi động đột ngột quá lớn hoặc lỗi bo công suất bên trong Inverter.",
    quickAction: "Tắt ngay CB tải ngõ ra Backup, thực hiện quy trình tắt hoàn toàn (AC → Pin → DC), chờ 5 phút rồi bật lại không tải để kiểm tra.",
    whenCallTech: "Gọi ngay kỹ sư KHOATOM nếu bật lại vẫn báo F18/F20 — không cố bật lặp đi lặp lại.",
  },
  {
    id: "deye-f56",
    brand: "Deye",
    code: "F56 / F58",
    title: "Điện áp DC Bus thấp / Lỗi giao tiếp BMS Pin Lithium",
    category: "Pin lưu trữ BMS",
    severity: "medium",
    cause: "Pin lưu trữ cạn kiệt hoặc ngắt bảo vệ; dây giao tiếp BMS sai chuẩn chân hoặc cấu hình sai giao thức pin.",
    quickAction: "Kiểm tra trạng thái SOC và công tắc trên tủ Pin Lithium, đảm bảo có điện lưới hoặc nắng để sạc phục hồi.",
    whenCallTech: "Cần kỹ sư kiểm tra điện áp từng cell pin và cấu hình lại giao thức BMS trên màn hình Deye.",
  },
  {
    id: "deye-f64",
    brand: "Deye",
    code: "F64",
    title: "Nhiệt độ tản nhiệt IGBT quá cao (Heatsink Over Temp)",
    category: "Quá nhiệt / Quạt",
    severity: "medium",
    cause: "Inverter lắp nơi bị nắng chiếu trực tiếp, bụi bẩn bít kín cánh tản nhiệt hoặc hỏng quạt làm mát.",
    quickAction: "Tạo bóng che mát cho máy, kiểm tra quạt làm mát có bị kẹt dị vật không.",
    whenCallTech: "Gọi kỹ thuật vệ sinh bảo dưỡng quạt tản nhiệt hoặc thay quạt chính hãng.",
  },
  {
    id: "hw-2001",
    brand: "Huawei",
    code: "Alarm 2001 / 2011",
    title: "Điện áp chuỗi PV quá cao / Ngược cực tính chuỗi PV",
    category: "Chuỗi pin DC",
    severity: "critical",
    cause: "Đấu nối quá số tấm pin cho phép trong 1 chuỗi (vượt áp cực đại lúc trời lạnh sáng sớm) hoặc đấu ngược cực (+/-) đầu MC4.",
    quickAction: "Xoay công tắc DC Switch của Inverter Huawei về OFF ngay lập tức để bảo vệ bo mạch MPPT.",
    whenCallTech: "Gọi kỹ sư KHOATOM đo lại Voc từng chuỗi và kiểm tra cực tính dây DC.",
  },
  {
    id: "hw-2032",
    brand: "Huawei",
    code: "Alarm 2032 / 2033",
    title: "Mất lưới điện (Grid Loss) / Điện áp lưới bất thường",
    category: "Lưới điện AC",
    severity: "low",
    cause: "Cúp điện EVN, nhảy aptomat AC hoặc dây trung tính/pha tiếp xúc lỏng.",
    quickAction: "Kiểm tra CB AC và tình trạng điện lưới trong nhà; chờ 2–3 phút sau khi lưới có lại.",
    whenCallTech: "Nếu lưới ổn định nhưng đèn đỏ Inverter vẫn nhấp nháy lỗi 2032/2033.",
  },
  {
    id: "hw-2061",
    brand: "Huawei",
    code: "Alarm 2061 / 2064",
    title: "Điện trở cách điện thấp (Low Insulation) / Lỗi thiết bị",
    category: "Cách điện / Rò đất",
    severity: "critical",
    cause: "Rò điện từ chuỗi tấm pin/dây DC xuống khung tiếp địa do nước mưa thấm vào đầu nối MC4 hở hoặc trầy dây.",
    quickAction: "Tắt CB AC và xoay DC Switch về OFF khi trời mưa ẩm; tuyệt đối không leo lên mái kiểm tra bằng tay trần.",
    whenCallTech: "Gọi kỹ sư KHOATOM đo cách điện từng chuỗi PV và xử lý chống thấm đầu nối MC4.",
  },
  {
    id: "solis-grid",
    brand: "Solis",
    code: "OV-G-V / UN-G-V / NO-Grid",
    title: "Quá áp lưới / Thấp áp lưới / Mất kết nối lưới AC",
    category: "Lưới điện AC",
    severity: "low",
    cause: "Điện áp lưới EVN vượt ngưỡng (thường >253V vào buổi trưa nhiều hộ phát) hoặc mất điện lưới.",
    quickAction: "Quan sát đồng hồ điện áp tủ AC. Không cần tháo máy — Inverter tự nối lại khi điện áp về dải an toàn.",
    whenCallTech: "Nếu bị ngắt liên tục vào buổi trưa nắng, gọi kỹ thuật kiểm tra tiết diện dây AC và hiệu chỉnh thông số theo chuẩn EVN.",
  },
  {
    id: "solis-iso",
    brand: "Solis",
    code: "PV-ISO-PRO / OV-DC",
    title: "Cảnh báo cách điện PV (Rò đất) / Quá áp đầu vào DC",
    category: "Cách điện / Rò đất",
    severity: "critical",
    cause: "Đầu nối MC4 bị ẩm nước/oxy hóa vùng biển gây rò điện xuống đất, hoặc điện áp chuỗi PV vượt ngưỡng cho phép.",
    quickAction: "Ngắt nguồn theo trình tự an toàn (AC → DC Switch) và không chạm vào khung giàn khi ẩm ướt.",
    whenCallTech: "Kỹ thuật kiểm tra đo cách điện, thay đầu MC4 chống nước IP68 và kiểm tra dây tiếp địa.",
  },
  {
    id: "sg-002",
    brand: "Sungrow",
    code: "Code 002 / 003 / 010",
    title: "Quá áp lưới / Thấp áp lưới / Mất lưới (Island/Grid Loss)",
    category: "Lưới điện AC",
    severity: "low",
    cause: "Biến động điện áp lưới điện lực hoặc nhảy CB bảo vệ phía AC.",
    quickAction: "Kiểm tra CB tủ điện AC; chờ hệ thống tự đồng bộ lại sau khi lưới điện lực ổn định.",
    whenCallTech: "Nếu lỗi kéo dài >15 phút dù điện lưới bình thường.",
  },
  {
    id: "sg-039",
    brand: "Sungrow",
    code: "Code 037 / 039 / 043",
    title: "Quá nhiệt bên trong / Rò đất cách điện PV / Lỗi quạt",
    category: "Cách điện / Rò đất",
    severity: "critical",
    cause: "Code 039 là rò điện dây DC/tấm pin (thường gặp sau mưa bão); Code 037/043 là quá nhiệt hoặc hỏng quạt tản nhiệt.",
    quickAction: "Với Code 039: tắt CB AC & DC Isolator ngay. Với Code 037: kiểm tra thông thoáng khu vực lắp Inverter.",
    whenCallTech: "Gọi kỹ sư KHOATOM kiểm tra đo cách điện chuyên dụng hoặc bảo dưỡng thay quạt.",
  },
  {
    id: "gw-iso",
    brand: "Growatt / GoodWe",
    code: "Error 117 / Isolation Fault",
    title: "Lỗi cách điện PV (PV Isolation Low) / AC V Outrange",
    category: "Cách điện / Rò đất",
    severity: "critical",
    cause: "Nước mưa ngấm vào đầu nối MC4, hộp nối mặt sau tấm pin bị hở keo hoặc dây DC chạm mái tôn.",
    quickAction: "Tắt CB AC, tắt Pin (nếu Hybrid), xoay DC Switch sang OFF. Đợi khô ráo và gọi kỹ thuật đo kiểm.",
    whenCallTech: "Bắt buộc kiểm tra thực tế bằng đồng hồ đo cách điện để loại trừ nguy cơ rò điện & cháy hồ quang.",
  },
];

export type PanelAnomaly = {
  id: string;
  title: string;
  symptom: string;
  severity: FaultSeverity;
  impact: string;
  quickCheck: string;
  remedy: string;
};

export const PANEL_SURFACE_ANOMALIES: PanelAnomaly[] = [
  {
    id: "hotspot",
    title: "Điểm nóng cục bộ (Hotspot) & Ố vàng/cháy mặt sau",
    symptom: "Vết ố nâu sẫm trên cell pin, phồng rộp hoặc cháy xém lớp Backsheet mặt sau; nhìn rõ vùng đỏ rực qua camera nhiệt FLIR.",
    severity: "critical",
    impact: "Suy giảm mạnh sản lượng cả chuỗi pin và tiềm ẩn nguy cơ cháy nổ trên mái nhà.",
    quickCheck: "Ngắt nguồn hệ thống ngay nếu thấy vết cháy xém hoặc mùi khét; tuyệt đối không chạm tay trần vào tấm pin nóng.",
    remedy: "Kỹ sư KHOATOM quét nhiệt FLIR khoanh vùng, cách ly/thay thế tấm pin lỗi và hỗ trợ làm hồ sơ bảo hành Nhà sản xuất.",
  },
  {
    id: "soiling",
    title: "Bám bụi dày, phân chim, lá khô & rêu mốc mép khung",
    symptom: "Lớp bụi mịn mờ đục, vệt phân chim đậm bám chặt góc tấm pin hoặc rêu mốc tích tụ dọc mép dưới khung nhôm.",
    severity: "medium",
    impact: "Giảm 15%–35% sản lượng điện hàng ngày; phân chim bám lâu ngày dễ gây quá nhiệt cell (Hotspot).",
    quickCheck: "Quan sát bằng mắt thường từ vị trí an toàn hoặc thấy sản lượng ngày nắng đẹp giảm bất thường trên App.",
    remedy: "Vệ sinh định kỳ 3–6 tháng/lần bằng chổi mềm + nước sạch vào sáng sớm (trước 9h) hoặc chiều mát (sau 16h).",
  },
  {
    id: "microcrack",
    title: "Nứt kính cường lực / Vết nứt ngầm (Snail Trail)",
    symptom: "Mặt kính vỡ rạn mạng nhện do đá rơi/bão, hoặc xuất hiện các vệt mảnh màu xám bạc ngoằn ngoèo (vết ốc sên) trên mặt cell.",
    severity: "critical",
    impact: "Nước mưa thấm vào bên trong gây lỗi rò điện (ISO Fault), giảm tuổi thọ và mất an toàn điện áp cao DC.",
    quickCheck: "Nếu vỡ kính: tắt công tắc DC Isolator ngay khi trời sắp mưa, không đi lại đè lên mặt tấm pin.",
    remedy: "Ngắt chuỗi pin, đo cách điện và thay tấm pin cùng thông số công suất/dòng điện tương thích.",
  },
  {
    id: "corrosion",
    title: "Ăn mòn muối biển khung nhôm / Lỏng đầu nối MC4",
    symptom: "Bột trắng oxy hóa trên khung/bulông, kẹp pin lỏng kêu khi có gió, hoặc đầu nối MC4 rỉ sét/nứt giòn dưới nắng.",
    severity: "medium",
    impact: "Đặc thù vùng ven biển Khánh Hòa – Ninh Thuận; MC4 tiếp xúc kém gây tăng điện trở, nóng chảy và phóng hồ quang DC.",
    quickCheck: "Kiểm tra trực quan dây DC không bị võng chạm mái tôn, không bị chuột cắn; không tự tháo MC4 khi đang có nắng.",
    remedy: "Thay bulông Inox 304/316, bấm lại đầu MC4 chuẩn IP68, cố định dây bằng kẹp inox chống UV.",
  },
  {
    id: "delamination",
    title: "Ố hơi nước, bong lớp EVA (Delamination) & ố đục kính",
    symptom: "Xuất hiện bọt khí, vết loang mờ trắng đục hoặc đọng hơi sương bên trong lớp kính tấm pin.",
    severity: "medium",
    impact: "Cản trở ánh sáng xuyên qua cell, đẩy nhanh quá trình oxy hóa mạch dẫn bên trong và rò điện.",
    quickCheck: "Chụp ảnh rõ nét kèm số Serial (mã vạch) dán trên mặt tấm pin để lưu hồ sơ kỹ thuật.",
    remedy: "Đo kiểm đường cong I-V & công suất thực tế; KHOATOM hỗ trợ lập hồ sơ yêu cầu bảo hành theo chính sách NSX.",
  },
  {
    id: "shading",
    title: "Bóng che mới phát sinh (Cây xanh lớn, bồn nước, nhà bên cạnh)",
    symptom: "Một phần góc mảng pin bị bóng đổ che phủ vào khung giờ 9h–15h làm công suất cả chuỗi tụt đột ngột.",
    severity: "low",
    impact: "Chỉ 10% diện tích bị che có thể kéo giảm 30%–50% công suất chuỗi nếu không có mạch bypass/optimizer.",
    quickCheck: "Quan sát mái vào 9h sáng, 12h trưa và 15h chiều để phát hiện cành cây vươn cao hoặc vật cản mới.",
    remedy: "Cắt tỉa cây xanh định kỳ, dời vật cản hoặc để kỹ sư KHOATOM tách string / lắp bộ tối ưu công suất.",
  },
];

export const EMERGENCY_SHUTDOWN_STEPS = [
  {
    step: "01",
    title: "Tắt CB tải phụ & Ngắt CB AC lưới điện (Tủ điện AC)",
    detail: "Gạt Aptomat (CB) cấp nguồn AC từ lưới vào Inverter và CB ngõ ra Backup (nếu có) về vị trí OFF để cắt dòng tải trước.",
    badge: "Ngắt tải AC trước",
  },
  {
    step: "02",
    title: "Tắt công tắc / CB Pin lưu trữ Lithium (Hệ Hybrid / Off-Grid)",
    detail: "Nhấn giữ nút nguồn trên mặt tủ Pin Lithium (hoặc gạt CB DC của Pin về OFF) để ngắt hoàn toàn nguồn 48V/51.2V DC.",
    badge: "Cắt nguồn Pin lưu trữ",
  },
  {
    step: "03",
    title: "Xoay công tắc DC Isolator (PV Switch) về OFF",
    detail: "Xoay núm công tắc DC trên thân Inverter hoặc trong tủ DC về vị trí OFF (0) để cô lập nguồn từ các chuỗi tấm pin trên mái.",
    badge: "Cô lập nguồn PV",
  },
  {
    step: "04",
    title: "Chờ tối thiểu 5–10 phút xả tụ & Liên hệ kỹ sư KHOATOM",
    detail: "Tụ điện bên trong Inverter vẫn tích điện áp cao sau khi tắt. Chờ ít nhất 5–10 phút, KHÔNG tự mở nắp máy; gọi ngay kỹ thuật KHOATOM.",
    badge: "Chờ xả tụ an toàn",
  },
];

export const SAFETY_GOLDEN_RULES = [
  {
    title: "Có nắng là tấm pin LUÔN mang điện áp cao DC (300V–1000V)",
    desc: "Ngay cả khi đã tắt Inverter và ngắt toàn bộ CB trong nhà, đoạn dây từ tấm pin trên mái đến công tắc DC vẫn có điện áp một chiều nguy hiểm suốt ban ngày.",
  },
  {
    title: "TUYỆT ĐỐI không rút đầu nối MC4 khi hệ thống đang chạy",
    desc: "Ngắt đầu nối MC4 lúc đang có dòng DC sẽ phát sinh tia lửa hồ quang điện kéo dài, gây bỏng nặng và dễ bắt cháy mái nhà.",
  },
  {
    title: "KHÔNG rửa tấm pin giữa trưa nắng gắt (10h00 – 15h00)",
    desc: "Mặt kính tấm pin buổi trưa có thể nóng 60–75°C. Xịt nước lạnh đột ngột gây sốc nhiệt nứt vỡ kính cường lực và làm mất bảo hành của Nhà sản xuất.",
  },
  {
    title: "KHÔNG dùng vòi áp lực cao hoặc hóa chất tẩy rửa mạnh",
    desc: "Chỉ dùng nước sạch, chổi lông mềm chuyên dụng; tuyệt đối không xịt nước trực tiếp vào hộp nối mặt sau pin, Inverter và tủ điện.",
  },
  {
    title: "An toàn làm việc trên cao & Khi có dông sét / ngập nước",
    desc: "Khi trời mưa giông, ngập lụt hoặc có mùi khét/tiếng nổ lách tách ở tủ điện: thực hiện ngay 4 bước Ngắt nguồn khẩn cấp, giữ khoảng cách an toàn và gọi kỹ thuật.",
  },
  {
    title: "Bật lại hệ thống đúng trình tự ngược (DC → Pin → AC)",
    desc: "Sau khi xử lý xong hoặc khởi động lại mềm: Bật DC Isolator ON → Bật Pin lưu trữ ON → Bật CB AC lưới ON (chờ 2–3 phút máy tự đồng bộ hòa lưới).",
  },
];
