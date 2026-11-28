# Triple Audit Pro — Portfolio de Pierre Esnée (28/11/2026)

Synthèse conservée pour la prochaine session (post-intégration **Patristats Fast MVP v1.1** + 6 captures).

## Notes par domaine
- **Directeur Artistique UI/UX & Design** : **7,4 / 10**
- **Tech Recruiter & Hiring Manager** : **7,2 / 10** *(potentiel **9+ / 10** dès CV + GitHub/démo + cible clarifiée)*
- **Principal Front-End (Perf / WCAG 2.1 AA / SEO / Sécurité)** : **6,7 / 10**

## Priorités P0 à traiter à la reprise
1. **Vie privée** : masquer le fragment d'email (`...atri84@gmail.com`) visible en bas à gauche de `assets/patristats/01-situation-or-mauve.jpg` (et vérifier `02-fiscalite-retraite-emeraude.jpg`).
2. **Crédibilité recrutement** :
   - Masquer le bouton *"CV PDF — bientôt disponible"* du Hero tant que `cvUrl` est vide, puis déposer le CV + publier au moins le dépôt GitHub d'`Opti&Clean` (+ démo ou module open-source Patristats).
   - Remplacer *"4 spécialistes : Quant/CGP 8,2/10..."* par *"auto-revues critiques multi-angles"* + 1 exemple concret de bug corrigé par toi par projet.
   - Remplacer la sur-vente *"Mobile"* par *"Web Full-Stack (Mobile-first)"*, préciser `janvier 2027`, contrat recherché (alternance/stage/junior), ville/remote, parcours antérieur (compétences transférables) et email pro (à la place de `ngz_44@hotmail.fr`).
3. **Design & Lisibilité** :
   - Garder `order: 2/1` sur `.feature-project.reversed` mais repasser `text-align: left` + `justify-content: flex-start` + `align-items: start`.
   - Titrer `"Patristats Fast"`, alléger `summary` & `highlights` de ~45 % (parité avec Opti&Clean), supprimer le doublon `"EN DÉVELOPPEMENT"` (`app.js:226-228`).
   - Mettre à jour les 4 `pillars` et les 7 `orbitBadges` pour inclure `TypeScript`, `Next.js`, `PostgreSQL/RLS`, `Vitest` (103 tests au total), et remplacer les 4 emojis des Piliers par des SVG dorés.
4. **SEO, Perf & WCAG 2.1 AA** :
   - Pré-remplir le contenu FR dans `index.html` + `<noscript>`, `canonical`, `og:url`, JSON-LD `Person`.
   - Ajouter Skip Link (`#main-content`), `tabindex="0"` sur `#modal-body`, conserver le focus sur l'onglet actif au clic dans `renderModal`, corriger les contrastes light mode (`--success: #065f46`, `.badge-dev: var(--accent)`).
   - Retirer `Plus Jakarta Sans:800` et `filter: blur(110px)` sur `.bg-orb`, ajouter `aria-live="polite"`, `inert` sur l'arrière-plan des modales, fond `#090b10` (à la place de `#0c1322`) sur les cadres d'images, et améliorer le mobile 375px (CTA visible, visuel au-dessus du texte, cibles 44 px, swipe Lightbox).
