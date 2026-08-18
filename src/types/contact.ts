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

  console.log(nom);
  console.log(email);
  console.log(message);

  return res.status(200).json({
    message: "Données reçues",
  });
}