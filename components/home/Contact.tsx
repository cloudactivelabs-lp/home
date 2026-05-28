const Contact = () => {
  return (
    <section id="contact" className="bg-[#f5f8fb] py-[96px]">
      <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] gap-16 lg:grid-cols-2">
 
      
        <div>
          <p className="mb-[14px] text-[13px] font-[800] uppercase tracking-[0.12em] text-[#ff6a00]">
            Let&apos;s connect
          </p>
 
          <h2 className="mb-[18px] text-[48px] font-[800] leading-[1.08] text-[#0c1720]">
            Ready to build something great?
          </h2>
 
          <p className="text-[18px] leading-8 text-[#5e6b75]">
            Tell us what you are planning. Our team will help you
            shape the right roadmap, team, and technology approach.
          </p>
 
          {/* Contact Details */}
          <div className="mt-8 border-t border-[#dfe7ed] pt-7">
 
            <h3 className="mb-4 text-[20px] font-[700] text-[#0c1720]">
              Corporate Office
            </h3>
 
            <p className="mb-5 leading-8 text-[#5e6b75]">
              CloudActive Labs Pvt Ltd <br />
              Office No 2231, Tower-B, <br />
              Bhutani Alphathum, Sector 90, Noida, <br />
              Uttar Pradesh-201301
            </p>
 
            <a
              href="tel:+919871339998"
              className="mb-3 block font-[800] text-[#005f86]"
            >
              +91 987 133 9998
            </a>
 
            <a
              href="mailto:info@cloudactivelabs.com"
              className="block font-[800] text-[#005f86]"
            >
              info@cloudactivelabs.com
            </a>
          </div>
        </div>
 
        {/* Form */}
        <form 
         action="http://api.web3forms.com/submit"
         method="POST"
         className="rounded-[22px] border border-[#eef2f7] bg-white p-7 shadow-[0_25px_60px_rgba(0,0,0,0.08)] backdrop-blur-[14px]"
         >
          <input type="hidden" name="access_key" value="be5a2f56-7650-4db2-94ee-d35e78bc4188"/>
 
          <label className="mb-5 block">
            <span className="mb-2 block text-sm font-[800] text-[#31414d]">
              Full Name
            </span>
 
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-[8px] border border-[#dfe7ed] px-4 py-3 outline-none transition focus:border-[#0079a8]"
            />
          </label>
 
          <label className="mb-5 block">
            <span className="mb-2 block text-sm font-[800] text-[#31414d]">
              Email
            </span>
 
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-[8px] border border-[#dfe7ed] px-4 py-3 outline-none transition focus:border-[#0079a8]"
            />
          </label>
 
          <label className="mb-5 block">
            <span className="mb-2 block text-sm font-[800] text-[#31414d]">
              Phone Number
            </span>
 
            <input
              type="tel"
              placeholder="+91 00000 00000"
              className="w-full rounded-[8px] border border-[#dfe7ed] px-4 py-3 outline-none transition focus:border-[#0079a8]"
            />
          </label>
 
          <label className="mb-5 block">
            <span className="mb-2 block text-sm font-[800] text-[#31414d]">
              Service
            </span>
 
            <select className="w-full rounded-[8px] border border-[#dfe7ed] px-4 py-3 outline-none transition focus:border-[#0079a8]">
              <option>Select a service</option>
              <option>Product Engineering</option>
              <option>Web Development</option>
              <option>Mobile Development</option>
              <option>Dedicated Team</option>
              <option>Cloud Services</option>
              <option>AI/ML Services</option>
            </select>
          </label>
 
          <label className="mb-6 block">
            <span className="mb-2 block text-sm font-[800] text-[#31414d]">
              Project Details
            </span>
 
            <textarea
              rows={5}
              placeholder="Tell us about your goals"
              className="w-full rounded-[8px] border border-[#dfe7ed] px-4 py-3 outline-none transition focus:border-[#0079a8]"
            ></textarea>
          </label>
 
          <button
            type="submit"
            className="inline-flex min-h-[46px]  items-center justify-center rounded-[8px] bg-[#0079a8] px-7 py-3 text-sm font-[800] text-white transition hover:bg-[#005f86]"
          >
            Send & Connect
          </button>
        </form>
      </div>
    </section>
  );
};
 
export default Contact;
 