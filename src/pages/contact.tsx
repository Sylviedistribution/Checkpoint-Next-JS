import styles from "@/styles/Contact.module.css";

export default function Contact() {
  return (
    <section className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Parlons de votre projet</h1>
        <p>
          Je reponds rapidement aux demandes de mission freelance, stage et
          collaboration produit.
        </p>
      </div>

      <div className={styles.grid}>
        <article className={styles.card}>
          <h2>Coordonnees</h2>
          <ul>
            <li>Email: isylvestre757@gmail.com</li>
            <li>Localisation: Dakar, Senegal</li>
            <li>Disponibilite: Immediate</li>
          </ul>
          <div className={styles.links}>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </article>

        <article className={styles.card}>
          <h2>Envoyer un message</h2>
          <form className={styles.form}>
            <label>
              Nom
              <input type="text" placeholder="Votre nom" />
            </label>
            <label>
              Email
              <input type="email" placeholder="vous@email.com" />
            </label>
            <label>
              Message
              <textarea rows={5} placeholder="Decrivez votre besoin" />
            </label>
            <button type="submit">Envoyer</button>
          </form>
        </article>
      </div>
    </section>
  );
}