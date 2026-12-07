const StepsPreview: React.FC = () => {
  const xml: React.ReactNode = (
    <>
      <section
        className="w-full py-10 sm:py-16 lg:py-space-xl bg-surface-container-low border-y border-surface-container"
        id="steps"
      >
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10 lg:gap-space-xl">
          {/* <!-- Section Title & Meta --> */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="font-label-lg text-primary tracking-widest uppercase font-semibold text-xs sm:text-label-lg">
                Chapter 02
              </span>
              <span className="text-outline">•</span>
              <span className="font-label-sm text-on-surface-variant uppercase tracking-wider text-xs">
                Methodology &amp; Demystification
              </span>
            </div>
            <h2 className="font-headline-lg text-2xl sm:text-3xl lg:text-headline-lg text-on-surface font-serif">
              02. STEPS
            </h2>
            <p className="font-headline-sm text-base sm:text-xl text-on-surface-variant font-serif">
              TALKING ABOUT THE PROBLEM ISN’T ENOUGH. WHAT HAVE WE DONE ABOUT
              IT?
            </p>
            <p className="font-headline-sm text-base sm:text-xl text-on-surface-variant font-serif italic">
              Awareness is important. But awareness without action changes very
              little.
            </p>
          </div>
          {/* <!-- 4 Core Interventions Cards Grid --> */}
          <div className="space-y-2">
            <p className="font-headline-sm text-base sm:text-xl text-on-surface-variant font-serif">
              Through their different platforms, the initiators of IMG
              Foundation have taken practical steps towards addressing issues
              affecting
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* <!-- Intervention 1 --> */}
              <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-surface-container-high/60 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary text-on-primary flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-[24px]">
                      child_care
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-lg text-on-surface font-serif font-semibold">
                    Vulnerable Children Protection &amp; Victims Of Crisis
                  </h3>
                  <p className="font-body-sm text-on-surface-variant leading-relaxed">
                    Immediate life-sustenance, emergency dry rations, physical
                    safety verification, and formal re-integration into
                    mainstream foundational education.
                  </p>
                </div>
                <div className="pt-2 bg-surface-container-low p-2.5 rounded font-label-sm text-on-surface font-medium flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[18px]!">
                    verified
                  </span>
                  <span>Over 4,200 kids screened</span>
                </div>
              </div>
              {/* <!-- Intervention 2 --> */}
              <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-surface-container-high/60 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-lg bg-secondary text-on-secondary flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-[24px]">
                      precision_manufacturing
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-lg text-on-surface font-serif font-semibold">
                    Indigent & Displaced Women
                  </h3>
                  <p className="font-body-sm text-on-surface-variant leading-relaxed">
                    Hands-on vocational sewing and micro-enterprise kits to
                    ensure displaced mothers can self-fund child upbringing
                    without child labor.
                  </p>
                </div>
                <div className="pt-2 bg-surface-container-low p-2.5 rounded font-label-sm text-on-surface font-medium flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-[18px]!">
                    workspace_premium
                  </span>
                  <span>Vocational sewing cohorts</span>
                </div>
              </div>
              {/* <!-- Intervention 3 --> */}
              <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-surface-container-high/60 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-[24px]">
                      school
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-lg text-on-surface font-serif font-semibold">
                    Literacy Classes in IDP Camps
                  </h3>
                  <p className="font-body-sm text-on-surface-variant leading-relaxed">
                    Targeted camp-based foundational reading, basic numeracy,
                    trauma counseling, and preparation for official primary
                    certification.
                  </p>
                </div>
                <div className="pt-2 bg-surface-container-low p-2.5 rounded font-label-sm text-on-surface font-medium flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[18px]!">
                    menu_book
                  </span>
                  <span>Camp classrooms sustained</span>
                </div>
              </div>
              {/* <!-- Intervention 4 --> */}
              <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-surface-container-high/60 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-lg bg-tertiary text-on-tertiary flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-[24px]">
                      clean_hands
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-lg text-on-surface font-serif font-semibold">
                    Menstrual Hygiene Interventions
                  </h3>
                  <p className="font-body-sm text-on-surface-variant leading-relaxed">
                    Essential dignity health kits and adolescent reproductive
                    wellness education, breaking stigmatization and school
                    dropouts among vulnerable girls.
                  </p>
                </div>
                <div className="pt-2 bg-surface-container-low p-2.5 rounded font-label-sm text-on-surface font-medium flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-[18px]!">
                    favorite
                  </span>
                  <span>Adolescent dignity kits</span>
                </div>
              </div>
            </div>

            {/* INTERVENTION 5 */}
            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-surface-container-high/60 flex flex-col justify-between gap-4 mt-3">
              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 rounded-lg bg-tertiary text-on-tertiary flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-[24px]">
                    handyman
                  </span>
                </div>
                <h3 className="font-headline-sm text-lg text-on-surface font-serif font-semibold">
                  SKILLS ACQUISITION AND EMPOWERMENT
                </h3>
                <p className="font-body-sm text-on-surface-variant leading-relaxed">
                  Practical vocational training, market-ready toolkits,
                  financial literacy mentorship, and seed capital linkage for
                  sustainable economic self-reliance
                </p>
              </div>
              <div className="pt-2 bg-surface-container-low p-2.5 rounded font-label-sm text-on-surface font-medium flex items-center gap-1.5">
                <span className="material-symbols-outlined text-secondary text-[18px]!">
                  work
                </span>
                <span>Starter Trade Toolkits</span>
              </div>
            </div>
          </div>

          <p className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm border border-surface-container-high/60  font-body-lg text-sm sm:text-base text-on-surface leading-relaxed">
            <span className="px-2.5 py-1 rounded bg-primary text-on-primary font-label-sm font-semibold uppercase inline-block mb-2 text-base">
              The ALMAJIRI PRACTICE
            </span>
            <br />
            Amidst growing concerns that the practice contributes to the
            increasing number of OUT-OF-SCHOOL CHILDREN, we recognised the need
            to go beyond assumptions, myths and misconceptions. So, rather than
            simply discuss the problem, we brought the stakeholders to the
            table.
            <br />
            <span className="block sentence-case mt-1">
              In 2019, a STAKEHOLDERS’ TOWN HALL MEETING was convened, bringing
              together major ISLAMIC RELIGIOUS LEADERS and other stakeholders to
              examine the issues surrounding the practice and discuss a WAY
              FORWARD. <span className="uppercase">B</span>ecause when an issue
              affects an entire generation, the conversation cannot be left to
              assumptions. But even with these interventions and conversations,
              one important question remains:
            </span>
            <span className="block mt-1 italic">
              Are we doing enough to address what is coming?
            </span>
          </p>

          {/* <!-- Featured Historic Discourse: The 2019 MORAC Town Hall with IMAGE_39 and IMAGE_20 --> */}
          <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm border border-surface-container-high/60 flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-primary text-on-primary font-label-sm font-semibold uppercase">
                    Historic Breakthrough
                  </span>
                  <span className="font-label-sm text-on-surface-variant">
                    Plateau State Peace Building Agency Partner
                  </span>
                </div>
                <h3 className="font-headline-lg text-2xl sm:text-3xl text-on-surface font-serif">
                  Movement for the Rights of Almajiri Child (MORAC)
                </h3>
                <p className="font-body-lg text-primary font-medium">
                  Theme: “Alternative Pathways for the Almajiri — A Collective
                  Responsibility” (2019)
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-container text-on-surface-variant font-body-sm max-w-md leading-relaxed">
                Convened a historic multi-sector coalition: leading Islamic
                clerics, traditional rulers, women leaders, youth advocates,
                Plateau Peace Building Agency, and the Nigeria Police
                Leadership.
              </div>
            </div>
            {/* <!-- Consensus Quote Banner --> */}
            <div className="p-5 sm:p-6 rounded-xl bg-surface-container-high flex items-start gap-4 border-l-4 border-secondary">
              <span className="material-symbols-outlined text-secondary text-[32px] sm:text-[40px] shrink-0">
                format_quote
              </span>
              <div className="flex flex-col gap-2">
                <p className="font-headline-sm text-base sm:text-xl text-on-surface italic font-serif leading-relaxed">
                  “Almajiri is not an Islamic decree for abandonment; it was
                  corrupted into street begging through poverty and lack of
                  oversight. Religious scholars and state actors must jointly
                  establish modern boarding and dignity frameworks.”
                </p>
                <span className="font-label-sm text-on-surface-variant font-semibold uppercase tracking-wider">
                  Consensus Statement • 2019 Jos Inter-Faith &amp; Traditional
                  Discourse
                </span>
              </div>
            </div>
            {/* <!-- Two-column MORAC spotlight images --> */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* <!-- Photo 39 --> */}
              <div className="rounded-xl overflow-hidden bg-surface-container border border-surface-container-high group cursor-pointer">
                <div className="relative h-60 sm:h-72 overflow-hidden">
                  <img
                    alt="MORAC town hall stakeholder gathering"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP0Tf24Xuj_77qnrtX5h0kc6VdXLydsm3ET98FUgqPGMfbnUsnBvkYRb6IKpdqCNt3tHI5omAsfbOskAUYFoRT_J-RmA81XcluX6aswyRTAFfaMd1dXG8ehhCZ4mQBYqq0638We8k4HJ8O1-xL-s3teH0W7tjKC60jAXfjhGJU6YOEd1s6qUKmW9a1PGCGom88i5P5BidQvUUgv_enhcIdDIqIzncXIkRqNRAwfM4Fah7DjI6M2QK3"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-4">
                    <span className="text-white font-label-md flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px]">
                        handshake
                      </span>
                      Inter-Faith &amp; Traditional Discourse Banner
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-surface-container-lowest">
                  <h4 className="font-headline-sm text-base font-serif text-on-surface">
                    Theological Alignment with Islamic Scholars
                  </h4>
                  <p className="font-body-sm text-on-surface-variant mt-1">
                    Consensus forged with religious scholars verifying the
                    Quranic decree of parental duty.
                  </p>
                </div>
              </div>
              {/* <!-- Photo 20 --> */}
              <div className="rounded-xl overflow-hidden bg-surface-container border border-surface-container-high group cursor-pointer">
                <div className="relative h-60 sm:h-72 overflow-hidden">
                  <img
                    alt="MORAC delegation at police headquarters"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnwaKaRHpEUnQSi8NITiJjRksvBetaPsJXe0vLkvlAbKnJFlFaV7eOF4QulMRYMKUKOfTFMuWzkyYDRLxUcO0_EgM7rs-Mnl7YpNyrTbRY5N21D4h2NL_D0zDA6UP1BGQA8Vq3cP3ch1RD7oKAdVEpCnqD8ykF3trKB1NcJUJpMoDezpNB75ENYt9xbtiXu8yUAXrepmSS3omqERXvQYHK9LZE6foWlNl3aGUHPSAnZ9tMIkqJh6JM"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-4">
                    <span className="text-white font-label-md flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px]">
                        local_police
                      </span>
                      Police Headquarters, Jos Engagement
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-surface-container-lowest">
                  <h4 className="font-headline-sm text-base font-serif text-on-surface">
                    Civil-Security Law Enforcement Partnership
                  </h4>
                  <p className="font-body-sm text-on-surface-variant mt-1">
                    Liaising directly with state police commissioners on child
                    trafficking and exploitation interdiction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
  return xml;
};

export default StepsPreview;
