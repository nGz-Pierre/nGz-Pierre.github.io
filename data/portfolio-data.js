window.PORTFOLIO_DATA = {
  profile: {
    initials: "PE",
    name: "Pierre Esnée",
    // Pense à remplacer par une adresse pro (ex. pierre.esnee@...) avant diffusion publique :
    email: "ngz_44@hotmail.fr",
    githubUrl: "https://github.com/nGz-Pierre",
    linkedinUrl: "https://www.linkedin.com/in/pierre-esnee-90884497/",
    // Dépose ton CV dans assets/CV-Pierre-Esnee.pdf puis renseigne "assets/CV-Pierre-Esnee.pdf" ici :
    cvUrl: "",
    helloPrefix: {
      fr: "Bonjour, je suis",
      en: "Hello, I am"
    },
    availability: {
      // Pense à préciser ta ville/mobilité et le contrat visé (alternance / stage / poste junior) :
      fr: "Reconversion Tech · Entrée en formation janvier 2027 — Desktop & Web Full-Stack",
      en: "Career Changer in Tech · Training starting January 2027 — Desktop & Full-Stack Web"
    },
    heroTitle: {
      fr: {
        prefix: "Développement ",
        accent: "logiciel & web full-stack",
        suffix: ", du système au SaaS."
      },
      en: {
        prefix: "Building ",
        accent: "desktop & full-stack web",
        suffix: " software, from system tools to SaaS."
      }
    },
    roles: {
      fr: [
        "Applications Desktop C# / .NET 8",
        "SaaS Web Full-Stack (Next.js / TypeScript)",
        "Cap 2027 : Automatisation & Agrégation de données"
      ],
      en: [
        "C# / .NET 8 Desktop Applications",
        "Full-Stack Web SaaS (Next.js / TypeScript)",
        "2027 Focus: Automation & Data Aggregation"
      ]
    },
    heroSubtitle: {
      fr: "Je conçois des applications utiles de bout en bout — de l'utilitaire Windows natif au SaaS financier — en combinant développement assisté par IA, architecture modulaire, sécurité et 124 tests automatisés.",
      en: "I build practical end-to-end applications — from native Windows tools to financial SaaS — combining AI-assisted engineering, modular architecture, security hardening and 124 automated tests."
    }
  },

  about: {
    bio: {
      fr: "Issu d'un parcours hors informatique initiale et en reconversion active, j'assume pleinement mon utilisation de l'IA comme levier de réalisation et d'apprentissage. Mon rôle : définir le besoin métier, structurer l'architecture, challenger chaque choix technique, traquer les failles sécurité et vérifier par les tests. Dès janvier 2027, j'entre en formation pour consolider mes fondamentaux informatiques et monter en puissance sur l'automatisation et l'agrégation de données.",
      en: "Transitioning into software development from a non-CS background, I openly use AI as a build and learning accelerator. My focus is defining real user needs, structuring modular architectures, challenging every technical choice, auditing security and validating through automated tests. In January 2027, I begin formal tech training to solidify my CS fundamentals while expanding into workflow automation and data aggregation."
    },
    meta: [
      { label: { fr: "Nom", en: "Name" }, value: { fr: "Pierre Esnée", en: "Pierre Esnée" } },
      { label: { fr: "Parcours", en: "Background" }, value: { fr: "Reconversion Tech · Formation janvier 2027", en: "Career Changer · Training starting Jan 2027" } },
      { label: { fr: "Méthode", en: "Workflow" }, value: { fr: "IA encadrée · Revues sécurité & 124 tests", en: "Guided AI · Security reviews & 124 tests" } },
      // Tu peux préciser ta ville / région et le type de contrat recherché ici :
      { label: { fr: "Cap 2027", en: "2027 Focus" }, value: { fr: "Automatisation & Agrégation de données · France", en: "Automation & Data Aggregation · France" } }
    ],
    // Tu pourras ajouter 1 à 2 expériences antérieures (compétences transférables) dès que ton CV sera finalisé :
    timeline: [
      {
        period: { fr: "Janvier 2027", en: "January 2027" },
        title: { fr: "Entrée en formation + Cap Automatisation & Agrégation", en: "Formal Tech Training + Automation & Data Aggregation" },
        desc: {
          fr: "Consolidation des fondamentaux en ingénierie logicielle et montée en compétence sur l'automatisation de flux et l'agrégation de données (connecteurs, synchronisation, tâches planifiées).",
          en: "Strengthening core software engineering fundamentals while building skills in workflow automation and data aggregation (connectors, synchronization, scheduled jobs)."
        }
      },
      {
        period: { fr: "2026 — En développement", en: "2026 — In Development" },
        title: { fr: "Patristats Fast (MVP v1.1) — SaaS de suivi & analyse patrimoniale", en: "Patristats Fast (MVP v1.1) — Personal Wealth & Investment SaaS" },
        desc: {
          fr: "Conception d'un MVP full-stack (Next.js 15, TypeScript strict, Prisma, Supabase PostgreSQL & Auth/RLS) : 8 enveloppes françaises, onglet Performance/Drawdown, sectoriel GICS, simulateur fiscal & retraite, espace RGPD et 68 tests Vitest.",
          en: "Building a full-stack MVP (Next.js 15, strict TypeScript, Prisma, Supabase PostgreSQL & Auth/RLS): 8 French tax wrappers, Performance/Drawdown analytics, GICS sectors, tax & retirement simulators, GDPR controls and 68 Vitest tests."
        }
      },
      {
        period: { fr: "2026", en: "2026" },
        title: { fr: "Opti&Clean v2.0.3 — Utilitaire natif Windows 11 (.NET 8)", en: "Opti&Clean v2.0.3 — Native Windows 11 utility (.NET 8)" },
        desc: {
          fr: "Premier logiciel livré de bout en bout : télémétrie matérielle native (Win32, WMI, NVML), durcissement sécurité (CWE-427, NTFS ReparsePoint, zéro TOCTOU) et 56 tests unitaires xUnit.",
          en: "First end-to-end shipped desktop app: native hardware telemetry (Win32, WMI, NVML), security hardening (CWE-427, NTFS ReparsePoint, zero TOCTOU) and 56 xUnit unit tests."
        }
      }
    ]
  },

  ui: {
    fr: {
      "nav.home": "Accueil",
      "nav.projects": "Projets",
      "nav.approach": "Démarche",
      "nav.skills": "Stack",
      "nav.about": "Parcours",
      "nav.contact": "Contact",
      "hero.rolePrefix": "Domaines :",
      "hero.ctaProjects": "Voir mes projets",
      "hero.ctaContact": "Me contacter",
      "projects.eyebrow": "RÉALISATIONS",
      "projects.title": "Projets mis en avant",
      "projects.desc": "Conception d'applications de bout en bout : desktop natif Windows, SaaS web full-stack responsive, sécurité et tests automatisés.",
      "approach.eyebrow": "INGÉNIERIE & QUALITÉ",
      "approach.title": "Ma démarche technique",
      "approach.desc": "Quatre principes concrets appliqués aussi bien côté système Windows que sur mes architectures web full-stack.",
      "skills.eyebrow": "ÉCOSYSTÈME TECHNIQUE",
      "skills.title": "Technologies & axes de progression",
      "skills.desc": "Stack pratiquée sur mes deux projets (C# / .NET 8 et Next.js / TypeScript) et cap 2027 vers l'automatisation.",
      "about.eyebrow": "PARCOURS & PROFIL",
      "about.title": "À propos & parcours",
      "about.desc": "Présentation synthétique, repères clés et accès au CV PDF.",
      "about.profileTitle": "Profil",
      "about.timelineTitle": "Repères & réalisations",
      "contact.eyebrow": "CONTACT",
      "contact.title": "Échangeons autour de vos projets",
      "contact.desc": "Recruteur, responsable technique ou équipe produit ? Contactez-moi directement par email ou via LinkedIn et GitHub.",
      "footer.backTop": "Haut de page ↑",
      "btn.caseStudy": "Étude de cas complète →",
      "btn.gallery": "Captures",
      "btn.source": "Code source",
      "btn.demo": "Démo en ligne ↗",
      "btn.cvDownload": "Télécharger le CV (PDF)",
      "btn.cvSoon": "CV PDF — sur demande / bientôt en ligne",
      "btn.copyEmail": "Copier l'email",
      "btn.copied": "Email copié ✓",
      "btn.copyFail": "Copie bloquée — utilisez le lien Email",
      "tab.overview": "Vue d'ensemble",
      "tab.architecture": "Architecture",
      "tab.security": "Sécurité & Qualité",
      "tab.gallery": "Captures",
      "project.featuredLabel": "PROJET LIVRÉ",
      "project.upcomingEyebrow": "SAAS EN DÉVELOPPEMENT",
      "project.upcomingLabel": "EN DÉVELOPPEMENT",
      "caption.zoomHint": "Agrandir",
      "aria.skipMain": "Aller au contenu principal",
      "aria.close": "Fermer",
      "aria.prev": "Image précédente",
      "aria.next": "Image suivante",
      "aria.themeLight": "Passer en thème clair",
      "aria.themeDark": "Passer en thème sombre",
      "aria.langToEn": "Passer le site en anglais",
      "aria.langToFr": "Switch site to French",
      "aria.menuOpen": "Ouvrir le menu de navigation",
      "aria.menuClose": "Fermer le menu de navigation",
      "aria.lightbox": "Visionneuse d'images plein écran",
      "aria.modalTabs": "Sections de l'étude de cas",
      "aria.zoomImage": "Agrandir la capture :",
      "aria.selectThumb": "Afficher la capture"
    },
    en: {
      "nav.home": "Home",
      "nav.projects": "Projects",
      "nav.approach": "Approach",
      "nav.skills": "Stack",
      "nav.about": "Background",
      "nav.contact": "Contact",
      "hero.rolePrefix": "Focus:",
      "hero.ctaProjects": "View projects",
      "hero.ctaContact": "Get in touch",
      "projects.eyebrow": "SELECTED WORK",
      "projects.title": "Featured projects",
      "projects.desc": "End-to-end application engineering: native Windows desktop, responsive full-stack web SaaS, security hardening and automated tests.",
      "approach.eyebrow": "ENGINEERING & QUALITY",
      "approach.title": "How I build software",
      "approach.desc": "Four concrete engineering standards applied across both native Windows software and full-stack web applications.",
      "skills.eyebrow": "TECH ECOSYSTEM",
      "skills.title": "Technologies & growth roadmap",
      "skills.desc": "Core stack used across my two builds (C# / .NET 8 and Next.js / TypeScript) plus my 2027 automation roadmap.",
      "about.eyebrow": "PROFILE & BACKGROUND",
      "about.title": "About & background",
      "about.desc": "Quick overview, key milestones and PDF resume access.",
      "about.profileTitle": "Profile",
      "about.timelineTitle": "Milestones & builds",
      "contact.eyebrow": "CONTACT",
      "contact.title": "Let's talk about your next project",
      "contact.desc": "Recruiter, engineering manager or product team? Reach out directly by email, LinkedIn or GitHub.",
      "footer.backTop": "Back to top ↑",
      "btn.caseStudy": "Read full case study →",
      "btn.gallery": "Screenshots",
      "btn.source": "Source code",
      "btn.demo": "Live demo ↗",
      "btn.cvDownload": "Download Resume (PDF)",
      "btn.cvSoon": "PDF Resume — on request / coming soon",
      "btn.copyEmail": "Copy email",
      "btn.copied": "Email copied ✓",
      "btn.copyFail": "Clipboard blocked — use Email link",
      "tab.overview": "Overview",
      "tab.architecture": "Architecture",
      "tab.security": "Security & Quality",
      "tab.gallery": "Screenshots",
      "project.featuredLabel": "SHIPPED PROJECT",
      "project.upcomingEyebrow": "SAAS IN DEVELOPMENT",
      "project.upcomingLabel": "IN DEVELOPMENT",
      "caption.zoomHint": "Zoom",
      "aria.skipMain": "Skip to main content",
      "aria.close": "Close",
      "aria.prev": "Previous image",
      "aria.next": "Next image",
      "aria.themeLight": "Switch to light theme",
      "aria.themeDark": "Switch to dark theme",
      "aria.langToEn": "Switch site to English",
      "aria.langToFr": "Passer le site en français",
      "aria.menuOpen": "Open navigation menu",
      "aria.menuClose": "Close navigation menu",
      "aria.lightbox": "Fullscreen image viewer",
      "aria.modalTabs": "Case study sections",
      "aria.zoomImage": "Zoom screenshot:",
      "aria.selectThumb": "Show screenshot"
    }
  },

  pillars: [
    {
      num: "01",
      icon: "shield",
      title: { fr: "Sécurité & Isolation by Design", en: "Security & Isolation by Design" },
      desc: {
        fr: "Côté système : durcissement P/Invoke (CWE-427), blocage NTFS ReparsePoint et zéro TOCTOU. Côté web : Auth serveur, CSP nonce, validation Zod, RLS PostgreSQL et RGPD.",
        en: "Systems side: P/Invoke hardening (CWE-427), NTFS ReparsePoint blocking and zero TOCTOU. Web side: server Auth, CSP nonce, Zod validation, PostgreSQL RLS and GDPR."
      }
    },
    {
      num: "02",
      icon: "cpu",
      title: { fr: "Architecture Découplée & Sobriété", en: "Decoupled & Lean Architecture" },
      desc: {
        fr: "Séparation stricte entre logique métier et UI/BDD : appels natifs Win32/WMI/NVML en C# (1,7 Mo) ou moteur financier pur TypeScript isolé du DOM et de Prisma.",
        en: "Strict separation between domain logic and UI/DB: direct Win32/WMI/NVML calls in C# (1.7 MB) or a pure TypeScript financial engine decoupled from DOM and Prisma."
      }
    },
    {
      num: "03",
      icon: "check",
      title: { fr: "124 Tests Automatisés & Revues", en: "124 Automated Tests & Reviews" },
      desc: {
        fr: "56 tests xUnit (sécurité fichiers, SHA-256, structures x64) et 68 tests Vitest (PRU, XIRR, TTWROR, Drawdown, fiscalité FR, parsing CSV) couplés à des revues critiques dédiées.",
        en: "56 xUnit tests (file safety, SHA-256, x64 structs) and 68 Vitest tests (ACB, XIRR, TTWROR, Drawdown, French tax, CSV parsing) paired with structured review passes."
      }
    },
    {
      num: "04",
      icon: "compass",
      title: { fr: "IA Encadrée & Cap 2027", en: "Guided AI & 2027 Roadmap" },
      desc: {
        fr: "Développement assisté par IA en toute transparence, toujours vérifié par des audits, un découpage modulaire, Git et des tests — complété dès janvier 2027 par une formation dédiée.",
        en: "Transparent AI-assisted engineering always validated via audits, modular design, Git and automated tests — paired with formal training starting January 2027."
      }
    }
  ],

  /* Exactement 7 badges alignés avec les 7 câbles SVG du diagramme orbital */
  orbitBadges: [
    "C# / .NET 8",
    "TypeScript",
    "Next.js",
    "PostgreSQL",
    "Win32 / WMI",
    "xUnit/Vitest",
    "Git & Sec"
  ],

  skills: [
    {
      category: { fr: "Desktop & Système (Opti&Clean)", en: "Desktop & Systems (Opti&Clean)" },
      items: ["C#", ".NET 8", "Windows Forms", "Win32 P/Invoke", "WMI / CIM", "NVIDIA NVML", "SHA-256 & NTFS"]
    },
    {
      category: { fr: "Web Full-Stack (Patristats)", en: "Full-Stack Web (Patristats)" },
      items: [
        "TypeScript strict",
        "Next.js 15 / React",
        "Tailwind CSS",
        "Prisma ORM / PostgreSQL",
        "Supabase (Auth & RLS)",
        "Zod / Recharts",
        { fr: "UI Responsive (Mobile-first)", en: "Responsive UI (Mobile-first)" }
      ]
    },
    {
      category: { fr: "Qualité, Sécurité & Cap 2027", en: "Quality, Security & 2027 Focus" },
      items: [
        "xUnit & Vitest (124 tests)",
        { fr: "Sécurité (CWE-427, OWASP, CSP, RGPD)", en: "Security (CWE-427, OWASP, CSP, GDPR)" },
        { fr: "IA Assistée & Revue critique", en: "Guided AI & Critical Review" },
        "Thread-Safety & Verrous SQL",
        "Git & Versioning",
        { fr: "Automatisation & Agrégation (Cap 2027)", en: "Automation & Aggregation (2027 Focus)" }
      ]
    }
  ],

  projects: [
    {
      id: "opticlean",
      status: "shipped",
      featured: true,
      version: "v2.0.3",
      year: "2026",
      repoUrl: "", // Ajoute le lien vers le dépôt GitHub dès que tu le publies
      demoUrl: "",
      name: { fr: "Opti&Clean", en: "Opti&Clean" },
      tagline: {
        fr: "Surveillance temps réel & suite d'entretien prudente pour Windows 11",
        en: "Real-time system monitor & safe maintenance suite for Windows 11"
      },
      summary: {
        fr: "Utilitaire Windows 11 conçu en C# / .NET 8 comme alternative légère (exécutable unique de 1,7 Mo, framework-dependent .NET 8) aux nettoyeurs commerciaux. Combine télémétrie matérielle native et modules d'entretien strictement non destructifs.",
        en: "Windows 11 utility built in C# / .NET 8 as a lightweight (1.7 MB framework-dependent single-file EXE) alternative to commercial cleaners. Combines native hardware telemetry with strictly non-destructive maintenance tools."
      },
      highlights: {
        fr: [
          "Interface unifiée à pages intégrées (thèmes clair/sombre/Matrix, vue compacte, zone de notification 127 car.)",
          "Télémétrie native sans pilote noyau risqué : NVIDIA NVML, WMI MSFT_PhysicalDisk & SMART",
          "Nettoyage prudent par catégories + Maintenance 1 clic + réparateur de raccourcis cassés (.lnk)",
          "Analyseur d'espace disque (PriorityQueue Top 60) & détecteur de doublons SHA-256 en 3 étapes"
        ],
        en: [
          "Unified single-window UI (light/dark/Matrix themes, compact view, 127-char live system tray)",
          "Native hardware telemetry without risky kernel drivers: NVIDIA NVML, WMI PhysicalDisk & SMART",
          "Safe categorized cleanup + 1-click maintenance + automatic/manual broken shortcut repair (.lnk)",
          "Disk space analyzer (PriorityQueue Top 60) & 3-stage SHA-256 duplicate file finder"
        ]
      },
      kpis: [
        { value: { fr: "1,7 Mo", en: "1.7 MB" }, label: { fr: "Single-file .NET 8", en: "Single-file .NET 8" } },
        { value: "56/56", label: { fr: "Tests xUnit", en: "xUnit tests" } },
        { value: "10", label: { fr: "Modules intégrés", en: "Built-in modules" } },
        { value: { fr: "100 %", en: "100%" }, label: { fr: "Natifs Win32/WMI", en: "Native Win32/WMI" } }
      ],
      stack: ["C#", ".NET 8", "WinForms", "Win32 P/Invoke", "NVIDIA NVML", "WMI", "xUnit"],
      screenshots: [
        {
          src: "assets/opticlean/01-tableau-de-bord.jpg",
          caption: {
            fr: "Tableau de bord — CPU/RAM/GPU temps réel, bascule Disque | Réseau et suivi des nettoyages",
            en: "Dashboard — real-time CPU/RAM/GPU curves, Disk | Network switcher and cleanup log"
          }
        },
        {
          src: "assets/opticlean/02-bilan-de-sante.jpg",
          caption: {
            fr: "Bilan de santé global — score sur 100 à travers 7 contrôles en lecture seule",
            en: "Global PC Health Check — 0–100 score across 7 read-only checks"
          }
        },
        {
          src: "assets/opticlean/03-outils-windows-smart.jpg",
          caption: {
            fr: "Outils Windows — point de restauration, SFC/DISM et santé SMART WMI native",
            en: "Windows Tools — restore point, SFC/DISM and native WMI SSD health & SMART"
          }
        },
        {
          src: "assets/opticlean/04-tests-materiel.jpg",
          caption: {
            fr: "Centre de diagnostic matériel — accès centralisé aux outils spécialisés (OCCT, HWiNFO64, DDU…)",
            en: "Hardware diagnostics hub — centralized launcher for OCCT, HWiNFO64, CrystalDiskMark & DDU"
          }
        },
        {
          src: "assets/opticlean/05-theme-matrix.jpg",
          caption: {
            fr: "Thème Matrix (v2.0.3) — palette phosphore centralisée, alertes rouges conservées pour la lisibilité",
            en: "Matrix theme (v2.0.3) — centralized phosphor palette, red alerts kept distinct for readability"
          }
        }
      ],
      caseStudy: {
        problem: {
          fr: "Les nettoyeurs Windows grand public cumulent souvent publicités, télémétrie, nettoyeurs de Registre risqués ou pilotes noyau vulnérables (WinRing0). L'objectif était de bâtir un outil natif, rapide, lisible et strictement respectueux du système.",
          en: "Consumer Windows cleaners often bundle ads, telemetry, risky Registry tweaks or vulnerable kernel drivers (WinRing0). The goal was to build a fast, readable, strictly safe native Windows 11 utility."
        },
        solution: {
          fr: "Application C# / .NET 8 publiée en exécutable unique de 1,7 Mo (framework-dependent .NET 8). Chaque suppression exige confirmation, les navigateurs ouverts sont protégés contre la corruption de cache, et doublons/raccourcis cassés passent uniquement par la Corbeille.",
          en: "A C# / .NET 8 desktop app published as a 1.7 MB framework-dependent single-file executable. Deletions require explicit confirmation, running browsers are protected from cache corruption, and duplicates/broken shortcuts go strictly to the Recycle Bin."
        },
        architecture: {
          fr: [
            "Architecture modulaire séparant UI, Services et Models (`CleanupService`, `CacheDiscoveryService`, `ShortcutRepairService`, `ShellFileOperations`, `MainForm` découpé en classes partielles).",
            "Télémétrie native directe sans PowerShell dans les boucles chaudes : `nvml.dll` (GPU NVIDIA sans admin), WMI `MSFT_PhysicalDisk` & `MSFT_StorageReliabilityCounter`, `GlobalMemoryStatusEx`, `GetProcessIoCounters`, filtrage des cartes VPN/Hyper-V/WSL.",
            "Détection de doublons en 3 passes : regroupement par taille → pré-hash partiel début/fin 64 Ko → SHA-256 intégral.",
            "Gestion du démarrage réversible synchronisée avec les octets binaires `StartupApproved` du Gestionnaire des tâches Windows 11, avec auto-réparation de l'entrée de démarrage si l'application est déplacée."
          ],
          en: [
            "Modular separation across UI, Services and Models (`CleanupService`, `CacheDiscoveryService`, `ShortcutRepairService`, `ShellFileOperations`, partial `MainForm`).",
            "Direct native telemetry avoiding PowerShell overhead: `nvml.dll` (NVIDIA GPU without admin), WMI `MSFT_PhysicalDisk` & `MSFT_StorageReliabilityCounter`, `GlobalMemoryStatusEx`, `GetProcessIoCounters`, and virtual/VPN NIC filtering.",
            "3-stage duplicate detection pipeline: file size grouping → 64 KB head/tail partial hash → full SHA-256 verification.",
            "Reversible startup management synced natively with Windows 11 Task Manager `StartupApproved` binary keys, with self-repair of the startup entry when the app folder is moved."
          ]
        },
        security: {
          fr: [
            "Durcissement anti DLL Sideloading (`CWE-427`) : `[DefaultDllImportSearchPaths(DllImportSearchPath.System32)]` sur tous les P/Invoke (`nvml.dll`, `dwmapi.dll`, `shell32.dll`, `kernel32.dll`) et chemins absolus pour chaque processus lancé (`powershell`, `ipconfig`, `explorer`, `winget`).",
            "Exemple de bug détecté en revue : alignement P/Invoke x64 corrigé sur `SHQUERYRBINFO` (24 octets en x64 vs 20 en x86) et verrouillage thread-safe autour de `nvml.dll`.",
            "Protection NTFS : blocage des `ReparsePoint` (jonctions/symlinks) dès le dossier racine, double contrôle `CreationTime` + `LastWriteTime`, interdiction de `C:\\`, `Windows`, `Program Files` et `AppData`.",
            "Export SMART élevé sans TOCTOU (`FileMode.CreateNew` strictement dans `%TEMP%`), liste blanche regex sur les IDs `winget`, écritures atomiques `.tmp` et 56 tests unitaires xUnit."
          ],
          en: [
            "Anti DLL Sideloading (`CWE-427`): `[DefaultDllImportSearchPaths(DllImportSearchPath.System32)]` enforced on all P/Invoke declarations (`nvml.dll`, `dwmapi.dll`, `shell32.dll`, `kernel32.dll`), plus absolute paths for every launched process (`powershell`, `ipconfig`, `explorer`, `winget`).",
            "Example review catch: fixed x64/x86 P/Invoke struct layout on `SHQUERYRBINFO` (24 bytes on x64 vs 20 on x86) and added thread-safe locking around `nvml.dll`.",
            "NTFS traversal guards: `ReparsePoint` (junction/symlink) blocking including root folders, dual `CreationTime` + `LastWriteTime` age checks, and hard blocks on drive roots, `Windows`, `Program Files` and `AppData`.",
            "Zero-TOCTOU elevated SMART export (`FileMode.CreateNew` restricted to `%TEMP%`), strict regex whitelist on `winget` IDs, atomic `.tmp` writes and 56 xUnit tests."
          ]
        }
      }
    },
    {
      id: "patristats",
      status: "upcoming",
      version: "MVP v1.1",
      year: "2026",
      repoUrl: "",
      demoUrl: "",
      name: {
        fr: "Patristats Fast",
        en: "Patristats Fast"
      },
      tagline: {
        fr: "SaaS web responsive de suivi & analyse patrimoniale multi-enveloppes (PEA, AV, PER, SCPI, CTO, Crypto)",
        en: "Responsive web SaaS for multi-wrapper wealth tracking & analytics (PEA, Life Ins., PER, REITs, Crypto)"
      },
      summary: {
        fr: "Application web SaaS full-stack (en développement actif) pour centraliser un patrimoine diversifié sans connexion bancaire fragile. Réunit moteur financier pur (PRU, XIRR, TTWROR, Drawdown), simulateur fiscal français, cours gratuits et interface Débutant / Expert.",
        en: "Full-stack web SaaS (actively in development) to track diversified wealth without flaky bank sync. Combines a pure financial engine (ACB, XIRR, TTWROR, Drawdown), French tax & retirement simulators, free market quotes and a Beginner / Expert UI."
      },
      highlights: {
        fr: [
          "Onglet Performance complet : périodes 1S→Tout, Drawdown max, perf. mensuelle et sectoriel GICS en transparence",
          "Diagnostic patrimonial automatisé + simulateurs fiscalité & retraite français sur 8 enveloppes (PEA, AV, PER, SCPI…)",
          "Cours EUR auto (Yahoo Finance & CoinGecko), import CSV courtier, catalogues 1 clic et exécution DCA atomique",
          "Socle SaaS : Auth durcie (12 car., CSP nonce), espace /profil RGPD (export JSON/CSV, suppression) et 3 designs UI"
        ],
        en: [
          "Full Performance view: 1W→All windows, Max Drawdown, monthly returns and look-through GICS sector charts",
          "Automated wealth diagnostics + French tax & retirement simulators across 8 wrappers (PEA, Life Ins., PER, REITs…)",
          "Free live EUR quotes (Yahoo Finance & CoinGecko), broker CSV importer, 1-click catalogs and atomic 1-click DCA",
          "SaaS foundation: hardened Auth (12-char, CSP nonce), GDPR /profil center (JSON/CSV export, erasure) and 3 UI themes"
        ]
      },
      kpis: [
        { value: "68/68", label: { fr: "Tests Vitest", en: "Vitest tests" } },
        { value: "8", label: { fr: "Enveloppes FR", en: "Tax wrappers" } },
        { value: "3", label: { fr: "Designs UI", en: "UI themes" } },
        { value: "6", label: { fr: "Tables + RLS", en: "Tables + RLS" } }
      ],
      stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Prisma ORM", "Supabase", "Zod", "Recharts", "Vitest"],
      screenshots: [
        {
          src: "assets/patristats/01-situation-or-mauve.jpg",
          caption: {
            fr: "Tableau de bord Situation (thème Or · Mauve · Noir) — Hero KPI, répartition actifs/comptes et courbe d'évolution",
            en: "Portfolio Overview (Gold · Purple · Black theme) — Hero KPIs, asset/account donuts and wealth evolution chart"
          }
        },
        {
          src: "assets/patristats/05-performance-drawdown.jpg",
          caption: {
            fr: "Onglet Performance — Périodes 1S→Tout, filtre multi-comptes, TTWROR, Versé vs Valeur, Drawdown max et perf. mensuelle",
            en: "Performance Tab — 1W→All periods, multi-account filter, TTWROR, Invested vs Value, Max Drawdown & monthly returns"
          }
        },
        {
          src: "assets/patristats/06-diagnostic-patrimoine.jpg",
          caption: {
            fr: "Diagnostic patrimonial automatisé — Alertes d'allocation, épargne de précaution, endettement, ancienneté fiscale et frais TER + AV",
            en: "Automated Portfolio Diagnostics — Allocation drift alerts, emergency fund, debt ratio, tax seniority & TER + AV fee impact"
          }
        },
        {
          src: "assets/patristats/02-fiscalite-retraite-emeraude.jpg",
          caption: {
            fr: "Fiscalité & Retraite (thème Ardoise · Émeraude) — Intérêts composés nets de frais/inflation et plan retraite",
            en: "Tax & Retirement (Slate · Emerald theme) — Fee/inflation-adjusted compounding simulator and retirement planner"
          }
        },
        {
          src: "assets/patristats/03-transactions-couleurs.jpg",
          caption: {
            fr: "Historique des opérations — 8 types colorés, filtres rapides en 1 clic, virements liés et recherche",
            en: "Transactions History — 8 color-coded operation types, 1-click quick filters, linked transfers and search"
          }
        },
        {
          src: "assets/patristats/04-titres-catalogue-scpi.jpg",
          caption: {
            fr: "Ajout de titres (Mode Débutant) — Recherche Yahoo Finance / CoinGecko + catalogues 1 clic ETF PEA, SCPI & Fonds en euros",
            en: "Add Securities (Beginner Mode) — Yahoo Finance / CoinGecko lookup + 1-click PEA ETF, REIT/SCPI & Euro-fund catalogs"
          }
        }
      ],
      caseStudy: {
        problem: {
          fr: "Suivre un patrimoine diversifié en France (livrets, PEA, Assurance-Vie, PER, PEE, CTO, SCPI, crypto) impose souvent de jongler entre des fichiers Excel fragiles ou des agrégateurs payants aux connexions bancaires instables, rarement justes sur la fiscalité française et les frais cachés.",
          en: "Tracking a diversified French portfolio (savings, PEA, life insurance, PER, PEE, brokerage, REITs, crypto) usually means fragile spreadsheets or paid aggregators with flaky bank sync and oversimplified tax/fee modeling."
        },
        solution: {
          fr: "MVP v1.1 full-stack en développement actif (bêta privée prête, ouverture publique préparée via la feuille de route V1.2) : architecture Next.js 15 App Router + Prisma + Supabase PostgreSQL combinant mode Débutant pédagogique (tutoriel, guides, catalogues 1 clic) et mode Expert (Performance/Drawdown/GICS, diagnostic, import CSV, fiscalité/retraite, DCA 1 clic, rapport PDF et espace /profil RGPD).",
          en: "Full-stack MVP v1.1 under active development (private beta ready, public launch tracked via the V1.2 roadmap): Next.js 15 App Router + Prisma + Supabase PostgreSQL combining a guided Beginner mode (tutorial, guides, 1-click catalogs) and an Expert mode (Performance/Drawdown/GICS, diagnostics, CSV import, tax/retirement, 1-click DCA, PDF report and GDPR /profil center)."
        },
        architecture: {
          fr: [
            "Séparation stricte entre le moteur financier pur (`src/lib/finance/`: `engine.ts`, `performance.ts`, `diagnostics.ts`, `analytics.ts`, `csv.ts`, sans dépendance DOM/BDD) et la couche Next.js Server Actions + Prisma ORM.",
            "Module Performance dédié (`performance.ts`) : fenêtrage calendaire `1S`→`Tout`/Perso, filtrage multi-comptes, courbe de Drawdown, recherche binaire `priceHistory` et décomposition sectorielle GICS / géographique en look-through.",
            "Schéma PostgreSQL Supabase en 6 tables (`accounts`, `securities`, `security_prices`, `transactions`, `other_assets`, `user_settings`) avec virements internes liés (`transfer_id`), DCA 1 clic atomique et cours gratuits normalisés (cache FX & batch CoinGecko).",
            "3 designs persistés en BDD (`Or · Mauve · Noir`, `Ardoise · Émeraude`, `Classique`) avec script anti-FOUC protégé par nonce CSP, `next/dynamic` sur Recharts, toasts/spinners et vues cartes responsives mobile."
          ],
          en: [
            "Strict separation between the pure financial engine (`src/lib/finance/`: `engine.ts`, `performance.ts`, `diagnostics.ts`, `analytics.ts`, `csv.ts`, zero DOM/DB coupling) and Next.js Server Actions + Prisma ORM.",
            "Dedicated Performance module (`performance.ts`): `1W`–`All`/Custom date windows, multi-account filtering, Drawdown curve, binary-search `priceHistory` and look-through GICS sector & geographic breakdown.",
            "6-table Supabase PostgreSQL schema with `transfer_id`-linked transfers, atomic 1-click DCA execution, and free normalized market quotes (FX cache & batched CoinGecko calls).",
            "3 DB-persisted UI designs with CSP-nonced anti-FOUC bootstrap script, lazy-loaded Recharts (`next/dynamic`), global toasts/spinners and responsive mobile card views."
          ]
        },
        security: {
          fr: [
            "Sécurité HTTP & Auth : CSP avec nonce cryptographique par requête, HSTS, `poweredByHeader: false`, mots de passe 12 caractères min. + consentement CGU validé Zod, parcours `/forgot-password` & `/update-password`, pages légales et disclaimers AMF/CIF.",
            "Exemples de corrections issues des revues : normalisation `GBp`/`GBX ÷ 100` (titres cotés en pence à Londres), passage du calculateur DCA en `O(N)` anti-boucle CPU, verrous SQL `pg_advisory_xact_lock` et défense CSV Formula Injection (`escapeCsvCell`).",
            "Conformité RGPD intégrée dans `/profil` : portabilité JSON/CSV (Art. 20), réinitialisation du portefeuille en 1 clic et droit à l'effacement (Art. 17) avec purge transactionnelle Prisma + suppression Auth.",
            "68 tests unitaires Vitest verts et démarche d'auto-revues critiques multi-angles (justesse financière, UX mobile-first, AppSec/RGPD, résilience SaaS) pilotant les derniers correctifs V1.2 avant ouverture publique."
          ],
          en: [
            "HTTP & Auth security: per-request cryptographic CSP nonce, HSTS, `poweredByHeader: false`, 12-char password policy + Zod-validated terms consent, `/forgot-password` & `/update-password` flows, legal pages and AMF/CIF non-advice disclaimers.",
            "Key review fixes: London `GBp`/`GBX ÷ 100` pence normalization, `O(N)` DCA redistribution guard, `pg_advisory_xact_lock` transactional locks and CSV Formula Injection neutralization (`escapeCsvCell`).",
            "Built-in GDPR `/profil` center: JSON/CSV portability (Art. 20), 1-click portfolio reset and right to erasure (Art. 17) with transactional Prisma purge + Auth deletion.",
            "68 passing Vitest unit tests backed by structured multi-angle reviews (financial accuracy, mobile-first UX, AppSec/GDPR, SaaS resilience) driving final V1.2 hardening before public launch."
          ]
        }
      }
    }
  ]
};
