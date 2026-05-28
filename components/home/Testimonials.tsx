const Testimonials = () => {
  return (
    <section className="bg-white py-[96px]">
      <div className="mx-auto w-[min(1160px,calc(100%-40px))]">
 
       
        <div className="mb-[42px] max-w-[950px]">
          <p className="mb-[14px] text-[13px] font-[800] uppercase tracking-[0.12em] text-[#ff6a00]">
            Client voices
          </p>
 
          <h2 className="text-[48px] font-[800] leading-[1.08] text-[#0c1720]">
            Committed to excellence, driven by satisfaction.
          </h2>
        </div>
 
       
        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
 
          {/* Card */}
          <blockquote className="rounded-[8px] border border-[#dfe7ed] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
 
            <p className="mb-6 text-[18px] leading-8 text-[#5e6b75]">
              “The platform exceeded our expectations with strong
              performance and real operational impact.”
            </p>
 
            <cite className="text-[16px] font-[900] not-italic text-[#0c1720]">
              Get Lit
            </cite>
          </blockquote>
 
          {/* Card */}
          <blockquote className="rounded-[8px] border border-[#dfe7ed] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
 
            <p className="mb-6 text-[18px] leading-8 text-[#5e6b75]">
              “CloudActive Labs delivered a high-performing ecommerce
              platform that helped us scale online.”
            </p>
 
            <cite className="text-[16px] font-[900] not-italic text-[#0c1720]">
              OEM Used Auto Parts
            </cite>
          </blockquote>
 
          {/* Card */}
          <blockquote className="rounded-[8px] border border-[#dfe7ed] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(12,23,32,0.08)]">
 
            <p className="mb-6 text-[18px] leading-8 text-[#5e6b75]">
              “Their technical skill and attention to detail gave us a
              polished product we could trust.”
            </p>
 
            <cite className="text-[16px] font-[900] not-italic text-[#0c1720]">
              TeachersPride
            </cite>
          </blockquote>
 
        </div>
      </div>
    </section>
  );
};
 
export default Testimonials;