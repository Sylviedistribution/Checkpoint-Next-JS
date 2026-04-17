import projects from "@/utils/projects";
import { ProjectItem } from "@/components/ProjectItem";
import { Project } from "@/types/project";
import styles from "@/styles/Projects.module.css";

function ProjectsList() {
  const typedProjects = projects as Project[];

  return (
    <>
      <section className={styles.hero}>
        <p className={styles.kicker}>Selection de realisations</p>
        <h1>Projets web, mobile et plateforme.</h1>
        <p>
          Chaque projet a ete pense pour resoudre un besoin concret: UX,
          performance, securite et robustesse.
        </p>
      </section>

      <section className={styles.grid}>
        {typedProjects.map((project) => (
          <ProjectItem key={project.id ?? project.name} project={project} />
        ))}
      </section>
    </>
  );
}

export default ProjectsList;
