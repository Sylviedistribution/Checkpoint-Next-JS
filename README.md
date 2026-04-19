# Portfolio Next.js - Sylvestre

Portfolio personnel construit avec Next.js (Pages Router), TypeScript, CSS Modules et React Icons.

Objectif: presenter mon profil, mes competences, mes projets et mes informations de contact dans une interface moderne, responsive et propre.

## Fonctionnalites

- Page d'accueil stylisee avec hero section et CTA.
- Navigation globale avec layout commun.
- Page CV complete:
	- Resume professionnel
	- Experiences professionnelles
	- Education
	- Competences sous forme de badges horizontaux avec icones colorees
	- Certifications
	- Bouton de telechargement du CV en PDF
- Page Projets:
	- Liste de projets uniformisee
	- Cartes cliquables
	- Badges technologies avec icones
	- Images optimisees avec `next/image` + fallback visuel
- Pages detail projet dynamiques (`/projects/[name]`):
	- Bannière image
	- Description approfondie
	- Fonctionnalites cles
	- Ce que j'ai mis en place
	- Carrousel d'images
- Page Contact (UI prete pour brancher un envoi email reel).
- Page Centres d'interet.

## Stack technique

- Next.js 16 (Pages Router)
- React 19
- TypeScript
- CSS Modules
- react-icons

## Lancer le projet en local

1. Installer les dependances:

```bash
npm install
```

2. Demarrer le serveur de developpement:

```bash
npm run dev
```

3. Ouvrir dans le navigateur:

```text
http://localhost:3000
```

## Scripts disponibles

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Structure principale

```text
src/
	components/
		ProjectItem.tsx
		Project-[name].tsx
		SiteLayout.tsx
	pages/
		index.tsx
		cv.tsx
		contact.tsx
		centresInterets.tsx
		projects/
			index.tsx
			[name].tsx
	styles/
		*.module.css
		globals.css
	utils/
		projects.js
		cvData.ts
		projectSlug.ts
	types/
		project.ts
```

## Donnees projets

Les donnees sont centralisees dans `src/utils/projects.js`.

Chaque projet est normalise automatiquement (slug, id, bannerImage, sections detail, gallery) pour garder un rendu uniforme dans:

- la grille des projets
- les pages detail projet

## Gestion des images et du CV PDF

- Les visuels des projets utilisent `next/image` pour un chargement plus fiable et optimise.
- Si une image projet est manquante, un fallback est applique automatiquement.
- Pour activer le bouton de telechargement du CV, ajouter votre PDF ici:

```text
public/documents/CV-Sylvestre-IBOMBO-GAKOSSO.pdf
```

## Prochaine etape recommandee

Brancher le formulaire de contact sur une API route (`src/pages/api/contact.ts`) avec un provider d'email (Resend, SendGrid, etc.) pour recevoir des messages reels.

## Deployment

Le projet peut etre deploye sur Vercel:

1. Push sur GitHub
2. Import du repository dans Vercel
3. Build automatique

---

Developpe par Sylvestre IBOMBO GAKOSSO.
