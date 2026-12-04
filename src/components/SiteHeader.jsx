// Import React state
import { useState } from "react";

// Import translations
import { translate as t } from "../translations.js";

// Import the shared image component
import ImageWithState from "./ImageWithState.jsx";

// ---- SiteHeader component ----
// Provides site navigation and language selection
function SiteHeader({ language, onLanguageChange }) {
  // Store whether the mobile menu is open
  const [menuOpen, setMenuOpen] = useState(false);

  // Create the main navigation links
  const navLinks = [
    { name: t(language, "home"), href: "#home" },
    { name: t(language, "cultureNav"), href: "#culture" },
    { name: t(language, "activitiesNav"), href: "#activities" },
    { name: t(language, "aboutNav"), href: "#about" },
  ];

  return (
    // Top navigation bar
    <header className="sticky top-0 z-50 w-full border-b border-[#eee8df] bg-white">
      {/* Header content container */}
      <div className="mx-auto flex min-h-[76px] max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:min-h-[84px]">
        {/* Club logo and name link */}
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2 transition-opacity hover:opacity-80 sm:gap-3"
          onClick={() => setMenuOpen(false)}
        >
          {/* Club logo image */}
          <ImageWithState
            language={language}
            src="/assets/images/logo/Logo.jpg"
            alt={t(language, "clubLogo")}
            className="h-11 w-11 shrink-0 sm:h-[58px] sm:w-[58px]"
            imageClassName="size-full object-contain"
          />
          {/* Text next to the club logo */}
          <div className="min-w-0">
            <h2 className="whitespace-nowrap font-serif text-base font-bold text-[#292d32] sm:text-lg">
              {t(language, "clubName")}
            </h2>
            <span className="mt-1 hidden text-[10px] uppercase tracking-[1.5px] text-[#6e7378] sm:block">
              {t(language, "tagline")}
            </span>
          </div>
        </a>

        {/* Mobile menu open/close button */}
        <button
          type="button"
          className="rounded-md border border-[#eee8df] px-3 py-2 text-xl text-[#292d32] transition-colors hover:bg-[#fffaf2] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? t(language, "closeMenu") : t(language, "openMenu")}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Main navigation: links and language selector. */}
        {/* Main navigation container */}
        <nav
          id="main-navigation"
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col items-stretch gap-5 border-b border-[#eee8df] bg-white px-5 py-6 shadow-lg md:static md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none lg:gap-[30px]`}
        >
          {/* Navigation links */}
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[13px] font-semibold text-[#292d32] transition-colors hover:text-[#e9273f]"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#join"
            onClick={() => setMenuOpen(false)}
            className="rounded bg-[#e9273f] px-5 py-3 text-center text-[13px] font-semibold text-white transition-colors hover:bg-[#c91d34]"
          >
            {t(language, "getInvolved")}
          </a>
          {/* Language selector buttons */}
          <div
            className="flex items-center justify-center gap-1 rounded border border-[#eee8df] p-1"
            role="group"
            aria-label={t(language, "switchLanguage")}
          >
            {[
              { code: "en", label: "English" },
              { code: "my", label: "မြန်မာ" },
            ].map((option) => (
              <button
                key={option.code}
                type="button"
                lang={option.code}
                aria-pressed={language === option.code}
                onClick={() => {
                  onLanguageChange(option.code);
                  setMenuOpen(false);
                }}
                className={`rounded px-2.5 py-2 text-xs font-semibold transition-colors ${
                  language === option.code
                    ? "bg-[#292d32] text-white hover:bg-[#41464d]"
                    : "text-[#292d32] hover:bg-[#fffaf2]"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
