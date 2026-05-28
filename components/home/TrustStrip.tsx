const TrustStrip = () => {
  return (
    <section className="border-y border-[#dfe7ed] bg-white">
      <div className="mx-auto flex min-h-[92px] w-[min(1160px,calc(100%-40px))] flex-col items-start justify-between gap-6 py-6 lg:flex-row lg:items-center">
 
       
        <p className="max-w-[550px] text-[16px] font-bold leading-7 text-[#5e6b75]">
          Trusted by growing startups, nonprofits, education,
          healthcare, ecommerce, and enterprise teams.
        </p>
 
        
        <div className="flex flex-wrap items-center gap-4">
          
          <span className="rounded-full border border-[#dfe7ed] bg-white px-5 py-2 text-sm font-extrabold text-[#31414d] transition hover:-translate-y-1 hover:bg-[#f5f8fb]">
            Product
          </span>
 
          <span className="rounded-full border border-[#dfe7ed] bg-white px-5 py-2 text-sm font-extrabold text-[#31414d] transition hover:-translate-y-1 hover:bg-[#f5f8fb]">
            Cloud
          </span>
 
          <span className="rounded-full border border-[#dfe7ed] bg-white px-5 py-2 text-sm font-extrabold text-[#31414d] transition hover:-translate-y-1 hover:bg-[#f5f8fb]">
            Mobile
          </span>
 
          <span className="rounded-full border border-[#dfe7ed] bg-white px-5 py-2 text-sm font-extrabold text-[#31414d] transition hover:-translate-y-1 hover:bg-[#f5f8fb]">
            AI/ML
          </span>
 
          <span className="rounded-full border border-[#dfe7ed] bg-white px-5 py-2 text-sm font-extrabold text-[#31414d] transition hover:-translate-y-1 hover:bg-[#f5f8fb]">
            Data
          </span>
        </div>
      </div>
    </section>
  );
};
 
export default TrustStrip;
 