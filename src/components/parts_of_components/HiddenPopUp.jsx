import { useTranslation } from "react-i18next";

import { scandal } from "../../assets/forImages";

function HiddenPopUp({ setShowHidden }) {
  const { t } = useTranslation();

  return (
    <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-gray-900 bg-opacity-75 z-50">
      <div className="bg-primary p-8 rounded-[20px] shadow-lg flex flex-col items-center justify-center font-bold">
        <h3 className="text-white font-bold text-[24px]">{t("hidden.title")}</h3>
        <img
          src={scandal}
          alt={`Uzelac Light`}
          title={`Uzelac Light`}
          className="object-cover rounded-2xl my-10"
        />
        <p className="text-description mt-2 text-[15px] xs:text-[16px] w-[350px] xs:w-[408px] px-4 xs:px-0 text-center">
          {t("hidden.text")}
        </p>
        <button
          onClick={() => {
            setShowHidden(false);
          }}
          className="mt-4 px-4 py-2 bg-[#915eff] rounded-xl text-white hover:bg-readMore transition-colors duration-300"
        >
          {t("hidden.close")}
        </button>
      </div>
    </div>
  );
}

export default HiddenPopUp;
