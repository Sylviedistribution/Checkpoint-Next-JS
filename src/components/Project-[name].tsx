import { useMemo, useState } from "react";
import Image from "next/image";
import { Project } from "@/types/project";
import styles from "@/styles/ProjectDetails.module.css";

type ProjectDetailsProps = {
  project: Project;
};

function buildFallbackLongDescription(project: Project): string {
  return `${project.description} Ce projet a ete concu avec une approche orientee maintenabilite, securite et experience utilisateur afin de garantir une solution robuste et evolutive.`;
}

function buildFallbackKeyFeatures(project: Project): string[] {
  return [
    `Interface orientee utilisateur pour ${project.type.toLowerCase()}.`,
    "Architecture modulaire facilitant les evolutions fonctionnelles.",
    "Optimisation de la performance et de la stabilite en production.",
    `Integration de ${project.technologies.length} technologies principales.`,
  ];
}

function buildFallbackImplementation(project: Project): string[] {
  return [
    "Structuration des composants et des flux de donnees pour la lisibilite du code.",
    "Mise en place d'une base technique reutilisable entre les differentes fonctionnalites.",
    `Stack utilisee: ${project.technologies.map((tech) => tech.name).join(", ")}.`,
  ];
}

export default function ProjectDetailView({ project }: ProjectDetailsProps) {

  const images = useMemo(() => {
    const galleryImages = project.gallery?.filter((imagePath) => Boolean(imagePath?.trim())) ?? [];

    if (galleryImages.length > 0) {
      return galleryImages;
    }

    // Fallback visuel pour eviter les emplacements vides dans le carrousel.
    const fallbackImage = project.image?.trim() ? project.image : "/images/portfolio/portfolio1.png";
    return [fallbackImage, fallbackImage, fallbackImage];
  }, [project.gallery, project.image]);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const longDescription = project.longDescription ?? buildFallbackLongDescription(project);
  const keyFeatures = project.keyFeatures ?? buildFallbackKeyFeatures(project);
  const implementation =
    project.implementationHighlights ?? buildFallbackImplementation(project);

  const previousImage = () => {
    setCurrentImageIndex((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const nextImage = () => {
    setCurrentImageIndex((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };
  console.log(images)
  return (
    <section className={styles.page}>
      <header
        className={styles.banner}
        style={{
          backgroundImage: `linear-gradient(120deg, rgba(11, 33, 57, 0.78), rgba(20, 58, 97, 0.62)), url(${project.bannerImage ?? project.image})`,
        }}
      >
        <p className={styles.type}>{project.type}</p>
        <h1>{project.name}</h1>
        <p className={styles.date}>Projet realise en {project.date}</p>
      </header>

      <div className={styles.contentGrid}>
        <article className={styles.block}>
          <h2>Description approfondie</h2>
          <p>{longDescription}</p><br />
          <a  className={styles.voirplus}  href={project.url} target="_blanck"> Voir plus</a>
        </article>

        <article className={styles.block}>
          <h2>Technologies utilisees</h2>
          <div className={styles.techList}>
            {project.technologies.map((tech) => (
              <span key={tech.name} className={styles.techItem}>
                {tech.name}
              </span>
            ))}
          </div>
        </article>
      </div>

      <div className={styles.contentGrid}>
        <article className={styles.block}>
          <h2>Fonctionnalites cles</h2>
          <ul>
            {keyFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </article>

        <article className={styles.block}>
          <h2>Ce que j&apos;ai mis en place</h2>
          <ul>
            {implementation.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      <article className={styles.block}>
        <h2>Galerie du projet</h2>
        {project.video && (
          <div className={styles.video}>
            <video
            src={project.video}
            controls
            className={styles.projectVideo}
          />
          </div>

        )}
        <div className={styles.carousel}>
          <button type="button" onClick={previousImage} className={styles.carouselButton}>
            Prec
          </button>
          <Image
            src={images[currentImageIndex]}
            alt={`${project.name} capture ${currentImageIndex + 1}`}
            className={styles.carouselImage}
            width={1600}
            height={900}
          />
          <button type="button" onClick={nextImage} className={styles.carouselButton}>
            Suiv
          </button>
        </div>
      </article>
    </section>
  );
}
