import { ImageResponse } from "next/og";

export const alt = "3Star Cables — Powering a Better Tomorrow";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const star = (s: number) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path fill="#F5B51B" d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6z" />
  </svg>
);

/** Branded Open Graph image shared by every page. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 85% 40%, #3a2a05 0%, #111318 35%, #080A0E 70%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", gap: 6 }}>{[44, 54, 44].map((s, i) => <div key={i} style={{ display: "flex" }}>{star(s)}</div>)}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 46, fontWeight: 900, letterSpacing: 2 }}>3STAR</span>
            <span style={{ fontSize: 18, color: "#F5B51B", letterSpacing: 10 }}>CABLES</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 88, fontWeight: 900, lineHeight: 1, letterSpacing: -1 }}>POWERING A</span>
          <span style={{ fontSize: 88, fontWeight: 900, lineHeight: 1, letterSpacing: -1 }}>BETTER</span>
          <span style={{ fontSize: 88, fontWeight: 900, lineHeight: 1, color: "#F5B51B", letterSpacing: -1 }}>TOMORROW.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#9aa1ad" }}>
          <span>House Wiring · Copper Cables · Aluminium Cables</span>
          <span style={{ color: "#F5B51B" }}>Retail & Wholesale Supply</span>
        </div>
      </div>
    ),
    size,
  );
}
