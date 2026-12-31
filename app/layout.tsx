import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Gor Detailing: детейлинг и бронеплёнка в Темиртау", description: "Полировка, керамика, бронеплёнка, химчистка. Темиртау, просп. Мира, 46." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="ru"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&family=Oswald:wght@500;700&display=swap" /></head>
    <body className="bg-ink font-body text-white antialiased">{children}</body></html>);
}
