import ServiceHero from "@/components/services/ServiceHero";
import FeaturedSolutions from "@/components/services/FeaturedSolution";

export default function ServicePage() {
    return (
        <>
            <ServiceHero />
            <FeaturedSolutions />
        </>
    );
}
export async function generateStaticParams() {
  return [
    { slug: 'headless-cms-solutions' },
    { slug: 'headless-commerce-solutions' },
    { slug: 'headless-shopify-with-hydrogen' },
    { slug: 'fast-websites-with-reactjs' }
  ];
}