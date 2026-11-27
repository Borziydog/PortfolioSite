import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import { getProjects } from "@/lib/api/getProjects";
import { getImageSrc } from "@/lib/images";
import { getProjectPath } from "@/lib/seo";
import s from "./mainpage.module.scss";

export default async function Projects() {
	await connection();
	const projects = await getProjects();
	return (
		<div className={s.projects}>
			{projects.items.map((p) => (
				<Link href={getProjectPath(p.id)} key={p.id} className={s.project}>
					<div className={s.projectImage}>
						<Image
							src={getImageSrc(p.image.url)}
							alt={p.image.alt || `Обложка проекта ${p.title}`}
							fill
							sizes="(max-width: 767px) calc(100vw - 40px), calc((100vw - 137px) / 2)"
						/>
					</div>
					<div className={s.content}>
						<div className={s.info}>
							<h3>{p.title}</h3>
							<p>
								{p.tags.map((tag, index) => {
									let tagg = tag;
									if (p.tags[index + 1]) {
										tagg = `${tag} ·`;
									}
									return tagg;
								})}
							</p>
						</div>

						<svg
							width="16"
							height="16"
							viewBox="0 0 16 16"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M1.55109 15.2529L-4.3869e-05 13.7017L11.534 2.14774H2.62496L2.64484 1.04904e-05H15.2329V12.608H13.0653L13.0852 3.69887L1.55109 15.2529Z"
								fill="#D4FF48"
							/>
						</svg>
					</div>
				</Link>
			))}
		</div>
	);
}
