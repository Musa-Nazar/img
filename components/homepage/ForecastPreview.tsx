import Image from "next/image";

const ForecastPreview: React.FC = () => {
  const xml: React.ReactNode = (
    <section className="w-full py-10 sm:py-16 lg:py-space-xl" id="forecast">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10 lg:gap-space-xl">
        {/* <!-- Section Title & Meta --> */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="font-label-lg text-primary tracking-widest uppercase font-semibold text-xs sm:text-label-lg">
              Chapter 03
            </span>
            <span className="text-outline">•</span>
            <span className="font-label-sm text-on-surface-variant uppercase tracking-wider text-xs">
              Future Horizon &amp; Systemic Risks
            </span>
          </div>
          <h2 className="font-headline-lg text-2xl sm:text-3xl lg:text-headline-lg text-on-surface font-serif">
            03. FORECAST
          </h2>
          <p className="font-headline-sm text-base sm:text-xl text-on-surface-variant font-serif">
            WHAT HAPPENS IF WE CONTINUE TO LOOK AWAY?
          </p>
          <p className="font-headline-sm text-sm sm:text-xl text-on-surface-variant font-serif italic">
            The numbers are growing. And the consequences could be far more
            devastating than many realise.
          </p>
        </div>
        {/* <!-- Problem Landscape: 6 Compounding Threats Grid --> */}
        <div className="flex flex-col gap-4">
          <div>
            <h3 className="font-headline-sm text-2xl text-on-surface font-serif">
              Escallating Matrix
            </h3>
            <h3 className="font-headline-sm text-base text-on-surface font-serif italic">
              A growing population, coupled with increasing competition for
              scarce resources, continues to create conditions that can worsen
              the challenges confronting our children and society. Among the
              issues demanding urgent attention are:
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm border border-surface-container-high/60 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-error">
                <span className="material-symbols-outlined text-[22px]">
                  crisis_alert
                </span>
                <h4 className="font-label-lg font-semibold">
                  Increasing Juvenile Delinquency
                </h4>
              </div>
              <p className="font-body-sm text-on-surface-variant leading-relaxed">
                Unsupervised roaming directly converts impressionable youths
                into targets for radicalization, street gangs, and substance
                abuse syndicates.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm border border-surface-container-high/60 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-error">
                <span className="material-symbols-outlined text-[22px]">
                  transfer_within_a_station
                </span>
                <h4 className="font-label-lg font-semibold">
                  Child Trafficking &amp; Modern Slavery
                </h4>
              </div>
              <p className="font-body-sm text-on-surface-variant leading-relaxed">
                Unregistered cross-state movements allow fraudulent
                intermediaries to trade children into forced domestic
                servanthood across urban centers.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm border border-surface-container-high/60 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-error">
                <span className="material-symbols-outlined text-[22px]">
                  construction
                </span>
                <h4 className="font-label-lg font-semibold">
                  Child Labour &amp; Hazardous Work
                </h4>
              </div>
              <p className="font-body-sm text-on-surface-variant leading-relaxed">
                Minors forced into quarry work, scrap scavenging, and heavy load
                carrying under severe physiological and environmental hazard.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm border border-surface-container-high/60 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-error">
                <span className="material-symbols-outlined text-[22px]">
                  medical_services
                </span>
                <h4 className="font-label-lg font-semibold">
                  Body Part Harvesting &amp; Organ Theft
                </h4>
              </div>
              <p className="font-body-sm text-on-surface-variant leading-relaxed">
                Informal child street sleepers fall victim to predatory criminal
                networks driven by illicit commercial organ harvesting.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm border border-surface-container-high/60 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-error">
                <span className="material-symbols-outlined text-[22px]">
                  pregnant_woman
                </span>
                <h4 className="font-label-lg font-semibold">
                  Child Mothers &amp; Adolescent Crisis
                </h4>
              </div>
              <p className="font-body-sm text-on-surface-variant leading-relaxed">
                Vulnerable young girls subjected to early coercion without
                maternal healthcare, multiplying generational infant mortality.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm border border-surface-container-high/60 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-error">
                <span className="material-symbols-outlined text-[22px]">
                  disabled_by_default
                </span>
                <h4 className="font-label-lg font-semibold">
                  Continued Abdication of Parental Duty
                </h4>
              </div>
              <p className="font-body-sm text-on-surface-variant leading-relaxed">
                Widespread impunity for guardians who abandon their offspring,
                relying on institutional benevolence without legal
                accountability.
              </p>
            </div>
          </div>
        </div>

        <p className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm border border-surface-container-high/60  font-body-lg text-sm sm:text-base text-on-surface leading-relaxed">
          <span className="px-2.5 py-1 rounded bg-primary text-on-primary font-label-sm font-semibold uppercase inline-block mb-2 text-base">
            IMG Forecast
          </span>
          <br />
          <span className="block sentence-case">
            These are not isolated concerns that can be wished away. They demand
            deliberate attention, collective responsibility and sustainable
            interventions. <span className="uppercase">T</span>here is an URGENT
            NEED to pursue IMPLEMENTABLE LEGISLATIVE AND GOVERNMENT POLICIES
            that address the root causes of these challenges.
          </span>
          <span className="block sentence-case">
            At the same time, the GENERAL PUBLIC must be enlightened to expose
            and correct the ignorance surrounding our RELIGIOUS AND
            CONSTITUTIONAL OBLIGATIONS. <span className="uppercase">B</span>
            ecause the responsibility of protecting children cannot rest on
            government alone. Parents, religious institutions, community
            leaders, stakeholders and the general public all have a role to
            play.
          </span>
          <span className="block sentence-case">
            The question is no longer whether these challenges exist. The
            question is whether we are prepared to confront them before another
            generation pays the price.
          </span>
        </p>

        {/* <!-- Section 3 Highlight Feature using IMAGE_5 and IMAGE_18 --> */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* <!-- IMAGE_5 --> */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-surface-container-high/60 group">
            <div className="relative w-full h-64 sm:h-80 overflow-hidden bg-surface-container cursor-pointer">
              <Image
                width={0}
                height={0}
                sizes="100vw"
                alt="Emergency grain sacks delivery during lockdown"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhMvHgYpHjOxBHiZiU3YSoLHlbPbakWdcVSanv56o9JLjA2gLOqli8T4uQXf1rJf6RXlpvFHWFxvce2cwPzZBeMyD-4_t1C80GBpPFTEa13KT3OARLa_SHz2at2CKDFFhQxhmsHpKMno7ZAZkDg-qQngh8dsX5o8R6CJFxjz-93N2tBFiC8tvegwoi6bktA0CjEPXUiMT6uKkWZ_CWM1Gg1YgT0_zj3J4HUoriSUiv-unWJUbp2ppI"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/60 to-transparent p-4 sm:p-5">
                <span className="inline-block px-2.5 py-0.5 rounded bg-primary text-on-primary font-label-sm uppercase mb-1">
                  Lifeline Deliveries
                </span>
                <p className="font-headline-sm text-base sm:text-lg text-inverse-on-surface font-medium">
                  Critical Food Security Intervention in Hardship Zones
                </p>
              </div>
            </div>
            <div className="p-4 bg-surface-container-low flex items-center justify-between text-on-surface-variant font-label-sm">
              <span>Direct Sustenance Mobilization</span>
              <span className="text-primary font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">
                  zoom_in
                </span>
                Click to inspect
              </span>
            </div>
          </div>
          {/* <!-- IMAGE_18 --> */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-surface-container-high/60 group">
            <div className="relative w-full h-64 sm:h-80 overflow-hidden bg-surface-container cursor-pointer">
              <Image
                width={0}
                height={0}
                sizes="100vw"
                alt="Relief grain bag delivery to disabled elder in wheelchair"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn8vJe7yaWCj-kPDSWX5V3MxxAwGcI5pLLtlifocY7ctYNBU91QmmS7Ct2vb6szyG2C5x1_evGeJJfLmqR-0oaIE5OorwBWB6ONgcPep_rabXLF26-CCGObh__Ad8Sv_9WEAvP2fNq565SqG8MJFDLz8WW2UMK6R-Pes3PmV-03wZ6Wit3dKO42XGHEorHwFRXUnl-sKtJdIVVSbz6Jgb93W_Pk8vaa2gdmH9-In0hvi8DKQHpNvmf"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/60 to-transparent p-4 sm:p-5">
                <span className="inline-block px-2.5 py-0.5 rounded bg-secondary text-on-secondary font-label-sm uppercase mb-1">
                  Inclusive Relief
                </span>
                <p className="font-headline-sm text-base sm:text-lg text-inverse-on-surface font-medium">
                  Equitable Support for Mobility-Challenged Households
                </p>
              </div>
            </div>
            <div className="p-4 bg-surface-container-low flex items-center justify-between text-on-surface-variant font-label-sm">
              <span>Inclusive Community Safety Net</span>
              <span className="text-primary font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">
                  zoom_in
                </span>
                Click to inspect
              </span>
            </div>
          </div>
        </div>
        {/* <!-- 3-Pillar Solution Architecture --> */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-xl shadow-sm border border-surface-container-high/60 flex flex-col gap-6">
          <div className="flex flex-col">
            <span className="font-label-sm text-primary uppercase font-bold tracking-wider">
              Strategic Roadmaps
            </span>
            <h3 className="font-headline-md text-xl sm:text-2xl text-on-surface font-serif">
              3-Pillar Policy &amp; Remediation Architecture
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-lg bg-surface-container-low flex flex-col gap-2.5 border-t-2 border-primary">
              <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-md font-bold">
                1
              </div>
              <h4 className="font-label-lg text-on-surface font-semibold">
                Legislative &amp; Policy Reform
              </h4>
              <p className="font-body-sm text-on-surface-variant leading-relaxed">
                Enforcing Child Rights Acts, mandatory parental registration,
                strict criminal sanctions for parental abandonment, and
                institutionalizing state funding for community-based basic
                schools.
              </p>
            </div>
            <div className="p-5 rounded-lg bg-surface-container-low flex flex-col gap-2.5 border-t-2 border-secondary">
              <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-md font-bold">
                2
              </div>
              <h4 className="font-label-lg text-on-surface font-semibold">
                Public Enlightenment &amp; Demystification
              </h4>
              <p className="font-body-sm text-on-surface-variant leading-relaxed">
                Dismantling centuries of cultural inertia through radio
                broadcasts, traditional council engagement, and clerical
                theological sessions verifying that Islam mandates parental
                responsibility.
              </p>
            </div>
            <div className="p-5 rounded-lg bg-surface-container-low flex flex-col gap-2.5 border-t-2 border-tertiary">
              <div className="w-8 h-8 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center font-label-md font-bold">
                3
              </div>
              <h4 className="font-label-lg text-on-surface font-semibold">
                Emergency Sustenance &amp; Crisis Relief
              </h4>
              <p className="font-body-sm text-on-surface-variant leading-relaxed">
                Direct lifeline sustenance rations, dry grains, and shelter
                protection during national economic emergencies, infectious
                disease lockdowns, and acute food insecurity shocks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
  return xml;
};

export default ForecastPreview;
