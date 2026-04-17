import Link from "next/link";
import { useRouter } from "next/router";
import styles from "@/styles/SiteLayout.module.css";

type SiteLayoutProps = {
  children: React.ReactNode;
};

const links = [
  { href: "/", label: "Accueil" },
  { href: "/projects", label: "Projets" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" },
  { href: "/centresInterets", label: "Centres d'interet" },
];

export default function SiteLayout({ children }: SiteLayoutProps) {
  const router = useRouter();

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.brand}>Sylvestre Portfolio</div>
        <nav className={styles.nav}>
          {links.map((link) => {
            const active =
              link.href === "/projects"
                ? router.pathname.startsWith("/projects")
                : router.pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.link} ${active ? styles.active : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>Disponible pour des missions freelance et CDI.</p>
      </footer>
    </div>
  );
}