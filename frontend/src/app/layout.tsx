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
    "Portfolio of Vidath Kumarasiri — Software Engineer & Automation Engineer from Sri Lanka.",
  keywords: [
    "software engineer",
    "automation engineer",
    "portfolio",
    "Vidath Kumarasiri",
    "GoLang",
    "Katalon",
    "Jenkins",
  ],
  authors: [{ name: "Vidath Kumarasiri" }],
  openGraph: {
    title: "Vidath Kumarasiri | Software Engineer",
    description:
      "Software Engineer & Automation Engineer from Sri Lanka.",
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
        className={`${inter.variable} ${poppins.variable} antialiased font-sans bg-slate-50 text-slate-900 dark:bg-dark dark:text-slate-100`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
