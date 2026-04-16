import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Daniela Ramírez | CV Profesional",
  description: "CV de Daniela Ramírez, Diseñadora Gráfica Senior",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground align-top">
        {children}
      </body>
    </html>
  );
}
