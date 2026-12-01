import { useEffect } from "react";
import { translate as t } from "../translations.js";
import MyanmarStripe from "./MyanmarStripe.jsx";

function Join({ language, contactRoute = false }) {
  const contactEmail = "saw.ehthalayhtoo91@gmail.com";

  useEffect(() => {
    if (!contactRoute) return undefined;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [contactRoute]);

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = formData.get("subject");
    const body = [
      `${t(language, "contactNameLabel")}: ${formData.get("name")}`,
      `${t(language, "contactEmailFieldLabel")}: ${formData.get("email")}`,
      "",
      formData.get("message"),
    ].join("\n");
    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(`${t(language, "contactSubjectPrefix")}: ${subject}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <main id="join" className="relative">
      <section className="bg-[#26352c] px-4 py-[68px] sm:px-6 sm:py-[92px]" aria-labelledby="join-title">
        <div className="mx-auto grid max-w-[1160px] items-center gap-10 md:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#f2b91b]">{t(language, "joinEyebrow")}</p>
            <h1 id="join-title" className="mt-3 max-w-[620px] font-serif text-[clamp(31px,4vw,48px)] font-medium leading-[1.15] text-white">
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
      </section>

      <MyanmarStripe />

      <section id="contact" className="bg-[#f7f3ea] px-4 py-[68px] sm:px-6 sm:py-[92px]" aria-labelledby="contact-title">
        <div className="mx-auto grid max-w-[1160px] min-w-0 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[2px] text-[#e9273f]">{t(language, "contactEyebrow")}</p>
            <h2 id="contact-title" className="mt-3 font-serif text-[clamp(30px,3.8vw,42px)] font-medium leading-[1.15] text-[#26352c]">
              {t(language, "contactTitle")}
            </h2>
            <p className="mt-5 max-w-[480px] text-sm leading-7 text-[#6e7378] sm:text-base">
              {t(language, "contactIntro")}
            </p>
            <div className="mt-7 border-l-4 border-[#32a852] bg-white px-5 py-4 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[1.2px] text-[#59665d]">{t(language, "contactEmailLabel")}</p>
              <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block break-all text-sm font-semibold text-[#26352c] underline decoration-[#32a852] underline-offset-4 hover:text-[#e9273f]">
                {contactEmail}
              </a>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="min-w-0 rounded-xl border border-[#e1e7e1] bg-white p-5 shadow-[0_12px_30px_rgba(38,53,44,0.08)] sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-[#26352c]">{t(language, "contactNameLabel")}</label>
                <input id="contact-name" name="name" type="text" autoComplete="name" required placeholder={t(language, "contactNamePlaceholder")} className="w-full rounded-md border border-[#dce7dc] bg-white px-4 py-3 text-sm text-[#26352c] placeholder:text-[#929a93] focus:border-[#32a852] focus:outline-none focus:ring-2 focus:ring-[#32a852]/20" />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-[#26352c]">{t(language, "contactEmailFieldLabel")}</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder={t(language, "contactEmailPlaceholder")} className="w-full rounded-md border border-[#dce7dc] bg-white px-4 py-3 text-sm text-[#26352c] placeholder:text-[#929a93] focus:border-[#32a852] focus:outline-none focus:ring-2 focus:ring-[#32a852]/20" />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-[#26352c]">{t(language, "contactSubjectLabel")}</label>
              <input id="contact-subject" name="subject" type="text" required placeholder={t(language, "contactSubjectPlaceholder")} className="w-full rounded-md border border-[#dce7dc] bg-white px-4 py-3 text-sm text-[#26352c] placeholder:text-[#929a93] focus:border-[#32a852] focus:outline-none focus:ring-2 focus:ring-[#32a852]/20" />
            </div>
            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-[#26352c]">{t(language, "contactMessageLabel")}</label>
              <textarea id="contact-message" name="message" rows="5" required placeholder={t(language, "contactMessagePlaceholder")} className="w-full resize-y rounded-md border border-[#dce7dc] bg-white px-4 py-3 text-sm text-[#26352c] placeholder:text-[#929a93] focus:border-[#32a852] focus:outline-none focus:ring-2 focus:ring-[#32a852]/20" />
            </div>
            <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p id="contact-form-note" className="max-w-[360px] text-xs leading-5 text-[#6e7378]">{t(language, "contactFormNote")}</p>
              <button type="submit" className="inline-flex min-h-11 w-full items-center justify-center rounded bg-[#e9273f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c91d34] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#32a852] sm:w-auto">
                {t(language, "contactSubmit")}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Join;
