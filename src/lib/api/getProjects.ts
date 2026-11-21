import { typedFetch } from "@/lib/api-client";
import { cacheLife, cacheTag } from "next/cache";

interface ImageData {
	id: string;
	url: string;
	alt: string;
}

interface ProjectInfo {
	id: string;
	title: string;
	image: ImageData;
	tags: string[];
}

interface ProjectData {
	items: ProjectInfo[];
}

export async function getProjects(): Promise<ProjectData> {
	"use cache";

	cacheLife("hours");
	cacheTag("projects");

	const res = await typedFetch<ProjectData>("projects");

	return res;
}
