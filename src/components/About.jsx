import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import { styles } from "../styles";
import { services } from "../allText/services";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import ServiceCard from "./parts_of_components/ServiceCard";

function About() {
  const { t } = useTranslation();

  return (
    <main>
      {/* text of Overview and Introduction */}
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>{t("about.subtitle")}</p>
        <h2 className={styles.sectionHeadText}>{t("about.title")}.</h2>
      </motion.div>
      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-description text-[17px] max-w-3xl leading-[30px]"
      >
        {t("about.description")}
      </motion.p>
      {/* cards of what you know to do */}
      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard
            key={service.id}
            index={index}
            title={t(`services.${service.id}`)}
            icon={service.icon}
          />
        ))}
      </div>
    </main>
  );
}

export default SectionWrapper(About, "about");
