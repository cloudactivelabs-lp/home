import Image from "next/image";
import Link from "next/link";
 
const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#f8fbfd] py-[120px]">
      
      {/* Background Blur */}
      <div className="absolute inset-0 bg-[#102737] opacity-[0.06] blur-3xl"></div>
 
      <div className="relative mx-auto grid w-[min(1160px,calc(100%-40px))] items-center gap-16 lg:grid-cols-2">
        
       
        <div>
          <p className="mb-4 text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#ff6a00]">
            Digital product engineering company
          </p>
 
          <h1 className="mb-6 text-[52px] font-extrabold leading-[0.95] tracking-[-3px] text-[#0c1720] lg:text-[84px]">
            Scalable, secure, and future-ready digital solutions.
          </h1>
 
          <p className="mb-8 max-w-[650px] text-[18px] leading-8 text-[#5e6b75]">
            CloudActive Labs helps businesses turn ideas into
            high-performance web, mobile, cloud, AI, and data products
            built for growth.
          </p>
 
         
          <div className="mb-10 flex flex-wrap gap-4">
            <Link
              href="/#contact"
              className="inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#0079a8] px-6 py-3 text-sm font-extrabold text-white shadow-[0_14px_35px_rgba(0,121,168,0.28)] transition hover:bg-[#005f86]"
            >
              Start a Project
            </Link>
 
            <Link
              href="/#services"
              className="inline-flex min-h-[46px] items-center justify-center rounded-[8px] border border-[#dfe7ed] bg-white px-6 py-3 text-sm font-extrabold text-[#0c1720] transition hover:border-[#ff6a00] hover:text-[#de5200]"
            >
              Explore Services
            </Link>
          </div>
 
          {/* Stats */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            
            <div className="border-l-[3px] border-[#ff6a00] pl-4">
              <strong className="block text-2xl font-bold text-[#0c1720]">
                180+
              </strong>
 
              <span className="text-sm text-[#5e6b75]">
                Clients worldwide
              </span>
            </div>
 
            <div className="border-l-[3px] border-[#ff6a00] pl-4">
              <strong className="block text-2xl font-bold text-[#0c1720]">
                2017
              </strong>
 
              <span className="text-sm text-[#5e6b75]">
                Powering innovation since
              </span>
            </div>
 
            <div className="border-l-[3px] border-[#ff6a00] pl-4">
              <strong className="block text-2xl font-bold text-[#0c1720]">
                End-to-end
              </strong>
 
              <span className="text-sm text-[#5e6b75]">
                Strategy to support
              </span>
            </div>
          </div>
        </div>
 
       
        <div className="relative min-h-[480px]">
          
          <Image
            src="/images/hero-image.png"
            alt="SEO Dashboard preview"
            width={700}
            height={600}
            className="rounded-[20px] object-cover shadow-[0_30px_80px_rgba(0,0,0,0.14)]"
          />
 
          <div className="absolute bottom-8 left-5 w-[280px] rounded-[8px] bg-white p-5 shadow-[0_22px_60px_rgba(12,23,32,0.12)]">
            
            <div className="mb-3 h-3 w-3 rounded-full bg-[#28a56f] shadow-[0_0_0_6px_rgba(40,165,111,0.14)]"></div>
 
            <p className="font-bold text-[#0c1720]">
              Dedicated teams, modern stacks, measurable outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
 
export default Hero;
 