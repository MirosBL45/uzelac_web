import { Trans, useTranslation } from "react-i18next";

import { SectionWrapper } from "../hoc";

function Footer() {
  const { t } = useTranslation();

  return (
    <div>
      <p className="text-secondary text-center sm:text-[17px] xs:text-[15px] text-[13px]">
        <Trans
          i18nKey="footer.text"
          t={t}
          components={{
            heart: <span className="text-red-700" />,
            site: (
              <a
                aria-label={t("footer.siteLabel")}
                title={t("footer.siteLabel")}
                className="text-[#915eff] hover:text-[hsl(259,100%,75%)]"
                href="https://miroslavjovic.com"
                target={"_blank"}
                rel="noopener noreferrer"
              />
            ),
            mail: (
              <a
                aria-label={t("footer.mailLabel")}
                title="jovicmiroslav88@gmail.com"
                className="text-[#915eff] hover:text-[hsl(259,100%,75%)]"
                href="mailto:jovicmiroslav88@gmail.com"
              />
            ),
            github: (
              <a
                aria-label={t("footer.githubLabel")}
                className="text-[#915eff] hover:text-[hsl(259,100%,75%)]"
                target="_blank"
                rel="noopener noreferrer"
                href="https://github.com/MirosBL45"
                title={t("footer.githubTitle")}
              />
            ),
          }}
        />
      </p>
    </div>
  );
}

export default SectionWrapper(Footer, "");
