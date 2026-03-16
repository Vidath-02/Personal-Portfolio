import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vidath Kumarasiri | Software Engineer",
  description:
    "Portfolio of Vidath Kumarasiri — Software Engineer from Sri Lanka specializing in GoLang, Spring Boot, React, and IoT systems.",
  keywords: [
    "software engineer",
    "portfolio",
    "Vidath Kumarasiri",
    "GoLang",
    "React",
    "Spring Boot",
    "Sri Lanka",
  ],
  authors: [{ name: "Vidath Kumarasiri" }],
  openGraph: {
    title: "Vidath Kumarasiri | Software Engineer",
    description:
      "Software Engineer from Sri Lanka specializing in GoLang, Spring Boot, React, and IoT systems.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${jetbrainsMono.variable} antialiased font-mono`}>
        {children}
      </body>
    </html>
  );
}
