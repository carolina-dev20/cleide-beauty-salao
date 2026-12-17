
import type { Metadata } from "next";
import { Archivo, DM_Mono, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

import CookieConsent from "./components/CookieConsent";
import GoogleAnalytics from "./components/GoogleAnalytics";
import { LuxuryMotionProvider } from "./components/MotionPrimitives";

// Display largo (eixo de largura em 125%)
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Serifa itálica para frases e rótulos
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

// Texto corrido
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Recibos e visores das calculadoras
const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = "https://cleidebeautysalao.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Cleide Beauty Salão | Salão de Beleza em Guarulhos",
    template: "%s | Cleide Beauty Salão",
  },

  description:
    "Cleide Beauty Salão no Jardim São João, Guarulhos. Cabelos, penteados, design de sobrancelhas e tratamentos capilares com atendimento personalizado.",

  keywords: [
    "salão de beleza em Guarulhos",
    "salão de beleza Guarulhos",
    "salão de beleza Jardim São João",
    "salão Jardim São João Guarulhos",
    "cabeleireiro em Guarulhos",
    "cabeleireiro Jardim São João",
    "tratamento capilar Guarulhos",
    "penteados Guarulhos",
    "design de sobrancelhas Guarulhos",
    "Cleide Beauty Salão",
  ],

  authors: [{ name: "Cleide Beauty Salão" }],
  creator: "Cleide Beauty Salão",
  publisher: "Cleide Beauty Salão",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Cleide Beauty Salão",
    title: "Cleide Beauty Salão | Salão de Beleza em Guarulhos",
    description:
      "Cabelos, penteados, design de sobrancelhas e tratamentos capilares no Jardim São João, Guarulhos.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Cleide Beauty Salão | Salão de Beleza em Guarulhos",
    description:
      "Beleza, cuidado e atendimento personalizado no Jardim São João, Guarulhos.",
  },

  category: "beauty",
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": `${siteUrl}/#business`,

  name: "Cleide Beauty Salão",
  url: `${siteUrl}/`,

  description:
    "Salão de beleza no Jardim São João, em Guarulhos, especializado em cuidados capilares, cortes, escovas, coloração, penteados e design de sobrancelhas.",

  telephone: "+5511937367090",

  image: `${siteUrl}/opengraph-image.jpg`,
  logo: `${siteUrl}/icon.png`,

  // Horário de funcionamento (mantenha igual ao rodapé do site)
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "17:00",
    },
  ],

  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Caiçara, 257",
    addressLocality: "Guarulhos",
    addressRegion: "SP",
    postalCode: "07151-040",
    addressCountry: "BR",
  },

  areaServed: {
    "@type": "City",
    name: "Guarulhos",
  },

  hasMap: "https://maps.app.goo.gl/7xAtNkbc5DRCaQs3A",

  sameAs: [
    "https://www.instagram.com/cleidebeautysalao/",
    "https://maps.app.goo.gl/7xAtNkbc5DRCaQs3A",
  ],

  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+5511937367090",
    contactType: "customer service",
    availableLanguage: "Portuguese",
  },

  knowsAbout: [
    "Corte de cabelo feminino",
    "Escova",
    "Penteados",
    "Design de sobrancelhas",
    "Tratamentos capilares",
    "Coloração capilar",
    "Mechas",
    "Hidratação capilar",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${archivo.variable} ${instrumentSerif.variable} ${inter.variable} ${dmMono.variable} min-h-full antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusiness).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        <GoogleAnalytics />

        <LuxuryMotionProvider>{children}</LuxuryMotionProvider>

        <CookieConsent />
      </body>
    </html>
  );
}
