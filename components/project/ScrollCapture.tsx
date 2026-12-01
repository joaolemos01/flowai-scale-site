import Image from "next/image";
import type { Capture } from "@/content/projects";

export function ScrollCapture({ capture, label, className = "", sizes }: { capture: Capture; label: string; className?: string; sizes: string }) {
  return (
    <div
      data-testid="capture-scroll"
      tabIndex={0}
      aria-label={label}
      className={`overflow-y-auto overscroll-contain bg-white [scrollbar-color:rgb(255_255_255/0.25)_transparent] [scrollbar-width:thin] ${className}`}
    >
      <Image
        src={capture.src}
        alt=""
        width={capture.width}
        height={capture.height}
        sizes={sizes}
        className="block h-auto w-full"
        priority
      />
    </div>
  );
}
