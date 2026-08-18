import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Méthode non autorisée",
    });
  }

  const { nom, email, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: "isylvestre757@gmail.com",
      replyTo: email,
      subject: `Nouveau message de ${nom}`,
      text: `
Nom : ${nom}
Email : ${email}

Message :
${message}
      `,
    });

    return res.status(200).json({
      message: "Email envoyé avec succès",
    });
  } catch (error) {
    console.error("Erreur SMTP :", error);

    return res.status(500).json({
      message: "Erreur lors de l'envoi de l'email",
    });
  }
}