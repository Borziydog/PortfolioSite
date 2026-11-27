import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { siteDescription, siteName, siteTitle, siteUrl } from "@/lib/seo";
import "../ui/_reset.scss";
import "./globals.scss";

const InterFont = Inter({
	variable: "--font-inter",
});

export const metadata: Metadata = {
	metadataBase: siteUrl,
	title: {
		default: siteTitle,
		template: `%s | ${siteName}`,
	},
	description: siteDescription,
	openGraph: {
		type: "website",
		locale: "ru_RU",
		siteName,
		title: siteTitle,
		description: siteDescription,
		images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteTitle }],
	},
	twitter: {
		card: "summary_large_image",
		title: siteTitle,
		description: siteDescription,
		images: ["/opengraph-image"],
	},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="ru" className={`${InterFont.variable}`}>
			<body>{children}</body>
		</html>
	);
}
