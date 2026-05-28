import Link from "next/link";
 
const TechnologiesCTA = () => {
  return (
    <section className="pb-[40px]">
 
      <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
 
        <div
          className="relative overflow-hidden rounded-[28px] bg-cover bg-center px-[50px] py-[55px] lg:px-[70px]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(3,24,38,0.82), rgba(7,31,50,0.82)), url('/images/technologies/cta-bg.png')",
          }}
        >
 
          {/* GLOW EFFECT */}
          <div className="absolute right-[-100px] top-[-100px] h-[320px] w-[320px] rounded-full bg-[#0ea5e9]/20 blur-3xl"></div>
 
          <div className="relative z-10 mx-auto max-w-[1050px] text-center">
 
           
            <p className="mb-5  text-[20px] font-[700] uppercase tracking-[3px] text-[#f97316] text-center">
              Scalable Technology Solutions
            </p>
 
      
            <h2 className="mb-6 max-w-[1050px] text-[34px] font-[700] leading-[1.25] text-white text-center">
              Empower your business with modern technologies and scalable digital solutions.
            </h2>
 
  
            <p className="mb-10 max-w-[1050px] text-[18px] leading-[1.9] text-[#cbd5e1] text-center">
              From frontend frameworks and cloud platforms to backend systems and automation tools,
              we build fast, secure, and future-ready digital experiences tailored for scalable business growth.
            </p>
 
  
            <Link
              href="https://cloudactivelabs.com/en/technologies"
              className="inline-flex items-center gap-3 rounded-full bg-[#f97316] px-8 py-4 text-[16px] font-[700] text-white transition duration-300 hover:bg-[#ea580c] "
            >
              Explore Technologies
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
 
export default TechnologiesCTA;