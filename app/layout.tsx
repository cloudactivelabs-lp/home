import type { Metadata } from "next";
 
import "./globals.css";
 
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
 
export const metadata: Metadata = {
  title: " Custom Software Development Company India | CloudActive Labs ",
  description: " We build scalable web apps, mobile apps, AI/ML systems, and dedicated dev teams for global startups and enterprises. 180+ clients. Book a free strategy call.",
  verification: {
    google: "hXXs9zGK6AAez0EFAHP6Gz_srObgJ16mnFnRF4lfvws",
  },
};
 
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
 
        <Header />
 
        <main>{children}</main>
 
        <Footer />
 
      </body>
    </html>
  );
}
 