import type { NextConfig } from "next";

const backendUrl = (
	process.env.BACKEND_URL ||
	process.env.NEXT_PUBLIC_BACKEND_URL ||
	"http://localhost:3001"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
	output: "standalone",
	async rewrites() {
		return [{ source: "/uploads/:path*", destination: `${backendUrl}/uploads/:path*` }];
	},
	cacheComponents: true,
	partialPrefetching: true,
	reactCompiler: true,
	images: {
		remotePatterns: [
			{
				protocol: "http",
				hostname: "localhost",
				port: "3001",
				pathname: "/uploads/**",
				search: "",
			},
		],
		dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
	},
};

export default nextConfig;
