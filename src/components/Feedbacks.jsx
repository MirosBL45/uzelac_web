import FeedbackCard from "./parts_of_components/FeedbackCard";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import { testimonials } from "../allText/testimonials";

function Feedbacks() {
  const { t } = useTranslation();

  return (
    <div className="mt-12 bg-black-100 rounded-[20px]">
      <div className={`${styles.padding} bg-tertiary rounded-2xl min-h-[300px]`}>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>{t("testimonials.subtitle")}</p>
          <h2 className={styles.sectionHeadText}>{t("testimonials.title")}.</h2>
        </motion.div>
      </div>
      <div className={`px-5 -mt-20 pb-14 flex flex-wrap gap-[25px]`}>
        {testimonials.map((testimonial, index) => (
          <FeedbackCard
            index={index}
            key={testimonial.id}
            image={testimonial.image}
            {...t(`testimonials.items.${testimonial.id}`, { returnObjects: true })}
          />
        ))}
      </div>
    </div>
  );
}

export default SectionWrapper(Feedbacks, "feedbacks");
