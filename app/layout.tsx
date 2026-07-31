import type { Metadata } from "next";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getServerLocale } from "@/lib/i18n/server";
import { formatMessage } from "@/lib/i18n/messages";
import "katex/dist/katex.min.css";
import "@/styles/globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ai-atlas.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AI Atlas — Learn AI with a map",
    template: "%s | AI Atlas",
  },
  description:
    "A calm, structured route from AI first principles to training models and reading research papers.",
  manifest: "/site.webmanifest",
  openGraph: {
    title: "AI Atlas — Learn AI with a map",
    description:
      "A structured route from first principles to research, with the math and code in context.",
    type: "website",
    siteName: "AI Atlas",
    images: [
      {
        url: "/og.png",
        width: 1536,
        height: 1024,
        alt: "AI Atlas learning map",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Atlas — Learn AI with a map",
    description:
      "A structured route from first principles to research, with the math and code in context.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = getServerLocale();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="font-body">
        <LanguageProvider initialLocale={locale}>
          <a href="#main-content" className="skip-link">
            {formatMessage(locale, "skipToContent")}
          </a>
          <Navbar />
          <main id="main-content" className="animate-fade-in">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
