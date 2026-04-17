export interface Experience {
  role: string;
  period: string;
  workplace: string;
  contractType: string;
  points: string[];
}

export interface Education {
  title: string;
  period: string;
  school: string;
  mention: string;
}

export const professionalSummary =
  "Developpeur Full Stack specialise en developpement d'applications mobiles et conception d'API REST securisees. Experience concrete dans l'integration de solutions de paiement mobile (Wave, Orange Money, cartes bancaires), la gestion des transactions securisees et l'optimisation de performances sur des plateformes a forte volumetrie. Habitue aux architectures backend structurees, a la securisation par JWT/RBAC et a la containerisation avec Docker. Forte capacite d'adaptation aux environnements JavaScript modernes (React, ecosysteme Node.js).";

export const experiences: Experience[] = [
  {
    role: "Developpeur Fullstack",
    period: "Juillet 2025 - Octobre 2025",
    workplace: "SENCSU, Dakar, Senegal",
    contractType: "Prestataire (Projet National d'Etat)",
    points: [
      "Developpement et maintenance d'API REST securisees pour deux plateformes critiques (GESTAM & SITFAC) dans un environnement a forte volumetrie de donnees.",
      "Mise en place d'un controle d'acces RBAC et gestion securisee des routes.",
      "Optimisation de la couche base de donnees MySQL par restructuration des requetes, ajout de la pagination et amelioration des performances.",
      "Conception de modules backend structures, inspires d'architectures microservices.",
      "Collaboration avec l'equipe QA, les DevOps et les PO pour garantir qualite, stabilite et conformite.",
    ],
  },
  {
    role: "Developpeur Web/Mobile",
    period: "Mars 2024 - Juin 2024",
    workplace: "Ma Petite Robe En Wax, Dakar, Senegal",
    contractType: "Contrat d'apprentissage",
    points: [
      "Developpement et refonte complete de l'application mobile avec Flutter (Android / iOS).",
      "Conception d'un backend Laravel (MVC + Sanctum) exposant des API REST.",
      "Integration de solutions de paiement securisees avec Paytech (Wave, MasterCard, Orange Money).",
    ],
  },
];

export const educations: Education[] = [
  {
    title: "Master en Ingenierie Logicielle",
    period: "Fevrier 2025 - En cours",
    school: "GOMYCODE, En ligne",
    mention: "Mention: en cours",
  },
  {
    title: "Licence en Ingenierie Logicielle",
    period: "Decembre 2021 - Decembre 2024",
    school: "Institut Superieur d'Informatique, Dakar, Senegal",
    mention: "Mention: Felicitations (Haute Distinction)",
  },
];
