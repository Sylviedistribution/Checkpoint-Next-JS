import styles from "@/styles/CentresInterets.module.css";

const interests = [
	{
		title: "Veille technologique",
		description:
			"J'explore regulierement les tendances React, Next.js, securite API et DevOps moderne.",
	},
	{
		title: "Design produit",
		description:
			"J'aime transformer des besoins metier en interfaces lisibles, orientees experience utilisateur.",
	},
	{
		title: "Systemes de paiement",
		description:
			"Je me passionne pour les integrations de paiement robustes et la fiabilite transactionnelle.",
	},
	{
		title: "Partage de connaissances",
		description:
			"Documentation, mentoring et echanges d'equipe font partie de ma maniere de travailler.",
	},
];

export default function CentresInterets() {
	return (
		<section className={styles.page}>
			<header className={styles.header}>
				<h1>Centres d&apos;interet</h1>
				<p>
					Ce qui me motive au quotidien au-dela de l'ecriture de code.
				</p>
			</header>

			<div className={styles.grid}>
				{interests.map((interest) => (
					<article key={interest.title} className={styles.card}>
						<h2>{interest.title}</h2>
						<p>{interest.description}</p>
					</article>
				))}
			</div>
		</section>
	);
}