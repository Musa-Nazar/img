"use client";
import Image from "next/image";
import Link from "next/link";

const Footer: React.FC = () => {
  const xml: React.ReactNode = (
    <footer
      className="w-full bg-surface-container-low text-on-surface border-t border-surface-container shadow-[0_-1px_8px_rgba(0,0,0,0.02)] z-0"
      id="contact"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-gutter-lg">
          {/* <!-- Foundation Info --> */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg  text-on-primary flex items-center justify-center shadow-sm">
                <Image
                  src="/img_logo.png"
                  alt="img_logo"
                  width={36}
                  height={36}
                />
              </div>
              <span className="font-headline-sm text-lg sm:text-headline-sm text-primary font-semibold font-serif">
                IMG Foundation
              </span>
            </div>
            <p className="font-body-sm text-on-surface-variant leading-relaxed max-w-sm">
              Movement for the Rights of Almajiri Child &amp; Grassroots
              Empowerment. Grounded in restorative human dignity, ethical
              stewardship, and community self-reliance across northern
              vulnerable communities.
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm font-semibold uppercase tracking-wider text-xs">
                Grassroots Certified
              </span>
            </div>
          </div>
          {/* <!-- Pillar Links --> */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-label-lg text-on-surface font-semibold text-sm sm:text-base">
              Strategic Framework
            </h3>
            <ul className="flex flex-col gap-1">
              <li className="min-h-[40px] flex items-center">
                <Link
                  className="font-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  href="#reason"
                >
                  01. Reason &amp; Urgency
                </Link>
              </li>
              <li className="min-h-[40px] flex items-center">
                <Link
                  className="font-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  href="#steps"
                >
                  02. Methodological Steps
                </Link>
              </li>
              <li className="min-h-[40px] flex items-center">
                <Link
                  className="font-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  href="#forecast"
                >
                  03. Long-term Forecast
                </Link>
              </li>
              <li className="min-h-[40px] flex items-center">
                <Link
                  className="font-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  href="/evidence"
                >
                  Photographic Archive
                </Link>
              </li>
            </ul>
          </div>
          {/* <!-- Network --> */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-label-lg text-on-surface font-semibold text-sm sm:text-base">
              Network
            </h3>
            <ul className="flex flex-col gap-1">
              <li className="min-h-[40px] flex items-center">
                <Link
                  className="font-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  href="#"
                >
                  Grassroots Collaboration
                </Link>
              </li>
              <li className="min-h-[40px] flex items-center">
                <Link
                  className="font-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  href="#"
                >
                  Strategic Partnership
                </Link>
              </li>
              <li className="min-h-[40px] flex items-center">
                <Link
                  className="font-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  href="#"
                >
                  Field Engagements
                </Link>
              </li>
              <li className="min-h-[40px] flex items-center">
                <Link
                  className="font-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  href="#"
                >
                  Leadership Bio
                </Link>
              </li>
            </ul>
          </div>
          {/* <!-- Support Desk --> */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-label-lg text-on-surface font-semibold text-sm sm:text-base">
              Direct Support &amp; Inquiries
            </h3>
            <p className="font-body-sm text-on-surface-variant leading-relaxed text-xs sm:text-sm">
              Open communication channels for community leaders, researchers,
              and programmatic partners.
            </p>
            <Link
              className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-lg bg-secondary text-on-secondary font-label-md text-xs sm:text-sm hover:bg-secondary/90 transition-all shadow-sm w-full sm:w-auto"
              href="mailto:contact@imgfoundation.org"
            >
              Contact Support Desk
            </Link>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-surface-container flex flex-col sm:flex-row items-center justify-between gap-4 text-on-surface-variant font-label-sm text-xs">
          <p>
            © {new Date().getFullYear()} IMG Foundation. All institutional
            rights preserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link
              className="hover:text-primary transition-colors min-h-[40px] flex items-center"
              href="#"
            >
              Accountability Charter
            </Link>
            <Link
              className="hover:text-primary transition-colors min-h-[40px] flex items-center"
              href="#"
            >
              Child Protection Policy
            </Link>
            <Link
              className="hover:text-primary transition-colors min-h-[40px] flex items-center"
              href="#"
            >
              Transparency &amp; Audits
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
  return xml;
};

export default Footer;
