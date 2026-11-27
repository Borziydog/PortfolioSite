import s from "./page-loading.module.scss";

function LoadingStatus({ children }: { children: React.ReactNode }) {
	return (
		<div className={s.status} role="status">
			<span className={s.indicator} aria-hidden="true" />
			{children}
		</div>
	);
}

function CardPlaceholders() {
	return (
		<div className={s.cards} aria-hidden="true">
			{[0, 1].map((card) => (
				<div className={s.card} key={card}>
					<div className={`${s.placeholder} ${s.cover}`} />
					<div className={`${s.placeholder} ${s.cardTitle}`} />
					<div className={`${s.placeholder} ${s.cardTags}`} />
				</div>
			))}
		</div>
	);
}

export function ProjectCardsLoading() {
	return (
		<div className={s.cardsLoading} aria-busy="true">
			<LoadingStatus>Загружаю проекты…</LoadingStatus>
			<CardPlaceholders />
		</div>
	);
}

export function PageLoading({ variant = "project" }: { variant?: "home" | "project" }) {
	const isProject = variant === "project";

	return (
		<main className={isProject ? s.page : `${s.page} ${s.home}`} aria-busy="true">
			<LoadingStatus>{isProject ? "Загружаю проект…" : "Загружаю портфолио…"}</LoadingStatus>
			<div className={s.hero} aria-hidden="true">
				<div className={s.heading}>
					<div className={`${s.placeholder} ${s.title}`} />
					<div className={`${s.placeholder} ${s.titleEnd}`} />
				</div>
				<div className={s.description}>
					<div className={`${s.placeholder} ${s.lead}`} />
					<div className={`${s.placeholder} ${s.leadEnd}`} />
					<div className={s.body}>
						<div className={s.placeholder} />
						<div className={s.placeholder} />
						<div className={s.placeholder} />
					</div>
				</div>
			</div>
			{isProject ? (
				<>
					<div className={s.details} aria-hidden="true">
						{[0, 1, 2, 3].map((detail) => (
							<div className={s.detail} key={detail}>
								<div className={`${s.placeholder} ${s.detailLabel}`} />
								<div className={`${s.placeholder} ${s.detailValue}`} />
							</div>
						))}
					</div>
					<div className={`${s.placeholder} ${s.projectCover}`} aria-hidden="true" />
				</>
			) : (
				<CardPlaceholders />
			)}
		</main>
	);
}
