import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#151d1e",
        color: "#edf2ea",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "70px 84px",
        border: "2px solid #344344",
      }}
    >
      <div
        style={{
          display: "flex",
          color: "#a5e8c4",
          fontSize: 23,
          letterSpacing: 5,
          marginBottom: 25,
        }}
      >
        $ whoami
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 105,
          fontWeight: 700,
          letterSpacing: -8,
          lineHeight: 1,
        }}
      >
        Klevert Opee_
      </div>
      <div
        style={{
          display: "flex",
          color: "#a5e8c4",
          fontSize: 38,
          marginTop: 20,
        }}
      >
        Senior Software Engineer
      </div>
      <div
        style={{
          display: "flex",
          color: "#b1bfbd",
          fontSize: 25,
          marginTop: 35,
        }}
      >
        Financial infrastructure · Distributed systems
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
