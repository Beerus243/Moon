import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pour Moon — Scène spéciale 2027",
  description: "Une petite projection privée pour commencer 2027 avec le sourire.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
