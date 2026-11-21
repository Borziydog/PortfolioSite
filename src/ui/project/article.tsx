import { ProjectBlock } from "@/lib/api/getProject";
import s from "./article.module.scss";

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
		case "image":
		case "split":
		case "video":
		case "cta":
	}
}
