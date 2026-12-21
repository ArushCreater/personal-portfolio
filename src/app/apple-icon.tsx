import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 50% 72%, rgba(255,107,53,0.34) 0%, rgba(139,69,199,0.16) 44%, #06050d 78%)",
          backgroundColor: "#06050d",
          borderRadius: 36,
          border: "3px solid rgba(255,255,255,0.16)",
        }}
      >
        <svg
          width="148"
          height="148"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.5 48.5 H22.5 V46.6 L19.6 46.0 L30.7 16.5 L28.9 13.0 L15.9 46.0 L14.5 46.6 Z"
            fill="#f8f7f3"
          />
          <path
            d="M28.9 13.0 H34.8 L48.2 46.0 L49.6 46.6 V48.5 H37.8 V46.6 L40.5 46.0 L30.9 21.0 Z"
            fill="#f8f7f3"
          />
          <path
            d="M22.2 38.6 L40.8 33.4 L42.0 36.7 L21.0 42.1 Z"
            fill="#ff6b35"
          />
          <circle cx="31.9" cy="10.2" r="2.0" fill="#ffd894" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
