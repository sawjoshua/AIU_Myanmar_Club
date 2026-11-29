import { translate as t } from "../translations.js";
import MyanmarStripe from "./MyanmarStripe.jsx";

function SiteFooter({ language }) {
  const quickLinks = [
    { name: t(language, "home"), href: "#home" },
    { name: t(language, "aboutNav"), href: "#about" },
    { name: t(language, "cultureNav"), href: "#culture" },
    { name: t(language, "activitiesNav"), href: "#activities" },
  ];

  return (
    <footer className="bg-white text-[#26352C]">
      <MyanmarStripe />

      <div className="mx-auto max-w-[1160px] px-5 pb-4 pt-12 sm:px-8 lg:pt-16">
        <div className="mb-10 max-w-[600px]">
          <div className="mb-4 flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#E9273F]" />
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F2C21A]" />
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#32A852]" />
            <span className="ml-1 text-[11px] font-semibold uppercase tracking-[2px] text-[#777777]">
              MYANMAR CLUB · AIU
            </span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-[#26352C] sm:text-4xl">
            {t(language, "clubName")}
          </h2>
          <p className="mt-4 max-w-[520px] text-sm leading-7 text-[#666666]">
            {t(language, "footerIntro")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-9 border-t border-[#E9E5DC] pt-9 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-5 font-serif text-lg font-semibold text-[#E9273F]">{t(language, "explore")}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-[#666666] transition-colors hover:text-[#E9273F]">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-5 font-serif text-lg font-semibold text-[#328A4A]">{t(language, "communityHeading")}</h3>
            <ul className="space-y-3">
              <li><a href="#join" className="text-sm text-[#666666] hover:text-[#328A4A]">{t(language, "joinClub")}</a></li>
              <li><a href="#activities" className="text-sm text-[#666666] hover:text-[#328A4A]">{t(language, "culturalEvents")}</a></li>
              <li><a href="#join" className="text-sm text-[#666666] hover:text-[#328A4A]">{t(language, "contactUs")}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-5 font-serif text-lg font-semibold text-[#A77B20]">{t(language, "purpose")}</h3>
            <p className="text-sm leading-7 text-[#666666]">
              {t(language, "purposeText")}
            </p>
          </div>
          <div>
            <h3 className="mb-5 font-serif text-lg font-semibold text-[#E9273F]">{t(language, "getInvolvedHeading")}</h3>
            <p className="mb-5 text-sm leading-7 text-[#666666]">
              {t(language, "getInvolvedText")}
            </p>
            <a href="#activities" className="inline-block rounded bg-[#E9273F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C91D34]">
              {t(language, "exploreActivities")}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E9E5DC]">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-2 px-5 py-4 text-center sm:flex-row sm:px-8 sm:text-left">
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <p className="text-xs text-[#777777]">© {new Date().getFullYear()} {t(language, "clubName")}. {t(language, "copyright")}</p>
            <p className="text-xs text-[#777777]">{t(language, "footerMotto")}</p>
          </div>
          <a href="#home" className="text-sm font-semibold text-[#328A4A] hover:text-[#E9273F]">{t(language, "backToTop")}</a>
        </div>
      </div>
      <div aria-hidden="true" className="flex h-[7px] w-full">
        <div className="flex-1 bg-[#F2C21A]" /><div className="flex-1 bg-[#32A852]" /><div className="flex-1 bg-[#E9273F]" />
      </div>
    </footer>
  );
}

export default SiteFooter;
