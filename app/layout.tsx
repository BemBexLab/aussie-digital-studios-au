import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const isCountryBlocked = requestHeaders.get("x-country-blocked") === "1";

  return (
    <html lang="en">
      <body className="antialiased" suppressHydrationWarning>
        {!isCountryBlocked && <Header />}
        {children}
        {!isCountryBlocked && <Footer />}
      </body>
    </html>
  );
}
