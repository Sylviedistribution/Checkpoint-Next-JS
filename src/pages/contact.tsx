import type { FormEvent } from "react";
import styles from "@/styles/Contact.module.css";

interface ContactFormValues {
  nom: FormDataEntryValue | null;
  email: FormDataEntryValue | null;
  message: FormDataEntryValue | null;
}

async function submit(e: FormEvent<HTMLFormElement>): Promise<void> {
  e.preventDefault();

  const form = e.currentTarget;
  const data = new FormData(form);

  let nom = data.get("nom") as string;
  let email = data.get("email") as string;
  let message = data.get("message") as string;

  await sendEmail(nom, email, message);

  form.reset(); //Vider les champs

}

async function sendEmail(
  nom: string,
  email: string,
  message: string
): Promise<void> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nom,
      email,
      message,
    }),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de l'envoi du message");
  }

  const result = await response.json();
  console.log(result);
}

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
            <a href="https://github.com/Sylviedistribution" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/igs-568510220/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </article>

        <article className={styles.card}>
          <h2>Envoyer un message</h2>
          <form onSubmit={submit} className={styles.form}>
            <label>
              Nom
              <input name="nom" type="text" placeholder="Votre nom" />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="vous@email.com" />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} placeholder="Decrivez votre besoin" />
            </label>
            <button type="submit">Envoyer</button>
          </form>
        </article>
      </div>
    </section>
  );
}