import Link from "next/link";
import type { Metadata } from "next";
import s from "./project.module.scss";
import { getProject } from "@/lib/api/getProject";
import { ArticleComponent } from "@/ui/project/article";
import { CarouselProvider, Slide, Slider } from "pure-react-carousel";
import "pure-react-carousel/dist/react-carousel.es.css";
import Image from "next/image";
import { getImageSrc } from "@/lib/images";
import { getProjectPath, getPublicImageUrl, siteName } from "@/lib/seo";

type Props = { params: Promise<{ projectId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { projectId } = await params;
	const { data: project } = await getProject(projectId);
	const path = getProjectPath(project.id);
	const description = project.primaryDescription || project.secondaryDescription;
	const title = `${project.title} | ${siteName}`;
	const image = {
		url: getPublicImageUrl(project.image.url),
		alt: project.image.alt || project.title,
		...(project.image.width && project.image.height
			? { width: project.image.width, height: project.image.height }
			: {}),
	};

	return {
		title: project.title,
		description,
		alternates: { canonical: path },
		openGraph: {
			type: "website",
			locale: "ru_RU",
			siteName,
			title,
			description,
			url: path,
			images: [image],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [image.url],
		},
	};
}

export default async function ProjectPage({ params }: Props) {
	const { projectId } = await params;

	const project = await getProject(projectId);

	return (
		<div className={s.page}>
			<Link className={s.allprojects} href={"/#project"}>
				← Все проекты
			</Link>
			<main className={s.hero}>
				<div className={s.head}>
					<div className={s.naming}>
						<h1>{project.data.title}</h1>
					</div>
					<div className={s.info}>
						<h2>{project.data.primaryDescription}</h2>
						<p>{project.data.secondaryDescription}</p>
					</div>
				</div>
				<div className={s.projectData}>
					{project.data.projectData.format && (
						<div>
							<p>Формат</p>
							<h2>{project.data.projectData.format}</h2>
						</div>
					)}

					{project.data.projectData.role && (
						<div>
							<p>Роль</p>
							<h2>{project.data.projectData.role}</h2>
						</div>
					)}
					{project.data.projectData.stack && (
						<div>
							<p>Стек</p>
							<h2>{project.data.projectData.stack}</h2>
						</div>
					)}

					{project.data.projectData.focus && (
						<div>
							<p>Фокус</p>
							<h2>{project.data.projectData.focus}</h2>
						</div>
					)}
				</div>
				{(project.data.links.github || project.data.links.website) && (
					<div className={s.links}>
						<p className={s.Title}>ССЫЛКИ ПРОЕКТА</p>
						<div className={s.flex}>
							{project.data.links.website && (
								<a href={project.data.links.website}>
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
							)}
							{project.data.links.github && (
								<a href={project.data.links.github}>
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
							)}
						</div>
					</div>
				)}
			</main>
			{project.data.screenshots.length > 0 && (
				<article className={`${s.article} ${s.screenshots}`}>
					<h2 className={s.header}>Скриншоты</h2>

					<CarouselProvider
						className={s.carousel}
						naturalSlideWidth={1}
						naturalSlideHeight={1}
						isIntrinsicHeight
						totalSlides={project.data.screenshots.length}
						visibleSlides={1}
						isPlaying
						interval={4000}
						infinite
						pauseOnInteract
					>
						<Slider
							className={s.slider}
							classNameTrayWrap={s.trayWrap}
							classNameAnimation={s.slideAnimation}
						>
							{project.data.screenshots.map((screen, index) => {
								const src = getImageSrc(screen.url);

								return (
									<Slide key={screen.id} index={index}>
										<div className={s.screenshotFrame}>
											<Image
												className={s.screenshotBackdrop}
												src={src}
												alt=""
												aria-hidden="true"
												fill
												sizes="100vw"
												draggable={false}
											/>

											<Image
												className={s.screenshot}
												src={src}
												alt={
													screen.alt ||
													`Скриншот проекта ${project.data.title}`
												}
												fill
												sizes="100vw"
												draggable={false}
											/>
										</div>
									</Slide>
								);
							})}
						</Slider>
					</CarouselProvider>
				</article>
			)}
			{project.data.blocks.map((block) => (
				<ArticleComponent key={block.id} block={block} />
			))}
		</div>
	);
}
