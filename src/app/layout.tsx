import type { Metadata } from "next";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/great-vibes/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sol & Hogar Inmobiliaria · Más que una inmobiliaria, tu hogar",
  description:
    "Sol & Hogar Inmobiliaria: compra, venta y valoración gratuita de viviendas. 23 años, una meta clara y un equipo comprometido para ayudarte a cumplir la tuya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full scroll-smooth antialiased">
      <body className="flex min-h-full flex-col bg-ink font-sans text-cream">{children}</body>
    </html>
  );
}
