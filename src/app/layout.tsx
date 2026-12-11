import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { martians, siteUrl } from "@/config/brand";
import "./globals.css";

const bricolage = localFont({
  src: "./fonts/BricolageGrotesque-Variable.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

/** Large headings: Noto Serif, the open successor of the serif Andela uses. */
const serif = localFont({
  src: "./fonts/NotoSerif-Variable.woff2",
  variable: "--font-noto-serif",
  weight: "100 900",
  display: "swap",
});

const title = `${martians.name} | Tech solutions and talent`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${martians.name}` },
  description: martians.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title,
    description: martians.description,
    siteName: martians.name,
    locale: "en_EG",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: martians.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0d12" },
    { media: "(prefers-color-scheme: light)", color: "#2a2fbf" },
  ],
};

/**
 * Runs before first paint so the saved theme never flashes.
 * Dark is the brand default; a visitor's choice is kept in localStorage.
 */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t='dark';document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${bricolage.variable} ${serif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
