import Link from "next/link";
import s from "./project.module.scss";
import { getProject } from "@/lib/api/getProject";
import { ArticleComponent } from "@/ui/project/article";

export default async function ProjectPage({ params }: { params: Promise<{ projectId: string }> }) {
	const { projectId } = await params;

	const project = await getProject(projectId);

	return (
		<div className={s.page}>
			<Link href={"/#projects"}>← Все проекты</Link>
			<main className={s.hero}>
				<div className={s.head}>
					<div className={s.naming}>
						<h1>DUREX TMA</h1>
					</div>
					<div className={s.info}>
						<h2>Игровой тамагочи Telegram Mini App</h2>
						<p>
							Интерактивное игровое мини-приложение для Telegram, разработанное для
							бренда Durex.
						</p>
					</div>
				</div>
				<div className={s.projectData}>
					<div>
						<p>Формат</p>
						<h2>SaaS · концепт продукта</h2>
					</div>
					<div>
						<p>Формат</p>
						<h2>SaaS · концепт продукта</h2>
					</div>
					<div>
						<p>Формат</p>
						<h2>SaaS · концепт продукта</h2>
					</div>
					<div>
						<p>Формат</p>
						<h2>SaaS · концепт продукта</h2>
					</div>
				</div>
				<div className={s.links}>
					<p className={s.Title}>ССЫЛКИ ПРОЕКТА</p>
					<div className={s.flex}>
						<a>
							<h3>Сайт проекта</h3>
							<svg
								width="15"
								height="15"
								viewBox="0 0 15 15"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M1.43999 14.1633L-0.000354767 12.723L10.7099 1.99432H2.43714L2.45561 -3.8147e-06H14.1445V11.7074H12.1317L12.1502 3.43466L1.43999 14.1633Z"
									fill="#A1A497"
								/>
							</svg>
						</a>
						<a>
							<h3>GitHub</h3>
							<svg
								width="15"
								height="15"
								viewBox="0 0 15 15"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M1.43999 14.1633L-0.000354767 12.723L10.7099 1.99432H2.43714L2.45561 -3.8147e-06H14.1445V11.7074H12.1317L12.1502 3.43466L1.43999 14.1633Z"
									fill="#A1A497"
								/>
							</svg>
						</a>
					</div>
				</div>
			</main>

			<article className={`${s.article} ${s.screenshots}`}>
				<h2 className={s.header}>Скриншоты</h2>
			</article>

			{project.data.blocks.map((block) => (
				<ArticleComponent key={block.id} block={block} />
			))}
		</div>
	);
}
