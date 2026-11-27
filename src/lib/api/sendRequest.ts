"use server";

import { typedFetch } from "@/lib/api-client";

type RequestState = {
	success: boolean;
	message: string;
};

export async function sendRequest(
	_previousState: RequestState,
	formData: FormData,
): Promise<RequestState> {
	const suggestion = formData.get("suggestion");

	if (typeof suggestion !== "string" || !suggestion.trim()) {
		return { success: false, message: "Введите сообщение" };
	}

	const name = formData.get("name");
	if (typeof name !== "string" || !name.trim()) {
		return { success: false, message: "Введите ваше имя" };
	}

	const contact = formData.get("contact");
	if (typeof contact !== "string" || !contact.trim()) {
		return { success: false, message: "Введите контакт" };
	}

	try {
		await typedFetch("feedback", {
			method: "POST",
			body: JSON.stringify({ name, contact, suggestion }),
		});

		return { success: true, message: "Скоро свяжусь с вами." };
	} catch {
		return { success: false, message: "Не удалось отправить заявку" };
	}
}
