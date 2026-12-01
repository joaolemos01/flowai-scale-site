import type { ReactNode } from "react";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div data-testid="phone-frame" className="mx-auto w-full max-w-[360px] rounded-[44px] border border-line bg-surface-2 p-3 shadow-[0_40px_120px_-40px_rgb(25_67_211/0.45)]">
      <div className="relative overflow-hidden rounded-[34px] border border-line">
        <div aria-hidden className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black/80" />
        {children}
      </div>
    </div>
  );
}
