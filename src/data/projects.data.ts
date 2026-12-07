import { Project } from '../types/project.types';

export const PROJECTS_DATA: readonly Project[] = [
  {
    id: 'riscv-emulator',
    title: 'Émulateur Processeur RISC-V (RV32I)',
    shortTitle: 'ÉMULATEUR RISC-V',
    status: 'in-progress',
    featured: true,
    summary:
      "Développement d'un émulateur d'ordinateur basé sur l'architecture RISC-V 32 bits (jeu d'instructions RV32I) en C# / .NET. Implémentation du décodeur binaire, du désassembleur complet (formats R, I, S, SB, U, UJ) et simulation des registres, de l'UAL et de la mémoire RAM.",
    badges: ['SAÉ S5', 'C# / .NET', 'RISC-V', 'Bas-niveau'],
    filterTags: ['c#', 'sae', 'bas-niveau', 'en-cours'],
    images: [
      'img/Riscv_Shots1.webp',
      'img/Riscv_Shots2.webp',
      'img/Riscv_Shots3.webp',
      'img/Riscv_Shots4.webp'
    ],
    links: [
      {
        label: 'CODE',
        url: 'https://gitlab.univ-lille.fr/mathieu.poumaere.etu/emulateur',
        iconClass: 'fab fa-gitlab'
      }
    ],
    reflection: {
      context: 'SAÉ S5.A.01 — Architecture & Système (BUT3)',
      role: 'Développeur Architecture & Cœur CPU',
      hardSkills: ['C#', '.NET 10', 'Assembleur RISC-V (RV32I)', 'Manipulation Bitwise', 'Tests Unitaires'],
      softSkills: ['Rigueur technique', 'Lecture de spécifications officielles', 'Autonomie'],
      difficulty:
        "Extraction bit à bit des opcodes, reconstruction des valeurs immédiates éclatées (encodages SB et UJ) et gestion de l'extension de signe en complément à deux.",
      solution:
        'Découpage modulaire strict (décodeur binaire, désassembleur complet, exécution CPU et bus mémoire) validé par des jeux de tests automatisés.',
      takeaway:
        'Compréhension approfondie du cycle fetch-decode-execute d’un processeur et maîtrise avancée de C#.'
    }
  },
  {
    id: 'calendar-rdv',
    title: 'Gestion de Rendez-vous en Ligne',
    shortTitle: 'PLATEFORME RDV',
    status: 'in-progress',
    featured: true,
    summary:
      "Conception d'un framework web multi-utilisateurs générique de prise de rendez-vous (type Doctolib). Architecture pilotée par paramètres métiers permettant d'appliquer dynamiquement des contraintes de capacité et de créneaux selon le domaine d'activité.",
    badges: ['SAÉ S5 Binôme', 'Java / Jakarta EE', 'PostgreSQL'],
    filterTags: ['java', 'web', 'sql', 'sae', 'en-cours'],
    images: [
      'img/Calendar_Shots1.webp',
      'img/Calendar_Shots2.webp',
      'img/Calendar_Shots3.webp',
      'img/Calendar_Shots4.webp'
    ],
    links: [
      {
        label: 'CODE',
        url: 'https://gitlab.univ-lille.fr/lucas.couraudon.etu/sae-rendezvous',
        iconClass: 'fab fa-gitlab'
      }
    ],
    reflection: {
      context: 'SAÉ S5.A.01 — Frameworks Web (BUT3, Binôme)',
      role: 'Développeur Full-Stack & Modélisation BDD',
      hardSkills: ['Java', 'Jakarta EE (Servlets/JSP)', 'Hibernate ORM', 'PostgreSQL', 'Architecture MVC'],
      softSkills: ['Conception générique', 'Travail en binôme', 'Analyse fonctionnelle'],
      difficulty:
        'Concevoir un moteur de règles configurable capable de gérer des contraintes hétérogènes (quota horaire, créneaux fixes, rôles) sans dupliquer le code applicatif.',
      solution:
        'Modélisation relationnelle normalisée, architecture multicouche stricte (DAO/ORM, Services métiers, Contrôleurs) et contrôle transactionnel des disponibilités.',
      takeaway:
        "Maîtrise de la persistance ORM et de la conception d'applications web paramétrables."
    }
  },
  {
    id: 'stage-erasmus-uniwa',
    title: 'Stage Erasmus+ — ElectreTool (UNIWA)',
    shortTitle: 'ELECTRETOOL — UNIWA',
    status: 'completed',
    featured: true,
    summary:
      "Immersion professionnelle de 3 mois au sein du pôle informatique de l'University of West Attica (Athènes, Grèce). Conception et développement d'ElectreTool, une application web d'aide à la décision multicritère réalisée dans un environnement académique et technique 100 % anglophone.",
    badges: ['Stage Erasmus+', 'UNIWA Grèce', 'Anglais B2', 'Web'],
    filterTags: ['web', 'international'],
    images: [
      'img/Uniwa_Shots1.webp',
      'img/Uniwa_Shots2.webp',
      'img/Uniwa_Shots3.webp',
      'img/Uniwa_Shots4.webp'
    ],
    links: [
      {
        label: 'SITE',
        url: 'https://lucascouraudon.github.io/ElectreTool/',
        iconClass: 'fas fa-external-link-alt'
      },
      {
        label: 'CODE',
        url: 'https://github.com/LucasCouraudon/ElectreTool',
        iconClass: 'fab fa-github'
      }
    ],
    reflection: {
      context: 'Stage International Erasmus+ — Athènes, Grèce (Avril - Juin 2026)',
      role: 'Stagiaire Développeur Web',
      hardSkills: ['Développement Web', 'Aide à la décision (ELECTRE)', 'Documentation technique', 'Anglais professionnel'],
      softSkills: ['Adaptabilité interculturelle', 'Autonomie complète', 'Communication internationale'],
      difficulty:
        "Traduire une méthode d'analyse multicritère en une interface web claire et interactive tout en collaborant quotidiennement en anglais.",
      solution:
        "Structuration modulaire de l'interface ElectreTool, échanges réguliers avec les encadrants de l'UNIWA et rédaction de la documentation en anglais.",
      takeaway:
        'Aisance professionnelle en anglais technique et réalisation complète d’un outil métier à l’international.'
    }
  },
  {
    id: 'pokemap-unys',
    title: 'Pokemap - Unys',
    status: 'completed',
    featured: false,
    summary:
      "Création d'une carte interactive de la région d'Unys (Pokémon Noir). Focus sur la gestion dynamique du DOM en TypeScript et l'utilisation de Vite pour un environnement de développement rapide et performant.",
    badges: ['TypeScript', 'Vite', 'DOM Manipulation'],
    filterTags: ['typescript', 'vite', 'web', 'dom'],
    images: [
      'img/Pokemap_Shots1.webp',
      'img/Pokemap_Shots2.webp',
      'img/Pokemap_Shots3.webp',
      'img/Pokemap_Shots4.webp'
    ],
    links: [
      {
        label: 'SITE',
        url: 'https://pokemap-unys.netlify.app/',
        iconClass: 'fas fa-external-link-alt'
      },
      {
        label: 'CODE',
        url: 'https://gitlab.univ-lille.fr/lucas.couraudon.etu/pokemap',
        iconClass: 'fab fa-gitlab'
      }
    ],
    reflection: {
      context: 'Projet Personnel',
      role: 'Développeur Solo',
      hardSkills: ['TypeScript', 'Vite', 'DOM Manipulation', 'Netlify'],
      softSkills: ['Autonomie', 'Curiosité'],
      difficulty: "Gestion et chargement fluide d'assets graphiques interactifs.",
      solution: 'Optimisation du bundling via Vite et gestion modulaire des événements DOM.',
      takeaway: 'Manipulation avancée du DOM typé en TypeScript sans framework lourd.'
    }
  },
  {
    id: 'victor-shooter',
    title: 'V.I.C.T.O.R - Shooter Multijoueur',
    status: 'completed',
    featured: false,
    summary:
      "Projet de SAÉ consistant en la création d'un shooter web multijoueur en temps réel. Focus sur la synchronisation des données entre les joueurs, la gestion de la latence et l'implémentation de mécaniques de tir dynamiques.",
    badges: ['SAÉ', 'Multijoueur', 'Temps Réel', 'Web'],
    filterTags: ['sae', 'multijoueur', 'web', 'jeux', 'temps réel', 'sql'],
    images: [
      'img/Victor_Shots1.webp',
      'img/Victor_Shots2.webp',
      'img/Victor_Shots3.webp',
      'img/Victor_Shots4.webp'
    ],
    links: [
      {
        label: 'CODE',
        url: 'https://gitlab.univ-lille.fr/jsae/2025-2026/projets/groupe-h/equipe-5/equipe5',
        iconClass: 'fab fa-gitlab'
      }
    ],
    reflection: {
      context: 'SAÉ Semestre 4',
      role: 'Lead Développeur',
      hardSkills: ['Socket.io', 'Node.js', 'TypeScript', 'SQL'],
      softSkills: ['Gestion du stress', "Travail d'équipe"],
      difficulty: 'Synchronisation des états de jeu et gestion de la latence réseau en multijoueur.',
      solution: 'Réconciliation client-serveur et découpage événementiel des messages WebSocket.',
      takeaway: "Conception d'une architecture client-serveur temps réel."
    }
  },
  {
    id: 'eco-logica',
    title: 'Eco-Logica - API REST',
    status: 'completed',
    featured: false,
    summary:
      "Développement d'une architecture REST complète en Java EE dédiée à la gestion de centres de tri. Le projet inclut la manipulation de ressources complexes (DAO/DTO), le support multi-format JSON/XML et une sécurisation robuste par token.",
    badges: ['SAÉ Binôme', 'Java EE', 'PostgreSQL'],
    filterTags: ['sae', 'java', 'postgresql', 'rest', 'sql'],
    images: [
      'img/Ecologica_Shots1.webp',
      'img/Ecologica_Shots2.webp',
      'img/Ecologica_Shots3.webp',
      'img/Ecologica_Shots4.webp'
    ],
    links: [
      {
        label: 'CODE',
        url: 'https://gitlab.univ-lille.fr/lucas.couraudon.etu/sae-rest',
        iconClass: 'fab fa-gitlab'
      }
    ],
    reflection: {
      context: 'SAÉ Semestre 3',
      role: 'Développeur Backend',
      hardSkills: ['Java EE', 'PostgreSQL', 'JWT', 'SQL', 'REST'],
      softSkills: ['Communication technique', 'Rigueur'],
      difficulty: "Sécurisation des endpoints et sérialisation de ressources relationnelles complexes.",
      solution: 'Implémentation de filtres JWT et séparation nette des couches DAO et DTO.',
      takeaway: "Maîtrise des standards d'architecture d'API RESTful en Java."
    }
  },
  {
    id: 'ile-des-equilibres',
    title: 'Jeu de Gestion en Java',
    shortTitle: 'ÎLE DES ÉQUILIBRES',
    status: 'completed',
    featured: false,
    summary:
      "Conception d'un jeu de gestion où l'optimisation des ressources est au cœur du gameplay. Défi majeur pour structurer l'interface graphique et implémenter une logique de jeu fiable en autonomie.",
    badges: ['Projet Solo', 'Java', 'JavaFX'],
    filterTags: ['java', 'javafx', 'jeux', 'solo'],
    images: [
      'img/IDE_Shots1.webp',
      'img/IDE_Shots2.webp',
      'img/IDE_Shots3.webp',
      'img/IDE_Shots4.webp'
    ],
    links: [
      {
        label: 'SITE',
        url: 'https://lordritox.itch.io/ile-des-equilibres',
        iconClass: 'fas fa-external-link-alt'
      },
      {
        label: 'CODE',
        url: 'https://gitlab.univ-lille.fr/lucas.couraudon.etu/ile-des-equilibre',
        iconClass: 'fab fa-gitlab'
      }
    ],
    reflection: {
      context: 'Projet Semestre 2',
      role: 'Développeur Solo',
      hardSkills: ['Java', 'JavaFX', 'POO'],
      softSkills: ['Rigueur', 'Organisation'],
      difficulty: 'Équilibrage des mécaniques de ressources et découplage vue/modèle.',
      solution: 'Modèle mathématique de progression et structuration événementielle JavaFX.',
      takeaway: 'Architecture orientée objet complète sur une application graphique.'
    }
  },
  {
    id: 'ecomobilite',
    title: 'Plateforme Écomobilité',
    shortTitle: 'ÉCOMOBILITÉ',
    status: 'completed',
    featured: false,
    summary:
      "Conception d'une plateforme web d'écomobilité réalisée exclusivement en HTML/CSS, sans recours au JavaScript. Focus sur l'architecture sémantique et l'ergonomie moderne pour démontrer une capacité à produire un code visuel propre, solide et structuré.",
    badges: ['Trinôme', 'HTML5', 'CSS3'],
    filterTags: ['html5', 'css3', 'web', 'trinôme'],
    images: [
      'img/Xiaomi_Shots1.webp',
      'img/Xiaomi_Shots2.webp',
      'img/Xiaomi_Shots3.webp',
      'img/Xiaomi_Shots4.webp'
    ],
    links: [
      {
        label: 'SITE',
        url: 'https://gitlabpages.univ-lille.fr/siteecomobilite-7005f3/index.html',
        iconClass: 'fas fa-external-link-alt'
      },
      {
        label: 'CODE',
        url: 'https://gitlab.univ-lille.fr/lucas.couraudon.etu/siteecomobilite',
        iconClass: 'fab fa-gitlab'
      }
    ],
    reflection: {
      context: 'Projet Semestre 1',
      role: 'UI / UX & Intégration',
      hardSkills: ['HTML5', 'CSS3 Grid / Flexbox', 'Accessibilité'],
      softSkills: ['Écoute', 'Force de proposition'],
      difficulty: 'Créer des interactions et une mise en page dynamique moderne sans JavaScript.',
      solution: 'Exploitation poussée des sélecteurs CSS3, Flexbox et CSS Grid.',
      takeaway: "Fondamentaux solides de l'intégration sémantique et responsive."
    }
  },
  {
    id: 'casino-agile',
    title: 'Jeu de Casino Agile',
    shortTitle: 'CASINO AGILE',
    status: 'completed',
    featured: false,
    summary:
      "Développement collaboratif d'un jeu de casino virtuel suivant la méthodologie Agile Scrum. Focus sur l'orchestration des sprints et la rédaction de user stories pour livrer un produit technique complet respectant un cahier des charges strict.",
    badges: ['Équipe de 6', 'Scrum', 'Git'],
    filterTags: ['scrum', 'git', 'équipe', 'jeux'],
    images: [
      'img/GoldenAce_Shots1.webp',
      'img/GoldenAce_Shots2.webp',
      'img/GoldenAce_Shots3.webp',
      'img/GoldenAce_Shots4.webp'
    ],
    links: [
      {
        label: 'CODE',
        url: 'https://gitlab.univ-lille.fr/iut-info/p3.01/2025-2026/groupe-9',
        iconClass: 'fab fa-gitlab'
      }
    ],
    reflection: {
      context: 'SAÉ Semestre 3',
      role: 'Scrum Master & Développeur',
      hardSkills: ['Agile Scrum', 'GitFlow', 'Jira'],
      softSkills: ['Leadership', 'Agilité', 'Coordination'],
      difficulty: 'Coordination de 6 développeurs sur un dépôt commun en sprints courts.',
      solution: 'Mise en place de conventions GitFlow strictes et revues de code systématiques.',
      takeaway: "Pilotage d'un cycle complet de développement Agile."
    }
  },
  {
    id: 'dedale-labyrinthe',
    title: 'Dédale - Jeu de Labyrinthe',
    status: 'completed',
    featured: false,
    summary:
      "Développement collaboratif d'un jeu de labyrinthe complet intégrant des algorithmes de génération procédurale. Travail d'équipe intensif sur l'architecture logicielle.",
    badges: ['Équipe de 5', 'SAÉ', 'Java'],
    filterTags: ['sae', 'java', 'javafx', 'jeux', 'équipe'],
    images: [
      'img/Dedale_Shots1.webp',
      'img/Dedale_Shots2.webp',
      'img/Dedale_Shots3.webp',
      'img/Dedale_Shots4.webp'
    ],
    links: [
      {
        label: 'CODE',
        url: 'https://gitlab.univ-lille.fr/sae302/2025/H2_SAE3.3',
        iconClass: 'fab fa-gitlab'
      }
    ],
    reflection: {
      context: 'SAÉ Semestre 3',
      role: 'Développeur Backend & Algorithmie',
      hardSkills: ['Algorithmie de graphes', 'Java', 'JavaFX'],
      softSkills: ['Résolution de problèmes', 'Travail collaboratif'],
      difficulty: 'Génération de labyrinthes parfaits solvables et recherche de plus court chemin.',
      solution: "Implémentation de l'algorithme de Prim et modélisation orientée objet de la grille.",
      takeaway: "Application concrète des structures de graphes en Java."
    }
  },
  {
    id: 'admin-linux',
    title: 'Administration Linux',
    status: 'completed',
    featured: false,
    summary:
      "Configuration de machine virtuelle Debian et rédaction d'un manuel technique en anglais. Combinaison d'expertise technique et documentation professionnelle.",
    badges: ['Debian', 'Bash', 'Solo / Binôme'],
    filterTags: ['linux', 'debian', 'bash', 'solo', 'binôme'],
    images: [
      'img/AdminSys_Shots1.webp',
      'img/AdminSys_Shots2.webp',
      'img/AdminSys_Shots3.webp',
      'img/AdminSys_Shots4.webp'
    ],
    links: [
      {
        label: 'CODE',
        url: 'https://gitlab.univ-lille.fr/lucas.couraudon.etu/installationposte',
        iconClass: 'fab fa-gitlab'
      }
    ],
    reflection: {
      context: 'SAÉ Semestre 1 / 2',
      role: 'Administrateur Système',
      hardSkills: ['Debian', 'Scripting Bash', 'Réseau', 'Documentation anglaise'],
      softSkills: ['Rédaction technique', 'Précision'],
      difficulty: "Automatiser la configuration d'un poste complet et documenter chaque étape en anglais.",
      solution: 'Scripts Bash idempotents et rédaction d’un guide technique structuré.',
      takeaway: 'Administration système sous Debian et rigueur documentaire.'
    }
  },
  {
    id: 'analyse-jo',
    title: 'Analyse des Données Olympiques',
    status: 'completed',
    featured: false,
    summary:
      "Exploitation d'une base de données historique sur les Jeux Olympiques. Le projet inclut la normalisation de données réelles (3NF) et la réalisation d'analyses statistiques complexes sur la performance des athlètes et l'évolution de la mixité de 1992 à 2016.",
    badges: ['SAÉ 2.04', 'SQL', 'PostgreSQL', 'Statistiques'],
    filterTags: ['sae', 'sql', 'postgresql', 'statistiques'],
    images: [
      'img/JO_Shots1.webp',
      'img/JO_Shots2.webp',
      'img/JO_Shots3.webp',
      'img/JO_Shots4.webp'
    ],
    links: [
      {
        label: 'CODE',
        url: 'https://gitlab.univ-lille.fr/lucas.couraudon.etu/sae-jo',
        iconClass: 'fab fa-gitlab'
      }
    ],
    reflection: {
      context: 'SAÉ 2.04 — Exploitation de base de données (Binôme)',
      role: 'Concepteur BDD & Analyste',
      hardSkills: ['SQL', 'PostgreSQL', 'Normalisation (3NF)', 'Statistiques'],
      softSkills: ['Esprit critique', 'Rigueur mathématique', 'Collaboration'],
      difficulty:
        "Passage d'un import de données brutes hétérogènes à un modèle relationnel normalisé sans perte d'information.",
      solution:
        'Ventilation rigoureuse des tables (3NF) et écriture de requêtes SQL analytiques avancées.',
      takeaway:
        "Analyse critique de jeux de données réels et visualisation de l'évolution de la mixité aux JO."
    }
  }
];