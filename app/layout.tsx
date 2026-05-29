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
  // 1. Website Schema
  const websiteSchema = {
    "@context": "https://schema.org/",
    "@type": "WebSite",
    "name": "CloudActive Labs",
    "url": "https://cloudactivelabs.com/",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://cloudactivelabs.com/en/contact-cloudactive-labs{search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  // 2. Corporation Schema (Merged info)
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Corporation",
    "name": "CloudActive Labs",
    "url": "https://cloudactivelabs.com/",
    "logo": "https://cloudactivelabs.com/_next/image?url=%2Fimages%2Flogo.png&w=256&q=75",
    "telephone": "+91 987 133 9998",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Office No 2231, Tower-B, Bhutani Alphathum, Sector 90",
      "addressLocality": "Noida",
      "postalCode": "201301",
      "addressCountry": "IN"
    },
    "sameAs": [
      "https://www.facebook.com/CloudActiveLabs/",
      "https://x.com/CloudActiveLabs",
      "https://www.instagram.com/cloudactivelabs/",
      "https://www.linkedin.com/company/cloudactive-labs/",
      "https://in.pinterest.com/cloudactivelabs/",
      "https://cloudactivelabs.com/en"
    ]
  };

  return (
    <html lang="en">
      <body>
        {/* Inject both schemas */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, '\\u003c') }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c') }}
        />

        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}