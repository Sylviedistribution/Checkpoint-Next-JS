import type { FormEvent } from "react";
import { useState } from "react";
import styles from "@/styles/Contact.module.css";
import NotificationBox from "@/components/NotificationBox";

export default function Contact() {
  const [notification, setNotification] = useState<{
    type: string;
    color: string;
    message: string;
  } | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const nom = data.get("nom") as string;
    const email = data.get("email") as string;
    const message = data.get("message") as string;

    try {
      await sendEmail(nom, email, message);

      // Vider les champs
      form.reset();

      // Afficher la notification
      setNotification({
        type: "Succès",
        color: "green",
        message: "Votre message a été envoyé avec succès.",
      });

    } catch (error) {
      console.error(error);

      setNotification({
        type: "Erreur",
        color: "red",
        message: "Impossible d'envoyer votre message.",
      });
    }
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

    const text = await response.text();

    console.log("STATUS :", response.status);
    console.log("RESPONSE :", text);

    if (!response.ok) {
      throw new Error(`Erreur API ${response.status}: ${text}`);
    }

    console.log("Message envoyé :", text);
  }

  console.log(notification);
  
  return (
    <section className={styles.page}>

      {notification && (
        <NotificationBox
          type={notification.type}
          color={notification.color}
          message={notification.message}
        />
      )}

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
            <a
              href="https://github.com/Sylviedistribution"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/igs-568510220/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </article>

        <article className={styles.card}>
          <h2>Envoyer un message</h2>

          <form onSubmit={submit} className={styles.form}>

            <label>
              Nom
              <input
                name="nom"
                type="text"
                placeholder="Votre nom"
                required
              />
            </label>

            <label>
              Email
              <input
                name="email"
                type="email"
                placeholder="vous@email.com"
                required
              />
            </label>

            <label>
              Message
              <textarea
                name="message"
                rows={5}
                placeholder="Decrivez votre besoin"
                required
              />
            </label>

            <button type="submit">
              Envoyer
            </button>

          </form>
        </article>

      </div>
    </section>
  );
}