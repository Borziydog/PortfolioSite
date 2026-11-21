import { HeaderComponent } from "@/ui/main/header/header";
import s from "./mainpage.module.scss";
import { FooterComponent } from "@/ui/main/footer/footer";

export default function PageLayout({ children }: LayoutProps<"/">) {
	return (
		<div>
			<HeaderComponent />

			{children}

			<FooterComponent />
		</div>
	);
}
