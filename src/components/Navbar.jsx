import { useState } from "react";
import { useTranslation } from "react-i18next";

import { styles } from "../styles";
import { navLinks } from "../allText/navLinks";
import { uziLogo, menu, close } from "../assets/forImages";
import { SUPPORTED_LANGUAGES } from "../i18n";
import LanguageSwitcher from "./parts_of_components/LanguageSwitcher";

function Navbar() {
  const { t, i18n } = useTranslation();
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);

  return (
    <nav
      style={{
        boxShadow: "rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
      }}
      className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 bg-primary`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        {/* logo with link to back home */}
        <a
          className="flex items-center gap-2 w-[140px]"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setActive("");
            window.scrollTo(0, 0);
            // Remove the section from the URL (#work), but keep the language (?lang=ru)
            const { pathname, search } = window.location;
            window.history.replaceState(null, "", pathname + search);
          }}
        >
          <img
            src={uziLogo}
            alt="Uzelac Light logo"
            title="Uzelac Light"
            className="object-cover"
          />
        </a>
        {/* list of links on page */}
        <ul className="list-none hidden min-[900px]:flex flex-row gap-[30px] min-[960px]:gap-10">
          {navLinks.map((link) => (
            <li
              onClick={() => setActive(link.id)}
              key={link.id}
              className={`${
                link.id === "contact"
                  ? "bg-purpleBtn rounded-2xl px-5 py-2 hover:bg-readMore transition-colors duration-300"
                  : ""
              } ${
                active === link.id ? "text-white border-b-2" : "text-link"
              } hover:text-white text-[18px] font-medium cursor-pointer flex justify-center items-center`}
            >
              <a href={`#${link.id}`}>{t(`nav.${link.id}`)}</a>
            </li>
          ))}
          <LanguageSwitcher />
        </ul>
        {/* for mobile device list of links on page */}
        <div className="min-[900px]:hidden flex flex-1 justify-end items-center">
          <div className="inline-block p-4 cursor-pointer" onClick={() => setToggle(!toggle)}>
            <img
              src={toggle ? close : menu}
              alt="menu"
              className="object-contain"
              width={20}
              height={20}
            />
          </div>
          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[240px] z-10 rounded-xl`}
          >
            <ul className="list-none flex justify-end items-start flex-col gap-6">
              {navLinks.map((link) => (
                <li
                  onClick={() => {
                    setActive(link.id);
                    setToggle(false);
                  }}
                  key={link.id}
                  className={`${
                    link.id === "contact" ? "bg-[#915eff] text-[#f5af19] rounded-2xl px-5 py-2" : ""
                  } ${
                    active === link.id ? "text-white" : "text-secondary"
                  } hover:text-white text-[18px] font-medium cursor-pointer flex justify-center items-center`}
                >
                  <a href={`#${link.id}`}>{t(`nav.${link.id}`)}</a>
                </li>
              ))}
              {SUPPORTED_LANGUAGES.map((lng) => (
                <li key={lng}>
                  <button
                    type="button"
                    lang={lng}
                    aria-label={t(`language.${lng}`)}
                    onClick={() => {
                      i18n.changeLanguage(lng);
                      setToggle(false);
                    }}
                    className={`${
                      i18n.resolvedLanguage === lng
                        ? "text-white"
                        : "text-secondary hover:text-white"
                    } text-[18px] font-medium cursor-pointer`}
                  >
                    {lng.toUpperCase()}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
