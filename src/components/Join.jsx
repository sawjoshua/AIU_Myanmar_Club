import { translate as t } from "../translations.js";

function Join({ language }) {
  return (
    <main id="join" className="relative bg-[#26352c] px-4 py-[68px] sm:px-6 sm:py-[92px]">
      <div className="mx-auto grid max-w-[1160px] items-center gap-10 md:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#f2b91b]">{t(language, "joinEyebrow")}</p>
          <h1 className="mt-3 max-w-[620px] font-serif text-[clamp(31px,4vw,48px)] font-medium leading-[1.15] text-white">
            {t(language, "joinTitle")}
          </h1>
          <p className="mt-5 max-w-[570px] text-sm leading-7 text-white/75 sm:text-base">
            {t(language, "joinIntro")}
          </p>
        </div>
        <div className="border border-white/15 bg-white/5 p-7 text-white sm:p-9">
          <h2 className="font-serif text-2xl font-semibold">{t(language, "becomeMember")}</h2>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            <li>• {t(language, "joinPoint1")}</li>
            <li>• {t(language, "joinPoint2")}</li>
            <li>• {t(language, "joinPoint3")}</li>
            <li>• {t(language, "joinPoint4")}</li>
          </ul>
          <a href="#activities" className="mt-7 inline-block rounded bg-[#e9273f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c91d34]">
            {t(language, "exploreActivities")}
          </a>
        </div>
      </div>
    </main>
  );
}

export default Join;
