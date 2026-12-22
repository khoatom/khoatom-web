import { ScenicBackdrop } from "@/components/ScenicBackdrop";

export function AnimatedHeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Hình nền sắc nét Điện mặt trời - Điện gió - Quê hương zoom mượt không giật khung video */}
      <ScenicBackdrop
        preset="homeHero"
        tone="light"
        scrim="light-left"
        opacityClass="opacity-90"
        priority
        disableVideo
      />

      {/* Lưới kỹ thuật năng lượng tinh tế */}
      <div
        className="absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0, 61, 165, 0.16) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Các quầng sáng chuyển động mềm mại */}
      <div className="animate-blob-drift absolute -top-28 right-[-6%] h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-blue-300/35 via-cyan-200/25 to-transparent blur-3xl" />
      <div
        className="animate-blob-drift absolute -bottom-28 left-[-4%] h-[24rem] w-[24rem] rounded-full bg-gradient-to-tr from-emerald-300/30 via-amber-200/20 to-transparent blur-3xl"
        style={{ animationDelay: "-6s" }}
      />

      {/* Sơ đồ luồng điện & vòng quỹ đạo năng lượng động SVG */}
      <svg
        viewBox="0 0 1440 620"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-80"
      >
        <defs>
          <linearGradient id="heroSolarLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#003da5" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#0284c7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#16a34a" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="heroAmberLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Vòng quỹ đạo mặt trời/tua-bin xoay chậm góc trên phải */}
        <g transform="translate(1240, 110)">
          <g className="animate-spin-slow">
            <circle
              cx="0"
              cy="0"
              r="185"
              fill="none"
              stroke="rgba(0, 61, 165, 0.12)"
              strokeWidth="1.5"
              strokeDasharray="10 14"
            />
            <circle
              cx="0"
              cy="0"
              r="128"
              fill="none"
              stroke="rgba(22, 163, 74, 0.16)"
              strokeWidth="1.5"
              strokeDasharray="6 10"
            />
            <circle cx="185" cy="0" r="5" fill="#003da5" fillOpacity="0.45" />
            <circle cx="-128" cy="0" r="4.5" fill="#16a34a" fillOpacity="0.55" />
          </g>
        </g>

        {/* Tuyến truyền tải năng lượng uốn lượn với xung ánh sáng chạy dọc */}
        <path
          id="hero-wave-1"
          d="M -40 160 C 240 80, 460 250, 780 180 C 1060 120, 1260 230, 1490 140"
          fill="none"
          stroke="url(#heroSolarLine)"
          strokeWidth="2.2"
          className="animate-energy-flow"
        />
        <path
          id="hero-wave-2"
          d="M -40 460 C 280 390, 520 520, 860 440 C 1140 375, 1300 470, 1490 400"
          fill="none"
          stroke="url(#heroAmberLine)"
          strokeWidth="2"
          className="animate-energy-flow-reverse"
        />
        <path
          id="hero-wave-3"
          d="M -40 315 C 320 265, 620 365, 980 295 C 1200 255, 1350 320, 1490 285"
          fill="none"
          stroke="rgba(22, 163, 74, 0.22)"
          strokeWidth="1.6"
          className="animate-energy-flow"
        />

        {/* Các hạt năng lượng chạy dọc tuyến SVG */}
        <circle r="4.5" fill="#003da5" fillOpacity="0.6">
          <animateMotion dur="9s" repeatCount="indefinite" path="M -40 160 C 240 80, 460 250, 780 180 C 1060 120, 1260 230, 1490 140" />
        </circle>
        <circle r="4" fill="#f59e0b" fillOpacity="0.7">
          <animateMotion dur="11s" repeatCount="indefinite" path="M 1490 400 C 1300 470, 1140 375, 860 440 C 520 520, 280 390, -40 460" />
        </circle>
        <circle r="3.8" fill="#16a34a" fillOpacity="0.65">
          <animateMotion dur="13s" repeatCount="indefinite" path="M -40 315 C 320 265, 620 365, 980 295 C 1200 255, 1350 320, 1490 285" />
        </circle>
      </svg>
    </div>
  );
}
