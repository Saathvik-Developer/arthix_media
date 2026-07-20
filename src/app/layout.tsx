import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { spaceGrotesk, inter, ibmPlexSans } from "@/lib/fonts";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CursorSpotlight } from "@/components/ui/cursor-spotlight";
import { PersistentBackground } from "@/components/ui/persistent-background";

export const metadata: Metadata = {
  title: "Arthix Media Works — Social Media Marketing & Branding Agency",
  description:
    "Arthix Media Works helps businesses grow through strategic branding, content creation, social media marketing, and performance marketing. Book a free strategy call today.",
  keywords: [
    "social media marketing",
    "branding agency",
    "digital marketing",
    "content creation",
    "performance marketing",
    "personal branding",
    "social media management",
  ],
  authors: [{ name: "Arthix Media Works" }],
  openGraph: {
    title: "Arthix Media Works — From Vision to Visibility",
    description:
      "We build brands that get seen, trusted & remembered. Strategic branding, content creation, and performance marketing for businesses that want to grow.",
    type: "website",
    locale: "en_IN",
    siteName: "Arthix Media Works",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arthix Media Works — From Vision to Visibility",
    description:
      "We build brands that get seen, trusted & remembered. Strategic branding, content creation, and performance marketing.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/logo.png" },
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        spaceGrotesk.variable,
        inter.variable,
        ibmPlexSans.variable,
        "dark"
      )}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Arthix Media Works",
              description:
                "Social Media Marketing & Branding Agency helping businesses grow through strategic content, personal branding, performance marketing, and digital storytelling.",
              url: "https://arthixmediaworks.com",
              email: "arthixmediaworks@gmail.com",
              telephone: "+919398098710",
              sameAs: [],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-bg-primary font-sans text-text-primary antialiased">
        {/* Skip to content */}
        <a
          href="#main-content"
          className="fixed top-2 left-2 z-[100] -translate-y-full rounded-lg bg-accent-orange px-4 py-2 text-sm font-semibold text-bg-primary transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <PersistentBackground />
        <CursorSpotlight />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
