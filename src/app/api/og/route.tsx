import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// Social card for wavlabs.dev (1200×630). Lives under /api so the
// l8r host rewrite in middleware leaves it alone.
export const dynamic = "force-static";

export async function GET() {
  const logo = await readFile(path.join(process.cwd(), "public/wavlabs-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background:
            "radial-gradient(circle at 15% 10%, rgba(20,184,166,0.35), transparent 45%), radial-gradient(circle at 90% 30%, rgba(37,99,235,0.3), transparent 45%), #0F1419",
          color: "#F0F4F8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={88} height={80} alt="" />
          <span style={{ fontSize: 44, fontWeight: 700 }}>Wav Labs</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            Social apps people
          </span>
          <span style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: "#5EEAD4" }}>
            can actually trust.
          </span>
          <span style={{ marginTop: 28, fontSize: 30, color: "#94A3B8" }}>
            l8r · Flistr — no ads, no data selling, no engagement tricks.
          </span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
