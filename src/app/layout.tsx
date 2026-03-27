import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soham Margaj | Competitive Programmer & Full-Stack Developer",
  description:
    "Portfolio of Soham Sunil Margaj — ICPC Regionalist, VJTI B.Tech IT student, competitive programmer, and full-stack developer specializing in React, Next.js, Python, and Machine Learning.",
  keywords: [
    "Soham Margaj",
    "portfolio",
    "competitive programming",
    "ICPC",
    "full-stack developer",
    "VJTI",
    "React",
    "Next.js",
    "C++",
    "Machine Learning",
  ],
  authors: [{ name: "Soham Sunil Margaj" }],
  openGraph: {
    title: "Soham Margaj | Competitive Programmer & Full-Stack Developer",
    description:
      "ICPC Regionalist, VJTI B.Tech IT student, competitive programmer, and full-stack developer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Fira+Code:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#131313] text-[#e5e2e1]">
        {children}
      </body>
    </html>
  );
}
