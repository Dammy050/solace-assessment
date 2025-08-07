import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

const mollieGlaston = localFont({
  src: "../fonts/Mollieglaston.woff",
  display: "swap",
  variable: "--font-mollie-glaston",
});

export const metadata: Metadata = {
  title: "Solace Candidate Assignment",
  description: "Show us what you got",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} ${mollieGlaston.variable}`}>
        {children}
      </body>
    </html>
  );
}
