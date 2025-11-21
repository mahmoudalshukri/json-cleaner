import { Providers } from "@/components/Provider";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "JSON Cleaner – Clean, Format & Validate JSON Instantly",
  description:
    "A fast and intuitive tool to clean, format, minify, validate, and fix JSON errors instantly. Built with Next.js & Tailwind CSS. 100% free and open-source.",
  keywords: [
    "JSON cleaner",
    "JSON formatter",
    "JSON validator",
    "minify JSON",
    "fix JSON errors",
    "clean JSON online",
  ],
  authors: [{ name: "Mahmoud Alshukri" }],
  creator: "Mahmoud Alshukri",
  metadataBase: new URL("https://json-cleaner.vercel.app"),
  openGraph: {
    title: "JSON Cleaner – Clean, Format & Validate JSON Instantly",
    description:
      "A powerful tool to clean, format, minify, validate, and fix JSON errors. Free & open-source.",
    url: "https://json-cleaner.vercel.app",
    siteName: "JSON Cleaner",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "JSON Cleaner Online Tool",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JSON Cleaner – Clean, Format & Validate JSON Instantly",
    description:
      "A fast and intuitive tool to clean, format, minify, validate, and fix JSON errors instantly.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <Toaster position="top-right" richColors closeButton />
          {children}
        </Providers>
      </body>
    </html>
  );
}
