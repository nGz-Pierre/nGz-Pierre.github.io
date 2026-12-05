# Portfolio — Pierre Esnée

Site portfolio personnel hébergé sur **GitHub Pages** : [https://ngz-pierre.github.io](https://ngz-pierre.github.io)

## Contenu
- **Présentation & parcours** : reconversion vers le développement logiciel (Desktop, Web Full-Stack & Automatisation), développement assisté par IA encadré par audits sécurité et **701 tests automatisés**, entrée en formation prévue en janvier 2027.
- **Projet #1 — Opti&Clean (`v3.0.1`, livré)** : surveillance temps réel et utilitaire d'entretien prudent Windows 11 en C# / .NET 10 avec interface WPF Fluent (thèmes clair, sombre, Matrix ; Win32, WMI, NVML, durcissement sécurité, 66 tests xUnit).
- **Projet #2 — SauvegardesApp (`v1.0.1`, livré)** : application desktop Windows 11 de sauvegarde chiffrée et automatisée 3-2-1 en C# / .NET 10 LTS + WPF-UI pilotant `restic` 0.20.0 (DPAPI, mode veille USB `--watch`, garde-fou anti-rançongiciel, audit Claude Security et 373 tests xUnit).
- **Projet #3 — Patristats (`Bêta V1.5`, bêta privée)** : SaaS web full-stack de suivi et d'analyse patrimoniale (Next.js 15, TypeScript strict, Prisma, Supabase PostgreSQL + 2FA/RLS, workflow n8n pour 17 actifs non cotés, sauvegardes AES-256-GCM, 6 audits et 262 tests : 251 Vitest + 11 parcours Playwright E2E).
- **Workflow en validation — Agent Mails IA** : consolidation multi-boîtes (Gmail & Hotmail) connectée aux connecteurs Claude (Gmail, Agenda, Drive) avec tri par libellés, brouillons validés humainement (*human-in-the-loop*) et garde-fous anti *prompt injection*.

## Stack technique du site
- HTML5 / CSS3 / JavaScript Vanilla (zéro dépendance, architecture pilotée par `data/portfolio-data.js`)
- Bilingue **FR / EN** & thème **Sombre / Clair** calibré **WCAG AA**
- Accessible clavier (`Tab` focus trap, `tablist` ARIA, `prefers-reduced-motion`)
