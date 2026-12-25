import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

const manrope = Manrope({ variable: "--font-sans", subsets: ["latin", "latin-ext"] });

const fennoko = localFont({
  variable: "--font-fennoko",
  src: [
    { path: "./fonts/Fennoko-Light.woff2", weight: "300" },
    { path: "./fonts/Fennoko-Bold.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://games.fennoko.com"),
  title: "Fennoko Games",
  description: "Games by Fennoko.",
  alternates: { canonical: "./" },
  openGraph: { images: "/junkaboo/images/share.jpg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${fennoko.variable} dark scheme-dark antialiased`}>
      <body className="mx-auto flex min-h-svh max-w-304 flex-col px-[clamp(1rem,4vw,2.5rem)] text-[1.0625rem]/relaxed">
        <header className="py-7">
          <Link href="/" className="inline-block">
            <Image src="/logo.svg" alt="Fennoko Games" width={216} height={32} loading="eager" />
          </Link>
        </header>
        {children}
      </body>
    </html>
  );
}
