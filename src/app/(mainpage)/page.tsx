import Link from "next/link";
import s from "./mainpage.module.scss";
import { typedFetch } from "@/lib/api-client";
import { getProjects } from "@/lib/api/getProjects";

export default async function Home() {
	const projects = await getProjects();

	return (
		<>
			<div className={s.page}>
				<main className={s.mainBlock}>
					<div className={s.blockHead}>
						<div className={s.flexOneLine} style={{ justifyContent: "space-between" }}>
							<p className={s.quote}>DIGITAL CRAFT / FULLSTACK DEVELOPMENT</p>
							<p className={s.readyToNew}>
								<span /> Открыт к новым проектам
							</p>
						</div>
						<h1>FULLSTACK</h1>
					</div>
					<div className={s.flexOneLine}>
						<p className={s.readyToNew}>Разработчик</p>
						<p className={s.quote} style={{ marginLeft: "auto", marginRight: "auto" }}>
							ИНТЕРФЕЙСЫ / API / ВЕБ-ПРИЛОЖЕНИЯ
						</p>
					</div>
					<div className={s.article}>
						<div className={s.text}>
							<h2>
								От идеи
								<br /> до работающего
								<br />
								<span> продукта.</span>
							</h2>
							<p>
								Создаю быстрые интерфейсы и надёжные API. Соединяю frontend и
								backend в цельный продукт.
							</p>

							<div className={s.flexOneLine} style={{ gap: "4rem" }}>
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
								<Link href={"/#project"} className={s.watchProject}>
									Смотреть проекты ↓
								</Link>
							</div>
							<p className={s.quote}>FULL-CYCLE DEVELOPMENT</p>
						</div>
						<div className={s.illustration}>
							<svg
								width="448"
								height="399"
								viewBox="0 0 448 399"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M211.765 181.314C88.5771 122.072 -16.132 197.524 56.5631 305.299C130.377 414.732 249.065 360.005 239.725 222.766C230.385 85.5259 319.996 -12.3102 388.217 88.8324C463.708 200.752 334.954 240.556 211.765 181.314Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M213.443 183.801C91.0839 124 -12.7961 198.892 58.2214 304.18C130.357 411.126 248.217 356.959 238.048 220.279C227.878 83.5979 320.015 -8.70469 386.559 89.9508C460.373 199.384 335.803 243.602 213.443 183.801Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M215.12 186.288C93.5902 125.927 -9.4608 200.261 59.8791 303.062C130.337 407.521 247.368 353.913 236.37 217.791C225.371 81.67 320.034 -5.0992 384.901 91.0692C457.037 198.015 336.651 246.648 215.12 186.288Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M216.798 188.775C96.097 127.855 -6.12493 201.63 61.5374 301.943C130.318 403.915 246.52 350.867 234.692 215.304C222.865 79.7421 320.054 -1.49369 383.243 92.1876C453.701 196.646 337.5 249.695 216.798 188.775Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M218.476 191.262C98.6036 129.783 -2.78937 202.999 63.1954 300.825C130.299 400.31 245.671 347.82 233.015 212.817C220.358 77.8142 320.074 2.1118 381.585 93.3059C450.366 195.278 338.348 252.741 218.476 191.262Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M220.153 193.749C101.11 131.711 0.546012 204.367 64.8532 299.707C130.279 396.704 244.822 344.774 231.337 210.33C217.851 75.8863 320.093 5.71731 379.926 94.4243C447.03 193.909 339.196 255.787 220.153 193.749Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M221.831 196.236C103.617 133.639 3.88186 205.736 66.5115 298.588C130.259 393.099 243.974 341.728 229.66 207.843C215.345 73.9583 320.113 9.32281 378.269 95.5427C443.694 192.54 340.045 258.834 221.831 196.236Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M223.508 198.724C106.123 135.567 7.21734 207.105 68.1694 297.47C130.24 389.493 243.125 338.681 227.982 205.356C212.838 72.0304 320.132 12.9283 376.61 96.6611C440.358 191.171 340.893 261.88 223.508 198.724Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M225.186 201.211C108.63 137.495 10.5531 208.473 69.8276 296.351C130.22 385.888 242.277 335.635 226.304 202.869C210.332 70.1025 320.151 16.5338 374.952 97.7795C437.023 189.803 341.742 264.926 225.186 201.211Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M226.864 203.698C111.137 139.423 13.8889 209.842 71.4857 295.233C130.201 382.282 241.429 332.589 224.627 200.382C207.825 68.1746 320.171 20.1393 373.294 98.8979C433.687 188.434 342.591 267.973 226.864 203.698Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M228.541 206.185C113.643 141.351 17.2248 211.211 73.1441 294.115C130.182 378.677 240.58 329.542 222.95 197.895C205.319 66.2467 320.191 23.7448 371.637 100.016C430.352 187.065 343.439 271.019 228.541 206.185Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M230.219 208.672C116.15 143.279 20.56 212.58 74.8018 292.996C130.162 375.071 239.731 326.496 221.272 195.407C202.812 64.3187 320.21 27.3503 369.978 101.135C427.016 185.696 344.288 274.065 230.219 208.672Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M231.896 211.159C118.656 145.207 23.8956 213.948 76.4598 291.878C130.142 371.466 238.883 323.45 219.594 192.92C200.305 62.3908 320.229 30.9558 368.32 102.253C423.68 184.328 345.136 277.112 231.896 211.159Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M233.574 213.646C121.163 147.135 27.2315 215.317 78.1181 290.76C130.123 367.86 238.034 320.403 217.917 190.433C197.799 60.4629 320.249 34.5613 366.662 103.371C420.345 182.959 345.985 280.158 233.574 213.646Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M235.252 216.133C123.67 149.063 30.5673 216.686 79.7763 289.641C130.104 364.255 237.186 317.357 216.239 187.946C195.292 58.535 320.269 38.1668 365.004 104.49C417.009 181.59 346.834 283.204 235.252 216.133Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M236.929 218.62C126.176 150.99 33.9029 218.055 81.4343 288.523C130.084 360.649 236.337 314.311 214.562 185.459C192.786 56.6071 320.288 41.7723 363.346 105.608C413.673 180.222 347.682 286.25 236.929 218.62Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M238.607 221.108C128.683 152.918 37.2385 219.423 83.0923 287.404C130.064 357.044 235.489 311.265 212.884 182.972C190.279 54.6791 320.308 45.3778 361.688 106.727C410.338 178.853 348.53 289.297 238.607 221.108Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M240.284 223.595C131.19 154.846 40.5743 220.792 84.7506 286.286C130.045 353.438 234.64 308.218 211.206 180.485C187.772 52.7512 320.327 48.9833 360.03 107.845C407.002 177.484 349.379 292.343 240.284 223.595Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M241.962 226.082C133.696 156.774 43.9097 222.161 86.4084 285.168C130.025 349.833 233.792 305.172 209.529 177.998C185.266 50.8233 320.347 52.5888 358.372 108.963C403.666 176.115 350.227 295.389 241.962 226.082Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M243.64 228.569C136.203 158.702 47.2456 223.529 88.0667 284.049C130.006 346.227 232.943 302.126 207.851 175.511C182.759 48.8954 320.366 56.1943 356.714 110.082C400.331 174.747 351.076 298.436 243.64 228.569Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M245.317 231.056C138.709 160.63 50.5809 224.898 89.7244 282.931C129.986 342.622 232.094 299.079 206.173 173.023C180.252 46.9675 320.385 59.7998 355.055 111.2C396.995 173.378 351.924 301.482 245.317 231.056Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M246.995 233.543C141.216 162.558 53.9169 226.267 91.3828 281.812C129.967 339.016 231.246 296.033 204.496 170.536C177.746 45.0396 320.405 63.4053 353.398 112.319C393.66 172.009 352.773 304.528 246.995 233.543Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M248.672 236.03C143.723 164.486 57.2526 227.636 93.041 280.694C129.948 335.411 230.398 292.987 202.819 168.049C175.239 43.1116 320.425 67.0108 351.74 113.437C390.324 170.64 353.622 307.575 248.672 236.03Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M250.35 238.517C146.229 166.414 60.5883 229.004 94.699 279.576C129.928 331.805 229.549 289.94 201.141 165.562C172.733 41.1837 320.444 70.6163 350.082 114.555C386.988 169.272 354.47 310.621 250.35 238.517Z"
									strokeWidth="1.15"
									strokeLinecap="round"
									strokeLinejoin="round"
									stroke="#D4FF48"
								/>
								<path
									d="M56.563 305.299C87.3186 350.896 125.521 368.19 157.906 361.303"
									strokeWidth="1.35"
									strokeLinecap="round"
									stroke="#F4F0DC"
								/>
								<path
									d="M59.8789 303.062C82.0789 335.975 110.097 352.298 136.587 352.765"
									strokeWidth="1.2"
									strokeLinecap="round"
									stroke="#F4F0DC"
								/>
								<path
									d="M388.217 88.8324C410.864 122.408 415.115 149.455 406.65 168.916"
									strokeWidth="1.25"
									strokeLinecap="round"
									stroke="#F4F0DC"
								/>
							</svg>
							<p className={s.label}>[ FRONTEND × BACKEND ]</p>
							<div
								className={s.flexOneLine}
								style={{ justifyContent: "space-between" }}
							>
								<p className={s.sublabel}>Один продукт. Все уровни.</p>
								<p className={s.quote}>SCROLL TO EXPLORE ↓</p>
							</div>
						</div>
					</div>
				</main>
				<article id="#stack" className={s.stack}>
					<p className={s.articleHead}>01 / ТЕХНОЛОГИИ</p>
					<div className={s.flex}>
						<div className={s.info}>
							<h2>
								Нужный стек.
								<br /> Без лишнего.
							</h2>
							<p>От адаптивной страницы до высоконагруженного сервиса.</p>
						</div>
						<div className={s.tech}>
							<div className={s.stackCard}>
								<p className={s.header}>01 / FRONTEND</p>
								<div>
									<p>React / Vue</p>
									<p>Next.js / Nuxt.js</p>
								</div>
								<p className={s.description}>
									Интерфейсы, которые удобно использовать.
								</p>
							</div>
							<div className={s.stackCard} style={{ paddingTop: "2rem" }}>
								<p className={s.header}>02 / BACKEND</p>
								<div>
									<p style={{ color: "#D4FF48" }}>FastAPI / Express / Axum</p>
								</div>
								<p className={s.description}>API, на которые можно положиться.</p>
							</div>
						</div>
					</div>
				</article>
				<article className={s.projectCard} id="#projects">
					<p className={s.articleHead}>02 / ПРОЕКТЫ</p>
					<h2>Идеи в действии.</h2>
					<div className={s.projects}>
						{projects.items.map((p) => (
							<Link href={`/project/${p.id}`} key={p.id} className={s.project}>
								<img
									src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${p.image.url}`}
									alt={p.image.alt}
								/>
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
				</article>
			</div>
		</>
	);
}
