export class HttpError extends Error {
	constructor(public readonly status: number) {
		super(`Ошибка HTTP: ${status}`);
		this.name = "HttpError";
	}
}

export async function typedFetch<TResponse>(
	url: string,
	options?: RequestInit,
): Promise<TResponse> {
	const baseUrl = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
	if (!baseUrl) throw new Error("Set BACKEND_URL or NEXT_PUBLIC_BACKEND_URL");
	const res = await fetch(`${baseUrl}/${url}`, {
		...options,
		headers: {
			"Content-Type": "application/json",
			...options?.headers,
		},
	});

	if (!res.ok) {
		throw new HttpError(res.status);
	}

	return res.json() as Promise<TResponse>;
}
