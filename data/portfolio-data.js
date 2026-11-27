window.PORTFOLIO_DATA = {
  profile: {
    initials: "PE",
    name: "Pierre Esnée",
    email: "ngz_44@hotmail.fr",
    githubUrl: "https://github.com/nGz-Pierre",
    linkedinUrl: "https://www.linkedin.com/in/pierre-esnee-90884497/",
    // Dépose ton fichier CV dans assets/CV-Pierre-Esnee.pdf puis renseigne "assets/CV-Pierre-Esnee.pdf" ici :
    cvUrl: "",
    hello: {
      fr: 'Bonjour, je suis <strong>Pierre Esnée</strong>',
      en: 'Hello, I am <strong>Pierre Esnée</strong>'
    },
    availability: {
      fr: "● En reconversion Tech · Formation dès janvier — Desktop, Mobile & Web",
      en: "● Career Changer in Tech · Training starting January — Desktop, Mobile & Web"
    },
    heroTitle: {
      fr: 'Développement <span class="gradient-text">logiciel &amp; applicatif</span>, du système au mobile.',
      en: 'Building <span class="gradient-text">software &amp; applications</span>, from desktop to mobile.'
    },
    roles: {
      fr: [
        "Applications Desktop, Mobile & Web",
        "Développement assisté par IA & Tests",
        "Cap sur l'Automatisation & l'Agrégation"
      ],
      en: [
        "Desktop, Mobile & Web Applications",
        "AI-Assisted Development & Testing",
        "Expanding into Automation & Data Aggregation"
      ]
    },
    heroSubtitle: {
      fr: "En reconversion professionnelle (hors formation informatique initiale) avec une entrée en formation prévue dès janvier, je conçois des applications utiles de bout en bout en utilisant l'IA comme levier de réalisation — toujours encadrée par des tests, des audits sécurité et un vrai sens produit.",
      en: "Transitioning into software development from a non-CS background with formal training starting in January, I build practical end-to-end apps using AI as a force multiplier — always backed by automated testing, security audits and product thinking."
    }
  },

  about: {
    bio: {
      fr: "Issu d'un parcours hors informatique et en reconversion active, j'assume pleinement mon utilisation de l'IA comme outil d'accélération et d'apprentissage. Mon rôle : définir le besoin, structurer le produit, challenger chaque choix technique, auditer la sécurité et vérifier par les tests. À partir de janvier, j'entre en formation pour consolider mes fondamentaux techniques tout en développant des compétences en automatisation et agrégation de données au service de mes applications.",
      en: "Coming from a non-IT background and actively transitioning into tech, I openly use AI as a build and learning accelerator. My focus is defining real user needs, structuring the product, challenging technical choices, auditing security and validating through tests. Starting in January, I begin structured training to solidify my CS fundamentals while expanding into workflow automation and data aggregation to power my apps."
    },
    meta: [
      { label: { fr: "Nom", en: "Name" }, value: { fr: "Pierre Esnée", en: "Pierre Esnée" } },
      { label: { fr: "Parcours", en: "Background" }, value: { fr: "Reconversion Tech · Entrée en formation dès janvier", en: "Career Changer · Training starting January" } },
      { label: { fr: "Méthode", en: "Workflow" }, value: { fr: "Développement assisté par IA · Audits & Tests", en: "AI-Assisted Development · Audits & Testing" } },
      // Tu peux préciser ta ville / région ici quand tu le souhaites :
      { label: { fr: "Cap à venir", en: "Next Focus" }, value: { fr: "Automatisation & Agrégation de données · France", en: "Automation & Data Aggregation · France" } }
    ],
    // Tu pourras compléter avec tes expériences antérieures dès que ton CV sera finalisé :
    timeline: [
      {
        period: { fr: "À partir de janvier", en: "Starting January" },
        title: { fr: "Entrée en formation + Montée en Automatisation & Agrégation", en: "Formal Tech Training + Automation & Data Aggregation" },
        desc: {
          fr: "Consolidation des fondamentaux en développement informatique et apprentissage de l'automatisation de flux et de l'agrégation de données pour enrichir mes applications (suivi multi-actifs, connecteurs, tâches planifiées).",
          en: "Strengthening core software engineering fundamentals while building skills in workflow automation and data aggregation to connect and enrich my applications."
        }
      },
      {
        period: { fr: "2026 — En cours", en: "2026 — Present" },
        title: { fr: "Patristats — Application mobile de suivi d'investissements", en: "Patristats — Mobile investment & wealth tracker" },
        desc: {
          fr: "Conception d'une application orientée mobile pour piloter ses placements globaux (ETF, crypto, SCPI, assurance-vie…) avec un mode Débutant pédagogique et un mode Expert (TRI, DCA, synthèse, bilan) — futur terrain d'application pour l'agrégation automatisée.",
          en: "Designing a mobile-first application to track global investments (ETFs, crypto, REITs/SCPI, life insurance…) with both a concise Beginner mode and an Expert mode (IRR, DCA, synthesis, balance sheet) — designed to pair with automated data aggregation."
        }
      },
      {
        period: { fr: "2026", en: "2026" },
        title: { fr: "Opti&Clean v2.0.2 — Utilitaire natif Windows 11 (.NET 8)", en: "Opti&Clean v2.0.2 — Native Windows 11 utility (.NET 8)" },
        desc: {
          fr: "Premier projet logiciel livré de bout en bout avec l'appui de l'IA : télémétrie matérielle native (Win32, WMI, NVML), deux passes d'audit sécurité (CWE-427, NTFS) et 35 tests unitaires xUnit.",
          en: "First end-to-end software release built with AI assistance: native hardware telemetry (Win32, WMI, NVML), two security audit passes (CWE-427, NTFS) and 35 xUnit automated tests."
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
      "projects.desc": "Conception d'applications de bout en bout : desktop natif, mobile-first, architecture modulaire, sécurité et tests.",
      "approach.eyebrow": "INGÉNIERIE & QUALITÉ",
      "approach.title": "Ma démarche technique",
      "approach.desc": "Quatre principes concrets appliqués au code, à la sécurité et à la fiabilité.",
      "skills.eyebrow": "ÉCOSYSTÈME TECHNIQUE",
      "skills.title": "Technologies & axes de progression",
      "skills.desc": "Outils déjà pratiqués sur mes réalisations et compétences en cours de développement (automatisation & agrégation).",
      "about.eyebrow": "PARCOURS & PROFIL",
      "about.title": "À propos & parcours",
      "about.desc": "Présentation synthétique, repères clés et accès direct au CV PDF.",
      "about.profileTitle": "Profil",
      "about.timelineTitle": "Repères & expériences",
      "contact.eyebrow": "CONTACT",
      "contact.title": "Échangeons autour de vos projets",
      "contact.desc": "Recruteur, responsable technique ou client ? Contactez-moi directement par email ou via LinkedIn et GitHub.",
      "footer.backTop": "Haut de page ↑",
      "btn.caseStudy": "Étude de cas complète →",
      "btn.gallery": "Captures",
      "btn.source": "Code source",
      "btn.cvDownload": "Télécharger le CV (PDF)",
      "btn.cvSoon": "CV PDF — bientôt disponible",
      "btn.copyEmail": "Copier l'email",
      "btn.copied": "Email copié ✓",
      "btn.copyFail": "Copie bloquée — sélectionnez l'email",
      "tab.overview": "Vue d'ensemble",
      "tab.architecture": "Architecture",
      "tab.security": "Sécurité & Qualité",
      "tab.gallery": "Captures",
      "project.featuredLabel": "PROJET LIVRÉ",
      "project.upcomingLabel": "EN DÉVELOPPEMENT",
      "caption.zoomHint": "Cliquer pour agrandir",
      "aria.close": "Fermer",
      "aria.prev": "Image précédente",
      "aria.next": "Image suivante",
      "aria.theme": "Basculer le thème clair / sombre",
      "aria.menu": "Ouvrir le menu de navigation"
    },
    en: {
      "nav.home": "Home",
      "nav.projects": "Projects",
      "nav.approach": "Approach",
      "nav.skills": "Stack",
      "nav.about": "Background",
      "nav.contact": "Contact",
      "hero.rolePrefix": "Domains:",
      "hero.ctaProjects": "View projects",
      "hero.ctaContact": "Get in touch",
      "projects.eyebrow": "SELECTED WORK",
      "projects.title": "Featured projects",
      "projects.desc": "End-to-end application engineering: native desktop, mobile-first design, modular architecture, security and testing.",
      "approach.eyebrow": "ENGINEERING & QUALITY",
      "approach.title": "How I build software",
      "approach.desc": "Four concrete engineering standards applied to code quality, security and reliability.",
      "skills.eyebrow": "TECH ECOSYSTEM",
      "skills.title": "Technologies & growth roadmap",
      "skills.desc": "Tools actively used in my builds alongside upcoming focus areas (automation & data aggregation).",
      "about.eyebrow": "PROFILE & BACKGROUND",
      "about.title": "About & background",
      "about.desc": "Quick overview, key milestones and PDF resume access.",
      "about.profileTitle": "Profile",
      "about.timelineTitle": "Milestones & experience",
      "contact.eyebrow": "CONTACT",
      "contact.title": "Let's talk about your next project",
      "contact.desc": "Recruiter, engineering manager or client? Reach out directly by email, LinkedIn or GitHub.",
      "footer.backTop": "Back to top ↑",
      "btn.caseStudy": "Read full case study →",
      "btn.gallery": "Screenshots",
      "btn.source": "Source code",
      "btn.cvDownload": "Download Resume (PDF)",
      "btn.cvSoon": "PDF Resume — coming soon",
      "btn.copyEmail": "Copy email",
      "btn.copied": "Email copied ✓",
      "btn.copyFail": "Clipboard blocked — copy manually",
      "tab.overview": "Overview",
      "tab.architecture": "Architecture",
      "tab.security": "Security & Quality",
      "tab.gallery": "Screenshots",
      "project.featuredLabel": "SHIPPED PROJECT",
      "project.upcomingLabel": "IN DEVELOPMENT",
      "caption.zoomHint": "Click to zoom",
      "aria.close": "Close",
      "aria.prev": "Previous image",
      "aria.next": "Next image",
      "aria.theme": "Toggle light / dark theme",
      "aria.menu": "Toggle navigation menu"
    }
  },

  pillars: [
    {
      num: "01",
      icon: "🛡️",
      title: { fr: "Sécurité by Design", en: "Security by Design" },
      desc: {
        fr: "Durcissement P/Invoke (CWE-427 System32), blocage NTFS ReparsePoint jusqu'à la racine, écritures atomiques et zéro fenêtre TOCTOU.",
        en: "P/Invoke hardening (CWE-427 System32), root-to-leaf NTFS ReparsePoint protection, atomic file writes and TOCTOU-safe privileged I/O."
      }
    },
    {
      num: "02",
      icon: "⚡",
      title: { fr: "APIs Natives & Sobriété", en: "Native APIs & Efficiency" },
      desc: {
        fr: "Appels directs Win32, WMI et NVIDIA NVML en C# plutôt que des wrappers PowerShell lents, avec une empreinte mémoire et disque minimale.",
        en: "Direct Win32, WMI and NVIDIA NVML integration in C# instead of slow PowerShell wrappers, keeping disk and memory footprint minimal."
      }
    },
    {
      num: "03",
      icon: "✅",
      title: { fr: "Tests & Relectures Rigoureuses", en: "Testing & Code Reviews" },
      desc: {
        fr: "Tests unitaires xUnit sur les chemins critiques (sécurité fichiers, hashing SHA-256, parsing, structures x64) et passes de revue dédiées.",
        en: "Automated xUnit tests on critical paths (file safety, SHA-256 hashing, CLI parsing, x64 structs) backed by thorough review passes."
      }
    },
    {
      num: "04",
      icon: "🧭",
      title: { fr: "IA Maîtrisée & Montée en Compétences", en: "Guided AI & Continuous Growth" },
      desc: {
        fr: "Développement assisté par IA en toute transparence, toujours vérifié par des audits, un découpage modulaire, Git et des tests — complété dès janvier par une formation et un cap sur l'automatisation et l'agrégation.",
        en: "Transparent AI-assisted engineering always validated via audits, modular design, Git and automated tests — paired with formal training from January and a roadmap into automation & data aggregation."
      }
    }
  ],

  /* Exactement 7 badges alignés avec les 7 câbles SVG du diagramme orbital */
  orbitBadges: [
    "C# / .NET",
    "Mobile",
    "Web UI",
    { fr: "IA Assistée", en: "AI-Assisted" },
    { fr: "Data & Flux", en: "Data & Flows" },
    "xUnit",
    "Git"
  ],

  skills: [
    {
      category: { fr: "Desktop & Système", en: "Desktop & Systems" },
      items: ["C#", ".NET 8", "Windows Forms", "Win32 P/Invoke", "WMI / CIM", "NVIDIA NVML", "PowerShell"]
    },
    {
      category: { fr: "Mobile, Web & Cap Automatisation", en: "Mobile, Web & Automation Roadmap" },
      items: [
        { fr: "Conception Mobile-first", en: "Mobile-first Design" },
        "HTML5 / CSS3",
        "JavaScript (ES6+)",
        { fr: "Indicateurs financiers (TRI, DCA)", en: "Financial Analytics (IRR, DCA)" },
        { fr: "Automatisation (en montée)", en: "Automation (upcoming focus)" },
        { fr: "Agrégation de données (en montée)", en: "Data Aggregation (upcoming focus)" }
      ]
    },
    {
      category: { fr: "Méthode, Qualité & Sécurité", en: "Workflow, Quality & Security" },
      items: [
        { fr: "Développement assisté par IA", en: "AI-Assisted Development" },
        "xUnit",
        { fr: "Audits & Durcissement CWE-427", en: "Audits & CWE-427 Hardening" },
        "Thread-Safety",
        "SHA-256",
        "Git & Versioning"
      ]
    }
  ],

  projects: [
    {
      id: "opticlean",
      status: "shipped",
      featured: true,
      version: "v2.0.2",
      year: "2026",
      repoUrl: "", // Ajoute le lien vers le dépôt GitHub dès que tu le publies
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
          "Interface unifiée à pages intégrées (mode sombre/clair, vue compacte, zone de notification 127 car.)",
          "Télémétrie native sans pilote noyau risqué : NVIDIA NVML, WMI MSFT_PhysicalDisk & SMART",
          "Nettoyage prudent par catégories + Maintenance 1 clic + réparateur de raccourcis cassés (.lnk)",
          "Analyseur d'espace disque (PriorityQueue Top 60) & détecteur de doublons SHA-256 en 3 étapes"
        ],
        en: [
          "Unified single-window UI (dark/light mode, compact view, 127-char live system tray)",
          "Native hardware telemetry without risky kernel drivers: NVIDIA NVML, WMI PhysicalDisk & SMART",
          "Safe categorized cleanup + 1-click maintenance + automatic/manual broken shortcut repair (.lnk)",
          "Disk space analyzer (PriorityQueue Top 60) & 3-stage SHA-256 duplicate file finder"
        ]
      },
      kpis: [
        { value: { fr: "1,7 Mo", en: "1.7 MB" }, label: { fr: "Single-file .NET 8", en: "Single-file .NET 8" } },
        { value: "35/35", label: { fr: "Tests xUnit", en: "xUnit tests" } },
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
            "Gestion du démarrage réversible synchronisée avec les octets binaires `StartupApproved` du Gestionnaire des tâches Windows 11."
          ],
          en: [
            "Modular separation across UI, Services and Models (`CleanupService`, `CacheDiscoveryService`, `ShortcutRepairService`, `ShellFileOperations`, partial `MainForm`).",
            "Direct native telemetry avoiding PowerShell overhead: `nvml.dll` (NVIDIA GPU without admin), WMI `MSFT_PhysicalDisk` & `MSFT_StorageReliabilityCounter`, `GlobalMemoryStatusEx`, `GetProcessIoCounters`, and virtual/VPN NIC filtering.",
            "3-stage duplicate detection pipeline: file size grouping → 64 KB head/tail partial hash → full SHA-256 verification.",
            "Reversible startup management synced natively with Windows 11 Task Manager `StartupApproved` binary keys."
          ]
        },
        security: {
          fr: [
            "Durcissement anti DLL Sideloading (`CWE-427`) : `[DefaultDllImportSearchPaths(DllImportSearchPath.System32)]` sur tous les P/Invoke (`nvml.dll`, `dwmapi.dll`, `shell32.dll`, `kernel32.dll`).",
            "Alignement P/Invoke x64/x86 corrigé sur `SHQUERYRBINFO` (24 octets en x64, 20 en x86) et verrouillage thread-safe de `nvml.dll` et des compteurs système.",
            "Protection NTFS : blocage des `ReparsePoint` (jonctions/symlinks) dès le dossier racine, double contrôle `CreationTime` + `LastWriteTime`, interdiction de `C:\\`, `Windows`, `Program Files` et `AppData`.",
            "Export SMART élevé sans TOCTOU (`FileMode.CreateNew` strictement dans `%TEMP%`), liste blanche regex sur les IDs `winget`, chemins qualifiés sous `System32`, écritures atomiques `.tmp` et 35 tests unitaires xUnit (~176 ms)."
          ],
          en: [
            "Anti DLL Sideloading (`CWE-427`): `[DefaultDllImportSearchPaths(DllImportSearchPath.System32)]` enforced on all P/Invoke declarations (`nvml.dll`, `dwmapi.dll`, `shell32.dll`, `kernel32.dll`).",
            "Fixed x64/x86 P/Invoke struct layout on `SHQUERYRBINFO` (24 bytes on x64, 20 on x86) and thread-safe locking around `nvml.dll` and system counters.",
            "NTFS traversal guards: `ReparsePoint` (junction/symlink) blocking including root folders, dual `CreationTime` + `LastWriteTime` age checks, and hard blocks on drive roots, `Windows`, `Program Files` and `AppData`.",
            "Zero-TOCTOU elevated SMART export (`FileMode.CreateNew` restricted to `%TEMP%`), strict regex whitelist on `winget` IDs, System32-qualified binaries, atomic `.tmp` writes and 35 xUnit tests (~176 ms)."
          ]
        }
      }
    },
    {
      id: "patristats",
      status: "upcoming",
      version: "En cours",
      year: "2026",
      name: {
        fr: "Patristats — Suivi d'investissements & patrimoine (Mobile)",
        en: "Patristats — Global Investment & Wealth Tracker (Mobile)"
      },
      summary: {
        fr: "Application pensée avant tout pour le mobile afin de centraliser et piloter ses investissements globaux (ETF, crypto, SCPI, assurance-vie…). Double niveau de lecture intégré : un mode Débutant avec explications succinctes, et un mode Expert complet (TRI, DCA, synthèse globale, bilan détaillé), conçue pour s'enrichir ensuite d'automatisation et d'agrégation de données.",
        en: "Mobile-first application built to centralize and track global investments (ETFs, crypto, REITs/SCPI, life insurance…). Features two tailored modes: a Beginner mode with concise explanations, and an Expert mode with advanced metrics (IRR, DCA, portfolio synthesis and detailed balance sheets), designed to integrate automated data aggregation."
      },
      stack: {
        fr: ["Mobile-first", "ETF · Crypto · SCPI · AV", "Mode Débutant", "Mode Expert (TRI, DCA, Bilan)"],
        en: ["Mobile-first", "ETF · Crypto · REITs · Life Ins.", "Beginner Mode", "Expert Mode (IRR, DCA, Balance)"]
      }
    }
  ]
};
