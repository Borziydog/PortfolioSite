import { ImageResponse } from "next/og";
import { siteTitle } from "@/lib/seo";

export const alt = siteTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
	return new ImageResponse(
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				width: "100%",
				height: "100%",
				padding: "64px",
				background: "#10110f",
				color: "#f1f0e7",
			}}
		>
			<div style={{ display: "flex", color: "#d4ff48", fontSize: 30 }}>
				BORZIYDOG / PORTFOLIO
			</div>
			<div style={{ display: "flex", flexDirection: "column" }}>
				<div style={{ fontSize: 118, fontWeight: 700, letterSpacing: "-6px" }}>
					FULLSTACK
				</div>
				<div style={{ fontSize: 36, color: "#d4ff48" }}>Frontend / Backend / API</div>
			</div>
			<div style={{ fontSize: 26 }}>borziydog.space</div>
		</div>,
		size,
	);
}
