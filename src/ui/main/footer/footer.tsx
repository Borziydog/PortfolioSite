import s from "./footer.module.scss";

export function FooterComponent() {
	return (
		<article className={s.contact} id="contact">
			<p className={s.articleHead}>03 / КОНТАКТЫ</p>
			<div className={s.content}>
				<div className={s.mainInfo}>
					<div className={s.info}>
						<h2>Есть идея?</h2>
						<h3>Давайте соберём её вместе.</h3>
						<p>Открыт к проектной работе и сотрудничеству с командой.</p>
					</div>
					<div className={s.contacts}>
						<a href="https://t.me/borrrrzzzziiyyy" className={s.button}>
							Telegram
							<svg
								width="14"
								height="14"
								viewBox="0 0 14 14"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M1.32937 13.0739L-0.000177383 11.7444L9.88619 1.84095H2.24982L2.26687 4.3869e-05H13.0566V10.8069H11.1987L11.2157 3.1705L1.32937 13.0739Z"
									fill="#D4FF48"
								/>
							</svg>
						</a>
						<div
							className={s.flexOneLine}
							style={{ marginTop: "3rem", justifyContent: "space-between" }}
						>
							<a href="mailto:dev@borziydog.space">Email ↗</a>
							<a href="https://github.com/Borziydog">GitHub ↗</a>
						</div>
					</div>
				</div>
				<div className={s.footer}>
					<p>Frontend × Backend. Один подход к качеству.</p>
				</div>
			</div>
		</article>
	);
}
