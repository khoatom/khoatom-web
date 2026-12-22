import Image from "next/image";
import { SCENIC_BACKGROUNDS, type ScenicBackgroundKey } from "@/lib/scenic-backgrounds";

export function ScenicBackdrop({
  preset,
  tone = "dark",
  blurClass = "blur-[2px]",
  opacityClass,
  priority = false,
}: {
  preset: ScenicBackgroundKey;
  tone?: "light" | "dark";
  blurClass?: string;
  opacityClass?: string;
  priority?: boolean;
}) {
  const cfg = SCENIC_BACKGROUNDS[preset];
  const imgOpacity =
    opacityClass || (tone === "light" ? "opacity-[0.18]" : "opacity-35");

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
        sizes="100vw"
        className={`animate-ken-burns-slow scale-105 object-cover transition-opacity duration-700 ${blurClass} ${imgOpacity}`}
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
          className={`hidden h-full w-full scale-105 object-cover md:block ${blurClass} ${imgOpacity}`}
        />
      )}
      {tone === "light" ? (
        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/80 to-white/92" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#07193a]/75 via-[#0b2355]/65 to-[#062f3b]/75" />
      )}
    </div>
  );
}
