import TechnologyHero from "@/components/technologies/TechnologyHero";
import TechnologiesCTA from  "@/components/technologies/TechnologiesCTA";
import TechnologyByServices from "@/components/technologies/TechnologyByServices";
import TechnologiesCTA2 from "@/components/technologies/TechnologiesCTA2";
import TechnologyCategories from "@/components/technologies/TechnologyCategories"
 
export default function TechnologiesPage() {
  return (
    <>
      <TechnologyHero />
      <TechnologiesCTA/>
      <TechnologyByServices/>
      <TechnologiesCTA2/>
      <TechnologyCategories/>
    </>
  );
}
export async function generateStaticParams() {
  return [
    { slug: 'react' },
    { slug: 'nextjs' },
    { slug: 'node' } 
    // Yahan aapki company jin technologies par kaam karti hai unke slugs daal dein (e.g., 'shopify', 'vue')
  ];
}