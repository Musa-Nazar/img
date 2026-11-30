"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Navbar: React.FC = () => {
  // MOBILE NAVBAR STATE
  const [isNavbarOpen, setIsNavbarOpen] = useState<boolean>(false);

  // HANDLE MOBILE NAVBAR TOGGLE
  const handleNavbarToggle = () => {
    setIsNavbarOpen((prev: boolean) => !prev);
  };

  // HANDLE LINK STATE
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname.startsWith("/#");
  const isEvidence = pathname === "/evidence";

  const xml: React.ReactNode = (
    <header className="sticky top-0 left-0 right-0 w-full z-50 bg-surface/95 backdrop-blur-xl border-b border-surface-container-high shadow-[0_1px_8px_rgba(0,0,0,0.03)] transition-all">
      <div className="py-2 lg: py-0 lg:h-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 flex-wrap lg:flex-nowrap">
        {/* <!-- Brand Logo --> */}
        <Link
          className="flex items-center gap-2 lg:gap-3 group text-left shrink-0"
          data-path="home"
          href="/"
        >
          <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl  text-on-primary flex items-center justify-center  shrink-0 transition-transform group-hover:scale-105">
            <Image
              src="/img_logo.png"
              alt="logo"
              width={40}
              height={40}
              className="w-full h-full"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-lg sm:text-headline-sm text-primary group-hover:text-primary-container transition-colors leading-tight font-semibold">
              IMG Foundation
            </span>
            <span className="font-label-sm text-xs sm:text-label-sm text-on-surface-variant truncate max-w-[190px] xs:max-w-xs sm:max-w-md">
              Rights of Almajiri Child &amp; Grassroots Empowerment
            </span>
          </div>
        </Link>
        {/* <!-- Desktop Nav --> */}
        <nav className="hidden xl:flex items-center gap-1">
          <Link
            className={`px-3 py-1.5 font-label-md ${isHome ? "bg-primary-container text-on-primary-container" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"}  rounded-lg`}
            data-path="home"
            href="/"
            onClick={handleNavbarToggle}
          >
            Home
          </Link>
          <Link
            className="px-3 py-1.5 font-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors rounded-lg"
            data-path="reason"
            href="/#reason"
            onClick={handleNavbarToggle}
          >
            Reason
          </Link>
          <Link
            className="px-3 py-1.5 font-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors rounded-lg"
            data-path="steps"
            href="/#steps"
            onClick={handleNavbarToggle}
          >
            Steps
          </Link>
          <Link
            className="px-3 py-1.5 font-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors rounded-lg"
            data-path="forecast"
            href="/#forecast"
            onClick={handleNavbarToggle}
          >
            Forecast
          </Link>
          <Link
            className={`px-3 py-1.5 font-label-md ${isEvidence ? "bg-primary text-white" : "text-primary hover:bg-primary-fixed/40"} font-semibold  transition-colors rounded-lg flex items-center gap-1`}
            href="/evidence"
            onClick={handleNavbarToggle}
          >
            <span className="material-symbols-outlined text-[16px]!">
              photo_library
            </span>
            Gallery
          </Link>
          {/* Link
            className="px-3 py-1.5 font-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors rounded-lg"
            data-path="advocacy"
            href="#"
          >
            Advocacy
          </Link>
          <Link
            className="px-3 py-1.5 font-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors rounded-lg"
            data-path="collaboration"
            href="#"
          >
            Collaboration
          </Link>
          <Link
            className="px-3 py-1.5 font-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors rounded-lg"
            data-path="partnership"
            href="#"
          >
            Partnership
          </Link> */}
        </nav>
        {/* <!-- Action & Mobile Hamburger --> */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            className="min-h-[42px] px-3 sm:px-4 py-1.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-xs sm:text-label-md flex items-center justify-center transition-all shadow-[0_2px_6px_-1px_rgba(194,84,56,0.25)] hover:-translate-y-0.5"
            data-path="contact-support"
            href="#contact"
          >
            <span className="hidden sm:inline">Contact / Support</span>
            <span className="sm:hidden">Support</span>
          </a>
          {/* <!-- Mobile Menu Toggle Button --> */}
          <button
            aria-label="Toggle navigation menu"
            className="xl:hidden w-10 h-10 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors"
            id="mobile-menu-btn"
            onClick={handleNavbarToggle}
          >
            <span
              className="material-symbols-outlined text-[24px]"
              id="menu-icon"
            >
              menu
            </span>
          </button>
        </div>
      </div>
      {/* <!-- Responsive Mobile Drawer / Navigation --> */}
      {isNavbarOpen && (
        <div
          className="block xl:hidden w-full bg-surface border-t border-surface-container-high px-4 py-4 shadow-lg animate-in fade-in duration-200"
          id="mobile-menu"
        >
          <div className="flex flex-col gap-1 max-w-lg mx-auto">
            <Link
              className={`min-h-[44px] flex items-center px-4 py-2  ${isHome ? "bg-primary text-on-primary" : "text-on-surface hover:bg-surface-container"} rounded-lg font-label-md`}
              href="/#"
              onClick={handleNavbarToggle}
            >
              Home
            </Link>
            <Link
              className="min-h-[44px] flex items-center px-4 py-2 text-on-surface hover:bg-surface-container rounded-lg font-label-md"
              href="/#reason"
              onClick={handleNavbarToggle}
            >
              01. Reason &amp; Catalysts
            </Link>
            <Link
              className="min-h-[44px] flex items-center px-4 py-2 text-on-surface hover:bg-surface-container rounded-lg font-label-md"
              href="/#steps"
              onClick={handleNavbarToggle}
            >
              02. Steps &amp; Interventions
            </Link>
            <Link
              className="min-h-[44px] flex items-center px-4 py-2 text-on-surface hover:bg-surface-container rounded-lg font-label-md"
              href="/#forecast"
              onClick={handleNavbarToggle}
            >
              03. Forecast &amp; Policy
            </Link>
            <Link
              className={`min-h-[44px] flex items-center gap-2 px-4 py-2 ${isEvidence ? "bg-primary text-on-primary" : "text-primary font-semibold bg-primary-fixed/30 hover:bg-primary-fixed/50"}  rounded-lg font-label-md`}
              href="/evidence"
              onClick={handleNavbarToggle}
            >
              <span className="material-symbols-outlined text-[18px]">
                photo_library
              </span>
              Photographic Evidence Gallery
            </Link>
            {/* <div className="border-t border-surface-container my-1"></div>
          <Link
            className="min-h-[44px] flex items-center px-4 py-2 text-on-surface-variant hover:bg-surface-container rounded-lg font-label-md"
            href="#"
          >
            Advocacy &amp; Legislation
          </Link>
          <Link
            className="min-h-[44px] flex items-center px-4 py-2 text-on-surface-variant hover:bg-surface-container rounded-lg font-label-md"
            href="#"
          >
            Partnership &amp; Leadership Bio
          </Link> */}
          </div>
        </div>
      )}
    </header>
  );
  return xml;
};

export default Navbar;
