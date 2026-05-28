import ServiceHero from "@/components/services/ServiceHero";
import FeaturedSolutions from "@/components/services/FeaturedSolution";

export async function generateStaticParams() {
  return [
    { slug: "web-development" },
    { slug: "app-development" },
    { slug: "shopify-development" },
    { slug: "seo-services" },
  ];
}

export default function ServicePage() {
  return (
    <>
      <ServiceHero />
      <FeaturedSolutions />
    </>
  );
}