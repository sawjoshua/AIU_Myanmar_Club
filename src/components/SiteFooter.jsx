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
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://www.facebook.com/share/1G9PPZkDtd/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Facebook link in a new tab"
                title="Facebook"
                className="grid size-10 place-items-center rounded-full transition duration-200 hover:scale-110 hover:drop-shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32A852]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7">
                  <circle cx="12" cy="12" r="12" fill="#1877F2" />
                  <path
                    fill="white"
                    d="M13.55 24v-8.73h2.93l.44-3.41h-3.37V9.68c0-.99.28-1.66 1.69-1.66H17V4.97c-.31-.04-1.37-.13-2.6-.13-2.57 0-4.33 1.57-4.33 4.45v2.57H7.16v3.41h2.91V24h3.48Z"
                  />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/aiu_myanmarclub?avpt=bDVncTZyOHB6dnds"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Instagram link in a new tab"
                title="Instagram"
                className="grid size-10 place-items-center rounded-full transition duration-200 hover:scale-110 hover:drop-shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32A852]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7">
                  <defs>
                    <linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FFC107" />
                      <stop offset="50%" stopColor="#F44336" />
                      <stop offset="100%" stopColor="#9C27B0" />
                    </linearGradient>
                  </defs>
                  <rect x="1" y="1" width="22" height="22" rx="6" fill="url(#instagram-gradient)" />
                  <rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="white" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="3.1" fill="none" stroke="white" strokeWidth="1.8" />
                  <circle cx="17.2" cy="6.9" r="1.1" fill="white" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="mb-5 font-serif text-lg font-semibold text-[#328A4A]">{t(language, "communityHeading")}</h3>
            <ul className="space-y-3">
              <li><a href="#join" className="text-sm text-[#666666] hover:text-[#328A4A]">{t(language, "joinClub")}</a></li>
              <li><a href="#activities" className="text-sm text-[#666666] hover:text-[#328A4A]">{t(language, "culturalEvents")}</a></li>
              <li><a href="#contact" className="text-sm text-[#666666] hover:text-[#328A4A]">{t(language, "contactUs")}</a></li>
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
