import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ErrorBoundary } from "./components/ErrorBoundary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Custom fonts - Note: These need to be loaded from external sources or added to public folder
// For now, we'll define them in CSS and they should be available via @font-face

export const metadata: Metadata = {
  title: "Ragebite - Digital Product Development Company",
  description: "We build next-generation digital products with bold design and modern technology shaped by deep domain expertise and crafted for the people of tomorrow.",
  keywords: "digital products, web development, gaming, software development, UI/UX design",
  authors: [{ name: "Ragebite" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  );
}
