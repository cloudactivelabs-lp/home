import TechnologyHero from "@/components/technologies/TechnologyHero";
import TechnologiesCTA from "@/components/technologies/TechnologiesCTA";
import TechnologyByServices from "@/components/technologies/TechnologyByServices";
import TechnologiesCTA2 from "@/components/technologies/TechnologiesCTA2";
import TechnologyCategories from "@/components/technologies/TechnologyCategories";

export async function generateStaticParams() {
  return [
    { slug: "reactjs" },
    { slug: "nextjs" },
    { slug: "shopify" },
    { slug: "wordpress" }
  ];
}

export default function TechnologiesPage() {
  return (
    <>
      <TechnologyHero />
      <TechnologiesCTA />
      <TechnologyByServices />
      <TechnologiesCTA2 />
      <TechnologyCategories />
    </>
  );
}