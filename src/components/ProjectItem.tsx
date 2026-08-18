
import { Project } from "@/types/project";
import Image from "next/image";
import Link from "next/link";
import { FaCode, FaCss3Alt, FaHtml5, FaJava, FaJsSquare, FaReact} from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import { SiApachemaven, SiBootstrap, SiDart, SiElasticsearch, SiFlask, SiFlutter, SiJenkins, SiLaravel, SiMysql, SiPython, SiRedux,  SiC, SiPostgresql, SiExpress } from "react-icons/si";
import { IconType } from "react-icons";
import styles from "@/styles/ProjectItem.module.css";
import { slugifyProjectName } from "@/utils/projectSlug";


type ProjectItemProps = {
    project: Project;
};

const FALLBACK_PROJECT_IMAGE = "/images/portfolio/portfolio1.png";

const TECH_ICONS: Record<string, IconType> = {
    react: FaReact,
    redux: SiRedux,
    "react-bootstrap": SiBootstrap,
    bootstrap: SiBootstrap,
    html: FaHtml5,
    css: FaCss3Alt,
    javascript: FaJsSquare,
    laravel: SiLaravel,
    mysql: SiMysql,
    flutter: SiFlutter,
    dart: SiDart,
    "openweather api": FaCode,
    jenkins: SiJenkins,
    maven: SiApachemaven,
    elk: SiElasticsearch,
    java: FaJava,
    javafx: FaJava,
    "scene builder": MdDesignServices,
    flask: SiFlask,
    python: SiPython,
    postgresql: SiPostgresql,
    c: SiC,
    express: SiExpress
    
};

export function ProjectItem({ project }: ProjectItemProps) {
    // Garantit des URLs stables pour les routes dynamiques des projets.
    const projectSlug = project.slug ?? slugifyProjectName(project.name);
    const cardImage = project.image?.trim() ? project.image : FALLBACK_PROJECT_IMAGE;

    return (
        <Link href={`/projects/${projectSlug}`} className={styles.cardLink}>
            <article className={styles.card}>
            <Image
                className={styles.media}
                src={cardImage}
                alt={project.name}
                width={720}
                height={440}
            />

            <p className={styles.meta}>
                {project.type} • {project.date}
            </p>

            <h3 className={styles.title}>{project.name}</h3>

            <p className={styles.description}>{project.description}</p>

            <div className={styles.techWrap}>
                {project.technologies.map((tech) => {
                    // Fallback icone pour couvrir les technos non mappees.
                    const Icon = TECH_ICONS[tech.icon.toLowerCase()] ?? FaCode;

                    return (
                        <span key={tech.name} className={styles.tech}>
                            <i className={styles.icon} aria-hidden="true">
                                <Icon />
                            </i>
                            {tech.name}
                        </span>
                    );
                })}
            </div>
            </article>
        </Link>
    );
}