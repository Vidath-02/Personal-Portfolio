import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} antialiased font-sans bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
