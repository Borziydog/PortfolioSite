// src/ui/modal/modal.tsx
"use client";

import { useRef, type ReactNode } from "react";

export function Modal({ children }: { children: ReactNode }) {
	const dialogRef = useRef<HTMLDialogElement>(null);

	return (
		<>
			<button type="button" onClick={() => dialogRef.current?.showModal()}>
				Открыть
			</button>

			<dialog ref={dialogRef} aria-label="Информация о проекте">
				{children}

				<form method="dialog">
					<button>Закрыть</button>
				</form>
			</dialog>
		</>
	);
}
