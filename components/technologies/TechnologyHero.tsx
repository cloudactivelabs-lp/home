import Image from "next/image";
 
const techLogos = [
  { image: "/images/technologies/aws.png", alt: "AWS" },
  { image: "/images/technologies/azure.png", alt: "Azure" },
  { image: "/images/technologies/EXT.png", alt: "EXT" },
  { image: "/images/technologies/next.png", alt: "Next.js" },
 
  { image: "/images/technologies/prisma.png", alt: "Prisma" },
  { image: "/images/technologies/postgresql.png", alt: "PostgreSQL" },
  { image: "/images/technologies/graphql.png", alt: "GraphQL" },
  { image: "/images/technologies/redis.png", alt: "Redis" },
 
  { image: "/images/technologies/node.png", alt: "Node.js" },
  { image: "/images/technologies/react.png", alt: "React" },
  { image: "/images/technologies/mongodb.png", alt: "MongoDB" },
 
  { image: "/images/technologies/github.png", alt: "Github" },
  { image: "/images/technologies/kotlin.png", alt: "Kotlin" },
];
 
const TechnologiesHero = () => {
  return (
    <section className="bg-[#f8fbff] py-[70px]">
 
      <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
 
        {/* TOP CONTENT */}
        <div className="mx-auto mb-[70px] max-w-[1050px] text-center">
 
          <p className="mb-5 text-[28px] font-[700] text-[#f97316]">
            Our Technologies
          </p>
 
          <h6 className="mx-auto max-w-[1050px] text-[25px] font-[700] leading-[1.25] text-[#111827]">
            At CloudActive Labs, we help businesses embrace the future with cutting-edge technology and scalable digital solutions. By leveraging modern development practices, AI-driven innovation, and powerful data ecosystems, we enable brands to transform, grow, and lead with confidence
          </h6>
        </div>
 
        <div className="mx-auto flex max-w-[700px] flex-wrap items-center justify-center gap-8">
 
          {techLogos.map((item, index) => (
            <div
              key={index}
              className="flex h-[105px] w-[105px] items-center justify-center rounded-[22px] border border-[#f1f5f9] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1"
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={215}
                height={60}
                className="h-auto w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
 
export default TechnologiesHero;