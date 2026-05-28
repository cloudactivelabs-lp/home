const solutions = [
  {
    title: "Headless CMS Solutions",
    description:
      "Manage content efficiently with headless CMS, providing flexibility and control over your digital content.",
    color: "text-[#c084fc]",
  },
 
  {
    title: "Headless Commerce Solutions",
    description:
      "Implement headless commerce platforms to offer a seamless and customizable shopping experience.",
    color: "text-[#facc15]",
  },
 
  {
    title: "Headless Shopify with Hydrogen",
    description:
      "Utilize Headless Shopify with Hydrogen to build dynamic and high-performing ecommerce sites.",
    color: "text-[#fb7185]",
  },
 
  {
    title: "Fast Websites with ReactJS",
    description:
      "Develop fast, responsive websites using ReactJS to enhance user experience and performance.",
    color: "text-[#2dd4bf]",
  },
 
  {
    title: "Low Code & No Code Solutions",
    description:
      "Quickly create applications with reduced development time and costs.",
    color: "text-[#3b82f6]",
  },
 
  {
    title: "Chatbot Development",
    description:
      "Implement intelligent chatbots to automate customer interactions and improve service efficiency.",
    color: "text-[#fb923c]",
  },
 
  {
    title: "Open AI Customization",
    description:
      "Customize Open AI models to fit your business needs and improve AI-driven decision making.",
    color: "text-[#38bdf8]",
  },
 
  {
    title: "Bespoke CRM Development",
    description:
      "Implement and customize CRM systems to improve customer relationships and sales.",
    color: "text-[#ec4899]",
  },
 
  {
    title: "Cross-Platform Application",
    description:
      "Develop applications that work seamlessly across multiple platforms and devices.",
    color: "text-[#06b6d4]",
  },
];
 
const FeaturedSolutions = () => {
  return (
    <section className="bg-white py-[100px]">
 
      <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
 
        {/* Heading */}
        <div className="mb-14">
 
          <p className="mb-3 text-sm font-[700] uppercase tracking-[0.15em] text-[#f97316]">
            Services
          </p>
 
          <h2 className="max-w-[850px] text-[52px] font-[800] leading-[1.1] tracking-[-2px] text-[#0f172a]">
            Provide Awesome & Bespoke
            <span className="ml-3 text-[#94a3b8]">
              Digital Services
            </span>
          </h2>
        </div>
 
        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
 
          {solutions.map((item, index) => (
            <div
              key={index}
              className="rounded-[24px] border border-[#edf2f7] bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
            >
 
              <h3
                className={`mb-5 text-[24px] font-[700] leading-[1.3] ${item.color}`}
              >
                {item.title}
              </h3>
 
              <p className="text-[16px] leading-8 text-[#64748b]">
                {item.description}
              </p>
 
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
 
export default FeaturedSolutions;
 