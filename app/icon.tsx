import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(120% 120% at 50% 20%, #0d5744 0%, #072b21 100%)",
        borderRadius: 96,
      }}
    >
      <div
        style={{
          fontSize: 300,
          fontStyle: "italic",
          fontFamily: "Georgia, serif",
          color: "#d8bd86",
          marginTop: -30,
        }}
      >
        W
      </div>
    </div>,
    size
  );
}
