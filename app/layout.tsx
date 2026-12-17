import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/manrope";
import "./globals.css";

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL;
const siteUrl = configuredSiteUrl
  ? configuredSiteUrl.startsWith("http")
    ? configuredSiteUrl
    : `https://${configuredSiteUrl}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Durga Yasas — Senior Product Designer",
    template: "%s — Durga Yasas",
  },
  description:
    "Durga Yasas is a Senior Product Designer working across complex digital products, mobile applications, super apps, and SaaS experiences.",
  openGraph: {
    type: "website",
    siteName: "Durga Yasas — Senior Product Designer",
    title: "Durga Yasas — Senior Product Designer",
    description:
      "Product design portfolio of Durga Yasas, Senior Product Designer.",
    images: [
      {
        url: "/social-preview.png",
        width: 1200,
        height: 630,
        alt: "Durga Yasas portfolio icon: dy on a midnight background",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Durga Yasas — Senior Product Designer",
    description:
      "Product design portfolio of Durga Yasas, Senior Product Designer.",
    images: ["/social-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      {/* Extensions such as Grammarly add body attributes before React hydrates. */}
      <body suppressHydrationWarning>
        <Script id="homepage-initial-scroll" strategy="beforeInteractive">
          {`(() => {
            const navigation = performance.getEntriesByType("navigation")[0];
            if (location.pathname !== "/" || location.hash || navigation?.type === "back_forward") return;

            // Fresh homepage visits and reloads start at the hero. Explicit
            // section links and back/forward navigation retain their position.
            const previous = history.scrollRestoration;
            history.scrollRestoration = "manual";
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });

            const finish = () => requestAnimationFrame(() => {
              if (location.pathname === "/" && !location.hash) {
                window.scrollTo({ top: 0, left: 0, behavior: "instant" });
              }
              history.scrollRestoration = previous;
            });
            if (document.readyState === "complete") finish();
            else window.addEventListener("pageshow", finish, { once: true });
          })();`}
        </Script>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
