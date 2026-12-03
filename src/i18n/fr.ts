import type { Dict } from "./en";

// French UI strings. Same shape as `en` (enforced by Dict).
export const fr: Dict = {
  meta: {
    title: "Sammuel Apa · Ingénieur en intégration IA & développeur full-stack",
    caseTitle: "{title} · Étude de cas · Sammuel Apa",
  },
  nav: {
    business: "Pour les entreprises",
    ai: "IA",
    services: "Services",
    work: "Réalisations",
    experience: "Expérience",
    contact: "Contact",
    resume: "CV",
    hire: "Me recruter",
    menu: "Menu",
    toLight: "Passer en mode clair",
    toDark: "Passer en mode sombre",
    language: "Langue",
  },
  hero: {
    status: "Disponible pour des projets IA et full-stack : à distance, partout dans le monde",
    h1Before: "Je conçois des ",
    h1Em: "agents et intégrations IA",
    h1After: " qui font un vrai travail, sur des systèmes qui ne peuvent pas tomber en panne.",
    lede:
      "Je suis {name}, ingénieur en intégration IA et développeur full-stack, avec plus de {years} ans d'expérience dans la mise en production de logiciels. J'intègre Claude et OpenAI au cœur de vrais produits (agents avec garde-fous, serveurs MCP, éditeurs IA, assistants vocaux), en m'appuyant sur les systèmes temps réel à fort enjeu que j'ai construits pour des casinos, la fintech et les données sportives en direct.",
    ctaCall: "Réserver un appel gratuit →",
    ctaAi: "Voir mes projets IA",
    badgeSub: "Je travaille sur votre fuseau horaire",
    statYears: "années à livrer des logiciels en production",
    statProjects: "projets dans ce portfolio",
    statAi: "projets propulsés par l'IA livrés",
    statCountries: "pays : équipes PH, KH, TH, US et AU",
    workedWith: "J'ai travaillé avec",
  },
  business: {
    eyebrow: "Pour les petites entreprises",
    title: "Ne perdez plus de demandes en dehors des heures d'ouverture.",
    intro:
      "J'installe des assistants IA, des outils de réservation en ligne et de demande de devis pour les petites entreprises aux États-Unis et en Australie. Chaque demande reçoit une réponse immédiate et arrive directement dans votre agenda ou votre boîte mail. Le tout conçu et en ligne en une semaine environ.",
    offers: [
      {
        ico: "✦",
        title: "Assistant IA pour vos demandes",
        text: "Il répond 24 h/24, 7 j/7 aux questions sur vos services, vos tarifs et vos disponibilités à partir de vos propres informations, recueille les coordonnées et vous transmet les prospects chauds par e-mail ou SMS.",
      },
      {
        ico: "▦",
        title: "Réservation et formulaires en ligne",
        text: "Vos clients choisissent un créneau, remplissent leur formulaire d'accueil ou de devis (photos comprises) et reçoivent une confirmation immédiate. Compatible avec les agendas Google ou Outlook, Calendly et, si possible, les outils du type HealthEngine ou Boulevard.",
      },
      {
        ico: "⚡",
        title: "Automatisation des tâches",
        text: "Les demandes envoyées dans votre CRM (HubSpot, etc.), les réponses automatiques, la synchronisation des factures avec QuickBooks, les rappels : toute l'administration répétitive, prise en charge par le logiciel.",
      },
    ],
    howTitle: "Comment ça se passe",
    steps: ["Appel de 15 min", "Devis à prix fixe", "En ligne en ~7 jours", "14 jours d'ajustements offerts"],
    packagesEyebrow: "Forfaits à prix fixe",
    packagesTitle: "Choisissez votre point de départ",
    packages: {
      quickFix: {
        name: "Correctif rapide",
        includes: ["Réparation des formulaires de contact et des boutons qui ne fonctionnent pas", "Ajout d'un lien de réservation ou d'un formulaire de devis", "E-mail de réponse automatique pour que chaque demande obtienne une réponse"],
      },
      assistant: {
        name: "Assistant IA pour vos demandes",
        includes: ["Assistant formé à partir de votre site et de votre FAQ", "Collecte des prospects : nom, coordonnées et besoin", "Transmission vers vous par e-mail ou SMS", "14 jours d'ajustements offerts"],
      },
      booking: {
        name: "Réservation + automatisation",
        includes: ["Parcours de réservation ou formulaire d'accueil en ligne", "Intégration à votre agenda ou à votre CRM", "Confirmations et rappels automatiques", "14 jours d'ajustements offerts"],
      },
    },
    popular: "Le plus demandé",
    from: "À partir de {price}",
    terms: "prix fixe · ~7 jours",
    priceNote: "Prix en USD. Votre prix est fixé avant le début des travaux.",
    ctaTitle: "Envie de voir ce que cela donnerait pour votre entreprise ?",
    ctaCall: "Réserver un appel gratuit",
    ctaEmail: "Écrire à {email}",
    trust: "Mes horaires de travail recoupent ceux de l'Australie ; appels en soirée possibles pour les clients aux États-Unis.",
  },
  industries: {
    back: "← Pour les petites entreprises",
    examplesTitle: "Ce que je mettrais en place pour vous",
    recommended: "Forfait recommandé",
    items: {
      "real-estate": {
        name: "Agences immobilières",
        title: "Répondez à chaque demande, même à 22 h.",
        intro:
          "Acheteurs, vendeurs et locataires vous contactent le soir et le week-end, et c'est souvent le premier agent qui répond qui décroche le rendez-vous. Un assistant IA répond tout de suite, planifie les visites et vous transmet des prospects qualifiés.",
        examples: [
          { title: "Demandes sur vos annonces, 24 h/24", text: "Il répond aux questions sur vos biens, les prix indicatifs et les horaires de visite à partir de vos propres données, puis recueille le nom, le téléphone et le budget." },
          { title: "Réservation des visites", text: "Les acheteurs choisissent un créneau de visite libre ou privée, synchronisé avec votre agenda, avec rappels automatiques." },
          { title: "Demandes d'estimation", text: "Les vendeurs demandent une estimation en indiquant les détails de leur bien, et vous recevez par e-mail ou SMS un prospect prêt à être appelé." },
        ],
        package: "assistant",
      },
      clinics: {
        name: "Cliniques et centres d'esthétique",
        title: "Remplissez votre agenda pendant que l'accueil est fermé.",
        intro:
          "Vos patients cherchent des réponses et des rendez-vous le soir. Offrez-leur des réponses immédiates et un formulaire d'accueil en ligne : votre équipe commence la journée avec des consultations réservées plutôt qu'avec des messages vocaux.",
        examples: [
          { title: "Accueil des nouveaux patients", text: "Les formulaires d'accueil sont remplis en ligne avant la première visite et envoyés directement à votre équipe." },
          { title: "Réservation de consultations", text: "Les patients choisissent un horaire adapté à votre planning, relié si possible à votre agenda ou à votre outil de réservation." },
          { title: "Questions fréquentes en soirée", text: "Tarifs, remboursements, consignes de préparation et accès : tout est répondu à partir de vos propres informations ; toute question médicale est transmise à votre équipe." },
        ],
        package: "booking",
      },
      trades: {
        name: "Artisans et services à domicile",
        title: "Transformez les appels manqués en chantiers réservés.",
        intro:
          "Quand vous êtes sur un chantier, vous ne pouvez pas décrocher, et les clients qui ne vous joignent pas appellent le concurrent. Captez automatiquement chaque demande et chaque demande de devis.",
        examples: [
          { title: "Demandes de devis avec photos", text: "Vos clients décrivent les travaux et envoient des photos : vous pouvez chiffrer avant de vous déplacer." },
          { title: "Réservation des visites sur place", text: "Vos clients choisissent une plage horaire adaptée à votre planning, avec rappels par SMS ou e-mail." },
          { title: "Tri des urgences", text: "Les interventions urgentes sont signalées et envoyées immédiatement sur votre téléphone ; les autres attendent dans votre boîte mail." },
        ],
        package: "booking",
      },
    },
  },
  ai: {
    eyebrow: "✦ Ingénierie IA",
    title: "Une IA qui fait un vrai travail, en toute sécurité, en production",
    intro:
      "La plupart des équipes ne se demandent plus s'il faut utiliser l'IA. Elles se demandent qui peut la déployer sans rien casser. Voici où va le domaine, et ce que j'ai déjà construit pour chaque tendance.",
    toolbox: "Boîte à outils IA",
    trends: [
      {
        tag: "Agents",
        title: "Workflows agentiques",
        why: "Des modèles qui agissent (tri, revue, exécution de playbooks), pas seulement qui discutent.",
        proofs: [
          { text: "Plateforme IA de planification de vie : agents personnel et professionnel avec appels d\'outils sur les objectifs, budgets, agendas et documents", slug: "ai-operating-system" },
          { text: "chat-pilot : un poste de pilotage d'agents qui trie GitHub, Slack et WhatsApp et exécute des playbooks Claude Code", slug: "chat-pilot" },
          { text: "voice-claude : assistant basé sur le Claude Agent SDK, avec outils sur mesure et agents auxiliaires en parallèle", slug: "voice-claude" },
          { text: "How It Works Studio : pipeline multi-agents qui planifie, construit et rend des vidéos explicatives en 3D", slug: "how-it-works-studio" },
        ],
      },
      {
        tag: "MCP",
        title: "Model Context Protocol & utilisation d'outils",
        why: "Le standard émergent pour brancher les assistants IA sur vos propres systèmes et données.",
        proofs: [
          { text: "mcp-hub : serveurs MCP auto-hébergés avec OAuth, utilisables comme connecteurs claude.ai sur le web et sur mobile", slug: "mcp-hub" },
          { text: "Le serveur MCP de chat-pilot rend son observateur d'événements accessible à toute session Claude", slug: "chat-pilot" },
        ],
      },
      {
        tag: "Garde-fous",
        title: "Humain dans la boucle & sécurité dans le code",
        why: "Les entreprises ont besoin d'une IA qui ne peut pas agir sans validation, avec une piste d'audit.",
        proofs: [
          { text: "Plateforme IA de planification de vie : appels téléphoniques via Twilio passés uniquement après l\'approbation de l\'utilisateur", slug: "ai-operating-system" },
          { text: "File d'approbations liée au SHA exact du commit, interrupteurs de simulation (dry-run) et de pause", slug: "chat-pilot" },
          { text: "Jetons préparer → confirmer qui expirent : rien n'est envoyé sans un oui explicite", slug: "mcp-hub" },
          { text: "Écritures confirmées à la voix via un hook PreToolUse", slug: "voice-claude" },
        ],
      },
      {
        tag: "IA produit",
        title: "Des fonctionnalités IA dans de vrais produits",
        why: "Les utilisateurs attendent une IA intégrée au parcours, pas plaquée dessus.",
        proofs: [
          { text: "Recherche sémantique dans les documents des utilisateurs avec pgvector", slug: "ai-operating-system" },
          { text: "Éditeur IA qui interroge l'utilisateur et conçoit un site d'invitation", slug: "devstudiolabs-invitations" },
          { text: "Import de chansons à partir de captures d'écran grâce à la vision de Claude", slug: "easychords" },
          { text: "Routage sémantique des e-mails qui remplace des règles de filtrage fragiles", slug: "aifilter" },
          { text: "Traduction et réponses multilingues en direct dans le chat Twitch", slug: "jabberwocky" },
        ],
      },
      {
        tag: "LLMOps",
        title: "Coûts, fiabilité & évaluation",
        why: "Passer de la démo à la production, c'est gérer le routage entre modèles, les budgets et les tests.",
        proofs: [
          { text: "Répartition Haiku / Sonnet / Opus avec suivi du coût de chaque appel et plafond budgétaire quotidien strict", slug: "devstudiolabs-invitations" },
          { text: "Suites de tests Playwright et d'intégration qui conditionnent chaque modification assistée par IA", slug: "card-custody" },
        ],
      },
      {
        tag: "Multimodal",
        title: "Voix, vision & modèles locaux",
        why: "La parole, l'image et les modèles embarqués font désormais partie des applications du quotidien.",
        proofs: [
          { text: "Reconnaissance vocale Whisper sur CPU, voix Piper, mot d'activation et vérification du locuteur", slug: "voice-claude" },
          { text: "Narration par synthèse vocale neuronale locale et rendu Blender pilotés par un pipeline IA", slug: "how-it-works-studio" },
          { text: "Fonctionnalités de machine learning avec TensorFlow et PyTorch en production chez Lihao International" },
        ],
      },
    ],
  },
  services: {
    eyebrow: "Ce que je fais",
    title: "Comment je peux aider votre entreprise",
    intro:
      "Faites appel à moi pour un produit complet ou pour renforcer votre équipe. Dans les deux cas, vous avez un seul développeur qui gère toute la stack, le déploiement et les appels nocturnes « c'est en panne ».",
    items: [
      {
        ico: "✦",
        title: "Agents & intégration IA",
        text: "Claude et OpenAI au service de votre produit et de vos opérations : des agents qui agissent, des fonctionnalités IA sur lesquelles vos utilisateurs comptent, et les garde-fous qui les rendent sûres et abordables.",
        items: ["Claude API, Agent SDK & OpenAI", "Serveurs MCP & utilisation d'outils", "Approbations, évaluations & maîtrise des coûts"],
      },
      {
        ico: "⚡",
        title: "Systèmes temps réel",
        text: "Tableaux de bord, tableaux d'affichage, chats et notifications en direct qui se mettent à jour en quelques millisecondes et se rétablissent seuls quand le réseau coupe.",
        items: ["WebSockets / Socket.IO", "WebRTC & vidéo en direct", "Intégration matérielle & d'appareils"],
      },
      {
        ico: "▦",
        title: "Plateformes métier & back-offices",
        text: "Consoles d'administration, inventaires et pistes d'audit, accès par rôle et rapports : les outils que votre personnel utilise toute la journée.",
        items: ["Opérations casino & hôtellerie", "Portefeuilles, registres & paiements", "Multilingue (EN / 中文 / ខ្មែរ)"],
      },
      {
        ico: "◱",
        title: "Applications web & mobiles",
        text: "Des applications rapides et installables pour vos clients et votre personnel, y compris des PWA offline-first qui fonctionnent même sans réseau.",
        items: ["React, Next.js, Vue", "PWA, Ionic, React Native", "Extensions Chrome & Electron"],
      },
    ],
  },
  work: {
    eyebrow: "Réalisations choisies",
    title: "Des systèmes que j'ai conçus, construits et exploités",
    intro:
      "L'essentiel de ce travail est du code client privé : chaque étude de cas montre donc la vraie application tournant en local avec des données de démonstration. Je vous présente volontiers n'importe lequel de ces projets lors d'un appel.",
    all: "Tous les projets",
    readCase: "Lire l'étude de cas →",
    categories: {
      casino: "Casino & jeux",
      fintech: "Fintech & portefeuilles",
      realtime: "Temps réel & streaming",
      web: "Applications & plateformes web",
      ai: "IA & outils de développement",
      mobile: "Mobile & PWA",
    },
  },
  caseStudy: {
    allWork: "← Tous les projets",
    notFound: "Projet introuvable",
    client: "Client",
    role: "Rôle",
    stack: "Stack",
    industry: "Secteur",
    problem: "Le problème",
    built: "Ce que j'ai construit",
    highlights: "Points techniques marquants",
    codebase: "Code source",
    private: "privé",
    public: "public",
    links: "Liens",
    similarTitle: "Besoin de quelque chose de similaire ?",
    similarText: "Je peux vous présenter ce système et discuter du vôtre.",
    bookCall: "Réserver un appel",
    defaultNote: "Les captures montrent la vraie application tournant en local avec des données de démonstration. Aucune donnée client n'est affichée.",
    next: "Suivant : {title} →",
  },
  archive: {
    eyebrow: "Archives",
    title: "Tout ce que j'ai construit d'autre",
    intro: "Petits outils, bibliothèques, expérimentations et anciens projets clients.",
    project: "Projet",
    what: "Description",
    builtWith: "Réalisé avec",
    showAll: "Tout afficher ({n})",
    showLess: "Afficher moins",
  },
  experience: {
    eyebrow: "Expérience",
    title: "Où j'ai travaillé",
    intro: "Éditeurs de logiciels, agences et équipes informatiques internes aux Philippines, au Cambodge, en Thaïlande, aux États-Unis et en Australie.",
  },
  testimonial: { eyebrow: "Ce qu'en disent mes clients" },
  contact: {
    eyebrow: "Travaillons ensemble",
    title: "Un système à construire ou à sauver ?",
    intro:
      "Parlez-moi de votre projet : un nouveau produit, une application historique que personne ne veut toucher, ou une équipe qui a besoin d'un développeur full-stack senior. Je réponds généralement sous un jour ouvré.",
    calendly: "📅 Réserver un appel de 30 min sur Calendly",
    hours: "à distance, avec des horaires compatibles États-Unis, Europe, Australie et Asie-Pacifique",
    name: "Votre nom",
    email: "E-mail",
    message: "Que construisez-vous ?",
    ok: "Merci, votre message est en route. Je vous répondrai rapidement.",
    bad: "Une erreur s'est produite. Écrivez-moi directement par e-mail.",
    sending: "Envoi…",
    send: "Envoyer le message →",
  },
  footer: {
    built: "Réalisé avec React + Vite.",
    note: "Les écrans des études de cas utilisent des données de démonstration. Le code client reste privé.",
  },
};
