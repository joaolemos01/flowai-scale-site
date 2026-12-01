import { ImageResponse } from "next/og";
import { MARK_PATHS, MARK_VIEWBOX } from "@/components/brand/markPaths";
import { heroContent } from "@/content/hero";

export const alt = "FlowAI Scale — Automação Inteligente, Agentes de IA e Engenharia de Software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}"><defs><linearGradient id="g" x1="40" y1="530" x2="730" y2="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1943D3"/><stop offset=".55" stop-color="#38A9E1"/><stop offset="1" stop-color="#A4F7FF"/></linearGradient></defs><g fill="none" stroke="url(#g)" stroke-width="16" stroke-linejoin="round" stroke-linecap="round">${MARK_PATHS.map((d) => `<path d="${d}"/>`).join("")}</g></svg>`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#080C11",
          backgroundImage: "radial-gradient(circle at 85% 20%, rgba(25,67,211,0.35), transparent 55%)",
          color: "#E8EEF3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/svg+xml;utf8,${encodeURIComponent(markSvg)}`} width={120} height={86} alt="" />
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700, letterSpacing: 1 }}>
            <span>FLOWAI</span>
            <span style={{ color: "#38A9E1", marginLeft: 12 }}>SCALE</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, maxWidth: 980 }}>{heroContent.title}</div>
          <div style={{ fontSize: 28, color: "#8A9AA8" }}>{heroContent.badge}</div>
        </div>
      </div>
    ),
    size,
  );
}
