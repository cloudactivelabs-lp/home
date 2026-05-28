import Image from "next/image";
 
const Services = () => {
  return (
    <section id="services" className="bg-[#f5f8fb] py-[96px]">
      <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
 
        {/* Section Heading */}
        <div className="mb-[42px] max-w-[1200px]">
          <p className="mb-[14px] text-[13px] font-[800] uppercase tracking-[0.12em] text-[#ff6a00]">
            Services
          </p>
 
          <h2 className="mb-[18px] text-[48px] font-[800] leading-[1.08] tracking-[0] text-[#0c1720]">
            Build, modernize, and grow with the right technical partner.
          </h2>
 
          <p className="text-[18px] text-[#5e6b75]">
            Flexible engagement models for founders, product teams,
            and enterprises that need reliable execution.
          </p>
        </div>
 
        {/* Service Grid */}
        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
 
          {/* Card */}
          <article className="min-h-[200px] rounded-[22px] border border-[#dfe7ed] bg-white p-[22px] transition duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
            
            <span className="mb-[34px] inline-flex font-[900] text-[#ff6a00]">
              01
            </span>
 
            <Image
              src="/images/product.png"
              alt="Product Engineering"
              width={500}
              height={200}
              className="mb-4 h-[150px] w-full rounded-[12px] object-cover"
            />
 
            <h3 className="mt-[22px] mb-[10px] text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              Product Engineering
            </h3>
 
            <p className="text-[#5e6b75]">
              End-to-end product planning, architecture, development,
              testing, and launch support.
            </p>
          </article>
          
 
          {/* Card */}
          <article className="min-h-[200px] rounded-[22px] border border-[#dfe7ed] bg-white p-[22px] transition duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
            
            <span className="mb-[34px] inline-flex font-[900] text-[#ff6a00]">
              02
            </span>
 
            <Image
              src="/images/web.png"
              alt="Web Development"
             width={500}
              height={200}
              className="mb-4 h-[150px] w-full rounded-[12px] object-cover"
            />
 
            <h3 className="mt-[22px] mb-[10px] text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              Web Development
            </h3>
 
            <p className="text-[#5e6b75]">
              Responsive, secure, high-performance websites and web
              applications built around business goals.
            </p>
          </article>
 
          {/* Card */}
          <article className="min-h-[200px] rounded-[22px] border border-[#dfe7ed] bg-white p-[22px] transition duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
            
            <span className="mb-[34px] inline-flex font-[900] text-[#ff6a00]">
              03
            </span>
 
            <Image
              src="/images/mobile.png"
              alt="Mobile Development"
              width={500}
              height={200}
              className="mb-4 h-[150px] w-full rounded-[12px] object-cover"
            />
 
            <h3 className="mt-[22px] mb-[10px] text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              Mobile Development
            </h3>
 
            <p className="text-[#5e6b75]">
              Intuitive iOS and Android experiences with robust backend
              integrations and smooth releases.
            </p>
          </article>
 
          {/* Card */}
          <article className="min-h-[200px] rounded-[22px] border border-[#dfe7ed] bg-white p-[22px] transition duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
            
            <span className="mb-[34px] inline-flex font-[900] text-[#ff6a00]">
              04
            </span>
 
            <Image
              src="/images/dedicated.png"
              alt="Dedicated Teams"
              width={500}
              height={200}
              className="mb-4 h-[150px] w-full rounded-[12px] object-cover"
            />
 
            <h3 className="mt-[22px] mb-[10px] text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              Dedicated Teams
            </h3>
 
            <p className="text-[#5e6b75]">
              Scale your engineering capacity with specialists aligned
              to your workflow and roadmap.
            </p>
          </article>
 
          {/* Card */}
          <article className="min-h-[200px] rounded-[22px] border border-[#dfe7ed] bg-white p-[22px] transition duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
            
            <span className="mb-[34px] inline-flex font-[900] text-[#ff6a00]">
              05
            </span>
 
            <Image
              src="/images/cloud.png"
              alt="Cloud Services"
              width={500}
              height={200}
              className="mb-4 h-[150px] w-full rounded-[12px] object-cover"
            />
 
            <h3 className="mt-[22px] mb-[10px] text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              Cloud Services
            </h3>
 
            <p className="text-[#5e6b75]">
              Cloud migration, infrastructure, monitoring, and
              optimization for performance and reliability.
            </p>
          </article>
 
          {/* Card */}
          <article className="min-h-[200px] rounded-[22px] border border-[#dfe7ed] bg-white p-[22px] transition duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
            
            <span className="mb-[34px] inline-flex font-[900] text-[#ff6a00]">
              06
            </span>
 
            <Image
              src="/images/ai.png"
              alt="AI ML"
              width={500}
              height={200}
              className="mb-4 h-[150px] w-full rounded-[12px] object-cover"
            />
 
            <h3 className="mt-[22px] mb-[10px] text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              AI/ML & Data Engineering
            </h3>
 
            <p className="text-[#5e6b75]">
              Intelligent automation, data pipelines, analytics,
              and ML systems tailored to your business data.
            </p>
          </article>
 
        </div>
      </div>
    </section>
  );
};
 
export default Services;
 