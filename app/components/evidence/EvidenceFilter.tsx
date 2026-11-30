import React from "react";
import { FilterCategory } from "./EvidencePageContainer";

interface EvidenceFilterProps {
  filterHandler: (filter: FilterCategory) => void;
  filter: FilterCategory;
  searchHandler: (e: React.ChangeEvent<HTMLInputElement>) => void;
  searchValue: string;
  totalEvidence: number;
  totalReasonEvidence: number;
  totalStepsEvidence: number;
  totalForecastEvidence: number;
}

const EvidenceFilter: React.FC<EvidenceFilterProps> = ({
  filterHandler,
  filter,
  searchHandler,
  searchValue,
  totalEvidence,
  totalReasonEvidence,
  totalStepsEvidence,
  totalForecastEvidence,
}) => {
  const xml: React.ReactNode = (
    <section className="sticky top-14.5 lg:top-20 z-40 bg-surface/95 backdrop-blur-md py-4  shadow-sm">
      <div className="w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 mx-auto flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* <!-- Category Tabs --> */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none"
          id="filter-tab-bar"
          role="tablist"
        >
          <button
            className={`gallery-nav-btn active-filter px-4 py-2 rounded-lg font-label-md text-label-md whitespace-nowrap transition-all flex items-center gap-2 ${filter === "all" ? "bg-primary text-on-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"}  min-h-[44px]`}
            data-filter="all"
            type="button"
            onClick={() => filterHandler("all")}
          >
            <span>All Photographs</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs ${filter === "all" ? "bg-white/20 text-on-primary" : "bg-surface-container text-on-surface-variant"}`}
            >
              {totalEvidence}
            </span>
          </button>
          <button
            className={`gallery-nav-btn px-4 py-2 rounded-lg font-label-md text-label-md whitespace-nowrap transition-all flex items-center gap-2 ${filter === "reason" ? "bg-primary text-on-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"} min-h-[44px]`}
            data-filter="reason"
            type="button"
            onClick={() => filterHandler("reason")}
          >
            <span>01. REASON</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs ${filter === "reason" ? "bg-white/20 text-on-primary" : "bg-surface-container text-on-surface-variant"}`}
            >
              {totalReasonEvidence}
            </span>
          </button>
          <button
            className={`gallery-nav-btn px-4 py-2 rounded-lg font-label-md text-label-md whitespace-nowrap transition-all flex items-center gap-2 ${filter === "steps" ? "bg-primary text-on-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"} min-h-[44px]`}
            data-filter="steps"
            type="button"
            onClick={() => filterHandler("steps")}
          >
            <span>02. STEPS</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs ${filter === "steps" ? "bg-white/20 text-on-primary" : "bg-surface-container text-on-surface-variant"}`}
            >
              {totalStepsEvidence}
            </span>
          </button>
          <button
            className={`gallery-nav-btn px-4 py-2 rounded-lg font-label-md text-label-md whitespace-nowrap transition-all flex items-center gap-2 ${filter === "forecast" ? "bg-primary text-on-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"} min-h-[44px]`}
            data-filter="forecast"
            type="button"
            onClick={() => filterHandler("forecast")}
          >
            <span>03. FORECAST</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs ${filter === "forecast" ? "bg-white/20 text-on-primary" : "bg-surface-container text-on-surface-variant"}`}
            >
              {totalForecastEvidence}
            </span>
          </button>
        </div>
        {/* <!-- Realtime Search Input --> */}
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-72">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
              search
            </span>
            <input
              className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-lg bg-surface-container-lowest text-on-surface placeholder:text-outline font-body-sm text-body-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all border-none"
              value={searchValue}
              onChange={searchHandler}
              id="archive-search-input"
              placeholder="Search caption, agency, leader..."
              type="text"
            />
            <button
              className="hidden absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary"
              id="clear-search-btn"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">
                close
              </span>
            </button>
          </div>
        </div>
      </div>
      {/* <!-- Active Filter Status Indicator Bar --> */}
      <div className="w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 mx-auto mt-3 pt-2 flex items-center justify-between text-on-surface-variant text-label-sm font-label-sm">
        <div className="flex items-center gap-2" id="results-count-wrapper">
          <span className="w-2 h-2 rounded-full bg-secondary inline-block"></span>
          <span
            className="font-semibold text-on-surface"
            id="gallery-counter-text"
          >
            Showing 50 Photographs
          </span>
        </div>
        <div className="text-xs text-on-surface-variant hidden sm:block">
          Click any card to launch high-resolution field inspect view
        </div>
      </div>
    </section>
  );
  return xml;
};

export default EvidenceFilter;
