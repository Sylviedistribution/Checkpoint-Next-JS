import Head from "next/head";
import Link from "next/link";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Portfolio | Sylvestre Ibombo</title>
        <meta
          name="description"
          content="Portfolio de Sylvestre, developpeur full stack mobile et web, specialise API REST securisees."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <section className={styles.hero}>
        <p className={styles.kicker}>Portfolio 2026</p>
        <h1>
          Je conçois des produits web et mobile fiables, rapides et orientés
          business.
        </h1>
        <p className={styles.subtitle}>
          Développeur Full Stack avec une forte expertise en API sécurisées,
          paiement mobile et performances backend.
        </p>

        <div className={styles.actions}>
          <Link href="/projects" className={styles.primaryButton}>
            Voir mes projets
          </Link>
          <Link href="/contact" className={styles.secondaryButton}>
            Discuter d&apos;une mission
          </Link>
        </div>

        <div className={styles.metrics}>
          <article>
            <h2>12+</h2>
            <p>Projets livrés</p>
          </article>
          <article>
            <h2>3</h2>
            <p>Domaines clés: Web, Mobile, API</p>
          </article>
          <article>
            <h2>100%</h2>
            <p>Approche orientée qualité et sécurité</p>
          </article>
        </div>
      </section>

      <section className={styles.grid}>
        <article className={styles.panel}>
          <h3>Ce que je construis</h3>
          <p>
            Applications React/Next.js, backends Node.js/Laravel et apps mobile
            Flutter avec architecture claire et maintenable.
          </p>
        </article>
        <article className={styles.panel}>
          <h3>Ce qui me distingue</h3>
          <p>
            Conception API sécurisée JWT/RBAC, intégration de paiements et
            optimisation SQL pour les environnements à forte charge.
          </p>
        </article>
      </section>
    </>
  );
}
