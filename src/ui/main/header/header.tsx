import Link from "next/link";
import s from "./header.module.scss";

export function HeaderComponent() {
	return (
		<header className={s.header}>
			<div className={s.brand}>
				<p>fs/</p>
				<p className={s.name}>BORZIYDOG</p>
			</div>

			<div className={s.right}>
				<nav className={s.navigate}>
					<Link href={"/#stack"}>01 Стек</Link>
					<Link href={"/#project"}>02 Проекты</Link>
					<Link href={"/#contact"}>03 Контакты</Link>
				</nav>
				<button className={s.feedback}>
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
			</div>
		</header>
	);
}
