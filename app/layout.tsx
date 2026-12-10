import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Just_Badminton | Club de Bádminton en Vitoria-Gasteiz",
  description:
    "Club oficial de bádminton Just_Badminton en Vitoria-Gasteiz (Álava). Escuela base, tecnificación junior, competición federada FVB/FESBA y bádminton para adultos. Solicita tu clase de prueba gratuita.",
  keywords: [
    "bádminton Vitoria-Gasteiz",
    "club bádminton Álava",
    "Just_Badminton",
    "escuela bádminton Vitoria",
    "Polideportivo Aranalde bádminton",
    "FVB",
    "FESBA",
  ],
  openGraph: {
    title: "Just_Badminton | Club de Bádminton en Vitoria-Gasteiz",
    description:
      "Más que un deporte. Tu pista en Vitoria. Formación, competición y pasión por el volante para todas las edades y niveles.",
    locale: "es_ES",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
