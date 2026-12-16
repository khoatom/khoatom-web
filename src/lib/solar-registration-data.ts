export type VneidStep = {
  step: string;
  title: string;
  badge: string;
  summary: string;
  bullets: string[];
  tip: string;
};

export const VNEID_REGISTRATION_STEPS: VneidStep[] = [
  {
    step: "01",
    title: "Chuẩn bị hồ sơ kỹ thuật & Xác định đúng mẫu thông báo",
    badge: "KHOATOM soạn sẵn miễn phí",
    summary:
      "Xác định loại hình lắp đặt theo Nghị định 58/2025/NĐ-CP & Nghị định 243/2026/NĐ-CP (Tự sản tự tiêu không bán điện dư, Bán sản lượng điện dư tối đa 50% hoặc Thương thảo DPPA) để chọn đúng Mẫu số 01 hay Mẫu số 02.",
    bullets: [
      "Hộ gia đình / nhà ở riêng lẻ (<100 kW, đấu nối hạ áp): dùng Mẫu số 01 (miễn giấy phép hoạt động điện lực)",
      "Tổ chức / Doanh nghiệp (<1.000 kW, không bán điện dư): dùng Mẫu số 02",
      "4 tệp PDF/scan cần có: Bản thông báo theo mẫu, Sơ đồ bố trí & đấu nối 1 sợi, CO/CQ tấm pin & Inverter mới 100%, Sổ hồng/Sổ đỏ",
    ],
    tip: "Nộp thông báo trước thời điểm thi công lắp đặt tối thiểu 10 ngày làm việc — Lệ phí nhà nước: 0 đồng.",
  },
  {
    step: "02",
    title: "Đăng nhập Cổng Dịch vụ công Quốc gia bằng VNeID cấp độ 2",
    badge: "Trực tuyến 100% qua VNeID",
    summary:
      "Truy cập dichvucong.gov.vn trên máy tính hoặc điện thoại, chọn 'Đăng nhập bằng tài khoản định danh điện tử (VNeID)' — nhập số CCCD & mật khẩu hoặc quét mã QR trực tiếp từ ứng dụng VNeID.",
    bullets: [
      "Mở ứng dụng VNeID (đã định danh mức độ 2) → chọn biểu tượng Quét QR để đăng nhập tức thì",
      "Xác nhận chia sẻ thông tin công dân để hệ thống tự điền Họ tên, CCCD, địa chỉ thường trú",
    ],
    tip: "Nếu chủ hộ chưa kích hoạt VNeID mức 2, có thể ủy quyền hoặc ra UBND/Công an xã hỗ trợ kích hoạt trong 5 phút.",
  },
  {
    step: "03",
    title: "Tìm thủ tục (Mã 1.115377) & Chọn cơ quan tiếp nhận địa phương",
    badge: "Liên thông UBND / Sở Công Thương",
    summary:
      "Tại thanh tìm kiếm Cổng Dịch vụ công Quốc gia, gõ từ khóa 'Thông báo phát triển nguồn điện mặt trời mái nhà tự sản xuất, tự tiêu thụ' (hoặc mã thủ tục 1.115377), chọn tỉnh/thành phố (vd: Khánh Hòa) và UBND xã/phường hoặc Sở Công Thương nơi lắp đặt.",
    bullets: [
      "Chọn đúng cấp tiếp nhận: Hộ gia đình hạ áp chọn UBND phường/xã & Điện lực khu vực",
      "Hệ thống tự động liên thông thông tin đến Sở Công Thương, Xây dựng, PCCC và Điện lực địa phương",
    ],
    tip: "Kiểm tra đúng địa chỉ thửa đất theo Sổ hồng/Sổ đỏ khớp với hóa đơn tiền điện EVN.",
  },
  {
    step: "04",
    title: "Điền thông tin theo Bản nháp (Draft) & Đính kèm 4 tệp hồ sơ",
    badge: "Đối chiếu chuẩn từng dòng",
    summary:
      "Nhập thông tin chung, Mã khách hàng sử dụng điện (PE/PC...), tổng công suất tấm pin (kWp), công suất Inverter (kW), dung lượng pin lưu trữ (kWh), phương án điện dư (không bán / đăng ký bán tối đa 50%) và tải lên 4 tệp hồ sơ PDF.",
    bullets: [
      "Ghi rõ thiết bị mới 100% có CO/CQ, không sử dụng tấm pin/Inverter đã qua sử dụng",
      "Đính kèm sơ đồ nguyên lý có thiết bị chống phát ngược (Zero-Export) nếu chọn không bán điện dư",
    ],
    tip: "Sử dụng ngay Bản nháp (Draft) hướng dẫn điền từng ô ngay bên dưới để không bị trả lại hồ sơ.",
  },
  {
    step: "05",
    title: "Thông báo song song qua EVN CSKH & Phối hợp nghiệm thu đấu nối",
    badge: "An toàn điện & Công tơ 2 chiều",
    summary:
      "Sau khi bấm Nộp hồ sơ và nhận mã biên nhận trên DVC Quốc gia, gửi kèm thông tin thỏa thuận đấu nối trên App/Web EVN CSKH (EVNCPC tại Khánh Hòa) để Điện lực kiểm tra bám tải hoặc lắp đặt/kiểm định công tơ 2 chiều.",
    bullets: [
      "Đăng nhập EVN CSKH bằng VNeID hoặc Mã khách hàng (vd: PC07... tại Khánh Hòa)",
      "Phối hợp cán bộ Điện lực & kỹ sư KHOATOM kiểm tra an toàn điện, chống phát ngược và ký biên bản đóng điện",
    ],
    tip: "Khách hàng lắp đặt tại KHOATOM được kỹ sư hỗ trợ trọn gói soạn biểu mẫu, vẽ sơ đồ 1 sợi & nộp online cùng chủ nhà.",
  },
];

export type FormTemplateKey = "mau-01" | "mau-02" | "thuong-thao";

export type FormDraftRow = {
  field: string;
  blankFormat: string;
  draftExample: string;
  guideNote: string;
};

export type RegistrationFormTemplate = {
  key: FormTemplateKey;
  shortTitle: string;
  code: string;
  legalBasis: string;
  applicableTo: string;
  documentTitle: string;
  recipients: string[];
  rows: FormDraftRow[];
  commitments: string[];
};

export const REGISTRATION_FORM_TEMPLATES: RegistrationFormTemplate[] = [
  {
    key: "mau-01",
    shortTitle: "Mẫu số 01 • Hộ gia đình",
    code: "MẪU SỐ 01",
    legalBasis: "Ban hành kèm theo Nghị định 58/2025/NĐ-CP & cập nhật Nghị định 243/2026/NĐ-CP",
    applicableTo: "Hộ gia đình, cá nhân lắp đặt ĐMTMN trên nhà ở riêng lẻ công suất < 100 kW (có đấu nối lưới hạ áp).",
    documentTitle: "THÔNG BÁO PHÁT TRIỂN NGUỒN ĐIỆN MẶT TRỜI MÁI NHÀ TỰ SẢN XUẤT, TỰ TIÊU THỤ (HỘ GIA ĐÌNH)",
    recipients: [
      "Sở Công Thương tỉnh/thành phố (hoặc UBND xã/phường theo phân cấp địa phương)",
      "Đơn vị Điện lực địa phương (Công ty Điện lực / Điện lực khu vực)",
      "Cơ quan quản lý về Xây dựng và Phòng cháy chữa cháy tại địa bàn",
    ],
    rows: [
      {
        field: "1. Tên chủ hộ gia đình / cá nhân",
        blankFormat: "Ông / Bà: ...................................................................",
        draftExample: "Ông: NGUYỄN VĂN A",
        guideNote: "Ghi IN HOA đúng theo CCCD gắn chip / tài khoản VNeID và tên chủ hợp đồng mua bán điện.",
      },
      {
        field: "2. Số CCCD / Định danh cá nhân & Liên hệ",
        blankFormat: "Số CCCD: ........................... SĐT: ....................... Email: .....................",
        draftExample: "Số CCCD: 05608500xxxx • SĐT: 0856 264 686 • Email: nguyenvana@gmail.com",
        guideNote: "Số điện thoại phải khớp tài khoản VNeID để nhận SMS/thông báo trả kết quả hồ sơ.",
      },
      {
        field: "3. Mã khách hàng sử dụng điện (EVN)",
        blankFormat: "Mã KH điện lực: ...........................................................",
        draftExample: "PC07PP0123456 (Công ty Điện lực Khánh Hòa - EVNCPC)",
        guideNote: "Xem trên hóa đơn tiền điện hàng tháng hoặc mục Thông tin khách hàng trên App EVN CSKH.",
      },
      {
        field: "4. Địa chỉ & Hiện trạng công trình mái",
        blankFormat: "Địa chỉ: ........................... Kết cấu mái: ............ Diện tích mái: ...... m²",
        draftExample: "Số 128 đường 21/8, P. Bảo An, tỉnh Khánh Hòa • Nhà ở 2 tầng, mái tôn/ngói, diện tích mái 65 m²",
        guideNote: "Ghi rõ địa chỉ theo Sổ đỏ/Sổ hồng, số tầng, kết cấu mái (tôn, ngói, bê tông) và diện tích dự kiến lắp.",
      },
      {
        field: "5. Tổng công suất tấm quang điện (kWp)",
        blankFormat: "Công suất: ............. kWp (Số lượng: ...... tấm × ...... Wp, hãng ............)",
        draftExample: "9,84 kWp (16 tấm pin LONGi Hi-MO X10 615Wp — mới 100%, đủ CO/CQ)",
        guideNote: "Công suất kWp = (Số tấm × Công suất mỗi tấm Wp) / 1000. Bắt buộc ghi rõ thiết bị mới 100%.",
      },
      {
        field: "6. Công suất biến tần Inverter (kW)",
        blankFormat: "Inverter: ............. kW (1 pha / 3 pha, loại Hòa lưới / Hybrid, hãng ............)",
        draftExample: "8,0 kW — 1 pha 220V — Inverter Hybrid Deye/Lumentree tích hợp bám tải Zero-Export",
        guideNote: "Ghi đúng công suất định mức AC (kW) trên nhãn thông số kỹ thuật (Datasheet) của Inverter.",
      },
      {
        field: "7. Hệ thống pin lưu trữ điện (BESS) — nếu có",
        blankFormat: "Dung lượng: ............. kWh (Loại pin: LiFePO4, điện áp: ...... V)",
        draftExample: "10,24 kWh (01 tủ pin Lithium LiFePO4 51,2V 200Ah — có BMS bảo vệ)",
        guideNote: "Nếu lắp hệ Hòa lưới không có pin lưu trữ thì ghi 'Không lắp đặt pin lưu trữ (0 kWh)'.",
      },
      {
        field: "8. Phương án xử lý sản lượng điện dư",
        blankFormat: "[ ] Không bán sản lượng điện dư (bám tải)   |   [ ] Đăng ký bán điện dư lên lưới",
        draftExample: "[X] Không bán điện dư (lắp cảm biến CT bám tải chống phát ngược) — HOẶC [X] Đăng ký bán điện dư (tối đa 50% theo NĐ 243/2026)",
        guideNote: "Nếu chọn KHÔNG bán điện dư: thủ tục nhanh nhất, không phát ngược lưới. Nếu chọn BÁN điện dư: phối hợp EVN lắp/kiểm định công tơ 2 chiều.",
      },
      {
        field: "9. Thời gian dự kiến thi công & vận hành",
        blankFormat: "Khởi công: ...../...../2026  —  Dự kiến đóng điện: ...../...../2026",
        draftExample: "Khởi công: 01/06/2026 — Dự kiến đóng điện nghiệm thu: 04/06/2026",
        guideNote: "Ngày khởi công cần cách ngày gửi thông báo tối thiểu 10 ngày làm việc theo quy định.",
      },
    ],
    commitments: [
      "Thiết bị (tấm pin quang điện, biến tần Inverter, pin lưu trữ) là hàng mới 100%, có đầy đủ chứng nhận xuất xứ (CO) và chất lượng (CQ), không sử dụng thiết bị cũ đã qua sử dụng.",
      "Đảm bảo yêu cầu kỹ thuật về kết cấu chịu lực mái nhà, an toàn điện (tiếp địa, chống sét lan truyền SPD), phòng cháy chữa cháy và bảo vệ môi trường.",
      "Tuân thủ đầy đủ điều độ, yêu cầu cắt giảm/chống phát ngược (nếu không bán điện dư) của Đơn vị Điện lực địa phương.",
    ],
  },
  {
    key: "mau-02",
    shortTitle: "Mẫu số 02 • Doanh nghiệp",
    code: "MẪU SỐ 02",
    legalBasis: "Ban hành kèm theo Nghị định 58/2025/NĐ-CP (áp dụng cho Tổ chức / Doanh nghiệp)",
    applicableTo: "Doanh nghiệp, nhà xưởng, khách sạn, siêu thị lắp đặt ĐMTMN tự sản tự tiêu công suất < 1.000 kW, có đấu nối lưới và không đăng ký bán điện dư.",
    documentTitle: "THÔNG BÁO PHÁT TRIỂN NGUỒN ĐIỆN MẶT TRỜI MÁI NHÀ TỰ SẢN XUẤT, TỰ TIÊU THỤ (TỔ CHỨC / DOANH NGHIỆP)",
    recipients: [
      "Sở Công Thương tỉnh/thành phố nơi đặt công trình nhà xưởng / cơ sở kinh doanh",
      "Công ty Điện lực tỉnh/thành phố (đơn vị quản lý điểm đấu nối)",
      "Cơ quan quản lý chuyên ngành về Xây dựng và Cảnh sát PCCC & CNCH địa phương",
    ],
    rows: [
      {
        field: "1. Tên Tổ chức / Doanh nghiệp & MST",
        blankFormat: "Tên đơn vị: .......................................... Mã số thuế: ...........................",
        draftExample: "CÔNG TY TNHH SẢN XUẤT CƠ KHÍ ABC — MST: 4500xxxxxx",
        guideNote: "Ghi đầy đủ tên pháp nhân và Mã số thuế theo Giấy chứng nhận đăng ký doanh nghiệp.",
      },
      {
        field: "2. Người đại diện pháp luật & Liên hệ",
        blankFormat: "Ông/Bà: ........................... Chức vụ: ................... SĐT: ...................",
        draftExample: "Ông: TRẦN VĂN B — Chức vụ: Giám đốc — SĐT: 09xx xxx xxx",
        guideNote: "Kèm chữ ký số doanh nghiệp (Token USB) khi nộp trực tuyến trên Cổng Dịch vụ công Quốc gia.",
      },
      {
        field: "3. Điểm đấu nối & Trạm biến áp hiện hữu",
        blankFormat: "Mã KH điện lực: .................. Cấp điện áp: 0,4 kV / 22 kV • Công suất TBA: ...... kVA",
        draftExample: "Mã KH: PC07DN0098765 • Đấu nối phía hạ áp 0,4 kV sau TBA riêng 400 kVA",
        guideNote: "Tổng công suất ĐMTMN không vượt quá công suất cực đại đã đăng ký trong hợp đồng mua bán điện hiện hữu.",
      },
      {
        field: "4. Hiện trạng công trình mái nhà xưởng",
        blankFormat: "Địa chỉ: ........................... Giấy phép XD / Thẩm duyệt PCCC số: ...................",
        draftExample: "KCN Thành Hải, Khánh Hòa • Nhà xưởng khung thép mái tôn 1.500 m², đã nghiệm thu PCCC số xxx/NT-PCCC",
        guideNote: "Công trình nhà xưởng phải đã hình thành hợp pháp và đảm bảo tải trọng kết cấu mái tăng thêm (~15–18 kg/m²).",
      },
      {
        field: "5. Quy mô công suất lắp đặt",
        blankFormat: "Tổng công suất PV: ........... kWp • Tổng công suất Inverter: ........... kW • Lưu trữ BESS: ........... kWh",
        draftExample: "200 kWp (326 tấm pin 615Wp) • 02 Inverter Sungrow/Huawei 100kW 3 pha • BESS 100 kWh",
        guideNote: "Với công suất từ 100 kW đến <1.000 kW, cần trang bị thiết bị kết nối giám sát/điều khiển theo yêu cầu EVN.",
      },
      {
        field: "6. Giải pháp chống phát ngược lưới",
        blankFormat: "Thiết bị bám tải: ................................................... (Zero-Export 3 pha)",
        draftExample: "Bộ điều khiển bám tải thông minh SmartLogger / COM100E + 03 biến dòng CT 3 pha cài đặt giới hạn phát ngược 0%",
        guideNote: "Đính kèm bản vẽ sơ đồ 1 sợi thể hiện rõ vị trí lắp biến dòng CT và rơ-le bảo vệ chống phát ngược.",
      },
    ],
    commitments: [
      "Tự chịu trách nhiệm về kiểm định an toàn chịu lực kết cấu mái nhà xưởng, an toàn điện và điều kiện PCCC theo quy định hiện hành.",
      "Đảm bảo 100% thiết bị mới có CO/CQ, không gây sóng hài, mất cân bằng pha hay ảnh hưởng chất lượng điện năng lưới quốc gia.",
      "Không phát điện dư lên lưới (hoặc thực hiện thủ tục đề nghị cấp Giấy chứng nhận đăng ký nếu phát triển ≥ 1.000 kW / bán điện dư).",
    ],
  },
  {
    key: "thuong-thao",
    shortTitle: "Thương thảo Giá bán điện / DPPA",
    code: "MẪU THƯƠNG THẢO",
    legalBasis: "Nghị định 57/2025/NĐ-CP (DPPA), Nghị định 58/2025/NĐ-CP & Nghị định 243/2026/NĐ-CP",
    applicableTo: "Hộ gia đình/Doanh nghiệp đăng ký bán sản lượng điện dư lên lưới (tối đa 50%) hoặc Doanh nghiệp mua bán điện trực tiếp (DPPA).",
    documentTitle: "ĐỀ XUẤT THƯƠNG THẢO MUA BÁN SẢN LƯỢNG ĐIỆN DƯ / CƠ CHẾ MUA BÁN ĐIỆN TRỰC TIẾP (DPPA)",
    recipients: [
      "Tổng công ty Điện lực / Công ty Điện lực địa phương (với bán sản lượng điện dư lên lưới)",
      "Hoặc Khách hàng sử dụng điện lớn & Đơn vị phát điện NLTT (với cơ chế thương thảo DPPA)",
    ],
    rows: [
      {
        field: "1. Hình thức giao dịch điện năng",
        blankFormat: "[ ] Bán điện dư lên lưới EVN   |   [ ] DPPA qua đường dây riêng   |   [ ] DPPA qua lưới quốc gia",
        draftExample: "[X] Bán sản lượng điện dư lên lưới EVN (tỷ lệ tối đa 50% theo NĐ 243/2026/NĐ-CP)",
        guideNote: "Chọn đúng cơ chế: Hộ gia đình/xưởng nhỏ chọn Bán điện dư EVN; KCN/Nhà máy lớn chọn DPPA (NĐ 57/2025).",
      },
      {
        field: "2. Tỷ lệ sản lượng điện dư đề xuất bán",
        blankFormat: "Tỷ lệ tối đa: ......... % sản lượng điện phát thực tế (theo quy định hiện hành)",
        draftExample: "Tối đa 50% sản lượng điện mặt trời phát ra hàng tháng (giai đoạn đến 31/12/2030 có thể thỏa thuận cao hơn nếu lưới cho phép)",
        guideNote: "Nghị định 243/2026/NĐ-CP đã nâng trần mua bán sản lượng điện dư từ 20% (NĐ 58/2025) lên tối đa 50%.",
      },
      {
        field: "3. Nguyên tắc xác định giá mua bán điện",
        blankFormat: "Đơn giá áp dụng: Theo giá thị trường điện bình quân năm trước / Giá thương thảo 2 bên",
        draftExample: "Giá bán điện dư EVN: Theo giá điện năng thị trường bình quân năm trước liền kề (không vượt khung giá ĐMT mặt đất do BCT ban hành)",
        guideNote: "Với DPPA qua đường dây kết nối riêng: 2 bên tự do thương thảo giá & sản lượng trong khung giá phát điện loại hình nguồn đó.",
      },
      {
        field: "4. Hệ thống đo đếm & Thanh toán",
        blankFormat: "Công tơ điện tử 2 chiều có đọc chỉ số từ xa • Chu kỳ thanh toán: Hàng tháng",
        draftExample: "Lắp đặt & kiểm định công tơ điện tử 2 chiều đạt chuẩn EVN; đối soát sản lượng giao/nhận định kỳ cuối tháng",
        guideNote: "Chủ đầu tư tự chịu chi phí đầu tư/kiểm định công tơ 2 chiều theo hướng dẫn kỹ thuật của Điện lực địa phương.",
      },
      {
        field: "5. Tài khoản nhận thanh toán & Hóa đơn",
        blankFormat: "Chủ tài khoản: .................................. Số TK: .......................... Ngân hàng: ..................",
        draftExample: "Chủ TK: NGUYỄN VĂN A • STK: 0123456789 • Ngân hàng Vietcombank CN Khánh Hòa",
        guideNote: "Cá nhân/hộ gia đình ký thỏa thuận mua bán điện dư và kê khai thuế (nếu doanh thu vượt ngưỡng quy định).",
      },
    ],
    commitments: [
      "Không áp dụng mua bán sản lượng điện dư đối với công trình là tài sản công / trụ sở cơ quan nhà nước theo quy định pháp luật.",
      "Hai bên tuân thủ khung giá phát điện do Bộ Công Thương công bố từng năm và phương thức vận hành an toàn lưới điện.",
      "KHOATOM hỗ trợ tư vấn tính toán hiệu quả kinh tế giữa phương án Bám tải + Pin lưu trữ vs. Bán điện dư để chọn giải pháp lợi nhuận cao nhất.",
    ],
  },
];

export type LegalDocCategory = "all" | "law" | "pricing" | "technical" | "support";

export type LegalDocumentItem = {
  id: string;
  code: string;
  title: string;
  category: Exclude<LegalDocCategory, "all">;
  issuedBy: string;
  effectiveNote: string;
  summary: string;
  keyTakeaways: string[];
  officialUrl: string;
  officialLabel: string;
};

export const LEGAL_DOCUMENTS: LegalDocumentItem[] = [
  {
    id: "luat-dien-luc-2024",
    code: "Luật số 61/2024/QH15",
    title: "Luật Điện lực (sửa đổi) năm 2024",
    category: "law",
    issuedBy: "Quốc hội nước CHXHCN Việt Nam",
    effectiveNote: "Hiệu lực từ 01/02/2025",
    summary:
      "Khung pháp lý cao nhất quy định về quy hoạch điện lực, phát triển năng lượng tái tạo, điện mặt trời mái nhà tự sản xuất – tự tiêu thụ, thị trường điện cạnh tranh và cơ chế mua bán điện trực tiếp.",
    keyTakeaways: [
      "Khẳng định chính sách khuyến khích người dân, doanh nghiệp phát triển ĐMTMN tự sản tự tiêu kết hợp pin lưu trữ",
      "Mở hành lang pháp lý cho thị trường điện cạnh tranh, mua bán điện trực tiếp (DPPA) và giá điện theo cơ chế thị trường",
    ],
    officialUrl: "https://vanban.chinhphu.vn/",
    officialLabel: "Tra cứu trên Cổng Văn bản Chính phủ",
  },
  {
    id: "nd-58-2025",
    code: "Nghị định 58/2025/NĐ-CP",
    title: "Quy định chi tiết Luật Điện lực về phát triển Điện năng lượng tái tạo & ĐMTMN tự sản tự tiêu",
    category: "law",
    issuedBy: "Chính phủ",
    effectiveNote: "Ban hành ngày 03/03/2025",
    summary:
      "Văn bản nền tảng quy định trực tiếp thủ tục thông báo/đăng ký ĐMTMN tự sản tự tiêu, ban hành Mẫu số 01 (hộ gia đình) và Mẫu số 02 (tổ chức/doanh nghiệp), quy định miễn giấy phép hoạt động điện lực.",
    keyTakeaways: [
      "Hộ gia đình lắp < 100 kW được miễn giấy phép hoạt động điện lực, chỉ cần gửi Thông báo (Mẫu 01)",
      "Nghiêm cấm sử dụng tấm quang điện & Inverter cũ đã qua sử dụng; đảm bảo an toàn điện và PCCC",
    ],
    officialUrl: "https://vanban.chinhphu.vn/",
    officialLabel: "Xem toàn văn trên Chính phủ",
  },
  {
    id: "nd-243-2026",
    code: "Nghị định 243/2026/NĐ-CP",
    title: "Điều chỉnh cơ chế mua bán sản lượng điện dư ĐMTMN tự sản xuất, tự tiêu thụ",
    category: "pricing",
    issuedBy: "Chính phủ",
    effectiveNote: "Cập nhật mới nhất 2026",
    summary:
      "Mở rộng cơ chế bán điện dư thừa cho hộ gia đình & doanh nghiệp: nâng tỷ lệ mua bán sản lượng điện dư lên lưới từ 20% lên tối đa 50% sản lượng điện phát ra (có thể thỏa thuận cao hơn đến 31/12/2030 nếu lưới cho phép).",
    keyTakeaways: [
      "Nâng trần bán sản lượng điện dư lên tối đa 50% giúp rút ngắn rõ rệt thời gian hoàn vốn cho chủ đầu tư",
      "Lưu ý: Công trình là tài sản công, trụ sở cơ quan nhà nước không thực hiện bán sản lượng điện dư",
    ],
    officialUrl: "https://www.evn.com.vn/",
    officialLabel: "Theo dõi hướng dẫn tại EVN.com.vn",
  },
  {
    id: "nd-57-2025-dppa",
    code: "Nghị định 57/2025/NĐ-CP",
    title: "Cơ chế Mua bán điện trực tiếp (DPPA) giữa Đơn vị phát điện NLTT và Khách hàng lớn",
    category: "pricing",
    issuedBy: "Chính phủ",
    effectiveNote: "Hiệu lực từ 03/03/2025",
    summary:
      "Cho phép doanh nghiệp sử dụng điện lớn thương thảo mua điện trực tiếp từ đơn vị phát điện năng lượng tái tạo qua 2 hình thức: Đường dây kết nối riêng (tự thỏa thuận giá) hoặc Lưới điện quốc gia (≥10 MW, hợp đồng kỳ hạn CfD).",
    keyTakeaways: [
      "Qua đường dây riêng (bao gồm ĐMTMN tư nhân trong KCN): 2 bên tự thương thảo giá & sản lượng trong khung giá BCT",
      "Mở rộng cho khách hàng sản xuất và trạm sạc xe điện quy mô lớn đạt chứng chỉ năng lượng xanh",
    ],
    officialUrl: "https://moit.gov.vn/",
    officialLabel: "Xem tại Cổng Bộ Công Thương",
  },
  {
    id: "qd-2892-bct",
    code: "Quyết định 2892/QĐ-BCT",
    title: "Biểu giá bán lẻ điện mới của EVN (Sinh hoạt 5 bậc & Giá 3 khung giờ)",
    category: "pricing",
    issuedBy: "Bộ Công Thương",
    effectiveNote: "Hiệu lực từ 01/11/2026",
    summary:
      "Cập nhật cơ cấu biểu giá bán lẻ điện sinh hoạt rút gọn còn 5 bậc thang (bậc cao nhất >700 kWh/tháng) và biểu giá 3 khung giờ cho nhóm Kinh doanh (cao điểm 5.313 đ/kWh), Sản xuất (3.586 đ/kWh) & Sạc xe điện (4.212 đ/kWh).",
    keyTakeaways: [
      "Hộ dùng nhiều điện bậc 4–5 và cơ sở kinh doanh giờ cao điểm tiết kiệm mạnh nhất khi lắp Hybrid lưu trữ",
      "Công cụ Ước tính nhanh trên KHOATOM đã tích hợp sẵn toàn bộ biểu giá QĐ 2892/QĐ-BCT",
    ],
    officialUrl: "https://moit.gov.vn/",
    officialLabel: "Tra cứu biểu giá Bộ Công Thương",
  },
  {
    id: "tthc-vneid-1115377",
    code: "TTHC Mã 1.115377",
    title: "Thủ tục Thông báo phát triển ĐMTMN trực tuyến qua Cổng DVC Quốc gia & VNeID",
    category: "technical",
    issuedBy: "Cổng Dịch vụ công Quốc gia & EVN",
    effectiveNote: "Số hóa toàn trình • Lệ phí 0 đ",
    summary:
      "Hướng dẫn kê khai trực tuyến hồ sơ thông báo ĐMTMN đấu nối hạ áp/trung áp qua tài khoản định danh điện tử VNeID cấp độ 2, liên thông UBND xã/phường, Sở Công Thương và Điện lực địa phương (EVNCPC tại Khánh Hòa).",
    keyTakeaways: [
      "Nộp 100% online không cần đi lại, nộp trước tối thiểu 10 ngày làm việc trước ngày khởi công",
      "Tích hợp theo dõi trạng thái hồ sơ trực tuyến bằng mã biên nhận và phối hợp đấu nối qua EVN CSKH",
    ],
    officialUrl: "https://dichvucong.gov.vn/",
    officialLabel: "Mở Cổng Dịch vụ công Quốc gia",
  },
  {
    id: "thong-tu-ky-thuat-pccc",
    code: "Thông tư BCT & QCVN / TCVN / IEC",
    title: "Quy định kỹ thuật Đấu nối lưới điện phân phối, Đo đếm 2 chiều & An toàn PCCC",
    category: "technical",
    issuedBy: "Bộ Công Thương & Bộ Công an",
    effectiveNote: "Áp dụng bắt buộc khi nghiệm thu",
    summary:
      "Tổng hợp yêu cầu kỹ thuật về hệ thống điện phân phối, thiết bị chống phát ngược (Zero-Export), chất lượng điện năng (sóng hài, điện áp), tiếp địa chống sét lan truyền và hướng dẫn thẩm duyệt/an toàn PCCC cho ĐMTMN.",
    keyTakeaways: [
      "Tấm pin đạt chuẩn IEC 61215 / IEC 61730; Biến tần đạt chuẩn IEC 62109 & chống hòa lưới khi mất điện (Anti-Islanding)",
      "Bố trí lối đi bảo trì, thiết bị ngắt khẩn cấp DC Isolator và tiếp địa < 4 Ω theo TCVN",
    ],
    officialUrl: "https://cskh.cpc.vn/",
    officialLabel: "Cổng CSKH Điện lực Miền Trung (EVNCPC)",
  },
  {
    id: "chinh-sach-ho-tro-dan",
    code: "Chính sách Khuyến khích 2025–2030",
    title: "Chính sách hỗ trợ người dân & hộ gia đình lắp đặt Điện mặt trời mái nhà",
    category: "support",
    issuedBy: "Chính phủ, Bộ Công Thương & Ngân hàng",
    effectiveNote: "Đang áp dụng toàn quốc",
    summary:
      "Tập trung tháo gỡ thủ tục hành chính, miễn giảm điều kiện kinh doanh và mở cơ chế bán sản lượng điện dư lên lưới giúp người dân dễ dàng đầu tư, đồng thời kết nối các gói tín dụng xanh từ ngân hàng thương mại.",
    keyTakeaways: [
      "Miễn giấy phép hoạt động điện lực (<100 kW), miễn lệ phí thông báo qua VNeID, không phải đổi giấy phép kinh doanh / quy hoạch đất",
      "Được bán sản lượng điện dư lên đến 50% (NĐ 243/2026) rút ngắn hoàn vốn; nhiều ngân hàng hỗ trợ gói vay xanh / trả góp lãi suất ưu đãi",
    ],
    officialUrl: "https://www.evn.com.vn/",
    officialLabel: "Xem tin chính sách mới trên EVN",
  },
];
