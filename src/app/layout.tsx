import { Anton, JetBrains_Mono, Outfit } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import { TransitionProvider } from "@/components/site/transition";
import Cursor from "@/components/site/cursor";
import Nav from "@/components/site/nav";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: "Dharunkumar — Software Engineer",
  description:
    "Software Engineer at Zysk Technologies, Bengaluru. Kotlin, Python, FastAPI, GraphQL, MySQL and AWS — building systems that are secure, resilient and quietly excellent.",
  icons: { icon: "/d.svg", shortcut: "/d.svg", apple: "/d.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${outfit.variable} ${anton.variable} ${jetbrains.variable}`}>
      <body className="font-sans">
        <TransitionProvider>
          <Nav />
          <main>{children}</main>
          <Cursor />
          <div className="grain" aria-hidden />
        </TransitionProvider>
      </body>
    </html>
  );
}
