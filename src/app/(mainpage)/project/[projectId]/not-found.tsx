import Link from "next/link";
import s from "./project.module.scss";

export default function ProjectNotFound() {
	return (
		<main className={s.notFound}>
			<h1>Проект не найден</h1>
			<p>Возможно, он был удалён или ещё не опубликован.</p>
			<Link className={s.allprojects} href="/#project">
				Все проекты
			</Link>
		</main>
	);
}
