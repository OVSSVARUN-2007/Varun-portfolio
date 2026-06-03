import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "Varun Oruganti | AI Engineer & Full Stack Developer",
  description: "Portfolio of Oruganti Venkata Srinivas Varun — AI & ML Engineer, Full Stack Developer, Problem Solver. B.Tech AI & ML at ICFAI Tech, Hyderabad.",
  keywords: ["AI Engineer", "ML Engineer", "Full Stack Developer", "Next.js", "React", "Python"],
  authors: [{ name: "Oruganti Venkata Srinivas Varun" }],
  openGraph: {
    title: "Varun Oruganti | AI & ML Engineer",
    description: "Turning logic into scalable & intelligent systems.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jetbrains.variable} font-sans bg-[#050510] text-slate-200 overflow-x-hidden`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
