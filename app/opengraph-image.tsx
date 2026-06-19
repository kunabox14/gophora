import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "GOPHORA — Ejecuta proyectos reales con IA y cobra en 72 horas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0A0707",
          color: "#E7E5E4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 34,
            color: "#FF5A1F",
            fontWeight: 700,
          }}
        >
          ◎ GOPHORA
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            marginTop: 28,
            lineHeight: 1.05,
            maxWidth: 950,
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          Ejecuta proyectos reales con IA&nbsp;
          <span style={{ color: "#FF5A1F" }}>y cobra en 72 horas</span>
        </div>
        <div style={{ fontSize: 30, marginTop: 28, color: "#A8A29E" }}>
          El mercado en vivo donde aprendes ejecutando y cobras desde el día uno.
        </div>
      </div>
    ),
    { ...size }
  );
}
