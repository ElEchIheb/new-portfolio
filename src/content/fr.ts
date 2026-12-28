import { PROFILE } from "./site";
import { SKILLS } from "./skills";
import type { Dictionary } from "./types";

export const fr: Dictionary = {
  locale: "fr",
  meta: {
    title: "Iheb El Ech | Ingénieur full-stack, IA et DevSecOps, Tunisie",
    description:
      "Iheb El Ech est ingénieur full-stack, IA et DevSecOps en Tunisie et co-fondateur de Tunivance. Produits web, mobiles et IA, de l'interface au pipeline.",
  },
  nav: {
    label: "Principale",
    skip: "Aller au contenu",
    menu: "Menu",
    close: "Fermer",
    items: [
      { label: "À propos", href: "#about" },
      { label: "Compétences", href: "#skills" },
      { label: "Projets", href: "#work" },
      { label: "Parcours", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    cv: "CV",
    switchTo: "EN",
    switchLabel: "Read the site in English",
    home: "Iheb El Ech, accueil",
  },
  intro: { skip: "Passer l'intro" },
  hero: {
    role: "Ingénieur full-stack, IA et DevSecOps en Tunisie",
    groupLabel: "Ce que fait Iheb",
    verbs: [
      {
        verb: "conçoit",
        line: "Des produits web, mobiles et desktop, de l'interface à l'API et à la base de données.",
        portraitAlt: "Iheb El Ech souriant, en chemise blanche sur fond blanc",
      },
      {
        verb: "entraîne",
        line: "Une IA appliquée : modèles de langage, matching sémantique et agents capables d'expliquer leurs réponses.",
        portraitAlt: "Iheb El Ech souriant, en pull sombre sur fond gris",
      },
      {
        verb: "sécurise",
        line: "La livraison : pipelines CI/CD, conteneurs, infrastructure cloud et les contrôles qui les protègent.",
        portraitAlt: "Iheb El Ech souriant, en T-shirt noir sur fond sombre",
      },
      {
        verb: "dirige",
        line: "Tunivance, en co-fondateur : en direct avec les clients, de la première décision au lancement.",
        portraitAlt: "Iheb El Ech souriant, en costume noir et cravate sur fond noir",
      },
    ],
    work: "Voir les projets",
    cv: "Télécharger le CV",
  },
  statement:
    "J'emmène un produit du premier croquis à la production : l'interface, l'API, le modèle qui travaille derrière et le pipeline qui le fait tourner.",
  about: {
    title: "D'une idée à un produit utile et soigné",
    paragraphs: [
      "Je suis Iheb El Ech, ingénieur full-stack, IA et DevSecOps basé en Tunisie. J'ai co-fondé Tunivance, une entreprise tunisienne de solutions web, mobiles, IA, cloud et sécurité, et je développe la plateforme numérique de Smash & Crunch, un restaurant de smash burgers halal à San Francisco.",
      "Je travaille avec Angular, React, Next.js, Node.js, NestJS, FastAPI, Symfony, Laravel et Flutter. Côté IA : NLP, matching sémantique et systèmes multi-agents. Côté livraison : Jenkins, Docker, Kubernetes, Terraform et SonarQube, sous la surveillance de Prometheus et Grafana.",
      "Je suis diplômé de l'Institut supérieur d'informatique du Kef : un mastère professionnel en applications web intelligentes, mention Très Bien, après une licence en génie logiciel et systèmes d'information. J'aborde chaque projet avec rigueur, curiosité et proactivité, de la conception de l'interface au déploiement puis à l'itération.",
    ],
    facts: [
      { label: "Basé à", value: "Ben Arous, Tunisie" },
      { label: "Langues", value: "Arabe, français, anglais" },
      { label: "Entreprise", value: "Co-fondateur de Tunivance" },
      { label: "Diplôme", value: "Mastère professionnel, mention Très Bien" },
      { label: "Hors du code", value: "Jeux vidéo, modding, hackathons, événements tech" },
    ],
    photoAlt: "Portrait d'Iheb El Ech en pull sombre",
    cvEn: "CV en anglais",
    cvFr: "CV en français",
  },
  skills: {
    title: "Avec quoi je travaille",
    intro: "Tout vient de mes études, de mes stages et de projets livrés.",
    hint: "Attrapez les pièces, lancez-les ou secouez tout.",
    touchHint: "Touchez une pièce pour la faire sauter.",
    all: "Tout",
    filterHint: "Vous pouvez filtrer ici",
    groupsLabel: "Domaines",
    pit: "Jouer avec",
    list: "Lire en liste",
    shake: "Secouer",
    groups: [
      { name: "Front-end", items: SKILLS.frontend },
      { name: "Back-end", items: SKILLS.backend },
      { name: "IA", items: SKILLS.ai },
      { name: "Bases de données", items: SKILLS.data },
      { name: "DevOps et sécurité", items: SKILLS.devops },
      { name: "Mobile et jeux", items: SKILLS.mobile },
      { name: "Outils", items: SKILLS.tools },
    ],
  },
  work: {
    title: "Projets choisis",
    intro: "Sept projets, d'un studio en Tunisie à un restaurant à San Francisco.",
    open: "Lire l'étude de cas",
    moreTitle: "Autres projets",
    all: "Tous les dépôts sur GitHub",
    studio: {
      title: "Découvrez aussi notre travail chez Tunivance",
      text: "Des projets web, mobiles et desktop du studio que j'ai co-fondé.",
      link: { label: "Voir le portfolio Tunivance", href: "https://tunivance.com/fr/portfolio" },
    },
  },
  projects: [
    {
      slug: "tunivance",
      title: "Tunivance",
      kind: "Studio de solutions numériques",
      year: "2026",
      role: "Co-fondateur et co-gérant, ingénierie et DevSecOps",
      summary: "Le studio que j'ai co-fondé en Tunisie : sites, applications, IA, cloud sécurisé et identités visuelles.",
      stack: ["Next.js", "Web full-stack", "Mobile", "IA", "DevSecOps", "Branding"],
      links: [
        { label: "Visiter tunivance.com", href: "https://tunivance.com/fr" },
        { label: "Voir le portfolio de Tunivance", href: "https://tunivance.com/fr/portfolio" },
      ],
      shots: [
        { src: "tunivance", alt: "Accueil de Tunivance : « From Tunisia. To everywhere. » à côté du logo dessiné en particules" },
        { src: "tunivance-2", alt: "Accueil de Tunivance pendant que les particules du logo se dispersent autour du pointeur" },
        { src: "tunivance-3", alt: "Portfolio de Tunivance : boutique, studio d'animation, média et portfolio interactif" },
        { src: "tunivance-4", alt: "Portfolio de Tunivance : mode, lifestyle, technologie et mobilité électrique" },
      ],
      story: [
        {
          title: "Trois fondateurs",
          body: [
            "Je dirige Tunivance avec Wajih Hassyaoui et Ahmed Bouhani. Wajih pilote l'entreprise et développe des plateformes full-stack, Ahmed gère les opérations et la relation client, et je dirige l'ingénierie web, mobile et IA ainsi que le DevSecOps.",
          ],
        },
        {
          title: "Ce que nous réalisons",
          body: [
            "Applications web et mobiles, logiciels desktop, solutions IA, DevOps et cloud, cybersécurité et branding. Les clients parlent directement aux personnes qui construisent leur projet, du premier croquis au lancement.",
          ],
        },
        {
          title: "Le site",
          body: [
            "Notre propre site est réalisé en Next.js et parle anglais, français et arabe. Le logo de l'accueil est fait de particules qui se dispersent et se regroupent autour du pointeur.",
          ],
        },
        {
          title: "Le portfolio",
          body: [
            "Le portfolio réunit 26 présentations web et mobiles, avec des identités réinventées pour protéger nos clients, à côté de produits créés par les fondateurs.",
          ],
        },
      ],
    },
    {
      slug: "smash-and-crunch",
      title: "Smash & Crunch",
      kind: "Site et plateforme de commande d'un restaurant",
      year: "2026",
      role: "Développeur full-stack, à distance",
      summary:
        "Un site au style bande dessinée, une API de commande et un tableau de bord pour un restaurant de smash burgers halal à San Francisco.",
      stack: ["Next.js", "React", "TypeScript", "GSAP", "NestJS", "PostgreSQL", "Prisma", "Redis", "Stripe", "Socket.IO"],
      links: [{ label: "Visiter smashndcrunch.com", href: "https://smashndcrunch.com" }],
      shots: [
        { src: "smash-crunch", alt: "Accueil de Smash & Crunch : un sandwich croustillant devant un lettrage géant de bande dessinée" },
      ],
      story: [
        {
          title: "Le restaurant",
          body: [
            "Smash & Crunch sert des smash burgers halal à San Francisco. Les clients commandent et paient sur le site, et l'équipe suit les mêmes commandes au comptoir et en cuisine.",
          ],
        },
        {
          title: "Le site",
          body: ["Un menu animé au style bande dessinée, avec panier et paiement, réalisé en Next.js, React, TypeScript et GSAP."],
        },
        {
          title: "Des commandes en temps réel",
          body: [
            "Une API NestJS avec PostgreSQL, Prisma et Redis reçoit les commandes. Stripe Checkout gère le paiement et Socket.IO transmet chaque mise à jour aux personnes concernées.",
            "Le tableau de bord de l'équipe couvre les commandes, l'écran cuisine, la gestion du menu et les statistiques.",
          ],
        },
        {
          title: "Dans le restaurant",
          body: ["La même identité continue sur place : j'ai produit les menus TV, le menu mural imprimé et l'identité visuelle DoorDash."],
        },
      ],
    },
    {
      slug: "jobtest",
      title: "JobTest",
      kind: "Plateforme de recrutement IA",
      year: "2026",
      role: "Projet de fin d'études de mastère chez CyberCloud Solutions",
      summary: "Compare les CV aux offres, classe les candidats et explique chaque score.",
      stack: ["Python", "FastAPI", "scikit-learn", "MiniLM", "Angular", "Express", "PostgreSQL", "Docker", "Azure"],
      links: [{ label: "JobTest sur GitHub", href: "https://github.com/ElEchIheb/JobTest" }],
      shots: [{ src: "jobtest", alt: "Page de connexion de JobTest présentant l'espace d'évaluation" }],
      story: [
        {
          title: "Lire les documents",
          body: [
            "Les CV et les offres arrivent en PDF, DOCX ou texte brut. JobTest les analyse et en extrait compétences, formation, expérience, entités et langue, avec une correspondance floue pour unifier les différentes écritures d'une même compétence.",
          ],
        },
        {
          title: "Calculer le score",
          body: [
            "Le moteur associe des embeddings de phrases (all-MiniLM-L6-v2) à des signaux structurés, puis entraîne et compare une régression logistique, une forêt aléatoire et un MLP. Un classifieur BERT peut être affiné sur des paires CV et offre.",
          ],
        },
        {
          title: "Expliquer la réponse",
          body: [
            "Le recruteur voit pourquoi un candidat est classé à cette place : compétences manquantes, signaux de similarité et importance des variables. La plateforme propose aussi des améliorations pour le CV.",
          ],
        },
        {
          title: "Mettre en ligne",
          body: [
            "Une interface Angular, une API Express avec authentification JWT, un service FastAPI pour les modèles et PostgreSQL, le tout dans Docker. La plateforme a été déployée sur Azure pour ma soutenance de mastère, obtenue avec la mention Très Bien.",
          ],
        },
      ],
    },
    {
      slug: "ai-dev-factory",
      title: "AI Dev Factory",
      kind: "Ingénierie logicielle multi-agents",
      year: "2026",
      role: "Créateur",
      summary: "Plusieurs agents IA de code en une seule équipe : l'un planifie, d'autres développent en parallèle, un autre relit.",
      stack: ["Python", "Git worktrees", "Claude Code", "Codex", "Antigravity", "OpenCode"],
      links: [],
      shots: [
        { src: "ai-dev-factory", alt: "Écran d'équipe d'AI Dev Factory avec les agents architecte, ingénieurs et relecteur" },
        { src: "ai-dev-factory-2", alt: "Tableau de bord d'AI Dev Factory avec l'activité et la répartition des tâches" },
        { src: "ai-dev-factory-3", alt: "Page de tâche d'AI Dev Factory avec l'historique d'un workflow" },
      ],
      story: [
        {
          title: "Une équipe d'agents",
          body: [
            "Claude planifie et délègue. Codex, Antigravity et OpenCode développent et relisent, chacun dans son propre Git worktree : ils travaillent en parallèle sans toucher aux fichiers des autres.",
          ],
        },
        {
          title: "Vérifier le travail",
          body: [
            "La plateforme ne croit pas un agent sur parole. Elle lit le vrai diff, cherche les secrets et les changements hors sujet, lance les tests et confie la relecture à un autre agent.",
          ],
        },
        {
          title: "Garder la main",
          body: [
            "Le travail accepté arrive sur une branche de résultats. Le tableau de bord montre chaque tâche, tentative et résultat, une exécution interrompue peut reprendre, et une seule commande intègre le tout au projet.",
          ],
        },
      ],
    },
    {
      slug: "chess-tn",
      title: "Chess.tn",
      kind: "Jeu d'échecs mobile tunisien",
      year: "2026",
      role: "Designer et développeur",
      summary: "Des échecs en darija, sans connexion, avec un mode où chacun compose son armée en secret.",
      stack: ["Flutter", "Dart", "Stockfish", "Multijoueur local"],
      links: [{ label: "Chess.tn sur GitHub", href: "https://github.com/ElEchIheb/Chess.tn" }],
      shots: [
        { src: "chess-tn", alt: "Mode Spécial de Chess.tn : accueil, préparation secrète de l'armée et révélation" },
        { src: "chess-tn-2", alt: "Mode classique de Chess.tn en darija, avec l'échiquier en cours de partie" },
      ],
      story: [
        {
          title: "Fait en Tunisie",
          body: [
            "Le jeu parle darija par défaut, avec le français et l'anglais à portée de doigt. Il fonctionne sans compte et sans internet, et sa table rouge, crème et or est tunisienne aussi.",
          ],
        },
        {
          title: "L'armée cachée",
          body: [
            "En Mode Spécial, chaque joueur place librement une armée complète sur ses quatre rangées, derrière un rideau rouge et contre la montre. Puis le rideau s'ouvre et une partie normale commence depuis cette position.",
          ],
        },
        {
          title: "Impossible de tricher",
          body: [
            "En Wi-Fi, « prêt » n'envoie qu'une empreinte SHA-256 de l'armée. Les vraies positions partent une fois les deux joueurs verrouillés et chaque téléphone les compare à l'empreinte : personne ne peut regarder avant l'heure ni échanger ses pièces.",
          ],
        },
        {
          title: "Cinq adversaires",
          body: [
            "Cinq niveaux de difficulté tournent sur le téléphone. Stockfish anime les trois plus forts ; un petit moteur en Dart joue les deux premiers, car Stockfish à son plus faible reste trop fort pour un débutant.",
          ],
        },
      ],
    },
    {
      slug: "houma-7",
      title: "HOUma 7",
      kind: "Jeu d'aventure sociale en 3D",
      year: "2026",
      role: "Créateur",
      summary: "Ta mère t'envoie acheter du pain. Le terrain de foot, le scooter et le café sont sur le chemin.",
      stack: ["Godot 4.7", "GDScript", "Android"],
      links: [{ label: "HOUma 7 sur GitHub", href: "https://github.com/ElEchIheb/houma-7" }],
      shots: [
        { src: "houma-7", alt: "HOUma 7 : le joueur sur la place de l'horloge, en route vers la boulangerie" },
        { src: "houma-7-2", alt: "Le quartier de HOUma 7 vu d'en haut, avec la place, les commerces et le terrain de foot" },
        { src: "houma-7-3", alt: "Menu principal de HOUma 7 en arabe tunisien" },
        { src: "houma-7-4", alt: "HOUma 7 la nuit, avec un taxi jaune dans la rue" },
      ],
      story: [
        {
          title: "Un quartier vivant",
          body: [
            "Tout le jeu se passe dans un quartier tunisien au bord de la mer : 39 bâtiments, une place avec son horloge, un café, une boulangerie, une épicerie, un souk et un terrain de foot, tous construits depuis un fichier de données.",
          ],
        },
        {
          title: "De quoi s'occuper",
          body: [
            "Dix missions, 19 personnages avec leurs dialogues, du foot de rue à trois contre trois, un scooter et un taxi à conduire, des vêtements à collectionner, un appartement à décorer et un cycle jour et nuit.",
          ],
        },
        {
          title: "Entièrement en code",
          body: [
            "Tout ce qu'on voit et entend est généré par le code, sans aucune ressource externe. Le jeu vise d'abord Android et se joue en arabe tunisien, en français et en anglais.",
          ],
        },
        {
          title: "Où en est le jeu",
          body: [
            "La version 0.1.0 est une tranche jouable. Trois suites automatisées vérifient les systèmes, une partie complète et les cas limites, dont un test d'endurance de dix minutes.",
          ],
        },
      ],
    },
    {
      slug: "jebel-ressas",
      title: "Jebel Ressas",
      kind: "Site d'écotourisme",
      year: "2026",
      role: "Développeur front-end",
      summary: "Un récit au fil du défilement sur une montagne au sud de Tunis, en français et en arabe.",
      stack: ["React", "Vite", "GSAP", "Three.js"],
      links: [{ label: "Jebel Ressas sur GitHub", href: "https://github.com/ElEchIheb/Jebal-Ressas" }],
      shots: [{ src: "jebel-ressas", alt: "Page d'accueil de Jebel Ressas avec la montagne en arrière-plan" }],
      story: [
        {
          title: "La montagne d'abord",
          body: [
            "Une photo de paysage en plein écran ouvre le site, puis le récit se déroule au défilement, à un rythme calme réglé avec GSAP ScrollTrigger.",
          ],
        },
        {
          title: "Deux langues, deux sens",
          body: ["Le français se lit de gauche à droite, l'arabe de droite à gauche. Changer de langue retourne toute la mise en page."],
        },
        {
          title: "Les détails",
          body: ["Des verts organiques, une texture de papier et une galerie photo avec visionneuse, où chaque source est créditée."],
        },
      ],
    },
  ],
  more: [
    { title: "NeuralHire", kind: "Matching CV et offre avec scores expliqués", stack: "FastAPI, Next.js, NLP", href: "https://github.com/ElEchIheb/Cv_Job_Similarity_ML" },
    { title: "ReqSmith", kind: "Client API dans le navigateur", stack: "React, Vite, Zustand, CodeMirror", href: "https://github.com/ElEchIheb/ReqSmith" },
    { title: "ONE LIFE: 60 SECONDS", kind: "Jeu d'enquête en boucle temporelle", stack: "Flutter, Flame", href: "https://github.com/ElEchIheb/ONE-LIFE-60-SECONDS" },
    { title: "AI Interview Simulator", kind: "Entretiens d'entraînement avec retours", stack: "FastAPI, React, PostgreSQL", href: "https://github.com/ElEchIheb/Job_Simulation" },
    { title: "Personality AI", kind: "Prédiction Big Five à partir d'un texte", stack: "Python, FastAPI, NLP", href: "https://github.com/ElEchIheb/Personality-AI" },
    { title: "Gestion des utilisateurs DXC", kind: "Plateforme web et mobile avec chatbot", stack: "Angular, Ionic, Express", href: "https://github.com/ElEchIheb/pfe_dxc_web" },
    { title: "Gestion du recrutement", kind: "Candidatures, tri et suivi", stack: "Symfony, Doctrine, Twig", href: "https://github.com/ElEchIheb/pfa" },
    { title: "Fans Megastore", kind: "Boutique de sport avec prévision des ventes et points de fidélité", stack: "Laravel", href: "https://github.com/ElEchIheb/Fans_Megastore" },
    { title: "ZYNTRA", kind: "Jeu battle royale", stack: "Développement de jeu" },
    { title: "Chatbot PDF", kind: "Répond aux questions sur des PDF scannés", stack: "Python, NLP" },
    { title: "Plateforme pour enfants autistes", kind: "Site d'apprentissage", stack: "HTML, CSS, JavaScript, PHP" },
    { title: "Site de l'ISI Kef", kind: "Simulation du site de l'institut", stack: "Web" },
  ],
  experience: {
    title: "Parcours",
    workTitle: "Expérience",
    educationTitle: "Formation",
    roles: [
      {
        title: "Co-fondateur, ingénieur full-stack et IA",
        place: "Tunivance, Tunisie",
        start: "octobre 2026",
        end: "aujourd'hui",
        mark: "2026",
        points: [
          "Co-fondation de Tunivance avec Wajih Hassyaoui et Ahmed Bouhani : une entreprise tunisienne qui réalise applications web et mobiles, logiciels desktop, solutions IA, DevOps et cloud, cybersécurité et identités visuelles.",
          "Direction de l'ingénierie web, mobile et IA, et du DevSecOps : pipelines CI/CD sécurisés et infrastructure supervisée.",
          "Travail direct avec les clients, de la première décision produit jusqu'au lancement.",
        ],
      },
      {
        title: "Développeur full-stack",
        place: "Smash & Crunch, San Francisco (à distance)",
        start: "novembre 2026",
        end: "aujourd'hui",
        mark: "2026",
        points: [
          "Réalisation du site client : un menu animé au style bande dessinée, avec panier et paiement.",
          "Développement de la plateforme de commande et de gestion : une API NestJS avec PostgreSQL, Prisma, Redis, Stripe Checkout et Socket.IO, et un tableau de bord pour les commandes, l'écran cuisine, le menu et les statistiques.",
          "Production des menus TV, du menu mural imprimé et de l'identité visuelle DoorDash.",
        ],
      },
      {
        title: "Développeur web IA, stage de fin d'études de mastère",
        place: "CyberCloud Solutions, Tunis (surtout à distance)",
        start: "mars 2026",
        end: "août 2026",
        mark: "2026",
        points: [
          "Développement de JobTest, une plateforme IA qui compare les CV aux offres en combinant TF-IDF, embeddings sémantiques et matching de compétences.",
          "Travail sur FastAPI, Streamlit, la base de données, l'explicabilité, l'évaluation et les rapports PDF automatisés.",
        ],
      },
      {
        title: "Développeur full-stack, stage de fin d'études",
        place: "DXC Technology Tunisie, El Ghazala",
        start: "février 2024",
        end: "avril 2024",
        mark: "2024",
        points: [
          "Conception et développement d'une plateforme web et mobile pour gérer les utilisateurs DXC selon leur rôle et leur département.",
          "Ajout d'un chatbot d'assistance, de flux de bulletins de soins et de notifications e-mail avec Angular, Ionic, Express.js et Gmail SMTP.",
        ],
      },
      {
        title: "Développeur web full-stack, stage d'été",
        place: "Smart Technology, El Manar",
        start: "août 2023",
        end: "août 2023",
        mark: "2023",
        points: ["Réalisation d'une application de recrutement avec Symfony, front-end et back-end, de la conception à la mise en production."],
      },
    ],
    education: [
      {
        title: "Mastère professionnel en applications web intelligentes",
        place: "Institut supérieur d'informatique du Kef",
        start: "septembre 2024",
        end: "octobre 2026",
        mark: "2026",
        points: ["Mention Très Bien pour JobTest, une plateforme de recrutement IA déployée sur Azure."],
      },
      {
        title: "Licence en informatique, génie logiciel et systèmes d'information",
        place: "Institut supérieur d'informatique du Kef",
        start: "septembre 2021",
        end: "juin 2024",
        mark: "2024",
        points: [],
      },
      {
        title: "Baccalauréat en sciences de l'informatique",
        place: "Lycée Aboulkacem Chebbi, Morneg",
        start: "septembre 2020",
        end: "juin 2021",
        mark: "2021",
        points: [],
      },
    ],
  },
  certificates: {
    title: "Certifications",
    award: "2e place",
    awardPlace: "Hackathon ElHack.tn",
    open: "Voir le certificat",
    alt: "Certificat d'Iheb El Ech",
    items: [
      { image: "14", title: "CDOSS Deep Learning", issuer: "CDOSS", date: "octobre 2025" },
      { image: "2", title: "Azure AI : intelligence artificielle et machine learning", issuer: "LinkedIn Learning, Sylvain Labasse", date: "juillet 2025" },
      { image: "5", title: "Déployer une stratégie IA et données pour la transformation numérique des industries", issuer: "LinkedIn Learning, Élodie Grasset", date: "juillet 2025" },
      { image: "12", title: "Red Hat Certified Engineer (EX294), préparation : les bases d'Ansible", issuer: "LinkedIn Learning", date: "août 2025" },
      { image: "1", title: "Devenir développeur Angular", issuer: "LinkedIn Learning", date: "juillet 2025" },
      { image: "10", title: "L'essentiel de React.js", issuer: "LinkedIn Learning, Sandy Ludosky", date: "août 2025" },
      { image: "9", title: "L'essentiel de Vue.js", issuer: "LinkedIn Learning, Maheva Dessart", date: "juillet 2025" },
      { image: "11", title: "Node.js et Express : construire des API", issuer: "LinkedIn Learning, Emmanuel Henri", date: "août 2025" },
      { image: "4", title: "L'essentiel de Symfony 7", issuer: "LinkedIn Learning, Laurent N'Daw", date: "juillet 2025" },
      { image: "8", title: "ASP.NET : niveau avancé", issuer: "LinkedIn Learning, Christophe Gigax", date: "juillet 2025" },
      { image: "7", title: "Préparer la certification Certified ScrumMaster", issuer: "LinkedIn Learning, Kelley O'Connell", date: "juillet 2025" },
      { image: "13", title: "Scrum : niveau avancé", issuer: "LinkedIn Learning", date: "août 2025" },
      { image: "3", title: "Les fondamentaux de la gestion du temps", issuer: "LinkedIn Learning, Ludovic Girodon", date: "juillet 2025" },
      { title: "Parcours Application Web", issuer: "GDDC MENA, programme de 30 jours", date: "2021" },
      { title: "Certification Flutter", issuer: "GDG Bizerte et 9antra.tn" },
      { title: "Formation certifiée HTML et CSS", issuer: "Unithink ISI Kef" },
      { title: "Certificat de reconnaissance", issuer: "Université de Jendouba" },
    ],
  },
  contact: {
    title: "Construisons quelque chose d'utile",
    text: "Je suis toujours ouvert à une discussion sur un poste, une collaboration ou une idée de produit ambitieuse. Envoyez-moi un message et je vous répondrai.",
    frames: [
      { label: "E-mail", value: PROFILE.email, action: "M'écrire", href: `mailto:${PROFILE.email}`, portrait: "shirt" },
      { label: "Téléphone", value: PROFILE.phone, action: "M'appeler", href: PROFILE.phoneHref, portrait: "sweater" },
      { label: "GitHub", value: "ElEchIheb", action: "Voir mon code", href: PROFILE.github, portrait: "tee" },
      { label: "LinkedIn", value: "iheb-el-ech", action: "Se connecter", href: PROFILE.linkedin, portrait: "suit" },
    ],
    elsewhere: "Ailleurs",
    links: [
      { label: "Tunivance", href: "https://tunivance.com/fr" },
      { label: "Instagram", href: PROFILE.instagram },
      { label: "Facebook", href: PROFILE.facebook },
    ],
    top: "Haut de page",
  },
  casePage: {
    back: "Tous les projets",
    role: "Rôle",
    year: "Année",
    stack: "Réalisé avec",
    links: "Liens",
    gallery: "Écrans",
    next: "Projet suivant",
  },
  lightbox: { close: "Fermer", previous: "Image précédente", next: "Image suivante", label: "Visionneuse d'images" },
  external: "s'ouvre dans un nouvel onglet",
};
