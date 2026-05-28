import Image from "next/image";
 
const Work = () => {
  return (
    <section id="work" className="bg-white py-[96px]">
      <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
 
      
        <div className="mb-[42px] max-w-[1200px]">
          <p className="mb-[14px] text-[13px] font-[800] uppercase tracking-[0.12em] text-[#ff6a00]">
            Case studies
          </p>
 
          <h2 className="mb-[18px] text-[48px] font-[800] leading-[1.08] text-[#0c1720]">
            Real impact, real results.
          </h2>
 
          <p className="text-[18px] text-[#5e6b75]">
            Selected builds across ecommerce, mission-driven
            platforms, mobile products, and operational tools.
          </p>
        </div>
 
        {/* Cards */}
        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
 
          {/* Card */}
          <article className="overflow-hidden rounded-[8px] border border-[#dfe7ed] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
 
            <div className="relative aspect-[16/10] overflow-hidden bg-[linear-gradient(135deg,rgba(0,121,168,0.12),rgba(40,165,111,0.09))]">
 
              <Image
                src="/images/oem.png"
                alt="OEM Used Auto Parts"
                fill
                sizes="100vw"
                className="object-cover p-4"
              />
            </div>
 
            <h3 className="mt-[22px] px-[22px] text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              OEM Used Auto Parts
            </h3>
 
            <p className="px-[22px] pb-[24px] text-[#5e6b75]">
              Built an ecommerce platform that simplified auto
              parts discovery and purchasing.
            </p>
          </article>
 
          {/* Card */}
          <article className="overflow-hidden rounded-[8px] border border-[#dfe7ed] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
 
            <div className="relative aspect-[16/10] overflow-hidden bg-[linear-gradient(135deg,rgba(0,121,168,0.12),rgba(40,165,111,0.09))]">
 
              <Image
                src="/images/get.png"
                alt="Get Lit"
                fill
                sizes = "100vw"
                className="object-cover p-4"
              />
            </div>
 
            <h3 className="mt-[22px] px-[22px] text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              Get Lit - Words Ignite
            </h3>
 
            <p className="px-[22px] pb-[24px] text-[#5e6b75]">
              Delivered a React-based website to showcase mission,
              programs, and community impact.
            </p>
          </article>
 
          {/* Card */}
          <article className="overflow-hidden rounded-[8px] border border-[#dfe7ed] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
 
            <div className="relative aspect-[16/10] overflow-hidden bg-[linear-gradient(135deg,rgba(0,121,168,0.12),rgba(40,165,111,0.09))]">
 
              <Image
                src="/images/stepping.png"
                alt="Stepping Forward LA"
                fill
                sizes="100vw"
                className="object-cover p-4"
              />
            </div>
 
            <h3 className="mt-[22px] px-[22px] text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              Stepping Forward LA
            </h3>
 
            <p className="px-[22px] pb-[24px] text-[#5e6b75]">
              Built mobile and admin tools that helped the
              organization operate more efficiently.
            </p>
          </article>
 
        </div>
      </div>
    </section>
  );
};
 
export default Work;
 