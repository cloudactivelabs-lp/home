import Image from "next/image";
 
const technologies = [
  "kotlin.png",
  "typescript.png",
  "redux.png",
  "swift.png",
  "flutter.png",
  "apple.png",
  "rails.png",
  "angular.png",
  "kotlin2.png",
  "react.png",
  "python.png",
  "ionic.png",
  "java.png",
  "next.png",
  "aws.png",
  "postgresql.png",
  "mongodb.png",
  "node.png",
  "dotnet.png",
  "azure.png",
  "google-cloud.png",
  "cloudinary.png",
];
 
const services = [
  "Product Engineering",
  "Dedicated Team",
  "Cloud Services",
  "Digital Transformation",
  "IT Consulting",
  "Mobile Development",
  "Managed Services",
  "UI/UX Design",
];
 
const TechnologyByServices = () => {
  return (
    <section className="bg-white px-[40px] py-[100px]">
 
      <div className="mx-auto w-[min(1250px,calc(100%-40px))]">
 
        {/* TOP CONTENT */}
        <div className="mb-10 text-center">
 
          <p className="mb-5 text-[25px] font-[700] uppercase tracking-[3px] text-[#f97316]">
            Technologies By Services
          </p>
 
          <h2 className="mx-auto mb-6 max-w-[1100px] text-[56px] font-[700] leading-[1.1] tracking-[-2px] text-[#0f172a]">
            Modern Technologies Powering Scalable Digital Solutions
          </h2>
 
          <p className="mx-auto max-w-[900px] text-[19px] leading-[1.9] text-[#64748b]">
            Explore modern frameworks, cloud platforms, backend systems,
            and development technologies used to build scalable, secure,
            and future-ready digital experiences.
          </p>
        </div>
 
        {/* SERVICE BUTTONS */}
        <div className="mb-20 flex flex-wrap items-center justify-center gap-5">
 
          {services.map((service, index) => (
            <button
              key={index}
              className="rounded-full border border-[#cbd5e1] bg-white px-7 py-3 text-[16px] font-[600] text-[#0f172a] transition duration-300 hover:border-[#f97316] hover:bg-[#f97316] hover:text-white"
            >
              {service}
            </button>
          ))}
        </div>
 
        {/* LOGOS */}
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-center gap-x-12 gap-y-10">
 
          {technologies.map((logo, index) => (
            <div
              key={index}
              className="flex h-[90px] w-[90px] items-center justify-center rounded-[22px] bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(15,23,42,0.12)]"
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
      </div>
    </section>
  );
};
 
export default TechnologyByServices;
 