"use client";

import Link from "next/link";
import s from "./header.module.scss";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ContactButton } from "../contactModal/contactbutton";

export function HeaderComponent() {
	const [burger, setBurger] = useState(false);

	return (
		<header className={s.header}>
			<div className={s.main}>
				<Link href="/" className={s.brand}>
					<p>fs/</p>
					<p className={s.name}>BORZIYDOG</p>
				</Link>

				<div className={s.right}>
					<nav className={s.navigate}>
						<Link href={"/#stack"}>01 Стек</Link>
						<Link href={"/#project"}>02 Проекты</Link>
						<Link href={"/#contact"}>03 Контакты</Link>
					</nav>

					<ContactButton className={s.feedback}>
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
					</ContactButton>

					<button className={s.burgerMenu} onClick={() => setBurger((open) => !open)}>
						<svg
							width="18"
							height="14"
							viewBox="0 0 18 14"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M-5.05447e-05 2.664V3.8147e-06H17.856V2.664H-5.05447e-05ZM-5.05447e-05 8.136V5.472H17.856V8.136H-5.05447e-05ZM-5.05447e-05 13.608V10.944H17.856V13.608H-5.05447e-05Z"
								fill="#F1F0E7"
							/>
						</svg>
					</button>
				</div>
			</div>
			<AnimatePresence>
				{burger && (
					<motion.div
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
						className={s.burgerContent}
					>
						<div className={s.burgerInner}>
							<p>НАВИГАЦИЯ</p>
							<div className={s.navigationItems}>
								<Link href={"/#stack"}>
									<span>01</span> Стек
								</Link>
								<Link href={"/#project"}>
									<span>02</span> Проекты
								</Link>
								<Link href={"/#contact"}>
									<span>03</span> Контакты
								</Link>
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</header>
	);
}
