import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "War Room Oporapa | Observatorio territorial",
  description: "Observatorio público de información electoral histórica y desarrollo territorial de Oporapa, Huila.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
