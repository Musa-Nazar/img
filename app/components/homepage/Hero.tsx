import Link from "next/link";

const Hero: React.FC = () => {
  const xml: React.ReactNode = (
    <section className="w-full bg-surface-container-low py-8 sm:py-12 lg:py-space-xl border-b border-surface-container">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col gap-3 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm uppercase tracking-wider font-semibold">
              Foundational Pillars &amp; Field Dossier
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm">
              Documentary Archive Vol. 01
            </span>
          </div>
          <h1 className="font-display-hero text-3xl sm:text-4xl lg:text-display-hero text-on-surface tracking-tight font-serif">
            Our Foundation, Our Steps, Our Horizon
          </h1>
          <p className="font-body-lg text-base sm:text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
            A comprehensive strategic overview: from the perennial root causes
            and decades of leadership experience (
            <strong className="font-semibold text-primary">REASON</strong>), to
            tangible community interventions and historic stakeholder discourses
            (<strong className="font-semibold text-primary">STEPS</strong>), to
            systemic vulnerability forecasts and policy imperatives (
            <strong className="font-semibold text-primary">FORECAST</strong>).
          </p>
        </div>
        {/* <!-- Interactive Quick Jump Navigation Bar --> */}
        <div className="bg-surface-container-lowest rounded-xl p-3 sm:p-4 shadow-sm border border-surface-container-high/60 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-wrap items-center gap-2 w-full md:w-auto">
            <Link
              className="min-h-[48px] px-4 py-2 rounded-lg bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface transition-all flex items-center justify-center sm:justify-start gap-2 font-label-md group"
              href="#reason"
            >
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary group-hover:bg-surface-container-lowest group-hover:text-primary flex items-center justify-center font-label-sm shrink-0">
                01
              </span>
              <span>Reason &amp; Catalysts</span>
            </Link>
            <Link
              className="min-h-[48px] px-4 py-2 rounded-lg bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface transition-all flex items-center justify-center sm:justify-start gap-2 font-label-md group"
              href="#steps"
            >
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary group-hover:bg-surface-container-lowest group-hover:text-primary flex items-center justify-center font-label-sm shrink-0">
                02
              </span>
              <span>Steps &amp; Interventions</span>
            </Link>
            <Link
              className="min-h-[48px] px-4 py-2 rounded-lg bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface transition-all flex items-center justify-center sm:justify-start gap-2 font-label-md group"
              href="#forecast"
            >
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary group-hover:bg-surface-container-lowest group-hover:text-primary flex items-center justify-center font-label-sm shrink-0">
                03
              </span>
              <span>Forecast &amp; Policy</span>
            </Link>
          </div>
          <Link
            className="min-h-[48px] px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary hover:text-on-primary text-primary transition-all flex items-center justify-center gap-2 font-label-md font-semibold border border-primary/20 shrink-0"
            href="#evidence-gallery"
          >
            <span className="material-symbols-outlined text-[20px]">
              photo_library
            </span>
            <span>Photographic Archive</span>
          </Link>
        </div>
      </div>
    </section>
  );
  return xml;
};

export default Hero;
