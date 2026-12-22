import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import { siteProfile } from "@/data/portfolio";
import { Inter } from "next/font/google";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  themeColor: "#030008",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteProfile.siteUrl),
  title: {
    default: `${siteProfile.name} | ${siteProfile.role}`,
    template: `%s | ${siteProfile.name}`,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  description:
    "Portfólio de Edmilson Oliveira, Desenvolvedor Web em São Luís, Maranhão. Conheça seus projetos web, conhecimentos técnicos, formação e canais de contato.",
  keywords: [
    "Edmilson Oliveira",
    "Desenvolvedor Web",
    "Portfólio Desenvolvedor Web",
    "São Luís",
    "Maranhão",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
  ],
  authors: [{ name: siteProfile.name, url: siteProfile.siteUrl }],
  creator: siteProfile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteProfile.name} | ${siteProfile.role}`,
    description:
      "Projetos web, conhecimentos técnicos e trajetória de Edmilson Oliveira, Desenvolvedor Web em São Luís, Maranhão.",
    url: siteProfile.siteUrl,
    siteName: `${siteProfile.name} — Portfólio`,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/eusinho.png",
        width: 800,
        height: 800,
        alt: "Edmilson Oliveira — Desenvolvedor Web",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteProfile.name} | ${siteProfile.role}`,
    description:
      "Projetos web, conhecimentos técnicos e trajetória de Edmilson Oliveira, Desenvolvedor Web em São Luís, Maranhão.",
    images: ["/eusinho.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteProfile.name,
    jobTitle: siteProfile.role,
    url: siteProfile.siteUrl,
    email: `mailto:${siteProfile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "São Luís",
      addressRegion: "MA",
      addressCountry: "BR",
    },
    sameAs: [siteProfile.githubUrl, siteProfile.linkedinUrl],
  };

  return (
    <html
      lang="pt-BR"
      className={`scroll-smooth ${inter.variable}`}
    >
      <body className="font-sans antialiased selection:bg-purple-500/30 selection:text-white">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-purple-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Pular para o conteúdo principal
        </a>
        <Header />
        <main id="conteudo-principal">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
