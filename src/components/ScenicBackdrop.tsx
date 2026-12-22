import Image from "next/image";
import { SCENIC_BACKGROUNDS, type ScenicBackgroundKey } from "@/lib/scenic-backgrounds";

export type ScenicScrimMode =
  | "pecc2-left"
  | "pecc2-bottom"
  | "light-left"
  | "light-balanced"
  | "vertical-stream";

/**
 * Hiển thị hình ảnh / video nền sắc nét (không làm nhòe ảnh) theo phong cách PECC2 ESE
 * với chuyển động Ken Burns liên tục và lớp phủ định hướng giữ chữ đọc rõ ràng.
 */
export function ScenicBackdrop({
  preset,
  tone = "dark",
  scrim,
  blurClass = "",
  opacityClass,
  priority = false,
  disableVideo = false,
}: {
  preset: ScenicBackgroundKey;
  tone?: "light" | "dark";
  scrim?: ScenicScrimMode;
  blurClass?: string;
  opacityClass?: string;
  priority?: boolean;
  disableVideo?: boolean;
}) {
  const cfg = SCENIC_BACKGROUNDS[preset];
  const imgOpacity = opacityClass || "opacity-100";
  const resolvedScrim: ScenicScrimMode =
    scrim || (tone === "light" ? "light-left" : "pecc2-left");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <Image
        src={cfg.imageSrc}
        alt={cfg.alt}
        fill
        priority={priority}
        quality={92}
        sizes="100vw"
        className={`animate-pecc2-kenburns object-cover transition-opacity duration-700 ${blurClass} ${imgOpacity}`}
      />
      {!disableVideo && "videoSrc" in cfg && cfg.videoSrc && (
        <video
          src={cfg.videoSrc}
          poster={cfg.imageSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className={`hidden h-full w-full object-cover md:block ${blurClass} ${imgOpacity}`}
        />
      )}

      {resolvedScrim === "pecc2-left" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(6, 17, 42, 0.86) 0%, rgba(6, 17, 42, 0.45) 48%, rgba(6, 17, 42, 0.06) 100%)",
          }}
        />
      )}
      {resolvedScrim === "pecc2-bottom" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(6, 17, 42, 0.88) 0%, rgba(6, 17, 42, 0.36) 52%, rgba(6, 17, 42, 0.12) 100%)",
          }}
        />
      )}
      {resolvedScrim === "light-left" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(255, 255, 255, 0.90) 0%, rgba(255, 255, 255, 0.62) 45%, rgba(255, 255, 255, 0.06) 100%)",
          }}
        />
      )}
      {resolvedScrim === "light-balanced" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.84) 0%, rgba(255, 255, 255, 0.72) 55%, rgba(255, 255, 255, 0.86) 100%)",
          }}
        />
      )}
      {resolvedScrim === "vertical-stream" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6, 17, 42, 0.25) 0%, rgba(248, 250, 252, 0.28) 50%, rgba(6, 17, 42, 0.25) 100%)",
          }}
        />
      )}
    </div>
  );
}

/**
 * Lấp đầy toàn bộ nền của 1 tab hoặc trang dài bằng nhiều hình ảnh sắc nét nối tiếp nhau
 * khi người dùng cuộn dọc xuống — giữ nguyên độ chi tiết cao của Điện mặt trời, Điện gió & Quê hương.
 */
export function VerticalScenicStack({
  presets,
}: {
  presets: ScenicBackgroundKey[];
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex flex-col overflow-hidden select-none"
    >
      {presets.map((key, idx) => {
        const cfg = SCENIC_BACKGROUNDS[key];
        return (
          <div
            key={`${key}-${idx}`}
            className="relative min-h-[580px] flex-1 basis-0 overflow-hidden sm:min-h-[660px]"
          >
            <Image
              src={cfg.imageSrc}
              alt={cfg.alt}
              fill
              quality={92}
              sizes="100vw"
              className="animate-pecc2-kenburns object-cover opacity-90"
            />
            {/* Đường chuyển mượt giữa các bức ảnh liên tiếp & giữ tương phản dịu */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15, 23, 42, 0.28) 0%, rgba(15, 23, 42, 0.14) 50%, rgba(15, 23, 42, 0.34) 100%)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
