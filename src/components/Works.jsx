import { useTranslation } from "react-i18next";

import ProjectCard from "./parts_of_components/ProjectCard";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { projects } from "../allText/projects";

function Works() {
  const { t } = useTranslation();

  return (
    <>
      {/* headlines */}
      <div>
        <p className={styles.sectionSubText}>{t("projects.subtitle")}</p>
        <h2 className={styles.sectionHeadText}>{t("projects.title")}.</h2>
      </div>
      {/* description of all work */}
      <div className="w-full flex">
        <p className="mt-3 text-description text-[17px] max-w-3xl leading-[30px]">
          {t("projects.description")}
        </p>
      </div>
      {/* cards of work */}
      <div className="mt-20 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            index={index}
            name={t(`projects.items.${project.id}.name`)}
            description={t(`projects.items.${project.id}.description`)}
            tags={project.tags.map((tag) => ({
              ...tag,
              name: t(`projects.items.${project.id}.tags.${tag.id}`),
            }))}
            image={project.image}
            source_code_link={project.source_code_link}
          />
        ))}
      </div>
    </>
  );
}

export default SectionWrapper(Works, "projects");
