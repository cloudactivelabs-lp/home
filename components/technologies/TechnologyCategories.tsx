import Image from "next/image";
import Link from "next/link";
 
const categories = [
  "Frontend",
  "Backend",
  "Mobile",
  "Database",
  "Framework",
  "Ecommerce",
  "CMS",
  "Cloud",
  "Platforms",
];
 
const cloudLogos = [
  "aws.png",
  "azure.png",
  "google-cloud.png",
  "cloudinary.png",
  "ibm-cloud.png",
  "kubernetes.png",
  "docker.png",
  "heroku.png",
  "digital-ocean.png",
  "oracle.png",
  "vmware.png",
  "rackspace.png",
];
 
const TechnologyCategories = () => {
  return (
    <section className="bg-white pt-[40px] pb-[110px]">
 
      <div className="mx-auto w-[min(1280px,calc(100%-40px))]">
 
        {/* TOP CONTENT */}
        <div className="mb-14 text-center">
 
          <p className="mb-5 text-[15px] font-[700] uppercase tracking-[3px] text-[#f97316]">
            Technologies By Categories
          </p>
 
          <h2 className="mx-auto mb-6 max-w-[1200px] text-[58px] font-[700] leading-[1.1] tracking-[-2px] text-[#0f172a]">
            Future-Ready Tech Stack for Scalable Solutions
          </h2>
 
          <p className="mx-auto max-w-[980px] text-[19px] leading-[1.9] text-[#64748b]">
            Harness the power of leading technologies—from frontend to
            cloud—to build high-performance, secure, and scalable digital
            products that redefine industries.
          </p>
        </div>
 
        <div className="mb-16 flex flex-wrap items-center justify-center gap-5">
 
          {categories.map((item, index) => (
            <button
              key={index}
              className="rounded-full border border-[#cbd5e1] bg-white px-7 py-3 text-[16px] font-[600] text-[#0f172a] transition duration-300 hover:border-[#f97316] hover:bg-[#f97316] hover:text-white"
            >
              {item}
            </button>
          ))}
        </div>
 

        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-10 gap-y-10">
 
          {cloudLogos.map((logo, index) => (
            <div
              key={index}
              className="flex h-[92px] w-[92px] items-center justify-center rounded-[24px] bg-white shadow-[0_10px_35px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_50px_rgba(15,23,42,0.12)]"
            >
              <Image
                src={`/images/technologies/${logo}`}
                alt="technology"
                width={215}
                height={60}
                className="h-auto w-auto object-contain"
              />
            </div>
          ))}
        </div>
 
        {/* BUTTON */}
        <div className="mt-20 text-center">
 
          <Link
            href="https://cloudactivelabs.com/technologies"
            target="_blank"
            className="inline-flex items-center gap-3 text-[18px] font-[700] uppercase tracking-[2px] text-[#f97316] transition duration-300 hover:gap-5"
          >
            Explore All
            <span className="text-[24px]">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
 
export default TechnologyCategories;
 