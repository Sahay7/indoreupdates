import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Indore Updates - Latest News & Updates from Indore",
    template: "%s | Indore Updates",
  },
  description:
    "Your go-to source for the latest news, events, food, culture, and development updates from Indore city.",
  keywords: ["Indore", "Indore news", "Indore updates", "Indore city", "MP news", "Madhya Pradesh"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Indore Updates",
    title: "Indore Updates - Latest News & Updates from Indore",
    description: "Your go-to source for the latest news, events, and updates from Indore city.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indore Updates",
    description: "Latest news and updates from Indore city",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
