import Image from "next/image";
import { SCENIC_BACKGROUNDS, type ScenicBackgroundKey } from "@/lib/scenic-backgrounds";

export type ScenicScrimMode = "pecc2-left" | "pecc2-bottom" | "light-left" | "light-balanced";

/**
 * Hiển thị hình ảnh / video nền sắc nét (không làm nhòe mờ ảnh như phong cách PECC2 ESE)
 * với chuyển động Ken Burns liên tục và lớp gradient định hướng giữ chữ đọc rõ nét.
 */
export function ScenicBackdrop({
  preset,
  tone = "dark",
  scrim,
  blurClass = "",
  opacityClass,
  priority = false,
}: {
  preset: ScenicBackgroundKey;
  tone?: "light" | "dark";
  scrim?: ScenicScrimMode;
  blurClass?: string;
  opacityClass?: string;
  priority?: boolean;
}) {
  const cfg = SCENIC_BACKGROUNDS[preset];
  const imgOpacity = opacityClass || (tone === "light" ? "opacity-85" : "opacity-95");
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
        quality={90}
        sizes="100vw"
        className={`animate-pecc2-kenburns object-cover transition-opacity duration-700 ${blurClass} ${imgOpacity}`}
      />
      {"videoSrc" in cfg && cfg.videoSrc && (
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
              "linear-gradient(90deg, rgba(8, 19, 48, 0.90) 0%, rgba(8, 19, 48, 0.62) 48%, rgba(8, 19, 48, 0.16) 100%)",
          }}
        />
      )}
      {resolvedScrim === "pecc2-bottom" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(8, 19, 48, 0.92) 0%, rgba(8, 19, 48, 0.48) 50%, rgba(8, 19, 48, 0.18) 100%)",
          }}
        />
      )}
      {resolvedScrim === "light-left" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.80) 48%, rgba(255, 255, 255, 0.25) 100%)",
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
    </div>
  );
}
