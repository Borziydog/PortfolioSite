"use client";

import { useRef, type ReactNode } from "react";
import { RequestForm } from "./requestform";
import s from "./modal.module.scss";

interface ContactButtonProps {
	children: ReactNode;
	className?: string;
}

export function ContactButton({ children, className }: ContactButtonProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);

	return (
		<>
			<button
				type="button"
				className={className}
				onClick={() => dialogRef.current?.showModal()}
			>
				{children}
			</button>

			<dialog className={s.dialog} ref={dialogRef} aria-label="Обсудить проект">
				<div className={s.head}>
					<p>ДАВАЙТЕ ЗНАКОМИТЬСЯ</p>
					<button type="button" onClick={() => dialogRef.current?.close()}>
						<svg
							width="13"
							height="13"
							viewBox="0 0 13 13"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M11.2163 12.7273L0.000355244 1.51136L1.51172 -5.72205e-06L12.7276 11.2159L11.2163 12.7273ZM1.51172 12.7273L0.000355244 11.2159L11.2163 -5.72205e-06L12.7276 1.51136L1.51172 12.7273Z"
								fill="#F1F0E7"
							/>
						</svg>
					</button>
				</div>
				<RequestForm />
			</dialog>
		</>
	);
}
