import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Oswald } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Munisekhar Udavalapati | Backend & AI Systems Engineer",
  description:
    "Portfolio of Munisekhar Udavalapati — architecting high-throughput NPCI/BBPS fintech microservices, distributed Kafka pipelines, and compact LLM systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground relative">
        {/* Persistent Warm Editorial Backdrop */}
        <div className="cloud-bg" aria-hidden="true">
          <div className="cloud-orb-1" />
          <div className="cloud-orb-2" />
          <div className="cloud-orb-3" />
        </div>
        {children}
      </body>
    </html>
  );
}
