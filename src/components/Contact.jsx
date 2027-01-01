import { Suspense, useState, useRef } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import ContactPopUp from "./parts_of_components/ContactPopUp";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import {
  CONTACT_LIMITS,
  isFilledTooFast,
  isGibberish,
  isHoneypotFilled,
  sendContactForm,
} from "../utils/contactForm";

function Contact() {
  const { t } = useTranslation();
  const formRef = useRef();
  const honeypotRef = useRef();
  const [loading, setLoading] = useState(false);
  const [showPopUp, setShowPopUp] = useState(false);
  const [textPopUp, setTextPopUp] = useState("Thank you");

  function showSuccess() {
    formRef.current.reset();
    setTextPopUp(t("contact.success"));
    setShowPopUp(true);
  }

  function showError() {
    setTextPopUp(t("contact.error"));
    setShowPopUp(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (isHoneypotFilled(honeypotRef.current.value)) {
      showSuccess();
      return;
    }

    const formData = new FormData(formRef.current);
    if (
      isFilledTooFast(performance.now()) ||
      isGibberish(formData.get("subject"), formData.get("message"))
    ) {
      showError();
      return;
    }

    setLoading(true);
    try {
      await sendContactForm(formRef.current);
      showSuccess();
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);
      showError();
    }
    setLoading(false);
  }

  return (
    <>
      <div
        title={t("contact.wrapperTitle")}
        className="xl:mt-12 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden"
      >
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className="flex-[0.75] bg-black-100 p-8 rounded-2xl"
        >
          <p className={styles.sectionSubText}>{t("contact.subtitle")}</p>
          <h3 className={styles.sectionHeadText}>{t("contact.title")}.</h3>
          {/* form for contact */}
          <form className="mt-12 flex flex-col gap-8" ref={formRef} onSubmit={handleSubmit}>
            <label className="flex flex-col">
              <span className="text-white font-medium mb-4">{t("contact.nameLabel")}</span>
              <input
                required
                type="text"
                name="user_name"
                maxLength={CONTACT_LIMITS.name}
                placeholder={t("contact.namePlaceholder")}
                className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
              />
            </label>
            <label className="flex flex-col">
              <span className="text-white font-medium mb-4">{t("contact.emailLabel")}</span>
              <input
                required
                type="email"
                name="user_email"
                placeholder={t("contact.emailPlaceholder")}
                className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
              />
            </label>
            <label className="flex flex-col">
              <span className="text-white font-medium mb-4">{t("contact.subjectLabel")}</span>
              <input
                required
                type="text"
                name="subject"
                maxLength={CONTACT_LIMITS.subject}
                placeholder={t("contact.subjectPlaceholder")}
                className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
              />
            </label>
            <label className="flex flex-col">
              <span className="text-white font-medium mb-4">{t("contact.messageLabel")}</span>
              <textarea
                required
                rows={3}
                name="message"
                maxLength={CONTACT_LIMITS.message}
                placeholder={t("contact.messagePlaceholder")}
                className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
              />
            </label>
            {/* honeypot for bots: no name, so EmailJS does not send it */}
            <input
              ref={honeypotRef}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px]"
            />
            <button
              title={t("contact.sendTitle")}
              type="submit"
              disabled={loading}
              className="bg-purpleBtn py-3 px-8 outline-none w-fit text-white font-bold shadow-md shadow-primary rounded-xl hover:bg-readMore disabled:cursor-pointer transition-colors duration-300"
            >
              {loading ? t("contact.sending") : t("contact.send")}
            </button>
          </form>
        </motion.div>
        {/* earth canvas for floating planet */}
        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          className="relative xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
        >
          <Suspense fallback={null}>
            <EarthCanvas />
          </Suspense>
        </motion.div>
      </div>
      {showPopUp && <ContactPopUp text={textPopUp} setShowPopUp={setShowPopUp} />}
    </>
  );
}

export default SectionWrapper(Contact, "contact");
