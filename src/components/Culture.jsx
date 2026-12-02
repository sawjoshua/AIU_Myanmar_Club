import { translate as t } from "../translations.js";
import ImageWithState from "./ImageWithState.jsx";

// Renders the culture/tradition cards; text is translated here and each photo delegates loading/error UI to ImageWithState.jsx.
function Culture({ language }) {
  const traditions = [
    { title: t(language, "fellowship"), text: t(language, "fellowshipText"), image: "/assets/images/combined-vesper/photo_2026-11-13_22-57-02.jpg" },
    { title: t(language, "celebrations"), text: t(language, "celebrationsText"), image: "/assets/images/christmas-thanksgiving/Pasted 2026-11-21 at 10.18.57 PM.png" },
    { title: t(language, "cultureFestival"), text: t(language, "cultureFestivalText"), image: "/assets/images/culture-festival/bg1.png" },
  ];

  return (
    <main id="culture" className="relative bg-white px-4 py-[68px] sm:px-6 sm:py-[92px]">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-10 max-w-[650px]">
          <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#32a852]">{t(language, "cultureEyebrow")}</p>
          <h1 className="mt-3 font-serif text-[clamp(31px,4vw,45px)] font-medium leading-[1.17]">{t(language, "cultureTitle")}</h1>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#6e7378]">
            {t(language, "cultureIntro")}
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {traditions.map((tradition) => (
            <article key={tradition.title} className="overflow-hidden border border-[#eee8df] bg-[#fffaf2]">
              <ImageWithState
                language={language}
                src={tradition.image}
                alt={tradition.title}
                className="h-[220px] w-full"
                imageClassName="size-full object-cover"
              />
              <div className="p-6">
                <h2 className="font-serif text-xl font-semibold">{tradition.title}</h2>
                <p className="mt-2 text-sm leading-7 text-[#6e7378]">{tradition.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Culture;
