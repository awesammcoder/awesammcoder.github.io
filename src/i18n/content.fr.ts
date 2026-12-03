import type { ContentOverlay } from "./content.types";

// French text for case studies, archive and work experience. Missing fields fall back to English.
export const CONTENT_FR: ContentOverlay = {
  cases: {
    lifeos: {
      "title": "Venturis13 LifeOS : système d'exploitation IA pour la vie et les entreprises",
      "tagline": "Plateforme d'IA agentique avec deux assistants, ATHENA et TARA, sur le web et le mobile. Je développe des fonctionnalités, les outils des agents et le parcours d'inscription multilingue.",
      "client": "Venturis 13",
      "industry": "IA · Productivité",
      "role": "Développeur full-stack au sein d'une équipe distribuée",
      "summary": "LifeOS est un système d'exploitation IA qui planifie, suit et exécute les objectifs, budgets, tâches et agendas personnels et professionnels. Deux agents, ATHENA pour la vie personnelle et TARA pour les entreprises, exécutent une boucle agentique d'appels d'outils sur les données et les comptes connectés de l'utilisateur.",
      "problem": "Les fondateurs et les professionnels très occupés jonglent entre objectifs, finances, agendas, documents et entreprises répartis dans de nombreuses applications. LifeOS les réunit en un seul endroit et permet à des agents IA d'agir dessus en toute sécurité.",
      "built": [
        "Extension des agents ATHENA et TARA avec des appels d'outils, dont des appels téléphoniques passés via Twilio après approbation de l'utilisateur",
        "Automatisations Gmail, Agenda et Drive, ainsi qu'une recherche sémantique pgvector dans les documents importés par les utilisateurs",
        "Le site de la campagne d'invitation de bout en bout : inscription, vérification de l'e-mail, partage de parrainage et écrans de connexion en 11 langues avec protection anti-bot Cloudflare Turnstile",
        "Renforcement de la sécurité : état OAuth signé sur les intégrations, fermeture de failles de prise de contrôle de compte lors de l'acceptation d'invitations, vérification de l'e-mail pour la connexion Google, suppression de la journalisation des jetons",
        "Facturation Stripe et modifications des formules d'abonnement",
        "Une tâche de tests de bout en bout Playwright dans CircleCI"
      ],
      "highlights": [
        "Couche LLM indépendante du fournisseur (Anthropic + OpenAI) avec une boucle agentique d'appels d'outils",
        "Actions réelles (appels téléphoniques, e-mail, agenda) soumises à l'approbation explicite de l'utilisateur",
        "Recherche dans les documents des utilisateurs avec pgvector",
        "Monorepo Turborepo en TypeScript : API Hono, application web Next.js 16 / React 19, application mobile Expo, PostgreSQL + Prisma",
        "Processus plan → revue → fusion conditionnée à la CI ; plus de 380 commits de ma part"
      ],
      "captions": [
        "Visite du produit sur le site public : le tableau de bord où TARA accueille l'utilisateur",
        "Écran de connexion que j'ai développé, localisé automatiquement (ici en filipino), l'une des 11 langues",
        "Le même écran de connexion en chinois sur un téléphone",
        "Site public : les couches de prédiction, d'exécution et d'identité du moteur IA",
        "Site public de LifeOS",
        "Vue d'ensemble de l'architecture : clients web, mobile et inscription, l'API, ATHENA et TARA avec une étape d'approbation, et la base de données"
      ],
      "note": "Les écrans proviennent du site public en ligne et de la page de connexion. Aucune donnée utilisateur n'est affichée."
    },
    "devstudiolabs-invitations": {
      title: "DevStudioLabs : sites d'invitation animés avec un designer IA",
      tagline: "Des sites d'invitation animés avec RSVP, listes d'invités et un éditeur IA, sur l'edge Cloudflare.",
      client: "Projet personnel",
      industry: "Événementiel",
      role: "Développeur unique",
      summary:
        "Une plateforme d'invitations en ligne animées pour les mariages, débuts (18 ans), anniversaires et baptêmes aux Philippines. Les invités ouvrent une enveloppe d'un simple toucher, avec musique et RSVP, les hôtes suivent leur liste d'invités en direct, et un éditeur IA conçoit une nouvelle invitation à partir de quelques réponses.",
      problem:
        "Les familles veulent des invitations animées et faciles à partager, avec suivi des RSVP, plutôt que des cartes imprimées. Héberger de nombreuses invitations exige un hébergement bon marché et fiable, un moyen pour chaque hôte de consulter ses réponses, et une façon rapide de produire de nouveaux designs.",
      built: [
        "Un seul Cloudflare Worker sert toutes les invitations, domaines personnalisés et liens courts",
        "RSVP avec limites par invitation, limitation de débit, mur de photos, envoi de vidéos et sondages",
        "Page privée de liste d'invités pour chaque hôte : totaux, recherche, filtres, export CSV",
        "Éditeur d'invitations IA : Claude pose des questions complémentaires, conçoit la page et enregistre un brouillon privé à valider",
      ],
      highlights: [
        "Plateforme serverless multi-tenant (Workers + D1 + R2) au coût d'hébergement quasi nul",
        "Niveaux de modèles (Haiku / Sonnet / Opus) avec suivi du coût de chaque appel et plafond budgétaire IA quotidien strict",
        "Tests Playwright au format téléphone et garde-fous CI qui échouent si une route n'a pas de test ; déploiement uniquement si tout est au vert",
        "Développé avec Claude Code comme binôme de programmation IA, chaque modification étant pilotée et relue par moi",
      ],
      captions: [
        "Éditeur d'invitations IA : design généré, prévisualisé dans un cadre de téléphone",
        "Une invitation de début (18 ans) générée, après l'ouverture de l'enveloppe",
        "Liste d'invités privée de l'hôte, avec totaux et export tableur (données de démonstration)",
      ],
    },
    "chat-pilot": {
      title: "chat-pilot : poste de pilotage d'agents IA pour GitHub, Slack & WhatsApp",
      tagline: "Un espace de travail d'agents qui surveille les canaux de travail et agit derrière des garde-fous imposés dans le code.",
      client: "Projet personnel",
      industry: "IA & automatisation",
      role: "Développeur unique",
      summary:
        "Un espace de travail d'agents pour le bureau qui surveille GitHub, Slack et WhatsApp à la recherche du travail qui m'est destiné, et agit derrière des garde-fous imposés dans le code, pas dans les prompts.",
      problem:
        "Les demandes arrivent toute la journée sur trois plateformes. Je voulais un assistant capable de les trier et de prendre en charge la partie routinière, comme la revue d'une PR, sans jamais agir sans supervision.",
      built: [
        "Démon Node toujours actif qui stocke les événements, applique des règles et tient un journal d'audit",
        "Claude Haiku trie l'intention de chaque événement ; une session Claude Code en arrière-plan exécute les playbooks",
        "Application Electron : chaque onglet est une session Claude Code avec demandes d'autorisation intégrées, file d'approbations et flux d'événements en direct",
        "Serveur MCP qui expose l'observateur à toute session Claude, plus une extension de navigateur pour les événements Slack et WhatsApp",
      ],
      highlights: [
        "Approbations liées au SHA exact du commit",
        "Interrupteurs de simulation (dry-run) et de pause",
        "Aucune dépendance npm en dehors d'Electron",
      ],
      captions: ["Espace de travail chat-pilot"],
    },
    "casino-management-system": {
      title: "Système de gestion de casino & jackpots progressifs",
      tagline: "Le back-office hôtel-casino que j'ai piloté pendant plus de 4 ans : salle de jeu, caisse, évaluation des joueurs, fidélité et jackpots en direct.",
      client: "Lihao International / Laguna International Hotel",
      industry: "Casino & jeux",
      role: "Développeur principal (~96 % des 1 228 commits)",
      summary:
        "Un back-office tout-en-un pour un hôtel-casino. Il gère la salle de jeu, la caisse (cage), les adhésions et la fidélité des joueurs, les programmes de rolling des junkets et les rapports de direction. Le personnel des pits saisit chaque main de baccara sur des tablettes aux tables, et la caisse, le marketing et la direction le voient en direct. Un système de jackpots progressifs associé fait grossir les cagnottes sur plusieurs tables, affichées sur grands écrans.",
      problem:
        "Le casino suivait les jetons, les espèces et l'activité des joueurs sur des fiches papier et des tableurs. Il lui fallait un système unique pour suivre chaque jeton entre les tables, les guichets de la caisse et les banques, évaluer les joueurs main par main pour la commission de rolling, les points et les avantages offerts, et produire les rapports quotidiens de gains/pertes et de clôture.",
      built: [
        "Cycle de vie de la journée de jeu et opérations de table : ouverture, approvisionnement, crédit, inventaire horaire des jetons et clôture, par dénomination et par devise",
        "Interface tablette du croupier pour le Baccarat, le Dragon Tiger et le Niu Niu : mises par siège, saisie des résultats, gains/pertes et commission calculés automatiquement",
        "File en direct des demandes d'approvisionnement/crédit entre pit et caisse, avec un reçu imprimé pour chaque mouvement de jetons",
        "Adhésion des joueurs avec cartes à niveaux, pointage à la place, récapitulatifs de rolling, points de fidélité et échanges",
        "Programmes junket / rolling : agents, taux de commission, règlements, markers (crédit) et dépôts",
        "Rapports : gains/pertes et fréquentation par heure, rapport de jeu principal, feuilles de clôture des caissiers, meilleurs joueurs",
        "Jackpots progressifs : affichages TV avec cagnottes croissantes, workflow verrouillage/réclamation/paiement et annonce du gagnant sur toutes les tables",
      ],
      highlights: [
        "Tablettes des pits, caisse et back-office synchronisés via un serveur WebSocket",
        "Gains/pertes calculés à partir de l'inventaire des jetons (ouverture, approvisionnements, crédits, comptages horaires) sur plusieurs devises",
        "Évaluation des joueurs main par main à grande échelle, avec des rapports agrégeant des dizaines de milliers de mises en SQL",
        "Intégration matérielle : imprimantes réseau de reçus ESC/POS et association des appareils pour que chaque tablette s'ouvre sur sa table",
        "Système en production sur la durée : plus de 4 ans, 122 migrations de base de données, interface anglais/chinois",
      ],
      captions: [
        "Tableau de bord : journée de jeu, tables et caissiers ouverts, gains/pertes par pit",
        "Tablette du croupier : mises par siège, résultat Banker et gains/pertes en direct avec commission",
        "Caisse : demandes d'approvisionnement des pits arrivant en direct via WebSocket, avec accepter/refuser/imprimer",
        "Rolling en temps réel : joueurs assis avec mises, rolling et gains/pertes par table",
        "Rapport horaire des gains/pertes par pit et par table",
        "Profil joueur : carte de niveau, points, récapitulatif de rolling et échanges",
        "Affichage d'une table Niu Niu progressive : cagnottes de jackpot en direct, limites et table des gains",
        "Jackpot gagné, annoncé sur l'affichage de chaque table",
        "Affichage El Toro War avec trois cagnottes progressives",
        "Administration des jackpots : collectes, répartition cagnotte/maison et bénéfice net",
      ],
    },
    "card-custody": {
      title: "Plateforme de traçabilité des cartes de casino",
      tagline: "Suit chaque jeu de cartes de la livraison à la destruction, conçue pour les régulateurs et la surveillance.",
      client: "Projet indépendant",
      industry: "Casino & jeux",
      role: "Conception produit & ingénieur unique",
      summary:
        "Une application web qui suit chaque jeu de cartes d'un casino, du camion du fournisseur jusqu'au broyeur : quel lot de cartes, quelle table, quelle équipe et quel membre du personnel l'a manipulé, avec mises en attente par la surveillance et procès-verbaux de destruction devant témoin. Elle s'installe sur le serveur du casino et fonctionne sur tablettes et téléphones en salle.",
      problem:
        "Les salles de cartes des casinos suivent les cartes sur papier ou dans des outils limités à l'inventaire. Lorsqu'une partie est contestée ou qu'une carte disparaît, personne ne peut prouver rapidement par où est passé un jeu. Les régulateurs et les équipes de surveillance ont besoin d'une chaîne de traçabilité complète, d'une réutilisation contrôlée des jeux et d'une destruction devant témoin. J'ai conçu le produit à partir des exigences, avec deux itérations antérieures (EITS et CMIT) avant cette version.",
      built: [
        "Réception à partir des fichiers fournisseurs avec correspondance des colonnes par fournisseur, rapprochement avec les livraisons attendues et écarts",
        "Workflow de la salle de cartes : constituer les lots de cartes, les sceller dans des conteneurs numérotés, imprimer les étiquettes code-barres",
        "Remises approvisionnement / crédit au pit avec validation par code PIN à deux personnes et un tableau du pit en direct pour chaque pit",
        "Recomptage et contrôle après le jeu, réserve de réutilisation avec limites par jeu, mise au rebut automatique",
        "Signalements de la surveillance (BAS) qui mettent un lot en quarantaine, fiches d'incident avec photos et liens",
        "Lots de destruction avec double approbation et un témoin, plus un certificat imprimable",
        "Rapports avec export Excel/PDF : stock, mouvements, chronologie de traçabilité d'un jeu, anomalies de scellés, journal d'audit",
        "Lecture de codes-barres/QR via lecteurs USB/Bluetooth ou caméra du téléphone, avec formulaires papier de secours en cas de panne",
      ],
      highlights: [
        "Sécurité au niveau des lignes PostgreSQL par établissement, avec une seule matrice de permissions et des contrats Zod partagés par l'API et l'interface",
        "Registre des mouvements en ajout seul, permettant de reconstituer tout l'historique d'un jeu sous forme de chronologie",
        "~150 fichiers de tests d'intégration sur un vrai Postgres (Testcontainers) et 27 specs e2e Playwright sur 4 tailles d'écran",
        "Installateur sur site avec HTTPS, mise à jour avec retour arrière et sauvegardes chiffrées chaque nuit ; clés de licence hors ligne signées",
        "Interface complète en anglais, chinois simplifié et khmer",
      ],
      captions: [
        "Tableau de bord du responsable : signalements de surveillance ouverts, incidents, articles sous le seuil et stock par emplacement",
        "Tableau du pit en direct : lots de cartes à chaque table de baccara, avec croupier, conteneur et temps passé à la table",
        "Tous les lots de cartes scellés avec statut, jeu, conteneur, scellé et emplacement actuel",
        "Traçabilité d'un jeu : l'historique d'un jeu à travers les lots, les tables et les personnes",
        "Vue téléphone du superviseur de pit (mode sombre) : accepter, remettre, retourner et créditer",
        "Itération antérieure (EITS) : état en direct de la salle, table par table",
        "EITS : registre des conteneurs avec statut de cycle de vie et cycles de déploiement",
        "EITS : recherche dans l'inventaire de cartes avec filtres par statut, emplacement et marque",
      ],
    },
    "hcbank-wallet": {
      title: "HCBank : portefeuille numérique pour hôtel-casino",
      tagline: "Portefeuille multidevise sans espèces pour les clients du casino, avec console caissier et retraits par QR en temps réel.",
      client: "Lihao International / Laguna International Hotel",
      industry: "Fintech · Hôtellerie",
      role: "Développeur unique : API, console d'administration et application mobile",
      summary:
        "Un portefeuille numérique en circuit fermé pour un hôtel-casino. Les clients détiennent des soldes en USD, RMB et KHR sur leur téléphone, retirent à la caisse avec un code à usage unique ou un QR, envoient de l'argent à d'autres membres et changent des devises. Les caissiers gèrent dépôts et retraits depuis une console web adaptée aux lecteurs de codes.",
      problem:
        "L'établissement voulait que les clients conservent leurs soldes sous forme numérique plutôt qu'en espèces, tout en vérifiant chaque retrait au guichet, avec frais, taux de change et piste d'audit par caissier.",
      built: [
        "API Node.js : comptes multidevises, dépôts, retraits, virements, demandes de paiement, change et frais configurables",
        "Application mobile membre (PWA Ionic React) : soldes, historique, retrait par OTP/QR, virement, change, code PIN à 6 chiffres, anglais/chinois",
        "Console caissier (React + Ant Design) : membres et portefeuilles, registre des transactions, dépôts et retraits par scan de QR",
        "Hiérarchie d'agents avec niveaux d'habilitation et périmètre de données par agent ; authentification JWT séparée pour le personnel et les membres",
      ],
      highlights: [
        "Échange de retrait : le membre fait la demande, le serveur émet un OTP/QR, le caissier le scanne avec un lecteur USB et le téléphone confirme instantanément",
        "Deux canaux WebSocket (caissier et membre) diffusent les événements de transaction en temps réel",
        "Solde courant vs solde réel, qui réserve les retraits en attente pour que l'argent ne puisse pas être dépensé deux fois",
        "PWA utilisable hors ligne, également packagée en application native avec Capacitor",
      ],
      captions: [
        "Portefeuilles du membre : soldes USD et RMB avec activité récente",
        "Console caissier : membres et leurs portefeuilles multidevises",
        "QR code de retrait à présenter au caissier",
        "Retrait pré-rempli en scannant le QR code du membre",
        "Confirmation en temps réel dès que le caissier valide",
        "Registre des transactions avec un retrait en attente en direct",
        "Actions du portefeuille : retirer, virer, demander un paiement, changer",
        "Historique des transactions",
      ],
    },
    "live-tables": {
      title: "Tables de casino en direct : applications croupier, tableaux d'affichage & streaming",
      tagline: "Sabot de cartes → serveur socket → chaque tableau d'affichage, téléphone et flux partenaire, en temps réel.",
      client: "Lihao International / Laguna International Hotel",
      industry: "Casino & jeux",
      role: "Développeur principal",
      summary:
        "La stack temps réel derrière les tables de baccara, dragon-tiger et niuniu en direct : l'application de bureau du croupier, le hub WebSocket sur lequel publient les sabots lecteurs de cartes, les tableaux d'affichage avec toutes les « roads » de tendance standard, et une page web par table avec une vidéo en direct à latence inférieure à la seconde qui fonctionne sur n'importe quel téléphone.",
      problem:
        "Les tables physiques, les joueurs en ligne, les tableaux d'affichage en salle et les flux partenaires devaient tous afficher le même état de jeu au même instant, même sur les réseaux peu fiables d'une salle de casino, chaque carte et chaque résultat étant conservés pour l'audit.",
      built: [
        "Application croupier Electron + React : compte à rebours des mises, saisie du résultat à la main ou depuis les lecteurs du sabot via TCP, cagnotte des mises en direct",
        "Hub WebSocket avec namespaces publisher, listener et controller, une clé d'API par appareil et un protocole complet d'événements de jeu",
        "Tableaux d'affichage Canvas : Big Road, Big Eye Boy, Small Road, Cockroach Road et Bead Plate, plus prédictions de la main suivante",
        "Page par table avec vidéo WebRTC à faible latence à côté du tableau d'affichage en direct, en versions téléphone et ordinateur",
        "Moniteur multi-tables, console de test du protocole et mur de supervision réseau qui pingue chaque lien critique une fois par seconde",
      ],
      highlights: [
        "Pipeline du matériel à l'écran : sabot lecteur de cartes → serveur socket → de nombreux tableaux d'affichage et flux partenaires",
        "Protocole de resynchronisation (dernier id vu) pour qu'un écran qui se reconnecte rattrape le sabot en cours",
        "Événements de cartes mis en file et envoyés avec le résultat, pour que les écrans n'affichent jamais une main à moitié distribuée",
        "Algorithmes des roads de baccara écrits de zéro, puis extraits dans une bibliothèque autonome",
      ],
      captions: [
        "Application croupier : cinq roads de tendance, cagnotte des mises en direct, statistiques et saisie du résultat",
        "Page par table : caméra WebRTC en direct (signal de test), totaux, prédictions et toutes les roads",
        "Tableau d'affichage de baccara en direct avec roads dérivées et cartes de la dernière main",
        "Table de dragon tiger pendant le compte à rebours des mises",
        "Moniteur multi-tables : cartes, résultat et avancement de la manche pour chaque table",
        "La même page de table sur un téléphone",
        "Tableau niuniu : cagnotte des mises par siège et saisie des cartes/dés",
        "Testeur de protocole : un croupier simulé publie des événements ; un listener les reçoit via le hub",
        "Mur de supervision réseau : chaque anneau représente les 30 derniers pings d'un hôte, les segments rouges sont des timeouts",
        "Fenêtre de mises ouverte : compte à rebours plein écran par-dessus le tableau d'affichage",
      ],
      note: "Les écrans montrent les vraies applications tournant en local avec des croupiers simulés et une vidéo de test. Aucune donnée de casino n'est affichée.",
    },
    "football-data": {
      title: "Plateforme de données football en temps réel (Livescore & Pickgoals)",
      tagline: "Scores en direct, cotes et statistiques pour plus de 70 championnats, actualisés toutes les quelques secondes pour des sites de fans en thaï/anglais.",
      client: "1001 Technology Solutions",
      industry: "Sport & médias",
      role: "Responsable backend : j'ai écrit les deux API de données",
      summary:
        "Les backends de données d'un site thaï/anglais de scores en direct et de pronostics football, et de son successeur, Pickgoals. Ils maintiennent un miroir en direct d'un flux de données sportives payant (scores, cotes de trois bookmakers, événements, compositions, statistiques, classements) et le servent aux sites sous forme d'API rapide.",
      problem:
        "Les sites avaient besoin de données en direct pour plus de 70 championnats sans que le navigateur de chaque visiteur n'interroge le fournisseur payant. La version 1 (PHP et cron) fonctionnait mais ne s'actualisait pas assez vite, je l'ai donc reconstruite en Laravel sur des files Redis.",
      built: [
        "v1 : ingestion en PHP pur sur plusieurs niveaux de cron, de toutes les 2 secondes à quotidien, et ~25 endpoints JSON",
        "v2 (Pickgoals) : 37 jobs de récupération/mise à jour en file sur Redis + Horizon, avec des actualisations de toutes les 10 s à quotidiennes",
        "Analyses d'avant-match : forme sur les N derniers matchs, répartition domicile/extérieur sur la saison, buts marqués/encaissés",
        "Noms thaïs des équipes, championnats et pays ; proxy vers le fournisseur pour que la clé d'API n'atteigne jamais le navigateur",
        "WebSockets auto-hébergés pour le chat des diffusions en direct ; import JSON en streaming pour les gros exports du fournisseur",
      ],
      highlights: [
        "Pipeline piloté par files, avec des files séparées pour les requêtes et la base de données, des verrous anti-chevauchement et des workers équilibrés automatiquement",
        "Agrégation JSON côté SQL qui renvoie chaque match avec les cotes de tous les bookmakers en une seule requête",
        "En production pendant des mois sur la v1 avant la réécriture en v2",
      ],
      captions: [
        "Tableau des scores en direct alimenté par l'API (front-end du site par un coéquipier, données de démonstration)",
        "Horizon : files de requêtes et de base de données traitant ~100 jobs/min",
        "Centre de match : faits marquants et commentaires en direct servis par l'API",
        "Statistiques techniques du match",
        "Compositions sur le terrain avec les dispositifs tactiques",
        "Jobs de données en direct terminés : texte en direct, changements de score, corners, compositions",
        "Le site Pickgoals tournant sur le backend v2",
        "Le site Pickgoals",
      ],
      note: "Les écrans utilisent des clubs et des matchs fictifs issus d'une simulation locale du fournisseur de données. Les front-ends des sites ont été réalisés par des coéquipiers sur la base de mes API.",
    },
    "tuxx-fetch": {
      title: "Tuxx, Fetch! : du clic au code source pour React",
      tagline: "Extension Chrome publiée : cliquez sur n'importe quel composant React et votre éditeur s'ouvre à la ligne exacte.",
      client: "Projet personnel",
      industry: "Outils de développement",
      role: "Développeur unique",
      summary:
        "Une extension Chrome pour les développeurs React : maintenez une touche, cliquez sur n'importe quelle partie de votre application tournant en local, et Cursor ou VS Code ouvre le fichier source et la ligne exacts. Un second mode est un inspecteur de design qui affiche polices, espacements, couleurs et classes de tout élément survolé.",
      problem:
        "Retrouver quel fichier affiche un élément d'interface est lent, et les outils de clic-vers-source existants exigent un plugin dans chaque base de code et ne fonctionnaient plus avec React 19.",
      built: [
        "Clic vers la source pour tout serveur de dev React (Next.js webpack/Turbopack, Vite, CRA), sans rien ajouter au dépôt",
        "Inspecteur de design : nom du composant, taille, typographie, modèle de boîte, couleurs et classes",
        "Correspondances par hôte, du nom d'hôte de dev au chemin du dépôt local, avec touches de modification propres à chaque correspondance",
        "Page d'accueil et application de démo incluse ; fonctionnement 100 % local, sans télémétrie",
      ],
      highlights: [
        "Lit directement les fibers React : _debugSource sur React ≤18 et _debugStack sur React 19+",
        "Décode les source maps dans le navigateur, y compris les maps indexées de Turbopack",
        "Extension Manifest V3 sans aucune dépendance ; publiée sur le Chrome Web Store",
      ],
      captions: [
        "Maintenir ⌥ au-dessus d'un titre : surbrillance, étiquette de la source et inspecteur de design",
        "Inspecteur de design sur un bouton : taille, typographie, marges internes, couleurs et classes",
        "Options : associer chaque nom d'hôte de dev à son dépôt, choisir l'éditeur et la touche de modification",
        "Page d'accueil du produit",
      ],
    },
    "voice-claude": {
      title: "voice-claude : assistant vocal toujours à l'écoute",
      tagline: "Assistant mains libres « hey jarvis » avec vérification du locuteur, traitement vocal local et surcouche à l'écran.",
      client: "Projet personnel",
      industry: "IA & automatisation",
      role: "Développeur unique",
      summary:
        "Un assistant vocal de bureau mains libres. Un mot d'activation et un filtre de vérification du locuteur garantissent qu'il ne répond qu'à son propriétaire. La parole est transcrite en local avec Whisper, les réponses sont prononcées avec Piper TTS, et le cerveau est le Claude Agent SDK avec des outils sur mesure.",
      problem:
        "Je voulais un assistant vocal privé, fonctionnant uniquement sur CPU, capable de vraiment travailler sur ma machine mais qui n'effectue jamais une écriture sans confirmation.",
      built: [
        "Détection du mot d'activation (openWakeWord) plus embeddings de locuteur TitaNet pour ignorer les autres voix",
        "Reconnaissance vocale Whisper et synthèse vocale Piper en local",
        "Surcouche GTK4/WebKit transparente et traversable au clic pour les cartes et pastilles d'état",
        "Les lectures s'exécutent librement ; les écritures sont confirmées à la voix via un hook PreToolUse",
      ],
      highlights: [
        "Fonctionne entièrement sur CPU",
        "Agents auxiliaires en parallèle avec état en direct",
        "Actualisation nocturne d'un graphe de connaissances pour le contexte",
      ],
      captions: ["Cartes et pastilles d'état de la surcouche"],
    },
    "mcp-hub": {
      title: "mcp-hub : serveurs MCP auto-hébergés pour Claude",
      tagline: "Des outils sur mesure pour Claude sur le web et sur mobile, derrière OAuth et un tunnel durci, avec validation humaine de chaque action.",
      client: "Projet personnel",
      industry: "IA & automatisation",
      role: "Développeur unique",
      summary:
        "Un hub qui met des outils sur mesure à disposition de Claude via le Model Context Protocol. Son premier serveur permet à Claude de chercher sur une place de marché d'emploi, de lire les annonces et de préparer des candidatures qui ne sont envoyées qu'après une confirmation explicite.",
      problem:
        "Claude ne sait pas utiliser nativement la plupart des sites web. Je voulais les trier et agir dessus depuis l'application mobile Claude sans exposer ma machine ni mes identifiants.",
      built: [
        "Outils MCP pour la recherche, les nouveaux résultats uniquement, les détails, l'état de session et l'historique des candidatures",
        "Flux d'action en deux étapes : la préparation renvoie une capture d'écran et un jeton de courte durée ; l'envoi exige le jeton et une confirmation explicite",
        "Connexion OAuth 2.1 pour fonctionner comme connecteur personnalisé claude.ai, plus des jetons bearer optionnels",
        "Modèle pour ajouter de nouveaux serveurs MCP, un conteneur chacun derrière un tunnel unique",
      ],
      highlights: [
        "Déploiement durci : aucun port publié, conteneurs en lecture seule et non root, capacités supprimées, réseaux isolés",
        "Protection en périphérie avec règles WAF et limitation de débit ; verrouillage après échecs de connexion",
        "Implémente MCP Streamable HTTP + OAuth de bout en bout",
      ],
      captions: ["Vue d'ensemble de l'architecture : Claude → périphérie Cloudflare → serveurs MCP isolés, avec une validation humaine pour tout envoi de données"],
    },
    "how-it-works-studio": {
      title: "How It Works Studio : vidéos explicatives 3D dirigées par l'IA",
      tagline: "Un pipeline multi-agents qui transforme un sujet en courte vidéo explicative 3D narrée, avec validation humaine à chaque étape.",
      client: "Projet personnel",
      industry: "IA & médias",
      role: "Développeur unique",
      summary:
        "Un kit de production qui transforme un sujet comme « comment fonctionne un moteur de voiture » en courte vidéo explicative verticale : un script aux faits sourcés, des scènes animées en 3D stylisée avec une mascotte, des étiquettes, une voix off, des sous-titres et de la musique, le tout rendu en local.",
      problem:
        "Réaliser à la main des vidéos explicatives cohérentes est lent. Je voulais un pipeline reproductible où des agents IA planifient et construisent chaque épisode dans une identité visuelle fixe, tandis qu'un humain valide chaque étape.",
      built: [
        "Skill de planification : script, tableau de vérification des faits avec sources, liste des plans et images de maquette du storyboard",
        "Skill de génération : la voix d'abord, une scène Blender par plan, images d'aperçu à valider, rendu GPU, surcouche, MP4 + SRT finaux",
        "Kit de marque 3D partagé et bibliothèque de pièces procédurales réutilisables (engrenages, moteurs, avions, mains…)",
        "Moteur de surcouche 2D avec étiquettes ancrées aux pièces 3D en mouvement et sous-titres surlignés mot par mot",
      ],
      highlights: [
        "Workflow Claude Code multi-agents (script-writer, scene-builder, pipeline-runner) avec étapes de validation",
        "Narration par synthèse vocale neuronale locale dont le rythme détermine la durée des plans",
        "Agents en bac à sable : les paramètres bloquent les commandes système ; tout reste à l'intérieur du projet",
      ],
      captions: ["Image de référence : vue en coupe du temps moteur d'un moteur de voiture, avec étiquettes, mascotte et sous-titres"],
    },
    aifilter: {
      title: "AIFilter : filtrage sémantique des e-mails",
      tagline: "Achemine les e-mails selon leur sens plutôt que selon des règles syntaxiques fragiles.",
      client: "Projet client",
      industry: "Productivité",
      role: "Développeur full-stack",
      summary:
        "Un système de filtrage des e-mails qui remplace les règles rigides par une compréhension sémantique, en classant et en acheminant les messages selon ce qu'ils signifient, des notifications de paiement aux alertes plus nuancées.",
      problem: "Les filtres à base de règles cessent de fonctionner dès que les expéditeurs changent de formulation.",
      built: ["Ingestion des e-mails par webhooks", "Classification et routage par LLM", "Tableau de bord React + Tailwind"],
      highlights: ["S'adapte aux variations d'expéditeur et de formulation sans nouvelles règles"],
      captions: ["AIFilter"],
    },
    jabberwocky: {
      title: "Jabberwocky : chatbot Twitch multilingue",
      tagline: "Traduit le chat Twitch en direct à la volée et répond naturellement dans la langue du spectateur.",
      client: "Projet client",
      industry: "Médias & streaming",
      role: "Développeur full-stack",
      summary:
        "Un chatbot IA en temps réel qui fait tomber les barrières de la langue dans les streams Twitch en direct : il écoute le chat, traduit les messages à la volée et répond naturellement, rendant les streams plus inclusifs pour les spectateurs internationaux.",
      problem: "Les streamers perdent les spectateurs internationaux qui n'arrivent pas à suivre le chat.",
      built: ["Écoute des événements du chat Twitch", "Pipeline de traduction et de réponses par LLM"],
      highlights: ["Réponses à faible latence et adaptées au contexte pendant les streams en direct"],
      captions: ["Jabberwocky"],
    },
    parakeet: {
      title: "Parakeet : plateforme de communication pour les personnes incarcérées",
      tagline: "Messagerie en temps réel avec des fonctionnalités IA qui aide les personnes incarcérées à garder le lien avec leur famille.",
      client: "Projet client",
      industry: "Communications",
      role: "Développeur full-stack",
      summary:
        "Une plateforme de communication qui aide les personnes incarcérées à rester en contact avec leurs proches, avec une messagerie en temps réel et une sélection de fonctionnalités propulsées par l'IA, pensée pour l'accessibilité, la confidentialité et la simplicité d'utilisation.",
      problem: "Les familles de personnes incarcérées doivent composer avec des moyens de communication coûteux et peu pratiques.",
      built: ["Messagerie en temps réel via WebSockets", "Fonctionnalités assistées par IA avec la Claude API", "Front-end Next.js"],
      highlights: ["Conception axée sur la confidentialité pour un public sensible"],
      captions: ["Parakeet"],
    },
    easychords: {
      title: "EasyChords : recueil d'accords hors ligne",
      tagline: "Transposition, défilement automatique et setlists pour les musiciens en concert. Fonctionne sans réseau.",
      client: "Produit personnel",
      industry: "Musique",
      role: "Développeur unique",
      summary:
        "Un recueil de chansons de poche pour musiciens : gardez vos grilles d'accords sur votre téléphone, transposez dans n'importe quelle tonalité d'un seul geste, faites défiler automatiquement pendant que vous jouez, créez des setlists et consultez les positions d'accords pour guitare ou piano, le tout hors ligne.",
      problem:
        "Les musiciens jonglent avec des grilles d'accords venant de nombreux sites, en ont besoin dans une autre tonalité, sans les mains, et souvent sans internet sur scène.",
      built: [
        "Bibliothèque de chansons au format ChordPro allégé, avec les accords alignés au-dessus des paroles",
        "Transposition en un geste avec notation en dièses/bémols ; défilement automatique à plusieurs vitesses",
        "Setlists avec mode concert ; diagrammes d'accords guitare et piano pour n'importe quel accord",
        "Import IA optionnel : Claude lit des captures d'écran d'une grille d'accords et les assemble en une seule chanson",
      ],
      highlights: [
        "PWA offline-first avec IndexedDB et stockage persistant",
        "Moteur de théorie musicale pour analyser, transposer et construire les voicings d'accords",
      ],
      captions: [
        "Grille d'accords transposée de Sol à La, avec défilement automatique et réglage de la police",
        "Bibliothèque de chansons",
        "Touchez un accord pour voir son doigté à la guitare",
        "Setlist pour un concert",
        "Dictionnaire d'accords",
      ],
    },
    "gokalakal-backoffice": {
      title: "GoKalakal : back-office d'une place de marché de gros",
      tagline: "API d'intégration des fournisseurs avec portails employés et fournisseurs pour une place de marché B2B philippine.",
      client: "GoKalakal",
      industry: "E-commerce",
      role: "Développeur backend fondateur",
      summary:
        "Le back-office de GoKalakal, une place de marché B2B de vente en gros aux Philippines : un portail employés pour vérifier et gérer les fournisseurs, un portail fournisseurs pour les vendeurs, et l'API derrière l'inscription des fournisseurs. J'ai créé le projet et ses fondations.",
      problem:
        "Avant le lancement, GoKalakal devait intégrer et vérifier des fournisseurs de gros, permettre au personnel de les approuver ou de les bannir, et offrir aux fournisseurs leur propre tableau de bord, le tout depuis un seul backend.",
      built: [
        "Application Laravel avec routage par sous-domaine : un portail pour les employés, un pour les fournisseurs, chacun avec sa propre connexion",
        "Contrôle d'accès par rôle (employé / fournisseur / client) avec les permissions Spatie et les jetons Sanctum",
        "Gestion des fournisseurs : recherche, file de vérification, liste des bannis, modification et bannissement",
        "API publique de pré-inscription qui crée l'utilisateur, l'adresse, la boutique et l'abonnement en une seule transaction, puis envoie un e-mail au fournisseur",
        "Modèle d'adresse philippin (province / ville / barangay) et API de catégories de produits",
      ],
      highlights: [
        "Deux portails depuis une seule application Laravel",
        "Transaction d'inscription atomique",
        "API à jetons en parallèle des portails à sessions",
      ],
      captions: [
        "Portail employés : gestion des fournisseurs avec onglets de vérification et de bannis",
        "Tableau de bord d'administration employés",
        "Tableau de bord du portail fournisseurs",
        "Connexion au portail employés",
      ],
    },
    "bingo-pos": {
      title: "Gestionnaire de tickets de bingo",
      tagline: "Point de vente pour salles de bingo : comptes à rebours des parties, génération de cartons valides, ventes au comptoir et tickets imprimés.",
      client: "Client casino",
      industry: "Casino & jeux",
      role: "Développeur unique",
      summary:
        "Un système de point de vente pour organiser des parties de bingo : les animateurs programment une partie avec un compte à rebours en direct, génèrent des cartons de bingo valides, les vendent au comptoir et impriment chaque ticket.",
      problem:
        "Remplacer les cartons de bingo pré-imprimés par des cartons validés générés à la demande, avec suivi des ventes par partie et impression instantanée.",
      built: [
        "Programmation des parties avec un grand compte à rebours à volets",
        "Génération en masse de bandes de cartons à 90 numéros (6 tickets par bande, jusqu'à 50 bandes par partie)",
        "Ventes au comptoir : choisir un prix, ajouter des tickets au panier d'un geste, valider",
        "Tickets PDF générés côté serveur et envoyés directement à une imprimante physique",
      ],
      highlights: [
        "Générateur combinatoire qui garantit que chaque bande couvre les numéros 1 à 90 avec des répartitions lignes/colonnes valides",
        "Insertions en masse transactionnelles des tickets et des numéros",
      ],
      captions: [
        "Prochaine partie avec compte à rebours et génération des tickets",
        "Ventes au comptoir : sélection des tickets et tiroir de paiement",
        "Cartons générés avec filtres vendus/disponibles",
        "PDF du ticket généré pour l'imprimante",
      ],
    },
    "payroll-ledger": {
      title: "Payroll Ledger : « Suis-je à jour de mes paiements ? »",
      tagline: "PWA hors ligne pour freelances, qui montre quels jours travaillés ont réellement été payés.",
      client: "Produit personnel",
      industry: "Fintech",
      role: "Développeur unique",
      summary:
        "Une application mobile privée et hors ligne pour les freelances et les travailleurs à distance : enregistrez chaque paiement et les jours qu'il couvre, et un calendrier montre d'un coup d'œil quels jours restent impayés.",
      problem:
        "Les personnes payées par période perdent le fil des périodes déjà payées, surtout avec des versements partiels et en crypto (USDT).",
      built: [
        "Calendrier des jours payés, partiellement payés, impayés, reçus et exemptés",
        "Détection automatique des périodes impayées, regroupées en plages lisibles",
        "Conversion USDT vers PHP, modes jours de repos et sauvegarde JSON",
      ],
      highlights: [
        "Modèle de couverture pur, calculé à partir des saisies brutes",
        "Pas de backend, pas de compte : toutes les données restent sur l'appareil",
      ],
      captions: [
        "Jours couverts vs impayés, totaux et calendrier du mois",
        "Périodes impayées et journal des paiements",
        "Enregistrer un paiement",
      ],
    },
    "casino-floor-tools": {
      title: "Outils pour la salle de casino",
      tagline: "De petits outils efficaces pour les opérations quotidiennes : panneaux de table, laissez-passer du personnel, feuilles de cotes et jeux promotionnels.",
      client: "Lihao International / Laguna International Hotel",
      industry: "Casino & jeux",
      role: "Développeur unique",
      summary:
        "Un ensemble d'outils à usage unique que j'ai développés pour les équipes opérationnelles : un panneau numérique des limites de table, un générateur bilingue de laissez-passer de congé pour le personnel, un outil de comptoir de paris qui transforme les cotes en direct en feuilles imprimables, et un jeu de prix de Noël sur écran tactile.",
      problem: "Les opérations quotidiennes reposaient sur le papier et le travail manuel. Chaque outil a supprimé une corvée récurrente.",
      built: [
        "Panneau des limites de table de mahjong pai gow avec un panneau de réglages protégé par mot de passe",
        "Laguna Pass : laissez-passer de congé bilingues (中文/anglais) pour le personnel, avec photos et contrôle de validité",
        "Outil de comptoir sportsbook : navigateur piloté par Puppeteer qui ajoute un bouton d'impression et génère des feuilles de cotes",
        "Christmas Gift Tree : jeu promotionnel sur écran tactile avec prix configurables",
      ],
      highlights: [
        "Livrés rapidement, utilisés au quotidien",
        "Packagés en .exe Windows là où le personnel avait besoin d'une application de bureau",
      ],
      captions: [
        "Panneau des limites d'une table de mahjong pai gow",
        "Feuille de cotes générée (handicap, plus/moins, 1X2) prête à imprimer",
        "Laissez-passer du personnel émis, avec filtre actifs/expirés (personnel de démonstration)",
        "Jeu promotionnel Christmas Gift Tree",
        "Laissez-passer de congé généré, sur un téléphone",
        "Feuille de cotes du score exact",
        "Panneau de réglages pour le personnel",
        "Fenêtre de prix avec choix continuer / arrêter",
      ],
    },
    "realtime-toolkit": {
      title: "Boîte à outils temps réel (open source)",
      tagline: "Des briques réutilisables issues de mon travail sur les systèmes en direct : clients WebSocket, relais d'appareils, streaming de caméras et d'écrans.",
      client: "Open source",
      industry: "Outils de développement",
      role: "Auteur",
      summary:
        "De petites bibliothèques et serveurs à dépendances minimales, extraits de projets casino en production et retravaillés pour être réutilisés : un moteur de roads de baccara, un client d'événements WebSocket à reconnexion automatique, un relais d'appairage d'appareils, le streaming de caméras RTSP vers le navigateur et le partage d'écran WebRTC un-vers-plusieurs.",
      problem:
        "Les mêmes briques temps réel revenaient d'un projet à l'autre, je les ai donc transformées en modules testés et documentés.",
      built: [
        "baccarat-roads : Bead Plate, Big Road et les trois roads dérivées, plus les prédictions",
        "websocket-event-client : événements nommés, JSON, file d'attente hors ligne et reconnexions avec backoff",
        "ws-pair-relay : appaire les appareils par ID (tablette 7 ↔ tableau d'affichage 7) sans échanger d'adresses IP",
        "rtsp-websocket-stream : regarder des caméras RTSP/CCTV dans n'importe quel navigateur ; ffmpeg ne tourne que lorsque quelqu'un regarde",
        "webrtc-screen-broadcast : partage d'écran un-vers-plusieurs avec signalisation Socket.IO",
      ],
      highlights: ["Aucune ou très peu de dépendances", "Tests unitaires avec node:test"],
      captions: [
        "Sortie de baccarat-roads pour un sabot de démonstration de 64 mains (rendu dans un harnais de test)",
        "Visionneuse dans le navigateur diffusant une caméra de test",
        "Spectateur regardant un écran partagé via WebRTC",
        "Démo de chat : deux onglets qui échangent des événements",
      ],
    },
    "voting-system": {
      title: "Système d'élection universitaire en temps réel",
      tagline: "Vote du conseil étudiant avec bulletins propres à chaque filière et tableau des résultats en direct.",
      client: "Gordon College, College of Computer Studies",
      industry: "Éducation",
      role: "Développeur unique",
      summary:
        "Un système d'élection pour le conseil étudiant d'une université : les étudiants se connectent avec leur identifiant et votent sur un bulletin adapté à leur filière, tandis que les administrateurs gèrent les postes, les candidats et les électeurs et suivent les résultats qui se mettent à jour en direct.",
      problem:
        "Les élections sur papier étaient longues à dépouiller et faciles à contester. L'université voulait des résultats instantanés et fiables.",
      built: [
        "Bulletins filtrés selon l'éligibilité par filière, avec un nombre de votes limité par poste",
        "Administration : postes, candidats, import CSV des électeurs et réinitialisation",
        "Tableau des résultats en direct diffusé via WebSockets",
      ],
      highlights: ["Décompte en temps réel via un serveur WebSocket Node.js fonctionnant aux côtés de l'application PHP"],
      captions: [
        "Tableau des résultats en direct",
        "Bulletin de l'étudiant",
        "Administration : postes, éligibilité et candidats",
        "Administration : liste des électeurs avec import CSV",
      ],
    },
    "emc-architecture": {
      title: "EMC Architecture : site d'entreprise & CMS",
      tagline: "Site vitrine et panneau d'administration pour un cabinet d'architecture et de construction.",
      client: "EMC Architecture & Interior Design",
      industry: "Architecture",
      role: "Développeur unique",
      summary:
        "Un site web pour un cabinet d'architecture et de construction présentant ses services, son histoire et un portfolio filtrable, plus un panneau d'administration privé où le personnel publie des projets avec galeries photos et gère les comptes.",
      problem: "Le cabinet devait pouvoir publier lui-même ses nouveaux projets, sans développeur.",
      built: ["Site public avec portfolio filtrable par catégorie", "Panneau d'administration pour les projets, galeries et rôles utilisateurs"],
      highlights: ["Architecture CodeIgniter modulaire (HMVC) avec migrations"],
      captions: [
        "Accueil",
        "Portfolio avec filtres par catégorie",
        "Administration : gestion des projets (données de démonstration)",
        "Administration : comptes et rôles (utilisateurs de démonstration)",
      ],
    },
    vamp: {
      title: "VAMP : plateforme de marketing d'influence",
      tagline: "Met en relation les marques et les influenceurs Instagram, des campagnes jusqu'aux analyses.",
      client: "VAMP (via Cloudstaff)",
      industry: "Marketing",
      role: "Software Engineer II",
      summary:
        "Une plateforme full-stack de marketing d'influence qui met en relation les marques et les créateurs sur les réseaux sociaux, avec gestion de campagnes, synchronisation des données Instagram et analyses pour les deux parties.",
      problem: "Les marques avaient besoin d'un moyen fiable de trouver des influenceurs, de leur transmettre un brief et de mesurer leurs résultats.",
      built: ["Backend Phoenix (Elixir) et front-end EmberJS", "Synchronisation avec l'API Instagram"],
      highlights: ["Elixir/Phoenix en production à grande échelle"],
      captions: ["VAMP"],
    },
    "mobile-wallet": {
      title: "Application de portefeuille",
      tagline: "Portefeuille numérique mobile avec intégration d'une passerelle de paiement.",
      client: "Projet client",
      industry: "Fintech",
      role: "Développeur logiciel",
      summary:
        "Une application de portefeuille numérique pour des transactions sécurisées, avec intégration d'une passerelle de paiement, historique des transactions, gestion du solde et authentification sécurisée.",
      problem: "Les clients avaient besoin d'un moyen simple et sécurisé de payer et de suivre leur solde depuis leur téléphone.",
      built: ["Application React Native / Expo", "Intégration d'une passerelle de paiement"],
      highlights: ["Migration d'anciennes applications Cordova/Ionic vers Expo"],
      captions: ["Application de portefeuille"],
    },
    "expense-tracker": {
      title: "Suivi des dépenses",
      tagline: "Suivi des finances personnelles avec graphiques et exports.",
      client: "Projet client",
      industry: "Fintech",
      role: "Développeur full-stack",
      summary:
        "Une application de finances personnelles pour suivre ses dépenses et ses budgets, avec des graphiques et des exports qui montrent où part l'argent.",
      problem: "Les utilisateurs voulaient comprendre leurs habitudes de dépenses sans passer par des tableurs.",
      built: ["Suivi des dépenses et des budgets", "Visualisations Chart.js et export des données"],
      highlights: ["Visualisation des données claire et rapide"],
      captions: ["Suivi des dépenses"],
    },
    "freight-calculator": {
      title: "Calculateur de fret",
      tagline: "Compare en temps réel les tarifs des transporteurs pour choisir l'option d'expédition la moins chère.",
      client: "Projet client",
      industry: "Logistique",
      role: "Développeur full-stack",
      summary:
        "Un outil logistique qui calcule les coûts de fret et d'expédition via les API de plusieurs transporteurs, pour comparer les tarifs en direct et choisir l'option la plus économique.",
      problem: "Établir un devis d'expédition obligeait à consulter plusieurs sites de transporteurs à la main.",
      built: ["Intégrations des API des transporteurs", "Interface de comparaison des tarifs"],
      highlights: ["Tarification multi-transporteurs en direct"],
      captions: ["Calculateur de fret"],
    },
  },
  archive: {
    cmit: "Première itération de la plateforme de traçabilité des cartes : rôles et journal de traçabilité en ajout seul",
    EITS: "Deuxième itération : traçabilité des cartes et des conteneurs multi-juridictions, avec une PWA hors ligne pour la salle",
    "serial-io-manager": "Passerelle Electron entre le matériel des tables (série/TCP) et des serveurs WebSocket (stade précoce)",
    "gokalakal API prototype": "Prototype de refonte en TypeScript du backend GoKalakal",
    "pm2-deployment": "Modèle de déploiement PM2 avec scripts pré/post-déploiement qui annulent les redémarrages échoués",
    "tablet-scoreboard forwarder": "Appaire les tablettes des croupiers avec les tableaux d'affichage via WebSocket",
    "tab-backend": "Squelette d'API de back-office casino avec un webhook pour fournisseur de jeux",
    "LiHao casino back office":
      "Exploitation et adaptation d'un back-office Rails de casino avec croupiers en direct : agents, tables, limites, rapports de commission",
    "rtsp-socket": "Caméra de table (RTSP) vers le navigateur via Socket.IO, la première version du travail sur le streaming",
    "webrtc-broadcast-server": "Partage d'écran un-vers-plusieurs via WebRTC",
    "casino-management-socket-server":
      "Premier serveur WebSocket multi-tenant pour le CMS : un canal par client casino, plus un portail d'administration",
    "websocket-genesis.js": "Client WebSocket orienté événements utilisé par les tableaux d'affichage du casino",
    "Christmas Gift Tree": "Jeu promotionnel à prix sur écran tactile",
    "graphql-sequelize": "Base de départ pour serveur GraphQL sur Sequelize",
    "screen-share-webrtc": "Partage d'écran via une extension Chrome et PeerJS",
    "chrome-birthday-countdown": "Extension Chrome pour le nouvel onglet avec un compte à rebours d'anniversaire",
    "atom-smart-ftp": "Package Atom de synchronisation FTP avec surveillance des fichiers en temps réel",
    "wp-route-plugin": "Plugin WordPress qui ajoute des routes personnalisées",
    "html5-element-locker": "Annule les modifications des attributs HTML effectuées côté client",
  },
  experience: {
    "LifeOS by Venturis 13": {
      "title": "Développeur full-stack",
      "description": "Agents IA, monorepo TypeScript (Hono, Next.js 16, Expo), PostgreSQL + Prisma, pgvector, Twilio, Stripe",
      "highlights": [
        "Extension des agents IA ATHENA et TARA avec des appels d'outils, dont des appels téléphoniques Twilio soumis à l'approbation de l'utilisateur",
        "Livraison de bout en bout du site de la campagne d'invitation en 11 langues avec protection anti-bot",
        "Renforcement de la sécurité sur OAuth, les invitations et la connexion Google ; ajout d'une tâche E2E Playwright à la CI"
      ]
    },
    "Studio Corsair": {
      title: "Développeur JavaScript full-stack",
      description: "React, Next.js, Node.js, intégration IA (Claude, ChatGPT), WebSockets, BullMQ, CI/CD GitHub Actions",
      highlights: [
        "Réduction de 40 % du temps de déploiement grâce à la mise en place d'une CI/CD GitHub Actions",
        "Intégration des API Claude et ChatGPT pour créer des fonctionnalités propulsées par l'IA",
        "Développement de fonctionnalités de communication en temps réel avec WebSockets et Socket.IO",
        "Gestion de files de tâches traitant plus de 10 000 tâches par jour avec BullMQ et TaskForce",
        "Collaboration avec des équipes pluridisciplinaires sur ReactJS, ExpressJS, Node.js et TypeScript",
      ],
    },
    "1001 Technology Solutions": {
      title: "Responsable informatique / développeur full-stack",
      description: "Direction d'équipe, développement full-stack, Vue.js, React Native, Laravel, mise en place DevOps",
      highlights: [
        "Alignement de la stratégie technologique sur les objectifs de l'entreprise pour améliorer l'efficacité opérationnelle",
        "Direction de bout en bout du développement de solutions full-stack évolutives",
        "Gestion de l'équipe de développement et des calendriers de projet",
        "Développement d'applications web et mobiles avec ExpressJS, NodeJS, VueJS, React Native, Expo, Laravel et WordPress",
        "Mise en place de pratiques DevOps et de stratégies de déploiement",
      ],
    },
    "Lihao International Ltd. Co": {
      title: "Responsable informatique adjoint / développeur full-stack",
      description: "Gestion d'infrastructure, développement full-stack, machine learning (TensorFlow, PyTorch), administration de serveurs",
      highlights: [
        "Direction de l'équipe de développement des applications full-stack internes, web et mobiles",
        "Mise en place et gestion de l'infrastructure serveur (cloud et sur site), notamment LoadBalancer, Apache, Nginx et reverse proxy",
        "Développement d'applications avec ExpressJS, NodeJS, VueJS, ReactJS, C#, Laravel et CodeIgniter",
        "Intégration de fonctionnalités de machine learning avec TensorFlow et PyTorch",
        "Garantie de l'intégrité des systèmes et du bon déroulement des opérations sur les données",
      ],
    },
    "Saver6.com Inc.": {
      title: "Développeur logiciel",
      description: "Développement d'applications mobiles (React Native, Expo, Cordova, Ionic), Laravel, React.js",
      highlights: [
        "Conception et développement de nouvelles applications full-stack à partir de zéro",
        "Modernisation d'anciennes applications mobiles avec Expo.io, React Native, Cordova et Ionic",
        "Développement d'applications web avec Laravel et ReactJS",
        "Mise en œuvre de technologies modernes pour enrichir les fonctionnalités et l'expérience utilisateur",
      ],
    },
    "Cloudstaff Inc. & VAMP": {
      title: "Software Engineer II",
      description: "Elixir (Phoenix Framework), EmberJS, intégration de l'API Instagram, plateforme de marketing d'influence",
      highlights: [
        "Développement d'une plateforme de marketing d'influence mettant en relation les marques et les influenceurs des réseaux sociaux",
        "Création d'une application full-stack avec Elixir (Phoenix Framework) et EmberJS",
        "Intégration de l'API Instagram pour une synchronisation fluide des données",
        "Conception d'une expérience utilisateur fluide pour les marques comme pour les influenceurs",
      ],
    },
    "iFormatLogic IT Solutions": {
      title: "Développeur PHP full-stack",
      description: "WordPress, CodeIgniter, Laravel, Magento, CSZCMS, solutions clients",
      highlights: [
        "Développement et maintenance d'applications web full-stack pour des clients variés",
        "Création de solutions sur mesure avec WordPress, CodeIgniter, Magento, Laravel et CSZCMS",
        "Collaboration avec des équipes pluridisciplinaires pour livrer des solutions informatiques",
        "Amélioration des fonctionnalités des systèmes et de l'expérience utilisateur",
      ],
    },
  },
};
