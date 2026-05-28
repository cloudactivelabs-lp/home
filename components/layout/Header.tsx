import Link from "next/link";

import Image from "next/image";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-[#dfe7ed] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[78px] w-[min(1160px,calc(100%-40px))] items-center gap-7">
      
        <Link href="/" className="inline-flex min-w-[190px] items-center">
          <Image
            src="/images/logo.png"
            alt="CloudActive Labs"
            width={215}
            height={60}
            className="h-auto w-auto"
          />
        </Link>
  
        <nav className="ml-auto hidden items-center gap-7 text-[15px] font-semibold text-[#31414d] lg:flex">
          <Link href="https://cloudactivelabs.com/en/about-cloudactive-labs" className="transition hover:text-[#ff6a00]">
            About
          </Link>
          <Link href="https://cloudactivelabs.com/en/services" className="transition hover:text-[#ff6a00]">
            Services
          </Link>
          <Link
            href="https://cloudactivelabs.com/en/technologies"
            className="transition hover:text-[#ff6a00]"
          >
            Technologies
          </Link>
          <Link href="/#work" className="transition hover:text-[#ff6a00]">
            Work
          </Link>
          <Link href="https://cloudactivelabs.com/en/contact-cloudactive-labs" className="transition hover:text-[#ff6a00]">
            Contact
          </Link>
        </nav>
     
        <Link
          href="https://cloudactivelabs.com/en/contact-cloudactive-labs"
          className="hidden min-h-[46px] items-center justify-center rounded-[8px] bg-[#0079a8] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#005f86] lg:inline-flex"
        >
          Talk to an Expert
        </Link>
      </div>
    </header>
  );
};

export default Header;
