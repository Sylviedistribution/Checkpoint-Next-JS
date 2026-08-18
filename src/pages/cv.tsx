import Image from "next/image";
import styles from "@/styles/Cv.module.css";
import { FaJava, FaLeaf, FaPhp, FaLink, FaLock, FaBuilding, FaMobile, FaReact, FaAngular, FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaGit, FaGithub, FaDocker, FaAws, FaDatabase, FaBriefcase, FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt, FaDownload, FaLinkedin } from "react-icons/fa";
import { SiMysql, SiFlutter, SiPostgresql, SiMongodb, SiTailwindcss, SiGitlab } from "react-icons/si";
import { educations, experiences, professionalSummary } from "@/utils/cvData";

export default function cv() {
    return (
        <div className={styles.page}>
            <section className={styles.header}>
                <Image
                    src="/images/Sylvestre.jpg"
                    alt="Sylvestre Picture"
                    className={styles.picture}
                    width={220}
                    height={220}
                    priority
                />
                <div className={styles.container}>
                    <h1 className={styles.fullname}>Sylvestre IBOMBO GAKOSSO</h1>
                    <h2 className={styles.profession}>Software Engineer</h2>
                    <ul className={styles.personalInfos}>
                        <li>Dakar, Sénégal</li>
                        <li>isylvestre757@gmail.com</li>
                        <li><FaGithub/><a href="https://github.com/Sylviedistribution">GitHub</a></li>
                        <li><FaLinkedin/><a href="https://www.linkedin.com/in/igs-568510220/">LinkedIn</a></li>
                    </ul>

                    <a
                        href="/documents/CV_Sylvestre_IBOMBO_GAKOSSO_Fullstack.pdf"
                        download
                        className={styles.downloadCv}
                    >
                        <FaDownload aria-hidden="true" /> Telecharger mon CV (PDF)
                    </a>
                </div>
            </section>

            <section className={styles.section}>
                <h2><FaBriefcase /> Resume professionnel</h2>
                <p className={styles.summaryText}>
                    {professionalSummary}
                </p>
            </section>

            <section className={styles.section}>
                <h2><FaBriefcase /> Experiences professionnelles</h2>
                <div className={styles.timeline}>
                    {experiences.map((experience) => (
                        <article key={`${experience.role}-${experience.period}`} className={styles.timelineItem}>
                            <div className={styles.timelineMeta}>
                                <p className={styles.timelineDate}><FaCalendarAlt /> {experience.period}</p>
                                <p className={styles.timelineLocation}><FaMapMarkerAlt /> {experience.workplace}</p>
                                <p className={styles.timelineContract}>Type de contrat: {experience.contractType}</p>
                            </div>
                            <div className={styles.timelineContent}>
                                <h3>{experience.role}</h3>
                                <ul>
                                    {experience.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2><FaGraduationCap /> Education</h2>
                <div className={styles.timeline}>
                    {educations.map((education) => (
                        <article key={`${education.title}-${education.period}`} className={styles.timelineItem}>
                            <div className={styles.timelineMeta}>
                                <p className={styles.timelineDate}><FaCalendarAlt /> {education.period}</p>
                                <p className={styles.timelineLocation}><FaMapMarkerAlt /> {education.school}</p>
                            </div>
                            <div className={styles.timelineContent}>
                                <h3>{education.title}</h3>
                                <p>{education.mention}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
            
            <section className={`${styles.section} ${styles.skills}`}>
                <h2>Compétences Techniques</h2>

                <div className={styles.skillGroup}>
                    <h3>Backend</h3>
                    <div className={styles.skillCloud}>
                        <span className={styles.skillBadge}><FaJava style={{ color: "#f89820" }} /> Java 8</span>
                        <span className={styles.skillBadge}><FaLeaf style={{ color: "#6db33f" }} /> Spring Boot</span>
                        <span className={styles.skillBadge}><FaPhp style={{ color: "#777bb4" }} /> Laravel</span>
                    </div>
                </div>

                <div className={styles.skillGroup}>
                    <h3>API & Sécurité</h3>
                    <div className={styles.skillCloud}>
                        <span className={styles.skillBadge}><FaLink style={{ color: "#2563eb" }} /> API REST</span>
                        <span className={styles.skillBadge}><FaLock style={{ color: "#0f766e" }} /> JWT</span>
                        <span className={styles.skillBadge}><FaLock style={{ color: "#0f766e" }} /> RBAC</span>
                        <span className={styles.skillBadge}><FaLock style={{ color: "#0f766e" }} /> HTTPS</span>
                        <span className={styles.skillBadge}><FaBuilding style={{ color: "#475569" }} /> MVC</span>
                        <span className={styles.skillBadge}><FaBuilding style={{ color: "#475569" }} /> Three-Tier</span>
                        <span className={styles.skillBadge}><FaBuilding style={{ color: "#475569" }} /> Microservices</span>
                    </div>
                </div>

                <div className={styles.skillGroup}>
                    <h3>Mobile & Frontend</h3>
                    <div className={styles.skillCloud}>
                        <span className={styles.skillBadge}><FaMobile style={{ color: "#334155" }} /> Mobile</span>
                        <span className={styles.skillBadge}><SiFlutter style={{ color: "#47c5fb" }} /> Flutter</span>
                        <span className={styles.skillBadge}><FaReact style={{ color: "#61dafb" }} /> React.js</span>
                        <span className={styles.skillBadge}><FaAngular style={{ color: "#dd0031" }} /> Angular</span>
                        <span className={styles.skillBadge}><FaHtml5 style={{ color: "#e34f26" }} /> HTML5</span>
                        <span className={styles.skillBadge}><FaCss3Alt style={{ color: "#1572b6" }} /> CSS3</span>
                        <span className={styles.skillBadge}><FaJs style={{ color: "#f7df1e" }} /> JavaScript</span>
                        <span className={styles.skillBadge}><FaBootstrap style={{ color: "#7952b3" }} /> Bootstrap</span>
                        <span className={styles.skillBadge}><SiTailwindcss style={{ color: "#06b6d4" }} /> Tailwind CSS</span>
                    </div>
                </div>

                <div className={styles.skillGroup}>
                    <h3>DevOps & Outils</h3>
                    <div className={styles.skillCloud}>
                        <span className={styles.skillBadge}><FaGit style={{ color: "#f05032" }} /> Git</span>
                        <span className={styles.skillBadge}><FaGithub style={{ color: "#24292f" }} /> GitHub</span>
                        <span className={styles.skillBadge}><SiGitlab style={{ color: "#fc6d26" }} /> GitLab</span>
                        <span className={styles.skillBadge}><FaDocker style={{ color: "#2496ed" }} /> Docker</span>
                        <span className={styles.skillBadge}><FaDocker style={{ color: "#2496ed" }} /> Docker Compose</span>
                        <span className={styles.skillBadge}><FaAws style={{ color: "#ff9900" }} /> AWS</span>
                    </div>
                </div>

                <div className={styles.skillGroup}>
                    <h3>Bases de données</h3>
                    <div className={styles.skillCloud}>
                        <span className={styles.skillBadge}><SiMysql style={{ color: "#00758f" }} /> MySQL</span>
                        <span className={styles.skillBadge}><SiPostgresql style={{ color: "#336791" }} /> PostgreSQL</span>
                        <span className={styles.skillBadge}><SiMongodb style={{ color: "#47a248" }} /> MongoDB</span>
                        <span className={styles.skillBadge}><FaDatabase style={{ color: "#f80000" }} /> Oracle</span>
                    </div>
                </div>

                <div className={styles.skillGroup}>
                    <h3>Langues</h3>
                    <div className={styles.skillCloud}>
                        <span className={styles.skillBadge}>🇫🇷 Français (Courant)</span>
                        <span className={styles.skillBadge}>🇬🇧 Anglais (Intermédiaire)</span>
                    </div>
                </div>
            </section>

            <section className={styles.section}>
                <h2>Certifications</h2>
                <div className={styles.certifications}>
                    <div className={styles.certification}>
                        <h4>Certifications Professionnelles</h4>
                        <ul>
                            <li>Certification GALACTIC PROBLEM SOLVER 2024</li>
                            <li>Certification PACAO (Programme d'Appui à la Compétitivité de l'Afrique de l'Ouest) 2024</li>
                            <li>Certification DEFARU Communication 2024</li>
                            <li>Certification LinkedIn - Le leadership transformationnel 2023</li>
                        </ul>
                    </div>
                    <div className={styles.certification}>
                        <h4>Certifications Techniques</h4>
                        <ul>
                            <li><strong>NETACAD</strong> - NDG Linux Essentials | Dakar, Sénégal 2023</li>
                            <li><strong>CODECADEMY</strong> - Learn SQL Course | Dakar, Sénégal 2022</li>
                            <li><strong>CODECADEMY</strong> - UML Fondamentaux | Dakar, Sénégal 2022</li>
                            <li><strong>CODECADEMY</strong> - HTML5 | Dakar, Sénégal 2022</li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
}
