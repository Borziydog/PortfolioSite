import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getProjects } from "@/lib/api/getProjects";
import { getProjectPath, siteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	// Keep Docker builds independent of the API; the project list is cached separately.
	await connection();
	const { items } = await getProjects();

	return [
		{ url: new URL("/", siteUrl).toString() },
		...items.map((project) => ({
			url: new URL(getProjectPath(project.id), siteUrl).toString(),
		})),
	];
}
