const WhyChooseUs = () => {
  return (
    <section className="bg-[#f5f8fb] py-[96px]">
      <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] items-center gap-16 lg:grid-cols-2">
 
      
        <div>
          <p className="mb-[14px] text-[13px] font-[800] uppercase tracking-[0.12em] text-[#ff6a00]">
            Why choose us
          </p>
 
          <h2 className="mb-[18px] text-[48px] font-[800] leading-[1.08] text-[#0c1720]">
            Engineering digital excellence from idea to impact.
          </h2>
 
          <p className="text-[18px] leading-8 text-[#5e6b75]">
            We bring strategy, design, development, and post-launch
            optimization together so your business gets one
            accountable partner.
          </p>
        </div>
 
       
        <div className="grid gap-4">
 
          {/* Card */}
          <div className="rounded-[22px] border border-[#eef2f7] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-2">
 
            <h3 className="mb-3 text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              Customized solutions
            </h3>
 
            <p className="text-[#5e6b75]">
              Every build is shaped around your goals, users,
              workflows, and market context.
            </p>
          </div>
 
          {/* Card */}
          <div className="rounded-[22px] border border-[#eef2f7] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-2">
 
            <h3 className="mb-3 text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              Scalable delivery
            </h3>
 
            <p className="text-[#5e6b75]">
              Agile processes and modular architecture help your
              product grow without friction.
            </p>
          </div>
 
          {/* Card */}
          <div className="rounded-[22px] border border-[#eef2f7] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-2">
 
            <h3 className="mb-3 text-[20px] font-[700] leading-[1.25] text-[#0c1720]">
              Proven expertise
            </h3>
 
            <p className="text-[#5e6b75]">
              Experience across ecommerce, education, nonprofits,
              healthcare, enterprise tools, and SaaS.
            </p>
          </div>
 
        </div>
      </div>
    </section>
  );
};
 
export default WhyChooseUs;