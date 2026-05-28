import Link from "next/link";
 
const TechnologiesCTA2 = () => {
  return (
    <section className="pb-[40px]">
 
      <div className="mx-auto w-[min(1280px,calc(100%-40px))]">
 
        <div
          className="relative overflow-hidden rounded-[32px] bg-cover bg-center px-[50px] py-[55px] text-center"
          style={{
            backgroundImage: "url('/images/technologies/cta-bg.png')",
          }}
        >
 
          {/* OVERLAY */}
          <div className="absolute inset-0 bg-[#02142f]/80" />
 
          <div className="relative z-10 mx-auto max-w-[980px]">
 
            <p className="mb-5 text-[15px] font-[700] uppercase tracking-[3px] text-[#ff7a1a]">
              Build With Modern Technologies
            </p>

            <h2 className="mb-7 text-[56px] font-[700] leading-[1.15] tracking-[-2px] text-white">
              Empower Your Business with Future-Ready Technology Solutions
            </h2>
 
            <p className="mx-auto mb-10 max-w-[850px] text-[19px] leading-[1.9] text-[#dbe4f0]">
              From cloud infrastructure and scalable backend systems to
              modern frontend frameworks and AI-powered solutions, we help
              businesses build secure, high-performance digital products.
            </p>
 
            <Link
              href="https://cloudactivelabs.com/contact-us"
              target="_blank"
              className="inline-flex min-h-[64px] items-center justify-center rounded-full bg-[#ff7a1a] px-10 text-[17px] font-[700] text-white transition duration-300 hover:scale-[1.03] hover:bg-[#ff6600]"
            >
              Talk to Technology Experts →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
 
export default TechnologiesCTA2;