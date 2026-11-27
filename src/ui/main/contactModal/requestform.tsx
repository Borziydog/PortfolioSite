// src/ui/request-form/request-form.tsx
"use client";

import { useActionState } from "react";
import { sendRequest } from "@/lib/api/sendRequest";
import s from "./modal.module.scss";

export function RequestForm() {
	const [state, formAction, pending] = useActionState(sendRequest, {
		success: false,
		message: "",
	});

	if (state.success) {
		return (
			<div className={s.form}>
				<svg
					width="64"
					height="64"
					viewBox="0 0 64 64"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<rect width="64" height="64" fill="#D4FF48" />
					<path
						d="M20.8295 33.25L23.0455 30.9886L28.7955 36.6591L40.9659 24.5341L43.2159 26.7955L28.7955 41.1591L20.8295 33.25Z"
						fill="#10110F"
					/>
				</svg>

				<h3>Заявка отправлена.</h3>
				<p>
					Спасибо за интерес к совместной работе. Я свяжусь с вами по указанному контакту,
					чтобы обсудить детали.
				</p>
			</div>
		);
	}

	return (
		<form className={s.form} action={formAction}>
			<h3>Обсудим ваш проект.</h3>
			<p>Расскажите о задаче. Я свяжусь с вами, чтобы обсудить детали и следующий шаг.</p>
			<div className={s.nameandcontact}>
				<div className={s.inputGroup}>
					<label htmlFor="name">Как вас зовут *</label>
					<input name="name" placeholder="Ваше имя" required />
				</div>
				<div className={s.inputGroup}>
					<label htmlFor="contact">Telegram или email *</label>
					<input name="contact" placeholder="Email или @username" required />
				</div>
			</div>
			<div className={s.inputGroup}>
				<label htmlFor="suggestion">О проекте *</label>
				<textarea
					name="suggestion"
					required
					aria-label="Сообщение"
					placeholder="Что нужно сделать? Какая задача у продукта?"
				/>
			</div>

			<button type="submit" disabled={pending} className={s.send}>
				Обсудить проект
				<svg
					width="14"
					height="14"
					viewBox="0 0 14 14"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M1.32937 13.0738L-0.000177383 11.7443L9.88619 1.84089H2.24982L2.26687 -1.71661e-05H13.0566V10.8068H11.1987L11.2157 3.17044L1.32937 13.0738Z"
						fill="#10110F"
					/>
				</svg>
			</button>
		</form>
	);
}
