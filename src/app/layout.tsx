
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Montalvo & Asociados | Asesoría Jurídica",
  description:
    "Servicios jurídicos profesionales, asesoramiento y atención personalizada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
