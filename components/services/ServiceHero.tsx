import Image from "next/image";
 
const ServiceHero = () => {
  return (
    <section className="bg-gradient-to-b from-[#f8fbff] to-white py-[110px]">
      <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] items-center gap-20 lg:grid-cols-2">
 
        {/* Left Content */}
        <div>
 
          <p className="mb-5 inline-block rounded-full bg-[#fff1e8] px-4 py-2 text-[13px] font-[700] uppercase tracking-[0.12em] text-[#f97316]">
            Our Services
          </p>
 
          <h1 className="mb-7 text-[58px] font-[800] leading-[1.05] tracking-[-2px] text-[#0f172a]">
            Build Smarter <br />
            Digital Experiences <br />
            <span className="text-[#f97316]">
              With CloudActive Labs
            </span>
          </h1>
 
          <p className="mb-10 max-w-[580px] text-[18px] leading-8 text-[#64748b]">
            We help startups, enterprises, and growing businesses
            create scalable web, mobile, cloud, and AI solutions
            designed for performance, growth, and long-term success.
          </p>
 
          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
 
            <button className="rounded-full bg-[#f97316] px-8 py-4 text-sm font-[700] uppercase tracking-wide text-white shadow-[0_12px_30px_rgba(249,115,22,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-[#ea580c]">
              Let&apos;s Connect
            </button>
 
            <button className="rounded-full border border-[#dbe4ee] bg-white px-8 py-4 text-sm font-[700] uppercase tracking-wide text-[#0f172a] transition duration-300 hover:border-[#f97316] hover:text-[#f97316]">
              Explore Services
            </button>
 
          </div>
        </div>
 
        {/* Right Image */}
        <div className="relative">
 
          <div className="absolute -right-10 top-10 h-[300px] w-[300px] rounded-full bg-[#dbeafe] blur-3xl"></div>
 
          {/* Main Card */}
          <div className="relative overflow-hidden rounded-[32px] border border-[#eef2f7] bg-white p-8 shadow-[0_30px_80px_rgba(15,23,42,0.08)]">
 
            <Image
              src="/images/service-hero.png"
              alt="Digital Services"
              width={700}
              height={500}
              className="h-auto w-full object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};
 
export default ServiceHero;