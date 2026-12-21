import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

// The preview image shown when a link is shared on WhatsApp, X, LinkedIn, iMessage, etc.
// Pages can have their own by adding an opengraph-image.tsx in their folder.
export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const root = process.cwd();
const [logo, poppinsRegular, poppinsSemiBold] = await Promise.all([
  readFile(join(root, "public/images/full-logo.svg"), "base64"),
  readFile(join(root, "src/assets/fonts/Poppins-Regular.ttf")),
  readFile(join(root, "src/assets/fonts/Poppins-SemiBold.ttf")),
]);

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        background: "linear-gradient(135deg, #ffffff 0%, #f6ecff 55%, #ffe6f3 100%)",
        fontFamily: "Poppins",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={`data:image/svg+xml;base64,${logo}`} width={588} height={132} />
      <div style={{ fontSize: 44, fontWeight: 600, color: "#13181C" }}>{site.tagline}</div>
      <div style={{ fontSize: 26, color: "#5B6268" }}>{new URL(site.url).host}</div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Poppins", data: poppinsRegular, weight: 400, style: "normal" },
        { name: "Poppins", data: poppinsSemiBold, weight: 600, style: "normal" },
      ],
    },
  );
}
