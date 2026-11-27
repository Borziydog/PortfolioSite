import { ProjectBlock } from "@/lib/api/getProject";
import s from "./article.module.scss";
import Image from "next/image";
import { getImageSrc } from "@/lib/images";

interface Props {
	block: ProjectBlock;
}

export function ArticleComponent({ block }: Props) {
	switch (block.type) {
		case "text":
			return (
				<article className={`${s.article} ${s.text}`}>
					<div className={s.info}>
						<p className={s.Title}>{block.eyebrow}</p>
						<h2>{block.title}</h2>
					</div>
					<div className={s.content}>
						<h3>{block.heading}</h3>
						<p>{block.body}</p>
					</div>
				</article>
			);
		case "gallery":
			return (
				<article className={`${s.article} ${s.gallery}`}>
					<h2 className={s.header}>{block.title}</h2>
					<div className={s.screens}>
						{block.images.map((image) => (
							<div key={image.id} className={s.imageWrapper}>
								<Image
									className={s.image}
									src={getImageSrc(image.url)}
									alt={image.alt || block.title || "Изображение проекта"}
									fill
									sizes="(max-width: 767px) 100vw, 50vw"
								/>
								<Image
									className={s.imageCover}
									src={getImageSrc(image.url)}
									alt=""
									aria-hidden="true"
									fill
									sizes="(max-width: 767px) 100vw, 50vw"
								/>
							</div>
						))}
					</div>
				</article>
			);
		case "image":
		case "split":
		case "video":
		case "cta":
	}
}
