import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Yaswanth Kosuru | Full Stack Developer",
    template: "%s | Yaswanth Kosuru",
  },
  description:
    "Entry-level full-stack developer building end-to-end web apps across React/Next.js, Node/FastAPI/Django, and PostgreSQL/MongoDB. Open source contributor.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Django",
    "FastAPI",
    "LangChain",
    "PostgreSQL",
    "MongoDB",
    "Open Source",
  ],
  authors: [{ name: "Yaswanth Kosuru" }],
  creator: "Yaswanth Kosuru",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yaswanthkosuru.dev",
    siteName: "Yaswanth Kosuru",
    title: "Yaswanth Kosuru | Full Stack Developer",
    description:
      "Full Stack Developer building end-to-end web apps with React, Node.js, Django, and AI technologies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yaswanth Kosuru | Full Stack Developer",
    description:
      "Full Stack Developer building end-to-end web apps with React, Node.js, Django, and AI technologies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
