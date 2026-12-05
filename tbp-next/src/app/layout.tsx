import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SponsorAnalytics } from "@/components/sponsors/SponsorAnalytics";
import { SessionCapture } from "@/components/newsletter/SessionCapture";

export const metadata: Metadata = {
  title: {
    default: "The Bitcoin Podcast",
    template: "%s | The Bitcoin Podcast",
  },
  description:
    "Exploring Bitcoin, blockchain, and the future of decentralized money",
  metadataBase: new URL("https://thebitcoinpodcast.com"),
  openGraph: {
    type: "website",
    siteName: "The Bitcoin Podcast",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-MKLMBZPWVZ"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-MKLMBZPWVZ');
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <SponsorAnalytics />
        <SessionCapture />
      </body>
    </html>
  );
}
