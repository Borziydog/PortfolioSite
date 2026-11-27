export const siteUrl = new URL(process.env.SITE_URL || "https://borziydog.space");
export const siteName = "BORZIYDOG";
export const siteTitle = `${siteName} — Fullstack-разработчик`;
export const siteDescription =
	"Разработка веб-приложений, интерфейсов и API. Портфолио fullstack-разработчика: проекты, технологии и контакты.";

export function getProjectPath(id: string): string {
	return `/project/${encodeURIComponent(id)}`;
}

export function getPublicImageUrl(path: string): string {
	return new URL(path, siteUrl).toString();
}
