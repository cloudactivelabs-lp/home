const Process = () => {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#031826,#071f32)] py-[96px] text-white">
 
      {/* Blur */}
      <div className="absolute right-[-120px] top-[-120px] h-[400px] w-[400px] bg-[rgba(0,121,168,0.15)] blur-[120px]"></div>
 
      <div className="relative mx-auto w-[min(1160px,calc(100%-40px))]">
 
      
        <div className="mb-[42px] max-w-[680px]">
          <p className="mb-[14px] text-[13px] font-[800] uppercase tracking-[0.12em] text-white">
            Our approach
          </p>
 
          <h2 className="text-[48px] font-[800] leading-[1.08] text-white">
            Agile, transparent, and built around outcomes.
          </h2>
        </div>
 
        {/* Cards */}
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-4">
 
          {/* Card */}
          <article className="rounded-[24px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.06)] p-8 backdrop-blur-[10px] transition duration-300 hover:-translate-y-2">
 
            <strong className="mb-5 block text-[40px] font-[900] text-[#ff7a1a] opacity-90">
              01
            </strong>
 
            <h3 className="mb-3 text-[20px] font-[700] leading-[1.25]">
              Analysis and idea gathering
            </h3>
 
            <p className="text-[rgba(255,255,255,0.72)]">
              We understand your vision, users, business model,
              and technical constraints before shaping the plan.
            </p>
          </article>
 
          {/* Card */}
          <article className="rounded-[24px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.06)] p-8 backdrop-blur-[10px] transition duration-300 hover:-translate-y-2">
 
            <strong className="mb-5 block text-[40px] font-[900] text-[#ff7a1a] opacity-90">
              02
            </strong>
 
            <h3 className="mb-3 text-[20px] font-[700] leading-[1.25]">
              Design and development
            </h3>
 
            <p className="text-[rgba(255,255,255,0.72)]">
              Designers and engineers collaborate to build
              intuitive, scalable, and maintainable experiences.
            </p>
          </article>
 
          {/* Card */}
          <article className="rounded-[24px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.06)] p-8 backdrop-blur-[10px] transition duration-300 hover:-translate-y-2">
 
            <strong className="mb-5 block text-[40px] font-[900] text-[#ff7a1a] opacity-90">
              03
            </strong>
 
            <h3 className="mb-3 text-[20px] font-[700] leading-[1.25]">
              Testing and deployment
            </h3>
 
            <p className="text-[rgba(255,255,255,0.72)]">
              We validate quality, performance, security,
              and release readiness before production launch.
            </p>
          </article>
 
          {/* Card */}
          <article className="rounded-[24px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.06)] p-8 backdrop-blur-[10px] transition duration-300 hover:-translate-y-2">
 
            <strong className="mb-5 block text-[40px] font-[900] text-[#ff7a1a] opacity-90">
              04
            </strong>
 
            <h3 className="mb-3 text-[20px] font-[700] leading-[1.25]">
              Maintenance and enhancement
            </h3>
 
            <p className="text-[rgba(255,255,255,0.72)]">
              Continuous support keeps your product current,
              reliable, and aligned with changing needs.
            </p>
          </article>
 
        </div>
      </div>
    </section>
  );
};
 
export default Process;