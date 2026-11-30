import Link from "next/link";

const UpcomingAgenda: React.FC = () => {
  const xml: React.ReactNode = (
    <section className="w-full py-10 sm:py-16 bg-surface-container-low border-t border-surface-container">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm border border-surface-container-high/60 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary animate-pulse"></span>
              <span className="font-label-md text-primary font-semibold uppercase tracking-wider text-xs sm:text-sm">
                Programmatic Continuum
              </span>
            </div>
            <span className="font-label-sm text-on-surface-variant text-xs">
              Sections 04 through 08 in Archival Curation
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-headline-md text-xl sm:text-2xl text-on-surface font-serif">
              Upcoming Modules in This Dossier
            </h3>
            <p className="font-body-md text-on-surface-variant max-w-3xl leading-relaxed text-sm sm:text-base">
              Awaiting field reports and photography for Sections 4–8. Once
              processed, these modules will seamlessly integrate into this
              master framework:
            </p>
          </div>
          {/* <!-- Responsive Upcoming Badges Strip --> */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
            <div className="p-3.5 rounded-lg bg-surface-container-low flex flex-col gap-1 border border-surface-container">
              <span className="font-label-sm text-primary font-bold">04</span>
              <span className="font-label-md text-on-surface font-semibold text-xs sm:text-sm">
                ADVOCACY
              </span>
              <span className="font-body-sm text-on-surface-variant text-xs">
                Legislative Bills &amp; Child Rights
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-surface-container-low flex flex-col gap-1 border border-surface-container">
              <span className="font-label-sm text-primary font-bold">05</span>
              <span className="font-label-md text-on-surface font-semibold text-xs sm:text-sm">
                COLLABORATION
              </span>
              <span className="font-body-sm text-on-surface-variant text-xs">
                Traditional &amp; Mosque Councils
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-surface-container-low flex flex-col gap-1 border border-surface-container">
              <span className="font-label-sm text-primary font-bold">06</span>
              <span className="font-label-md text-on-surface font-semibold text-xs sm:text-sm">
                PARTNERSHIP
              </span>
              <span className="font-body-sm text-on-surface-variant text-xs">
                Agencies &amp; Research Bodies
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-surface-container-low flex flex-col gap-1 border border-surface-container">
              <span className="font-label-sm text-primary font-bold">07</span>
              <span className="font-label-md text-on-surface font-semibold text-xs sm:text-sm">
                ENGAGEMENTS
              </span>
              <span className="font-body-sm text-on-surface-variant text-xs">
                Field Caravans &amp; Clinics
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-surface-container-low flex flex-col gap-1 border border-surface-container">
              <span className="font-label-sm text-primary font-bold">08</span>
              <span className="font-label-md text-on-surface font-semibold text-xs sm:text-sm">
                BIO
              </span>
              <span className="font-body-sm text-on-surface-variant text-xs">
                Founder Journey &amp; Trustees
              </span>
            </div>
          </div>
          <div className="p-4 sm:p-5 rounded-lg bg-surface-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-on-surface-variant font-body-sm text-xs sm:text-sm">
              <span className="material-symbols-outlined text-secondary text-[22px] shrink-0">
                mark_email_unread
              </span>
              <span>
                Are you a researcher or field observer holding relevant archived
                field documents?
              </span>
            </div>
            <Link
              className="min-h-[44px] px-4 py-2 rounded-lg bg-secondary text-on-secondary font-label-md text-xs sm:text-sm hover:bg-secondary/90 transition-colors flex items-center justify-center shrink-0 w-full sm:w-auto"
              data-path="contact-support"
              href="#contact"
            >
              Submit Materials
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
  return xml;
};

export default UpcomingAgenda;
