import MyanmarStripe from "./MyanmarStripe.jsx";
import { translate as t } from "../translations.js";
import ImageWithState from "./ImageWithState.jsx";

// Home-page sections use translations.js for copy and ImageWithState.jsx for content-photo loading/error UI.
function Home({ language }) {
  return (
    <main>
      <section
        id="home"
        className="relative flex min-h-[600px] items-start bg-[#292524] bg-[url('/assets/images/culture-festival/bg1.png')] bg-[length:auto_95%] bg-center bg-no-repeat sm:min-h-[650px] lg:min-h-[720px] lg:bg-[length:95%_auto]"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/20" />
        <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 py-10 sm:px-8 sm:py-12 lg:px-6 lg:py-14">
          <div className="max-w-[750px]">
            <p className="mb-4 text-sm font-bold uppercase tracking-[2px] text-[#ffdf85]">
              {t(language, "university")}
            </p>
            <h1 className="font-serif text-3xl font-medium leading-tight text-white sm:text-4xl md:text-5xl lg:text-[64px]">
              {t(language, "homeHeadline1")}
              <br />
              <span className="text-[#f2b91b]">{t(language, "homeHeadline2")}</span>
              <br />
              {t(language, "homeHeadline3")}
            </h1>
            <p className="mt-5 max-w-[580px] text-sm leading-7 text-white/90 sm:text-base sm:leading-8">
              {t(language, "homeIntro")}
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <a href="#about" className="rounded bg-[#e9273f] px-7 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#c91d34]">
                {t(language, "discoverClub")}
              </a>
              <a href="#culture" className="rounded border border-white px-7 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#292d32]">
                {t(language, "exploreCulture")}
              </a>
            </div>
          </div>
        </div>
        <MyanmarStripe className="absolute bottom-0 left-0" />
      </section>

      <section className="relative bg-[#fffaf2] px-4 py-16 sm:px-6 sm:py-20">
        <MyanmarStripe className="absolute left-0 top-0" />
        <div className="mx-auto max-w-[1160px]">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#32a852]">
                {t(language, "homeWelcomeEyebrow")}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(30px,4vw,43px)] font-medium leading-[1.17]">
                {t(language, "homeWelcomeTitle")}
              </h2>
            </div>
            <p className="max-w-[650px] text-sm leading-7 text-[#6e7378] sm:text-base">
              {t(language, "homeWelcomeText")}
            </p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            <a href="#about" className="group overflow-hidden border border-[#eee8df] bg-white transition-shadow hover:shadow-lg">
              <ImageWithState
                language={language}
                src="/assets/images/welcome-back-party/group_photo.png"
                alt={t(language, "homeImageAltAbout")}
                className="h-[190px] w-full"
                imageClassName="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="p-5">
                <p className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#32a852]">{t(language, "homeAboutEyebrow")}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#292d32]">{t(language, "homeAboutTitle")}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6e7378]">{t(language, "homeAboutText")}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-[#e9273f]">{t(language, "homeAboutLink")}</span>
              </div>
            </a>
            <a href="#culture" className="group overflow-hidden border border-[#eee8df] bg-white transition-shadow hover:shadow-lg">
              <ImageWithState
                language={language}
                src="/assets/images/culture-festival/bg1.png"
                alt={t(language, "homeImageAltCulture")}
                className="h-[190px] w-full"
                imageClassName="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="p-5">
                <p className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#a77b20]">{t(language, "homeCultureEyebrow")}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#292d32]">{t(language, "exploreCulture")}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6e7378]">{t(language, "homeCultureText")}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-[#e9273f]">{t(language, "homeCultureLink")}</span>
              </div>
            </a>
            <a href="#activities" className="group overflow-hidden border border-[#eee8df] bg-white transition-shadow hover:shadow-lg">
              <ImageWithState
                language={language}
                src="/assets/images/combined-vesper/bg.jpg"
                alt={t(language, "homeImageAltActivities")}
                className="h-[190px] w-full"
                imageClassName="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="p-5">
                <p className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#e9273f]">{t(language, "homeActivitiesEyebrow")}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#292d32]">{t(language, "homeActivitiesTitle")}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6e7378]">{t(language, "homeActivitiesText")}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-[#e9273f]">{t(language, "homeActivitiesLink")}</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="relative bg-white px-4 py-16 sm:px-6 sm:py-20">
        <MyanmarStripe className="absolute left-0 top-0" />
        <div className="mx-auto grid max-w-[1160px] overflow-hidden border border-[#eee8df] md:grid-cols-2">
          <ImageWithState
            language={language}
            src="/assets/images/Thadingyut/photo_2026-10-25_21-17-43.jpg"
            alt={t(language, "homeFeaturedAlt")}
            className="h-[280px] w-full sm:h-[360px] md:h-full"
            imageClassName="size-full object-cover"
          />
          <div className="flex flex-col justify-center bg-[#f7f3ea] p-7 sm:p-10 lg:p-14">
            <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#e9273f]">
              {t(language, "homeFeaturedEyebrow")}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(28px,3.5vw,40px)] font-medium leading-tight text-[#292d32]">
              {t(language, "homeFeaturedTitle")}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#6e7378]">
              {t(language, "homeFeaturedText")}
            </p>
            <a href="#activities" className="mt-6 inline-flex w-fit rounded bg-[#e9273f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c91d34]">
              {t(language, "homeFeaturedLink")}
            </a>
          </div>
        </div>
      </section>

      <section className="relative bg-[#26352c] px-4 py-14 text-white sm:px-6 sm:py-16">
        <MyanmarStripe className="absolute left-0 top-0" />
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#f2b91b]">{t(language, "homeJoinEyebrow")}</p>
            <h2 className="mt-2 font-serif text-3xl font-medium sm:text-4xl">{t(language, "homeJoinTitle")}</h2>
            <p className="mt-3 max-w-[600px] text-sm leading-7 text-white/75">
              {t(language, "homeJoinText")}
            </p>
          </div>
          <a href="#join" className="shrink-0 rounded bg-[#e9273f] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c91d34]">
            {t(language, "homeJoinLink")}
          </a>
        </div>
      </section>
    </main>
  );
}

export default Home;
