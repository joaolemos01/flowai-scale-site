import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { JsonLd } from "@/components/seo/JsonLd";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { site } from "@/content/site";
import { heroContent } from "@/content/hero";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  // optional: sem troca tardia de fonte no título (era o que derrubava o LCP no celular)
  display: "optional",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  // só o diagrama do hero usa: não disputa o carregamento da fonte do título
  preload: false,
});

const defaultTitle = "FlowAI Scale — Automação Inteligente, Agentes de IA e Engenharia de Software";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: "%s · FlowAI Scale" },
  description: heroContent.subtitle,
  applicationName: site.name,
  authors: [{ name: site.founder, url: site.links.linkedin }],
  creator: site.founder,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title: defaultTitle,
    description: heroContent.subtitle,
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: heroContent.subtitle },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#080C11", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh bg-bg text-text">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">
          Pular para o conteúdo
        </a>
        <JsonLd />
        <AmbientBackground />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
