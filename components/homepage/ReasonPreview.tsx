import Image from "next/image";

const ReasonPreview: React.FC = () => {
  const xml: React.ReactNode = (
    <section className="w-full py-10 sm:py-16 lg:py-space-xl" id="reason">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10 lg:gap-space-xl">
        {/* <!-- Section Title & Meta --> */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="font-label-lg text-primary tracking-widest uppercase font-semibold text-xs sm:text-label-lg">
              Chapter 01
            </span>
            <span className="text-outline">•</span>
            <span className="font-label-sm text-on-surface-variant uppercase tracking-wider text-xs">
              Root Cause Analysis
            </span>
          </div>
          <h2 className="font-headline-lg text-2xl sm:text-3xl lg:text-headline-lg text-on-surface font-serif">
            01. REASON
          </h2>
          <p className="font-headline-sm text-base sm:text-xl text-on-surface-variant font-serif">
            AREN’T WE TIRED OF SEEING CHILDREN ON THE STREETS?
          </p>
          <p className="font-headline-sm text-sm sm:text-xl text-on-surface-variant font-serif italic">
            We are. And we believe it’s time we started asking the difficult
            questions.
          </p>
        </div>
        {/* <!-- Core Narrative Card (Split Editorial) --> */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-lg items-start">
          <div className="lg:col-span-7 bg-surface-container-lowest p-6 sm:p-8 rounded-xl shadow-sm border border-surface-container-high/60 flex flex-col gap-5">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[28px]">
                history_edu
              </span>
              <span className="font-label-md text-primary uppercase font-bold tracking-wider">
                Institutional Witness
              </span>
            </div>

            <p className="font-body-lg text-base sm:text-body-lg text-on-surface leading-relaxed">
              <span className="sentence-case block">
                With over three decades of collective experience across diverse
                fields of human endeavour, the Team Lead and Board of
                Trustees&nbsp;
                <span className="uppercase">(BOT)</span> members of IMG
                Foundation have witnessed, participated in and contributed to
                developments across HUMANITARIAN ENGAGEMENTS, PEACEBUILDING,
                EDUCATION, BANKING & FINANCE polo, ENTERTAINMENT, PUBLIC
                SERVICE, ENTREPRENEURSHIP and MENTORING.
              </span>
            </p>
            <div className="p-5 rounded-lg bg-surface-container-low border-l-4 border-primary text-on-surface-variant font-body-md italic leading-relaxed sentence-case">
              “Yet, amidst these years of experience and engagement, one
              peculiar and perennial challenge has continued to demand
              attention: the increasing number of JUVENILE DELINQUENTS.”
            </div>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              <span className="block sentence-case">
                A challenge closely connected to OUT-OF-SCHOOL CHILDREN, the
                ALMAJIRI PRACTICE and the ABDICATION OF PARENTAL
                RESPONSIBILITIES.
              </span>
              <span className="block sentence-case">
                But here’s the question: What happens when the very children
                society should be protecting become a growing concern for that
                same society?
              </span>
              <span className="block sentence-case">
                We believe looking away is no longer an option
              </span>
            </p>
          </div>
          {/* <!-- 3 Insight Tiles Stack --> */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container-high/60 flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  account_balance
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-label-lg text-on-surface font-semibold">
                  Decades of Interdisciplinary Leadership
                </h3>
                <p className="font-body-sm text-on-surface-variant leading-relaxed">
                  Synthesizing banking discipline, governance accountability,
                  pedagogical structures, and civil-security liaison protocols.
                </p>
              </div>
            </div>
            <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container-high/60 flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-secondary text-on-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  warning
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-label-lg text-on-surface font-semibold">
                  The Core Perennial Catalyst
                </h3>
                <p className="font-body-sm text-on-surface-variant leading-relaxed">
                  Millions of out-of-school boys cast into unregulated
                  environments without social protection, leading directly to
                  institutional delinquency.
                </p>
              </div>
            </div>
            <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container-high/60 flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  family_restroom
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-label-lg text-on-surface font-semibold">
                  Parental Abdication Crisis
                </h3>
                <p className="font-body-sm text-on-surface-variant leading-relaxed">
                  Systemic normalization of delegating parental obligation to
                  impoverished Mallams who lack food, shelter, and educational
                  tools.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- Section 1 Primary Highlight Strip with Step 1 images (IMAGE_41, IMAGE_56) --> */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-surface-container-high/60 group">
            <div className="relative w-full h-64 sm:h-80 overflow-hidden bg-surface-container cursor-pointer">
              <Image
                width={0}
                height={0}
                sizes="100vw"
                alt="Vocational sewing equipment deployment"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxhp5p2YWHiNRRO6HS7kjUTJfN1SqAW6OpUYw-8RgICYodlfyBfRsIvs6q_56bS0h7Etly4O1Lt5H2D9hEPL9ULiSR1Vu0ZiZ8f6MGkzp0rJdMQXF7BZhQ6VwJTCnz852IXPjxSZ5lz9xdwMSF-orCmUodel2m2K3KYxqmI6-D4O_tR3LJMUnrm2GkYp5mOWVJazhBFINjo5dUm_15TnvSepHvzjfFlxmJ6Ra89DVp9hitRDd7onSx"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/60 to-transparent p-4 sm:p-5">
                <span className="inline-block px-2.5 py-0.5 rounded bg-primary text-on-primary font-label-sm uppercase mb-1">
                  Vocational Groundwork
                </span>
                <p className="font-headline-sm text-base sm:text-lg text-inverse-on-surface font-medium">
                  Internally Displaced Persons Vocational Skills Training
                </p>
              </div>
            </div>
            <div className="p-4 bg-surface-container-low flex items-center justify-between text-on-surface-variant font-label-sm">
              <span>Program: Direct Skills Re-entry</span>
              <span className="text-primary font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">
                  zoom_in
                </span>
                Click to inspect
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-surface-container-high/60 group">
            <div className="relative w-full h-64 sm:h-80 overflow-hidden bg-surface-container cursor-pointer">
              <Image
                width={0}
                height={0}
                sizes="100vw"
                alt="Community mobilization with mothers and children"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2pkf-spaHnJpPS_FHNrazaP-KH-qbH6_uV0kfSWp0pBUIGP-KI8iuq7_cJXtZhhZCozP7j-D4RMDO_fMgsjrKkVh7HA5Jml4UIawj0s-lltmmn5AhtJGVpLDcfNL_UTaHiIHWaH6Es34sUXD6WVkNOrhFr5eU1l_VSi6vKNp_-ply0E6UV7mIddwELo5zNURatUA5Z3qqcRASe0mbA3hAsPGow1RxFZsA1qiyktV_si98VoA2g5iv"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/60 to-transparent p-4 sm:p-5">
                <span className="inline-block px-2.5 py-0.5 rounded bg-secondary text-on-secondary font-label-sm uppercase mb-1">
                  Grassroots Solidarity
                </span>
                <p className="font-headline-sm text-base sm:text-lg text-inverse-on-surface font-medium">
                  Community Listening &amp; Maternal Dialogue Assembly
                </p>
              </div>
            </div>
            <div className="p-4 bg-surface-container-low flex items-center justify-between text-on-surface-variant font-label-sm">
              <span>Direct Community Listening Caravan</span>
              <span className="text-primary font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">
                  zoom_in
                </span>
                Click to inspect
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
  return xml;
};

export default ReasonPreview;
