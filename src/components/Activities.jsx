import { useEffect, useRef, useState } from "react";
import { translate as t } from "../translations.js";
import MyanmarStripe from "./MyanmarStripe.jsx";
import ImageWithState from "./ImageWithState.jsx";

// Renders one photo gallery; slide and thumbnail image states come from ImageWithState.jsx.
function PhotoCarousel({ language, title, photos }) {
  const rootRef = useRef(null);
  const progressRef = useRef(null);
  const startXRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const interval = 5000;

  const goTo = (nextIndex) => {
    setIndex((nextIndex + photos.length) % photos.length);
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || hovered || !inView || photos.length < 2) return undefined;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % photos.length), interval);
    return () => window.clearInterval(timer);
  }, [playing, hovered, inView, photos.length]);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return undefined;
    bar.style.transition = "none";
    bar.style.width = "0%";
    if (!playing || hovered || !inView || photos.length < 2) return undefined;
    let secondFrame;
    const frame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        bar.style.transition = `width ${interval}ms linear`;
        bar.style.width = "100%";
      });
    });
    return () => {
      window.cancelAnimationFrame(frame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
    };
  }, [index, playing, hovered, inView, photos.length]);

  if (photos.length === 0) {
    return (
      <section className="min-w-0 w-full max-w-[500px] justify-self-center" aria-label={title}>
        <h3 className="mb-3 font-serif text-lg font-semibold text-[#26352c] sm:text-xl">{title}</h3>
        <p role="status" className="rounded-xl border border-[#dce7dc] bg-white px-5 py-8 text-center text-sm text-[#59665d]">
          {t(language, "noPhotos")}
        </p>
      </section>
    );
  }

  return (
    <section ref={rootRef} className="min-w-0 w-full max-w-[500px] justify-self-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#32a852]" aria-roledescription="carousel" aria-label={title} tabIndex={0}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") { event.preventDefault(); goTo(index - 1); }
        if (event.key === "ArrowRight") { event.preventDefault(); goTo(index + 1); }
      }}
      onPointerDown={(event) => { startXRef.current = event.clientX; }}
      onPointerUp={(event) => {
        if (startXRef.current === null) return;
        const delta = event.clientX - startXRef.current;
        if (Math.abs(delta) > 50) goTo(index + (delta < 0 ? 1 : -1));
        startXRef.current = null;
      }}>
      <div className="mb-3 flex min-w-0 items-center justify-between gap-3">
        <h3 className="min-w-0 font-serif text-lg font-semibold text-[#26352c] sm:text-xl">{title}</h3>
        <span className="shrink-0 rounded-full border border-[#dce7dc] bg-white px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[#59665d]">{index + 1} / {photos.length}</span>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-[#e1e7e1] bg-white shadow-[0_14px_34px_rgba(38,53,44,0.12)]">
        <div ref={progressRef} className="absolute left-0 top-0 z-10 h-[3px] w-0 bg-[#32a852]" />
        <div className="overflow-hidden touch-pan-y">
          <div className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
            {photos.map((src, slideIndex) => (
              <figure key={src} className="relative flex aspect-[16/10] min-w-full shrink-0 items-end sm:aspect-[16/9]" aria-roledescription="slide" aria-label={`${slideIndex + 1} ${t(language, "ofLabel")} ${photos.length}`}>
                <ImageWithState
                  key={src}
                  language={language}
                  src={src}
                  alt={`${title} ${slideIndex + 1}`}
                  loading={slideIndex === 0 ? "eager" : "lazy"}
                  className="absolute inset-0"
                  imageClassName="size-full object-cover"
                />
                <figcaption className="relative w-full bg-gradient-to-t from-[#17221b]/85 via-[#17221b]/35 to-transparent px-3 pb-3 pt-10 text-white sm:px-6 sm:pb-4 sm:pt-12">
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#f2c21a]">{title}</p>
                  <p className="mt-1 text-sm text-white/80">{t(language, "galleryImageLabel")} {slideIndex + 1}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <button type="button" onClick={() => goTo(index - 1)} aria-label={`${t(language, "previousPhotos")} ${title}`} className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#26352c] shadow-lg transition hover:scale-105 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32a852] sm:left-4 sm:size-12">
          <span aria-hidden="true" className="text-2xl leading-none">‹</span>
        </button>
        <button type="button" onClick={() => goTo(index + 1)} aria-label={`${t(language, "nextPhotos")} ${title}`} className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#26352c] shadow-lg transition hover:scale-105 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32a852] sm:right-4 sm:size-12">
          <span aria-hidden="true" className="text-2xl leading-none">›</span>
        </button>

        <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-4">
          <div className="scrollbar-hidden flex max-w-[70%] gap-1 overflow-x-auto py-1" role="tablist" aria-label={t(language, "choosePhotoLabel")}>
            {photos.map((_, dotIndex) => (
              <button key={dotIndex} type="button" role="tab" aria-selected={dotIndex === index} tabIndex={dotIndex === index ? 0 : -1} aria-label={`${t(language, "goToPhotoLabel")} ${dotIndex + 1}`} onClick={() => goTo(dotIndex)} className={`h-2 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32a852] ${dotIndex === index ? "w-7 bg-[#32a852]" : "w-2 bg-[#d9e0d9] hover:bg-[#aebcaf]"}`} />
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-2 text-[11px] tabular-nums text-[#6e7378]">
            <span>{index + 1} / {photos.length}</span>
            <button type="button" aria-pressed={playing} onClick={() => setPlaying((current) => !current)} className="rounded-full border border-[#dce7dc] px-3 py-1 font-medium text-[#26352c] transition hover:border-[#32a852] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32a852]">{t(language, playing ? "pauseSlideshow" : "playSlideshow")}</button>
          </div>
        </div>
      </div>

      <div className="scrollbar-hidden mt-2.5 flex gap-1.5 overflow-x-auto pb-1 sm:gap-2" aria-label={t(language, "photoThumbnailsLabel")}>
        {photos.map((src, thumbIndex) => (
          <button key={src} type="button" onClick={() => goTo(thumbIndex)} aria-label={`${t(language, "showPhotoLabel")} ${thumbIndex + 1}`} aria-current={thumbIndex === index ? "true" : undefined} className={`aspect-[16/10] w-[58px] shrink-0 overflow-hidden rounded-lg border-2 bg-white p-0 opacity-65 transition hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32a852] sm:w-[68px] ${thumbIndex === index ? "border-[#32a852] opacity-100" : "border-transparent"}`}>
            <ImageWithState
              key={src}
              language={language}
              src={src}
              alt=""
              className="size-full"
              imageClassName="size-full object-cover"
            />
          </button>
        ))}
      </div>
    </section>
  );
}

// Owns the activity, gallery, and schedule data; empty-state copy comes from translations.js.
function Activities({ language }) {
  const activities = [
    { title: t(language, "welcomeParty"), category: t(language, "community"), image: "/assets/images/welcome-back-party/group_photo.png" },
    { title: t(language, "vesper"), category: t(language, "fellowship"), image: "/assets/images/combined-vesper/bg.jpg" },
    { title: t(language, "fieldTrip"), category: t(language, "adventure"), image: "/assets/images/field-trip/photo_2026-10-13_16-33-03.jpg" },
    { title: t(language, "cultureFestival"), category: t(language, "heritage"), image: "/assets/images/culture-festival/photo_2026-11-17_17-36-35.jpg" },
    { title: t(language, "thadingyut"), category: t(language, "celebration"), image: "/assets/images/Thadingyut/photo_2026-10-25_21-17-43.jpg" },
    { title: t(language, "football"), category: t(language, "sports"), image: "/assets/images/Irrawaddy_Football/photo_2026-10-21_20-12-33.jpg" },
  ];
  const semesterActivities = [
    { title: t(language, "welcomeParty"), description: t(language, "semesterWelcomeDescription"), date: t(language, "dateNotSpecified") },
    { title: t(language, "vesper"), description: t(language, "semesterVesperDescription"), date: t(language, "dateVesper") },
    { title: t(language, "combinedVesper"), description: t(language, "semesterCombinedVesperDescription"), date: t(language, "dateNotSpecified") },
    { title: t(language, "semesterFieldTripTitle"), description: t(language, "semesterFieldTripDescription"), date: t(language, "dateNotSpecified") },
    { title: t(language, "cultureFestival"), description: t(language, "semesterCultureFestivalDescription"), date: t(language, "dateNotSpecified") },
    { title: t(language, "christmasThanksgiving"), description: t(language, "semesterChristmasDescription"), date: t(language, "dateNovember") },
  ];
  const photoCategories = [
    {
      title: t(language, "welcomeParty"),
      photos: [
        "/assets/images/welcome-back-party/group_photo.png",
        "/assets/images/welcome-back-party/Pasted 2026-11-21 at 10.12.43 PM.png",
        "/assets/images/welcome-back-party/Pasted 2026-11-21 at 10.12.27 PM.png",
        "/assets/images/welcome-back-party/Pasted 2026-11-21 at 10.11.54 PM.png",
        "/assets/images/welcome-back-party/Pasted 2026-11-21 at 10.11.45 PM.png",
      ],
    },
    {
      title: t(language, "combinedVesper"),
      photos: [
        "/assets/images/combined-vesper/photo_2026-11-17_17-37-57.jpg",
        "/assets/images/combined-vesper/photo_2026-11-17_17-36-35 (4).jpg",
        "/assets/images/combined-vesper/photo_2026-11-13_22-57-02.jpg",
        "/assets/images/combined-vesper/photo_2026-10-16_21-37-42.jpg",
        "/assets/images/combined-vesper/photo_2026-10-16_21-34-26.jpg",
        "/assets/images/combined-vesper/photo_2026-10-09_22-52-17.jpg",
        "/assets/images/combined-vesper/photo_2026-09-04_23-55-42.jpg",
        "/assets/images/combined-vesper/photo_2026-09-04_23-55-24.jpg",
        "/assets/images/combined-vesper/photo_2026-09-04_23-54-55.jpg",
        "/assets/images/combined-vesper/photo_2026-08-24_19-54-03.jpg",
        "/assets/images/combined-vesper/photo_2026-08-24_18-59-37.jpg",
        "/assets/images/combined-vesper/bg.jpg",
      ],
    },
    {
      title: t(language, "fieldTrip"),
      photos: [
        "/assets/images/field-trip/photo_2026-10-13_16-33-03.jpg",
        "/assets/images/field-trip/Pasted 2026-11-21 at 10.11.03 PM.png",
      ],
    },
    {
      title: t(language, "cultureFestival"),
      photos: [
        "/assets/images/culture-festival/photo_2026-11-17_17-36-35.jpg",
        "/assets/images/culture-festival/photo_2026-11-17_17-36-35 (2).jpg",
        "/assets/images/culture-festival/Pasted 2026-11-21 at 10.09.49 PM.png",
        "/assets/images/culture-festival/Pasted 2026-11-21 at 10.09.20 PM.png",
        "/assets/images/culture-festival/Pasted 2026-11-21 at 10.09.12 PM.png",
        "/assets/images/culture-festival/bg1.png",
      ],
    },
    {
      title: t(language, "celebrationGallery"),
      photos: [
        "/assets/images/Thadingyut/photo_2026-10-25_23-39-47.jpg",
        "/assets/images/Thadingyut/photo_2026-10-25_23-39-44.jpg",
        "/assets/images/Thadingyut/photo_2026-10-25_21-44-18.jpg",
        "/assets/images/Thadingyut/photo_2026-10-25_21-17-43.jpg",
        "/assets/images/Thadingyut/Pasted 2026-11-21 at 10.10.43 PM.png",
        "/assets/images/Thadingyut/Pasted 2026-11-21 at 10.10.34 PM.png",
        "/assets/images/Thadingyut/Pasted 2026-11-21 at 10.10.10 PM.png",
        "/assets/images/christmas-thanksgiving/Pasted 2026-11-21 at 10.18.57 PM.png",
        "/assets/images/christmas-thanksgiving/Pasted 2026-11-21 at 10.18.46 PM.png",
        "/assets/images/christmas-thanksgiving/Pasted 2026-11-21 at 10.18.37 PM.png",
      ],
    },
    {
      title: t(language, "football"),
      photos: [
        "/assets/images/Irrawaddy_Football/photo_2026-10-21_20-12-33.jpg",
        "/assets/images/Irrawaddy_Football/Pasted 2026-11-21 at 10.17.51 PM.png",
        "/assets/images/Irrawaddy_Football/Pasted 2026-11-21 at 10.17.34 PM.png",
        "/assets/images/Irrawaddy_Football/Pasted 2026-11-21 at 10.17.25 PM.png",
        "/assets/images/Irrawaddy_Football/Pasted 2026-11-21 at 10.16.58 PM.png",
        "/assets/images/Irrawaddy_Football/Pasted 2026-11-21 at 10.16.47 PM.png",
      ],
    },
  ];

  return (
    <main id="activities" className="relative bg-[#f7f3ea]">
      <section className="px-4 py-[68px] sm:px-6 sm:py-[92px]" aria-labelledby="activities-title">
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[650px]">
              <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#e9273f]">{t(language, "activitiesEyebrow")}</p>
              <h1 id="activities-title" className="mt-3 font-serif text-[clamp(31px,4vw,45px)] font-medium leading-[1.17]">{t(language, "activitiesTitle")}</h1>
            </div>
            <p className="max-w-[400px] text-sm leading-7 text-[#6e7378]">
              {t(language, "activitiesIntro")}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activities.length === 0 ? (
              <p role="status" className="rounded-xl border border-[#dce7dc] bg-white px-5 py-8 text-center text-sm text-[#59665d] sm:col-span-2 lg:col-span-3">
                {t(language, "noActivities")}
              </p>
            ) : activities.map((activity) => (
              <article key={activity.title} className="group relative min-h-[260px] overflow-hidden">
                <ImageWithState
                  language={language}
                  src={activity.image}
                  alt={activity.title}
                  className="absolute inset-0"
                  imageClassName="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#ffdf85]">{activity.category}</p>
                  <h2 className="font-serif text-xl font-semibold">{activity.title}</h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <MyanmarStripe />

      <section className="overflow-hidden bg-[#edf3ed] px-4 py-16 sm:px-6 sm:py-24" aria-labelledby="photo-gallery-title">
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[700px]">
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#328a4a]">{t(language, "photoGalleryEyebrow")}</p>
              <h2 id="photo-gallery-title" className="mb-3 mt-4 font-serif text-[clamp(30px,3.6vw,42px)] font-medium leading-[1.1] text-[#26352c]">{t(language, "photoGalleryTitle")}</h2>
              <p className="max-w-[560px] text-sm leading-7 text-[#6e7378]">{t(language, "photoGalleryIntro")}</p>
            </div>
          </div>
          <div className="grid min-w-0 gap-10 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-14">
            {photoCategories.length === 0 ? (
              <p role="status" className="rounded-xl border border-[#dce7dc] bg-white px-5 py-8 text-center text-sm text-[#59665d] lg:col-span-2">
                {t(language, "noPhotos")}
              </p>
            ) : photoCategories.map((category) => (
              <PhotoCarousel key={category.title} language={language} title={category.title} photos={category.photos} />
            ))}
          </div>
        </div>
      </section>

      <MyanmarStripe />

      <section className="bg-[#fffaf2] px-4 py-16 sm:px-6 sm:py-24" aria-labelledby="semester-activities-title">
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-8 max-w-[560px]">
            <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#32a852]">{t(language, "firstSemesterLabel")}</p>
            <h2 id="semester-activities-title" className="mb-3 mt-3 font-serif text-[clamp(27px,3vw,36px)] font-medium leading-[1.2]">{t(language, "culturalCommunityActivitiesTitle")}</h2>
            <p className="text-sm leading-7 text-[#6e7378]">{t(language, "culturalCommunityActivitiesIntro")}</p>
          </div>

          <div className="overflow-x-auto border border-[#dce7dc] bg-white shadow-[0_8px_25px_rgba(40,34,27,0.045)]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead className="bg-[#26352c] text-white">
                <tr>
                  {["activityNameLabel", "activityDescriptionLabel", "activityDateLabel"].map((key) => (
                    <th key={key} scope="col" className="px-6 py-5 text-[11px] font-bold uppercase tracking-[1.2px]">{t(language, key)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {semesterActivities.length === 0 ? (
                  <tr>
                    <td colSpan={3} role="status" className="px-6 py-5 text-center text-sm text-[#59665d]">
                      {t(language, "noActivities")}
                    </td>
                  </tr>
                ) : semesterActivities.map((activity) => (
                  <tr key={activity.title} className="border-t border-[#e7eee7] even:bg-[#f7fbf6]">
                    <th scope="row" className="px-6 py-5 align-top text-sm font-semibold leading-[1.5] text-[#26352c]">{activity.title}</th>
                    <td className="px-6 py-5 align-top text-sm leading-[1.65] text-[#6e7378]">{activity.description}</td>
                    <td className="px-6 py-5 align-top text-sm leading-[1.5] text-[#41484c]">{activity.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Activities;
