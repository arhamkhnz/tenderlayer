import { ImageResponse } from "next/og";

import { Buffer } from "node:buffer";

import icon from "@tenderlayer/ui/assets/icon.svg?raw";

import birds from "../../public/bird-sprite.svg?raw";
import sky from "./_lib/og-sky.json";
import fontData from "./fonts/og-fonts.json";

export const dynamic = "force-static";

export const alt = "TenderLayer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const serifLight = Buffer.from(fontData.serifLight, "base64");
// Scale the navbar's 20px mark, 8px gap and 24px wordmark together.
const logoScale = 4;
const iconSize = 20 * logoScale;

function svgSource(svg: string) {
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

// Freeze two different wing positions from the homepage animation.
function birdFrame(x: number) {
  return svgSource(birds.replace("0 0 3671 510", `${x} 0 370 510`));
}

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        ...size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "white",
        color: "#262626",
        fontFamily: "Timeless Serif",
        fontWeight: 300,
        fontSize: 24 * logoScale,
        lineHeight: 1,
        letterSpacing: "-0.08em",
        gap: 8 * logoScale,
        paddingBottom: 86,
      }}
    >
      <img src={sky} alt="" width={1500} height={500} style={{ position: "absolute", bottom: 0, left: -150 }} />
      <img src={birdFrame(1078)} alt="" width={42} height={58} style={{ position: "absolute", top: 135, left: 935 }} />
      <img src={birdFrame(2560)} alt="" width={30} height={41} style={{ position: "absolute", top: 109, left: 1005 }} />
      <img src={svgSource(icon)} alt="" width={iconSize} height={iconSize} />
      <div>TenderLayer</div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Timeless Serif", data: serifLight, weight: 300, style: "normal" }],
    },
  );
}
