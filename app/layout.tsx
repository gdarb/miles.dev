import { Providers } from "@/components/providers";
import { clsx } from "clsx/lite";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

export const metadata: Metadata = {
	title: "Aidan Miles",
	description: "Aidan Miles - Software Engineer",
};

const inter = localFont({
	src: [
		{
			path: "./fonts/InterVariable.subset.woff2",
			weight: "100 900",
			style: "normal",
		},
		{
			path: "./fonts/InterVariable-Italic.subset.woff2",
			weight: "100 900",
			style: "italic",
		},
	],
	variable: "--font-inter",
});

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={clsx(
				inter.variable,
				"font-features-['ss01','ss03','cv06','cv08','cv11']",
			)}
			suppressHydrationWarning
		>
			<body className="bg-neutral-50 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200">
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
