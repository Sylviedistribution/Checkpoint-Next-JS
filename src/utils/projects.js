function slugifyProjectName(name) {
    return name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function buildLongDescription(project) {
    return `${project.description} Le projet a ete structure avec une logique modulaire afin de faciliter les evolutions fonctionnelles, la maintenance et la stabilite dans le temps.`;
}

function buildKeyFeatures(project) {
    return [
        `Experience utilisateur optimisee pour une application ${project.type.toLowerCase()}.`,
        "Architecture claire pour faciliter les iterations produit.",
        `Integration de ${project.technologies.length} technologies principales.`,
        "Gestion des cas fonctionnels critiques avec une approche orientee fiabilite.",
    ];
}

function buildImplementationHighlights(project) {
    return [
        "Definition d'une structure de code reutilisable et maintenable.",
        "Mise en place d'une logique metier isolee pour simplifier les tests et corrections.",
        `Utilisation de la stack: ${project.technologies.map((tech) => tech.name).join(", ")}.`,
    ];
}

const rawProjects = [

    {
        name: "Trello-like Todo List (Drag & Drop)",
        type: "Web App",
        description: "Application de gestion de tâches inspirée de Trello, permettant l’organisation des tâches via des colonnes et un système de drag & drop fluide pour une meilleure productivité.",
        image: "/images/todo-list/todo1.png",
        date: "2025",
        url: "",
        technologies: [
            { name: "React", icon: "react" },
            { name: "Redux", icon: "redux" },
            { name: "React-Bootstrap", icon: "react-bootstrap" }
        ]
    },

    {
        name: "Portfolio personnel",
        type: "Web Design",
        description: "Portfolio personnel développé pour présenter mes compétences et projets à travers une interface simple, responsive et structurée en HTML, CSS et JavaScript.",
        image: "/images/portfolio/portfolio1.png",
        date: "2025",
        url: "",
        technologies: [
            { name: "HTML", icon: "html" },
            { name: "CSS", icon: "css" },
            { name: "JavaScript", icon: "javascript" }
        ]
    },

    {
        name: "Plateforme de tickets avec QR Code",
        type: "Web App",
        description: "Plateforme de gestion et de vente de tickets intégrant la génération et la validation de QR codes pour sécuriser et automatiser le contrôle d’accès.",
        image: "/images/eticket/eticket1.png",
        date: "2025",
        url: "",
        technologies: [
            { name: "React", icon: "react" },
            { name: "Laravel", icon: "laravel" },
            { name: "MySQL", icon: "mysql" }
        ]
    },

    {
        name: "Ma Petite Robe En Wax",
        type: "Mobile App",
        description: "Application mobile orientée mode permettant la personnalisation de vêtements avec une expérience interactive et une intégration d’éléments 3D.",
        image: "/images/mprew/mprew1.jpg",
        date: "2024",
        url: "",
        technologies: [
            { name: "Flutter", icon: "flutter" },
            { name: "Laravel", icon: "laravel" },
            { name: "MySQL", icon: "mysql" }
        ]
    },

    {
        name: "Mia Dreams",
        type: "Website",
        description: "Site vitre de l'entreprise Mia Dreams destiné à mettre en avant repr2senter la marque, enforcer son branding et exposer son catalogue.",
        image: "/images/mia-dreams/mia-dreams1.png",
        date: "2024",
        url: "https://mia-dreams.com/",
        technologies: [
            { name: "Flutter", icon: "flutter" },
            { name: "Laravel", icon: "laravel" },
            { name: "Bootstrap", icon: "bootstrap" }
        ]
    },

    {
        name: "PokéWeather",
        type: "Mobile App",
        description: "Application météo interactive inspirée de l’univers Pokémon, transformant les données climatiques en représentations visuelles dynamiques.",
        image: "/images/pokeweather/pokeweather1.png",
        date: "2024",
        url: "",
        technologies: [
            { name: "Flutter", icon: "flutter" },
            { name: "Dart", icon: "dart" },
            { name: "OpenWeather API", icon: "openweather api" }
        ]
    },

    // {
    //     name: "Pipeline DevOps CI/CD",
    //     type: "DevOps",
    //     description: "Mise en place d’un pipeline CI/CD automatisé intégrant build, analyse qualité et monitoring pour optimiser le cycle de livraison logiciel.",
    //     image: "/images/devops-pipeline.png",
    //     date: "2024",
    //     url: "",
    //     technologies: [
    //         { name: "Jenkins", icon: "jenkins" },
    //         { name: "Maven", icon: "maven" },
    //         { name: "SonarQube", icon: "sonarqube" },
    //         { name: "ELK", icon: "elk" }
    //     ]
    // },

    {
        name: "TER Reservation",
        type: "Web App",
        description: "Application de réservation de billets de train avec gestion des utilisateurs et des réservations dans un système structuré et sécurisé.",
        image: "/images/ter/ter1.png",
        date: "2024",
        url: "",
        technologies: [
            { name: "Laravel", icon: "laravel" },
            { name: "MySQL", icon: "mysql" }
        ]
    },

    // {
    //     name: "Application bancaire",
    //     type: "FinTech",
    //     description: "Système de gestion bancaire permettant la gestion des comptes, opérations financières et suivi des transactions utilisateur.",
    //     image: "/images/bank-app.png",
    //     date: "2024",
    //     url: "",
    //     technologies: [
    //         { name: "Laravel", icon: "laravel" },
    //         { name: "MySQL", icon: "mysql" }
    //     ]
    // },

    {
        name: "Blog dynamique",
        type: "Web App",
        description: "Plateforme de blog avec gestion des articles, commentaires et interface d’administration pour la publication de contenu dynamique.",
        image: "/images/blog/blog1.png",
        date: "2024",
        url: "",
        technologies: [
            { name: "Laravel", icon: "laravel" },
            { name: "MySQL", icon: "mysql" }
        ]
    },

    // {
    //     name: "Système de parrainage",
    //     type: "Desktop App",
    //     description: "Application desktop de gestion de parrainage permettant le suivi des parrains et filleuls, avec affichage dynamique et statistiques détaillées.",
    //     image: "/images/parrainage-javafx.png",
    //     date: "2024",
    //     url: "",
    //     technologies: [
    //         { name: "Java", icon: "java" },
    //         { name: "JavaFX", icon: "javafx" },
    //         { name: "Scene Builder", icon: "scene builder" }
    //     ]
    // },

    // {
    //     name: "Réservation d’hôtel",
    //     type: "Web App",
    //     description: "Application de réservation hôtelière permettant la gestion des chambres, des disponibilités et des réservations utilisateurs.",
    //     image: "/images/hotel-flask.png",
    //     date: "2023",
    //     url: "",
    //     technologies: [
    //         { name: "Flask", icon: "flask" },
    //         { name: "Python", icon: "python" },
    //         { name: "PostgreSQL", icon: "postgresql" }
    //     ]
    // },

    // {
    //     name: "Système de gestion d’hôtel (C)",
    //     type: "System Programming",
    //     description: "Application console développée en C pour la gestion des clients, chambres et réservations dans un système hôtelier structuré.",
    //     image: "/images/hotel-c.png",
    //     date: "2023",
    //     url: "",
    //     technologies: [
    //         { name: "C", icon: "c" }
    //     ]
    // }
];

const projects = rawProjects.map((project) => ({
    ...project,
    id: project.id ?? slugifyProjectName(project.name),
    slug: project.slug ?? slugifyProjectName(project.name),
    bannerImage: project.bannerImage ?? project.image,
    longDescription: project.longDescription ?? buildLongDescription(project),
    keyFeatures: project.keyFeatures ?? buildKeyFeatures(project),
    implementationHighlights:
        project.implementationHighlights ?? buildImplementationHighlights(project),
    gallery:
        project.gallery && project.gallery.length > 0
            ? project.gallery
            : [project.image, project.image, project.image],
}));

export default projects;