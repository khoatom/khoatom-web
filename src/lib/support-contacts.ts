export type SupportAdvisor = {
  id: string;
  name: string;
  shortName: string;
  role: string;
  phoneDisplay: string;
  phoneDigits: string;
  zaloUrl: string;
  qrImage: string;
  accent: string;
};

export const KHOATOM_SUPPORT_ADVISORS: SupportAdvisor[] = [
  {
    id: "nguyen-anh-khoa",
    name: "Nguyễn Anh Khoa",
    shortName: "Anh Khoa",
    role: "Hỗ trợ kỹ thuật & Tư vấn giải pháp",
    phoneDisplay: "0856 264 686",
    phoneDigits: "0856264686",
    zaloUrl: "https://zalo.me/0856264686",
    qrImage: "/images/zalo-qr/zalo-khoa.svg",
    accent: "#003da5",
  },
  {
    id: "tran-duc-trung",
    name: "Trần Đức Trung",
    shortName: "Đức Trung",
    role: "Tư vấn kỹ thuật & Khảo sát công trình",
    phoneDisplay: "0876 679 511",
    phoneDigits: "0876679511",
    zaloUrl: "https://zalo.me/0876679511",
    qrImage: "/images/zalo-qr/zalo-trung.svg",
    accent: "#0b6e4f",
  },
  {
    id: "do-ba-vuong",
    name: "Đỗ Bá Vương",
    shortName: "Bá Vương",
    role: "Hỗ trợ kỹ thuật & Bảo trì vận hành",
    phoneDisplay: "0333 328 060",
    phoneDigits: "0333328060",
    zaloUrl: "https://zalo.me/0333328060",
    qrImage: "/images/zalo-qr/zalo-vuong.svg",
    accent: "#b45309",
  },
];
