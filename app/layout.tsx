import type React from "react";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SessionProvider } from "@/components/providers/session-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "NOVA-PICK - One Identity, Endless Possibilities.",
  description:
    "Leading software company specializing in web, mobile, and desktop applications. We transform ideas into powerful digital solutions.",
  keywords: [
    "NOVA-PICK",
    "school technology",
    "student safety",
    "education management",
    "digital ecosystem",
  ],
  authors: [{ name: "NOVA-PICK" }],
  openGraph: {
    title: "NOVA-PICK - One Identity, Endless Possibilities.",
    description:
      "Leading software company specializing in web, mobile, and desktop applications.",
    type: "website",
  },
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <SessionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
