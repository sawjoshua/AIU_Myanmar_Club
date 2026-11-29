import { translate as t } from "../translations.js";
import MyanmarStripe from "./MyanmarStripe.jsx";

function About({ language }) {
  const values = [
    { title: t(language, "valueHeritage"), description: t(language, "valueHeritageText"), color: "bg-[#e9273f]" },
    { title: t(language, "valueCommunity"), description: t(language, "valueCommunityText"), color: "bg-[#f2b91b]" },
    { title: t(language, "valueCulture"), description: t(language, "valueCultureText"), color: "bg-[#32a852]" },
    { title: t(language, "valueConnection"), description: t(language, "valueConnectionText"), color: "bg-[#d95b78]" },
  ];

  return (
    <main id="about" className="bg-white">
      <section className="bg-[#fffaf2] px-4 py-[68px] sm:px-6 sm:py-[92px]" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-[1160px] items-center gap-[30px] md:grid-cols-[1.05fr_0.95fr] md:gap-20">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#32a852]">{t(language, "aboutEyebrow")}</p>
          <h1 id="about-title" className="mb-[18px] mt-3 font-serif text-[clamp(31px,4vw,45px)] font-medium leading-[1.17]">{t(language, "aboutTitle")}</h1>
          <p className="max-w-[590px] text-[15px] leading-[1.6] text-[#6e7378]">
            {t(language, "aboutIntro")}
          </p>
          <p className="mt-4 max-w-[590px] text-[15px] leading-[1.6] text-[#6e7378]">
            {t(language, "aboutWelcome")}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:gap-[14px]">
          {values.map((value) => (
            <article key={value.title} className="min-h-[130px] border border-[#eee8df] bg-white p-[18px] shadow-[0_8px_25px_rgba(40,34,27,0.035)] sm:min-h-[145px] sm:p-6">
              <div className={`mb-[17px] size-[9px] rounded-full ${value.color}`} />
              <h2 className="mb-1.5 font-serif text-[19px] font-semibold">{value.title}</h2>
              <p className="text-xs leading-[1.6] text-[#6e7378]">{value.description}</p>
            </article>
          ))}
        </div>
      </div>
      </section>

      <MyanmarStripe />

      <section className="bg-[#f3f8f2] px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="club-overview-title">
      <div className="mx-auto max-w-[1160px]">
        <div className="max-w-[760px]">
          <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#32a852]">{t(language, "clubOverviewEyebrow")}</p>
          <h2 id="club-overview-title" className="mb-4 mt-3 font-serif text-[clamp(27px,3vw,36px)] font-medium leading-[1.2]">{t(language, "clubOverviewTitle")}</h2>
          <p className="text-[15px] leading-[1.7] text-[#6e7378]">{t(language, "clubOverviewText")}</p>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          <article className="border border-[#eee8df] bg-white p-6 shadow-[0_8px_25px_rgba(40,34,27,0.035)] sm:p-8">
            <h3 className="mb-3 font-serif text-[23px] font-semibold">{t(language, "clubAimsTitle")}</h3>
            <p className="mb-5 text-sm leading-[1.7] text-[#6e7378]">{t(language, "clubAimsIntro")}</p>
            <ul className="space-y-3">
              {["clubAim1", "clubAim2", "clubAim3"].map((key) => (
                <li key={key} className="flex gap-3 text-sm leading-[1.65] text-[#6e7378]">
                  <span className="mt-[7px] size-2 shrink-0 rounded-full bg-[#e9273f]" aria-hidden="true" />
                  <span>{t(language, key)}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="border border-[#eee8df] bg-white p-6 shadow-[0_8px_25px_rgba(40,34,27,0.035)] sm:p-8">
            <h3 className="mb-3 font-serif text-[23px] font-semibold">{t(language, "clubObjectivesTitle")}</h3>
            <p className="mb-5 text-sm leading-[1.7] text-[#6e7378]">{t(language, "clubObjectivesIntro")}</p>
            <ul className="space-y-3">
              {["clubObjective1", "clubObjective2", "clubObjective3"].map((key) => (
                <li key={key} className="flex gap-3 text-sm leading-[1.65] text-[#6e7378]">
                  <span className="mt-[7px] size-2 shrink-0 rounded-full bg-[#32a852]" aria-hidden="true" />
                  <span>{t(language, key)}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
      </section>

      <MyanmarStripe />

      <section className="bg-[#26352c] px-4 py-12 text-white sm:px-6 sm:py-16" aria-labelledby="club-leadership-title">
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-9 max-w-[760px]">
            <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#32a852]">{t(language, "leadershipEyebrow")}</p>
            <h2 id="club-leadership-title" className="mb-4 mt-3 font-serif text-[clamp(27px,3vw,36px)] font-medium leading-[1.2]">{t(language, "leadershipTitle")}</h2>
            <p className="text-[15px] leading-[1.7] text-white/75">{t(language, "leadershipIntro")}</p>
          </div>

          <article className="mb-5 border border-white/15 bg-white/5 p-6 shadow-[0_8px_25px_rgba(0,0,0,0.12)] sm:p-8">
            <h3 className="mb-5 font-serif text-[22px] font-semibold text-white">{t(language, "clubAdvisorsTitle")}</h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {["Dr. Khan Kham Khai", "Dr. Lalhmunmawii Kachchhap", "Pr. Benjamin Kip", "Pr. Dal Za Kap"].map((name) => (
                <li key={name} className="flex min-h-[74px] items-center gap-3 border border-white/10 bg-[#34463a] px-4 py-3 text-sm font-medium leading-[1.5] text-white">
                  <span className="size-2 shrink-0 rounded-full bg-[#f2b91b]" aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </article>

          <article className="mb-10 flex flex-col gap-3 border-l-4 border-[#f2b91b] bg-[#34463a] px-6 py-5 shadow-[0_8px_25px_rgba(0,0,0,0.12)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[1.6px] text-[#f2b91b]">{t(language, "clubPresidentLabel")}</p>
              <h3 className="font-serif text-[22px] font-semibold text-white">Myo Myint Myat</h3>
            </div>
            <p className="text-sm text-white/70">{t(language, "presidentMajor")}</p>
          </article>

          <div>
            <h3 className="mb-5 font-serif text-[22px] font-semibold text-white">{t(language, "clubOfficersTitle")}</h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Penny Soe", "TESOL"],
                ["Ja Seng Mai", "Elementary Education"],
                ["Seng Lung", "Elementary Education"],
                ["Khaing Yin Min", "Marketing"],
                ["Phyo Phyo Lwin", "Elementary Education"],
                ["Shun Lae Wai", "Elementary Education"],
                ["Seng Lu Mai", "Biology"],
                ["Hsu Thinzar Htut", "Accounting"],
                ["Sa Akar Bo", "Elementary Education"],
                ["Than Htike", "Elementary Education"],
                ["Myo Myint Myat", "Elementary Education"],
              ].map(([name, major], index) => (
                <li key={name} className="flex min-h-[94px] items-start gap-3 border border-white/10 bg-[#34463a] p-4 shadow-[0_5px_18px_rgba(0,0,0,0.12)]">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#f2b91b] text-xs font-bold text-[#26352c]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="pt-0.5">
                    <span className="block text-sm font-semibold text-white">{name}</span>
                    <span className="mt-1 block text-xs text-white/70">{t(language, {
                        "Elementary Education": "majorElementaryEducation",
                        TESOL: "majorTESOL",
                        Marketing: "majorMarketing",
                        Biology: "majorBiology",
                        Accounting: "majorAccounting",
                    }[major])}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
