import Image from "next/image";
import type { Screenshot as Shot } from "@/content/types";

type Props = {
  shot: Shot;
  sizes: string;
  /** Crop to 16:10 from the top so covers line up in a grid. Off = the whole screenshot. */
  crop?: boolean;
  priority?: boolean;
  className?: string;
};

export function Screenshot({ shot, sizes, crop = false, priority, className = "" }: Props) {
  return (
    <div className={`zoom overflow-hidden rounded-xl border border-line bg-tint ${className}`}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        className={crop ? "aspect-[16/10] w-full object-cover object-left-top" : "h-auto w-full"}
      />
    </div>
  );
}
