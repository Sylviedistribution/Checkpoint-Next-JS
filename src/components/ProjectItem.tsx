
import { Project } from "@/types/project";
import Link from "next/link";
import { FaCode, FaCss3Alt, FaHtml5, FaJava, FaJsSquare, FaReact } from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import { SiApachemaven, SiBootstrap, SiDart, SiElasticsearch, SiFlask, SiFlutter, SiJenkins, SiLaravel, SiMysql, SiPython, SiRedux,  SiC, SiPostgresql } from "react-icons/si";
import { IconType } from "react-icons";
import styles from "@/styles/ProjectItem.module.css";
import { slugifyProjectName } from "@/utils/projectSlug";


type ProjectItemProps = {
    project: Project;
};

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
};

export function ProjectItem({ project }: ProjectItemProps) {
    const projectSlug = project.slug ?? slugifyProjectName(project.name);

    return (
        <Link href={`/projects/${projectSlug}`} className={styles.cardLink}>
            <article className={styles.card}>
            <img className={styles.media} src={project.image} alt={project.name} />

            <p className={styles.meta}>
                {project.type} • {project.date}
            </p>

            <h3 className={styles.title}>{project.name}</h3>

            <p className={styles.description}>{project.description}</p>

            <div className={styles.techWrap}>
                {project.technologies.map((tech) => (
                    <span key={tech.name} className={styles.tech}>
                        <i className={styles.icon} aria-hidden="true">
                            {(() => {
                                const Icon = TECH_ICONS[tech.icon.toLowerCase()] ?? FaCode;
                                return <Icon />;
                            })()}
                        </i>
                        {tech.name}
                    </span>
                ))}
            </div>
            </article>
        </Link>
    );
}