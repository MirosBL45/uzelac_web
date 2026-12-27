import { VerticalTimeline } from "react-vertical-timeline-component";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences } from "../allText/experiences";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import ExpirienceCard from "./parts_of_components/ExpirienceCard";

function Experience() {
  const { t } = useTranslation();

  return (
    <>
      {/* headlines */}
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>{t("experience.subtitle")}</p>
        <h2 className={styles.sectionHeadText}>{t("experience.title")}.</h2>
      </motion.div>
      {/* cards of experiences, ExpirienceCard is imported up */}
      <div className="mt-20 flex flex-col">
        <VerticalTimeline>
          {experiences
            .slice()
            .reverse()
            .map((experience, index) => (
              <ExpirienceCard
                key={index}
                experience={{
                  ...experience,
                  ...t(`experience.items.${experience.id}`, { returnObjects: true }),
                }}
              />
            ))}
        </VerticalTimeline>
      </div>
    </>
  );
}

export default SectionWrapper(Experience, "work");
