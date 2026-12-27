import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { SUPPORTED_LANGUAGES } from "../../i18n";

// desktop: current language code; click opens a panel with the other languages
function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const toggleRef = useRef(null);
  const current = i18n.resolvedLanguage;

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(e) {
      if (!wrapperRef.current.contains(e.target)) setOpen(false);
    }
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handleSelect(e, lng) {
    i18n.changeLanguage(lng);
    setOpen(false);
    // keyboard activation (detail 0): keep focus in the menu instead of losing it
    if (e.detail === 0) toggleRef.current.focus();
  }

  // focus moved outside the switcher (e.g. Tab past the last item): close the panel
  function handleBlur(e) {
    if (!wrapperRef.current.contains(e.relatedTarget)) setOpen(false);
  }

  return (
    <li ref={wrapperRef} onBlur={handleBlur} className="relative flex justify-center items-center">
      <button
        ref={toggleRef}
        type="button"
        aria-label={t("language.change")}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
        className="text-link hover:text-white text-[18px] font-medium cursor-pointer"
      >
        {current.toUpperCase()}
      </button>
      {open && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-max bg-primary rounded-xl py-2 z-20 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)]">
          {SUPPORTED_LANGUAGES.filter((lng) => lng !== current).map((lng) => (
            <button
              key={lng}
              type="button"
              lang={lng}
              aria-label={t(`language.${lng}`)}
              onClick={(e) => handleSelect(e, lng)}
              className="block w-full px-5 py-2 text-link hover:text-white text-[18px] font-medium"
            >
              {lng.toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </li>
  );
}

export default LanguageSwitcher;
