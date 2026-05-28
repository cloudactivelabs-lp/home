import Link from "next/link";
import Image from "next/image";
 
const Footer = () => {
  return (
    <footer className="bg-[#071821] py-16 text-[#dbe8ef]">
      <div className="mx-auto grid w-[min(1160px,calc(100%-40px))] gap-10 border-b border-white/10 pb-10 lg:grid-cols-4">
 
   
        <div>
          <Link href="/" className="mb-4 inline-flex items-center">
            <Image
              src="/images/logo.png"
              alt="CloudActive Labs"
              width={215}
              height={60}
            />
          </Link>
 
          <p className="text-sm leading-7 text-[#b8c7d1]">
            Results-driven developers and designers focused on building scalable
            digital solutions for growing businesses.
          </p>
        </div>
 
  
        <div>
          <h3 className="mb-4 text-white">Quick Links</h3>
 
          <div className="space-y-2">
            <Link href="https://cloudactivelabs.com/en/about-cloudactive-labs" className="block hover:text-[#ff6a00]">
              About Us
            </Link>
 
            <Link href="https://cloudactivelabs.com/en/services" className="block hover:text-[#ff6a00]">
              Services
            </Link>
 
            <Link
              href="https://cloudactivelabs.com/en/technologies"
              className="block hover:text-[#ff6a00]"
            >
              Technologies
            </Link>
 
            <Link href="/#work" className="block hover:text-[#ff6a00]">
              Case Studies
            </Link>
 
            <Link href="https://cloudactivelabs.com/en/contact-cloudactive-labs" className="block hover:text-[#ff6a00]">
              Contact Us
            </Link>
          </div>
        </div>
 

        <div>
          <h3 className="mb-4 text-white">What We Offer</h3>
 
          <div className="space-y-2">
            <p>Product Engineering</p>
            <p>IT Consulting</p>
            <p>Managed IT Services</p>
            <p>UI/UX Design</p>
            <p>Digital Transformation</p>
          </div>
        </div>
 

        <div>
          <h3 className="mb-4 text-white">Contact</h3>
 
          <div className="space-y-3 text-sm">
            <a href="tel:+919871339998" className="block hover:text-[#ff6a00]">
              +91 987 133 9998
            </a>
 
            <a
              href="mailto:info@cloudactivelabs.com"
              className="block hover:text-[#ff6a00]"
            >
              info@cloudactivelabs.com
            </a>
 
            <p>
              Office No 2231, Tower-B, Bhutani Alphathum, Sector 90, Noida
            </p>
          </div>
        </div>
      </div>
 
      <div className="mx-auto flex w-[min(1160px,calc(100%-40px))] flex-col items-start justify-between gap-4 pt-6 text-sm lg:flex-row lg:items-center">
        <p>
          Copyright © 2026 CloudActive Labs Pvt Ltd. All rights reserved.
        </p>
 
        <div className="flex gap-5">
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Terms and Conditions</Link>
        </div>
      </div>
    </footer>
  );
};
 
export default Footer;