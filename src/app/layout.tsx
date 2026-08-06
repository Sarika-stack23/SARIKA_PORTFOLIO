import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sarika Jivrajika | Software Development Engineer",
  description: "Portfolio of Sarika Jivrajika — Software Development Engineer, AI Builder, and Full-Stack Developer building production-grade applications.",
  openGraph: {
    title: "Sarika Jivrajika | SDE Portfolio",
    description: "Software Development Engineer building scalable, production-grade applications.",
    url: "https://sarika-jivrajika.vercel.app/",
    siteName: "Sarika Jivrajika",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sarika Jivrajika Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarika Jivrajika | SDE Portfolio",
    description: "Software Development Engineer building scalable, production-grade applications.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased bg-background text-foreground`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
