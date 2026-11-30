import Image from "next/image";
import Link from "next/link";

const EvidencePreview: React.FC = () => {
  const xml: React.ReactNode = (
    <section
      className="w-full py-12 sm:py-16 lg:py- space-xl bg-surface-container"
      id="evidence-gallery"
    >
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* <!-- Gallery Section Header --> */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[24px]">
                collections
              </span>
              <span className="font-label-lg text-primary uppercase font-bold tracking-wider">
                Field Documentary Archive
              </span>
            </div>
            <h2 className="font-headline-lg text-2xl sm:text-3xl lg:text-headline-lg text-on-surface font-serif">
              Photographic Evidence Gallery
            </h2>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Authentic, on-the-ground archival photography documenting
              community consultations, vocational training cohorts, humanitarian
              distributions, and civil-security policy roundtables.
            </p>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant font-label-sm bg-surface-container-lowest px-3 py-2 rounded-lg border border-surface-container-high/60 shrink-0 self-start md:self-auto">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
            <span id="gallery-count">Showing Archival Records</span>
          </div>
        </div>

        {/* <!-- Responsive Photographic Grid --> */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          id="gallery-grid"
        >
          {/* <!-- Item 1: Reason - Sewing Vocational Deployment (IMAGE_41) --> */}
          <div
            className="gallery-item group bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-surface-container-high/60 flex flex-col"
            data-category="reason"
          >
            <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-surface-container cursor-pointer">
              <Image
                fill
                alt="Vocational sewing training cohort"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxhp5p2YWHiNRRO6HS7kjUTJfN1SqAW6OpUYw-8RgICYodlfyBfRsIvs6q_56bS0h7Etly4O1Lt5H2D9hEPL9ULiSR1Vu0ZiZ8f6MGkzp0rJdMQXF7BZhQ6VwJTCnz852IXPjxSZ5lz9xdwMSF-orCmUodel2m2K3KYxqmI6-D4O_tR3LJMUnrm2GkYp5mOWVJazhBFINjo5dUm_15TnvSepHvzjfFlxmJ6Ra89DVp9hitRDd7onSx"
              />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full bg-primary text-on-primary font-label-sm uppercase font-semibold">
                  01. Reason
                </span>
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="p-2.5 rounded-full bg-white/90 text-primary shadow">
                  <span className="material-symbols-outlined text-[24px]">
                    visibility
                  </span>
                </span>
              </div>
            </div>
            <div className="p-4 flex flex-col gap-1.5 flex-1 justify-between">
              <div>
                <h4 className="font-headline-sm text-base text-on-surface font-semibold font-serif">
                  Vocational Sewing Empowerment
                </h4>
                <p className="font-body-sm text-on-surface-variant mt-1">
                  Multi-cohort skills acquisition center training indigent
                  displaced women.
                </p>
              </div>
              <div className="pt-3 border-t border-surface-container flex items-center justify-between text-xs text-on-surface-variant">
                <span>IDP Center, North-Central</span>
                <span className="text-primary font-medium">
                  High Resolution
                </span>
              </div>
            </div>
          </div>
          {/* <!-- Item 4: Steps - 2019 MORAC Town Hall Delegation (IMAGE_39) --> */}
          <div
            className="gallery-item group bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-surface-container-high/60 flex flex-col"
            data-category="steps"
          >
            <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-surface-container cursor-pointer">
              <Image
                fill
                alt="MORAC town hall delegates"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 top-10"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP0Tf24Xuj_77qnrtX5h0kc6VdXLydsm3ET98FUgqPGMfbnUsnBvkYRb6IKpdqCNt3tHI5omAsfbOskAUYFoRT_J-RmA81XcluX6aswyRTAFfaMd1dXG8ehhCZ4mQBYqq0638We8k4HJ8O1-xL-s3teH0W7tjKC60jAXfjhGJU6YOEd1s6qUKmW9a1PGCGom88i5P5BidQvUUgv_enhcIdDIqIzncXIkRqNRAwfM4Fah7DjI6M2QK3"
              />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full bg-secondary text-on-secondary font-label-sm uppercase font-semibold">
                  02. Steps
                </span>
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="p-2.5 rounded-full bg-white/90 text-primary shadow">
                  <span className="material-symbols-outlined text-[24px]">
                    visibility
                  </span>
                </span>
              </div>
            </div>
            <div className="p-4 flex flex-col gap-1.5 flex-1 justify-between">
              <div>
                <h4 className="font-headline-sm text-base text-on-surface font-semibold font-serif">
                  2019 MORAC Town Hall Forum
                </h4>
                <p className="font-body-sm text-on-surface-variant mt-1">
                  Breakthrough inter-faith dialogue aligning Islamic scholars
                  and public actors.
                </p>
              </div>
              <div className="pt-3 border-t border-surface-container flex items-center justify-between text-xs text-on-surface-variant">
                <span>Jos Town Hall</span>
                <span className="text-secondary font-semibold">
                  Historic Summit
                </span>
              </div>
            </div>
          </div>

          {/* <!-- Item 8: Forecast - Emergency Lockdown Relief (IMAGE_5) --> */}
          <div
            className="gallery-item group bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-surface-container-high/60 flex flex-col"
            data-category="forecast"
          >
            <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-surface-container cursor-pointer">
              <Image
                fill
                alt="Emergency grain delivery"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhMvHgYpHjOxBHiZiU3YSoLHlbPbakWdcVSanv56o9JLjA2gLOqli8T4uQXf1rJf6RXlpvFHWFxvce2cwPzZBeMyD-4_t1C80GBpPFTEa13KT3OARLa_SHz2at2CKDFFhQxhmsHpKMno7ZAZkDg-qQngh8dsX5o8R6CJFxjz-93N2tBFiC8tvegwoi6bktA0CjEPXUiMT6uKkWZ_CWM1Gg1YgT0_zj3J4HUoriSUiv-unWJUbp2ppI"
              />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full bg-tertiary-container text-on-tertiary font-label-sm uppercase font-semibold">
                  03. Forecast
                </span>
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="p-2.5 rounded-full bg-white/90 text-primary shadow">
                  <span className="material-symbols-outlined text-[24px]">
                    visibility
                  </span>
                </span>
              </div>
            </div>
            <div className="p-4 flex flex-col gap-1.5 flex-1 justify-between">
              <div>
                <h4 className="font-headline-sm text-base text-on-surface font-semibold font-serif">
                  Emergency Food Security Relief
                </h4>
                <p className="font-body-sm text-on-surface-variant mt-1">
                  Direct grains supply to vulnerable families unable to seek
                  daily subsistence during lockouts.
                </p>
              </div>
              <div className="pt-3 border-t border-surface-container flex items-center justify-between text-xs text-on-surface-variant">
                <span>Crisis Response</span>
                <span className="text-tertiary font-bold">Relief Supply</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <Link
            href="/evidence"
            className="border border-black/10 px-4 sm:px-5 py-2 rounded-lg  font-label-md text-base! sm:text-label-md transition-all shadow-[0px_1px_2px_rgba(0,0,0,0.05)] hover:tracking-[0.5px]"
          >
            View More
          </Link>
        </div>
      </div>
    </section>
  );
  return xml;
};

export default EvidencePreview;
