import { useState } from "react";
import { translate as t } from "../translations.js";

// Shared by SiteHeader, Home, Culture, and Activities to show image loading and failure states.
// Callers provide the image/layout; state messages come from translations.js.
function ImageWithState({ language, src, alt, className = "", imageClassName = "", loading = "lazy" }) {
  const [status, setStatus] = useState("loading");
  const positionClass = className.split(/\s+/).some((name) => ["absolute", "relative", "fixed", "sticky"].includes(name))
    ? ""
    : "relative";

  return (
    <span className={`${positionClass} block overflow-hidden ${className}`} aria-busy={status === "loading"}>
      {status === "loading" && (
        <>
          <span aria-hidden="true" className="absolute inset-0 animate-pulse bg-[#e8ece8]" />
          <span role="status" className="sr-only">{t(language, "imageLoading")}</span>
        </>
      )}
      {status === "error" ? (
        <span
          role={alt ? "status" : undefined}
          aria-hidden={alt ? undefined : "true"}
          className="absolute inset-0 grid place-items-center bg-[#e8ece8] px-3 text-center text-xs text-[#59665d]"
        >
          {t(language, "imageUnavailable")}
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`relative ${imageClassName} ${status === "loading" ? "opacity-0" : "opacity-100"}`}
        />
      )}
    </span>
  );
}

export default ImageWithState;
