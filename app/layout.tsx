import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./layout-fixes.css";
import "./careers-empty-state.css";
import "./mobile-refinement.css";
import "./support-refinement.css";
import "./support-balance.css";
import "./account-header.css";
import "./support-qa-fixes.css";
import "./support-conversation-focus.css";
import "./support-private-case-v2.css";
import "./support-private-case-v3.css";
import "./appeal-closure-readonly.css";
import "./esb-design-tokens.css";
import "./esb-unified.css";
import SiteTranslator from "@/components/SiteTranslator";
import SupportQaEnhancements from "@/components/SupportQaEnhancements";
import SupportStaffProfileEnhancements from "@/components/SupportStaffProfileEnhancements";
import { ESB_BRAND } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { default: "ESB Games - Discover. Belong. Build.", template: "%s · ESB Games" },
  description: "Discover ESB Games, a connected gaming and creator ecosystem being built for players, creators, families and communities.",
  metadataBase: new URL(ESB_BRAND.siteUrl),
  applicationName: "ESB Games",
  category: "gaming",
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
  icons: {
    icon: [{ url: "/esb-brand-v2.svg", type: "image/svg+xml" }],
    shortcut: "/esb-brand-v2.svg",
    apple: "/esb-brand-v2.svg",
  },
  openGraph: {
    type: "website",
    siteName: ESB_BRAND.name,
    title: "ESB Games - Discover. Belong. Build.",
    description: "A connected gaming and creator ecosystem where people can discover, belong and build.",
    url: ESB_BRAND.siteUrl,
    images: [{ url: "/og-preview", alt: "ESB Games platform interface" }],
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "ESB Games - Discover. Belong. Build.",
    description: "A connected gaming and creator ecosystem where people can discover, belong and build.",
    images: ["/og-preview"],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#040711", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${ESB_BRAND.platformUrl}/#organization`,
        name: ESB_BRAND.name,
        url: `${ESB_BRAND.platformUrl}/`,
        slogan: ESB_BRAND.tagline,
        logo: {
          "@type": "ImageObject",
          url: `${ESB_BRAND.siteUrl}/esb-brand-v2.svg`,
        },
        sameAs: [
          `${ESB_BRAND.siteUrl}/`,
          "https://x.com/PlayESBGames",
          "https://www.tiktok.com/@esb.games",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${ESB_BRAND.siteUrl}/#website`,
        url: `${ESB_BRAND.siteUrl}/`,
        name: "ESB Games",
        alternateName: ["ESBGames", "ESB"],
        publisher: { "@id": `${ESB_BRAND.platformUrl}/#organization` },
        inLanguage: "en-GB",
      },
    ],
  };

  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <SiteTranslator />
        <SupportQaEnhancements />
        <SupportStaffProfileEnhancements />
        {children}
      </body>
    </html>
  );
}
