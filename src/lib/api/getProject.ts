import { HttpError, typedFetch } from "@/lib/api-client";
import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";

export interface ProjectImage {
	id: string;
	url: string;
	alt: string | null;
	width: number | null;
	height: number | null;
}

/** Карточка проекта из GET /projects. */
export interface ProjectListItem {
	/** Публичный текстовый идентификатор, например `durex-tma`. */
	id: string;
	title: string;
	image: ProjectImage;
	tags: string[];
}

export interface ProjectsResponse {
	items: ProjectListItem[];
}

export interface ProjectData {
	format: string | null;
	role: string | null;
	stack: string | null;
	focus: string | null;
}

export interface ProjectLinks {
	website: string | null;
	github: string | null;
}

interface ProjectBlockBase {
	id: string;
}

export interface ProjectTextBlock extends ProjectBlockBase {
	type: "text";
	eyebrow?: string;
	title: string;
	heading?: string;
	body: string;
}

export interface ProjectGalleryBlock extends ProjectBlockBase {
	type: "gallery";
	title?: string;
	images: ProjectImage[];
}

export interface ProjectImageBlock extends ProjectBlockBase {
	type: "image";
	image: ProjectImage;
	caption?: string;
}

export interface ProjectSplitBlock extends ProjectBlockBase {
	type: "split";
	eyebrow?: string;
	title: string;
	body: string;
	image: ProjectImage;
	mediaSide: "left" | "right";
}

export interface ProjectVideoBlock extends ProjectBlockBase {
	type: "video";
	title?: string;
	url: string;
	poster: ProjectImage | null;
}

export interface ProjectCtaBlock extends ProjectBlockBase {
	type: "cta";
	title: string;
	text?: string;
	label: string;
	url: string;
}

/**
 * Discriminated union контентных блоков.
 * TypeScript сузит тип блока после проверки `block.type`.
 */
export type ProjectBlock =
	| ProjectTextBlock
	| ProjectGalleryBlock
	| ProjectImageBlock
	| ProjectSplitBlock
	| ProjectVideoBlock
	| ProjectCtaBlock;

/** Полная модель проекта из GET /projects/:id. */
export interface Project {
	id: string;
	title: string;
	primaryDescription: string;
	secondaryDescription: string;
	image: ProjectImage;
	tags: string[];
	projectData: ProjectData;
	links: ProjectLinks;
	screenshots: ProjectImage[];
	blocks: ProjectBlock[];
}

export interface ProjectResponse {
	data: Project;
}

async function getCachedProject(id: string): Promise<ProjectResponse | null> {
	"use cache";

	cacheLife("hours");
	cacheTag("project", id);

	try {
		return await typedFetch<ProjectResponse>(`projects/${encodeURIComponent(id)}`);
	} catch (error) {
		if (error instanceof HttpError && error.status === 404) return null;
		throw error;
	}
}

export async function getProject(id: string): Promise<ProjectResponse> {
	const project = await getCachedProject(id);
	if (!project) notFound();
	return project;
}
