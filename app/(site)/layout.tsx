import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MotionProvider from "@/components/MotionProvider";
import { getContent } from "@/lib/content";
import { organizationSchema, personSchema } from "@/lib/schema";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export async function generateMetadata(): Promise<Metadata> {
  const { siteConfig } = await getContent();

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: siteConfig.title,
      template: `%s | ${siteConfig.shortTitle}`,
    },
    description: siteConfig.description,
    keywords: [
      "SEO expert Dubai",
      "AI SEO",
      "entity SEO",
      "topical authority",
      "AEO",
      "GEO",
      "AI automation Dubai",
      "WordPress developer Dubai",
      "digital marketing expert",
    ],
    authors: [{ name: siteConfig.name, url: siteConfig.linkedin }],
    creator: siteConfig.name,
    alternates: {
      canonical: siteConfig.url,
    },
    openGraph: {
      type: "website",
      url: siteConfig.url,
      title: siteConfig.title,
      description: siteConfig.description,
      siteName: siteConfig.shortTitle,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.title,
      description: siteConfig.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getContent();
  const { siteConfig, navLinks, socials } = content;

  return (
    <html lang="en" id="top">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema(siteConfig)) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema(siteConfig)) }}
        />
      </head>
      <body className={`${sora.variable} ${inter.variable} antialiased bg-white text-navy`}>
        <MotionProvider>
          <Navbar navLinks={navLinks} siteConfig={siteConfig} />
          <main>{children}</main>
          <Footer navLinks={navLinks} siteConfig={siteConfig} socials={socials} />
          <WhatsAppButton siteConfig={siteConfig} />
        </MotionProvider>
      </body>
    </html>
  );
}
