# Portfolio — Pierre Esnée

Site portfolio personnel hébergé sur **GitHub Pages** : [https://ngz-pierre.github.io](https://ngz-pierre.github.io)

## Contenu
- **Présentation & parcours** : 20 ans dans l'automobile (technique, métiers de l'artisanat, dont plus de 5 ans responsable d'atelier carrosserie), développeur junior en reconversion (logiciels Windows, web et automatisation), formation de 3 mois au Wagon à partir de janvier 2027 pour consolider les bases et maîtriser mon sujet avec l'aide de l'IA, **1 693 tests automatisés**. Recherche un poste junior dès avril 2027, Nantes (40 km), télétravail 1 jour/semaine.
- **Projet #1 — Opti&Clean (`v3.2.1`, livré)** : utilitaire Windows 11 de surveillance et d'entretien prudent en C# / .NET 10 (WPF, 3 thèmes, services allégés en sécurité, bilan de santé avec bouton « Résoudre », 109 tests xUnit).
- **Projet #2 — RestSave (`v1.3.6`, livré ; anciennement SauvegardesApp)** : sauvegarde chiffrée et automatisée 3-2-1 pour Windows 11 en C# / .NET 10 avec `restic` (une seule fenêtre, surveillance du disque USB, mise en coffre vérifiée, protection anti-rançongiciel, 727 tests xUnit).
- **Projet #3 — Patristats (`Bêta V1.5`, bêta privée)** : application web de suivi de patrimoine (Next.js, TypeScript, Prisma, Supabase PostgreSQL, workflow n8n pour 17 actifs non cotés, 474 tests : 455 Vitest + 19 parcours Playwright).
- **Projet #4 — DashNAS (`v3.3.1`, livré)** : tableau de bord web pour NAS QNAP en Python et JavaScript, sans dépendance (alertes de panne, mises à jour, sauvegardes et stacks Docker en un clic, à la place de Portainer, 383 tests).
- **Suite d'agents IA** : agent e-mails actif (tri, résumés, brouillons) toujours sous validation humaine, Hermes (agent avec modèle d'IA local, sur NAS) en service.

Les audits de sécurité cités sur le site ont été réalisés par IA (skill Claude Security d'Anthropic), sans audit humain externe à ce stade.

## Stack technique du site
- HTML5 / CSS3 / JavaScript Vanilla (zéro dépendance, architecture pilotée par `data/portfolio-data.js`)
- Polices hébergées sur le site (`fonts/`, licences OFL), aucun appel à Google Fonts
- Bilingue **FR / EN** & thème **Sombre / Clair** calibré **WCAG AA**
- Accessible clavier (`Tab` focus trap, `tablist` ARIA, `prefers-reduced-motion`)
