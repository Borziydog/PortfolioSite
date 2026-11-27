export function getImageSrc(path: string): string {
	if (/^https?:\/\//.test(path)) return path;
	return path.startsWith("/") ? path : `/${path}`;
}
