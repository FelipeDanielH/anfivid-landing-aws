import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "linear-gradient(135deg, #3d8cff, #173b91)",
        color: "#f8fbff",
        display: "flex",
        fontFamily: "Arial, sans-serif",
        fontSize: 40,
        fontWeight: 800,
        height: "100%",
        justifyContent: "center",
        letterSpacing: "-0.08em",
        width: "100%",
      }}
    >
      A
    </div>,
    size,
  );
}
