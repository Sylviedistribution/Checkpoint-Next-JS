import { useEffect, useState } from "react";
import styles from "@/styles/Notification.module.css";
import Notification from "@/types/notification";

export default function NotificationBox({
  type,
  color,
  message,
}: Notification) {
  const [visible, setVisible] = useState(true);

  // Disparition automatique après 5 secondes
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) {
    return null;
  }

  const getIcon = () => {
    switch (type.toLowerCase()) {
      case "succès":
      case "success":
        return <span aria-hidden="true">✓</span>;

      case "erreur":
      case "error":
        return <span aria-hidden="true">✕</span>;

      case "attention":
      case "warning":
        return <span aria-hidden="true">⚠</span>;

      default:
        return <span aria-hidden="true">ⓘ</span>;
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.icon} style={{ color }}>
        {getIcon()}
      </div>

      <div className={styles.content}>
        <h1>{type}</h1>
        <p>{message}</p>
      </div>

      <button
        type="button"
        className={styles.close}
        onClick={() => setVisible(false)}
        aria-label="Fermer la notification"
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  );
}