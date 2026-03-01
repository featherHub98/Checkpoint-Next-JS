import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://graba-portfolio.dev"),
  title: "Graba Mohamed Ilyess | Full-Stack Developer",
  description: "Full-Stack Developer portfolio - Building scalable web applications with Next.js, React, Node.js, NestJS, and modern technologies. Specialized in SaaS platforms, microservices, and cloud-native architectures.",
  keywords: ["Full-Stack Developer", "Next.js", "React", "Node.js", "NestJS", "TypeScript", "PostgreSQL", "MongoDB", "Supabase", "SaaS", "Microservices", "Tunisia", "Sousse"],
  authors: [{ name: "Graba Mohamed Ilyess" }],
  icons: {
    icon: "/avatar.png",
  },
  openGraph: {
    title: "Graba Mohamed Ilyess | Full-Stack Developer",
    description: "Full-Stack Developer specializing in Next.js, React, Node.js, and scalable web applications",
    url: "https://graba-portfolio.dev",
    siteName: "Graba Mohamed Ilyess Portfolio",
    type: "website",
    images: [
      {
        url: "/hero-illustration.png",
        width: 1344,
        height: 768,
        alt: "Graba Mohamed Ilyess - Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Graba Mohamed Ilyess | Full-Stack Developer",
    description: "Full-Stack Developer specializing in Next.js, React, Node.js, and scalable web applications",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
