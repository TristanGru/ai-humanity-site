import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AI & Humanity — Course Portfolio",
    template: "%s | AI & Humanity",
  },
  description:
    "A student portfolio exploring the intersection of artificial intelligence and the human experience — ethics, labor, policy, philosophy, and more.",
  keywords: ["AI ethics", "artificial intelligence", "humanity", "course portfolio", "University of Virginia"],
  authors: [{ name: "Student" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "AI & Humanity — Course Portfolio",
    description:
      "Exploring the intersection of artificial intelligence and the human experience.",
    siteName: "AI & Humanity",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
