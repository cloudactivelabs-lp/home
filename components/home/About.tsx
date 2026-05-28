import Image from "next/image";
 
const About = () => {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] items-center gap-16 lg:grid-cols-2">
 
      
        <div>
          <p className="mb-4 text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#ff6a00]">
            About us
          </p>
 
          <h2 className="mb-6 text-4xl font-extrabold leading-tight text-[#0c1720] lg:text-5xl">
            Powering digital innovation with purpose and precision.
          </h2>
 
          <div className="space-y-6 text-[18px] leading-8 text-[#5e6b75]">
            <p>
              CloudActive Labs transforms ideas into reliable digital
              products for global brands. From UX strategy and
              architecture to development, deployment, and long-term
              support, our team builds solutions that stay fast,
              secure, and easy to scale.
            </p>
 
            <p>
              We combine research, agile delivery, and modern
              engineering practices to help clients launch quickly
              without losing sight of quality.
            </p>
          </div>
        </div>
 
     
        <div>
          <Image
            src="/images/about-us.jpg"
            alt="Team collaboration"
            width={700}
            height={500}
            className="rounded-[20px] object-cover shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
          />
        </div>
      </div>
    </section>
  );
};
 
export default About;
 