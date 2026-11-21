export async function typedFetch<TResponse>(
	url: string,
	options?: RequestInit,
): Promise<TResponse> {
	const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
	const res = await fetch(`${baseUrl}/${url}`, {
		...options,
		headers: {
			"Content-Type": "application/json",
			...options?.headers,
		},
	});

	if (!res.ok) {
		throw new Error(`Ошибка HTTP: ${res.status}`);
	}

	return res.json() as Promise<TResponse>;
}
