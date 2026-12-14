import type { Metadata } from "next";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/great-vibes/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sol & Hogar Inmobiliaria · Más que una inmobiliaria, tu hogar",
  description:
    "Sol & Hogar Inmobiliaria: compra, venta y valoración gratuita de viviendas. Más que una inmobiliaria, tu hogar.",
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
