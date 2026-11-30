import { CSSProperties } from "react";

const fontVariant = {
  fontVariationSettings: "'FILL' 1",
} as CSSProperties;

const EvidenceHero: React.FC = () => {
  const xml: React.ReactNode = (
    <section className="w-full bg-surface-container-low py-10 px-4 sm:px-6 lg:px-8 border-b-0 shadow-sm relative overflow-hidden">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm uppercase tracking-wider text-xs font-semibold mb-3">
            <span
              className="material-symbols-outlined text-[15px]! fill-primary"
              style={fontVariant}
            >
              verified
            </span>
            Institutional Archival Record
          </div>
          <h1 className="font-headline-lg text-headline-lg text-primary leading-tight mb-3">
            Field Photographic Archive &amp; Documented Evidence
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Complete visual repository documenting grassroots missions,
            stakeholder discourses, and field interventions categorized by their
            designated foundational pillars.
          </p>
        </div>
        {/* <!-- Quick Metrics Summary --> */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0 bg-surface-container-lowest p-3 sm:p-4 rounded-xl shadow-sm">
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-primary font-bold">
              50
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
              Field Records
            </span>
          </div>
          <div className="w-[1px] h-10 bg-surface-variant"></div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-secondary font-bold">
              3
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
              Key Pillars
            </span>
          </div>
          <div className="w-[1px] h-10 bg-surface-variant"></div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
              2019-2025
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
              Timeline
            </span>
          </div>
        </div>
      </div>
    </section>
  );
  return xml;
};

export default EvidenceHero;
