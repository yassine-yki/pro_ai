import { cloneElement, isValidElement, type ReactNode } from "react";
import type { BeginnerLessonDefinition } from "@/components/tracks/beginner/BeginnerModuleExperience";
import type { Locale } from "@/lib/i18n/config";

type LessonCopy = Omit<BeginnerLessonDefinition, "moduleId" | "number" | "duration" | "chapters"> & {
  chapters: { eyebrow: string; title: string; intro: string }[];
};

const frenchLessons: Record<string, LessonCopy> = {
  M2: {
    hero: "Comment les machines\napprennent.",
    subtitle:
      "Transformez des exemples en prédictions, séparez l’entraînement de l’évaluation et découvrez pourquoi mémoriser ne suffit pas à apprendre.",
    hook: {
      question: "Un modèle obtient 100 % sur les exemples étudiés. Est-il prêt ?",
      options: [
        "Oui : un score parfait suffit",
        "Non : il faut encore l’évaluer sur de nouveaux exemples",
        "Seulement si son entraînement a été rapide",
      ],
      answer: 1,
      explanation:
        "Une excellente performance d’entraînement peut provenir de la mémorisation. L’enjeu réel est la généralisation à des situations jamais observées.",
    },
    goals: [
      "Identifier exemples, caractéristiques (features), étiquettes (labels) et prédictions",
      "Expliquer ce que l’entraînement modifie dans un modèle",
      "Distinguer données d’entraînement et d’évaluation, puis repérer le surapprentissage",
    ],
    visualSteps: [
      { label: "Observer", title: "Rassembler des exemples", text: "Montrer au système à quoi ressemble la tâche." },
      { label: "Ajuster", title: "Réduire les erreurs", text: "Modifier le modèle à partir du feedback produit par ses erreurs." },
      { label: "Évaluer", title: "Tester un cas nouveau", text: "Vérifier si la régularité apprise se généralise." },
    ],
    chapters: [
      {
        eyebrow: "Le vocabulaire essentiel",
        title: "L’apprentissage commence par des exemples",
        intro: "Un dataset rassemble des exemples. Les caractéristiques, ou features, décrivent chaque exemple ; lorsqu’elle existe, l’étiquette, ou label, représente la réponse que le modèle doit apprendre à estimer.",
      },
      {
        eyebrow: "Menez l’expérience",
        title: "L’entraînement cherche un équilibre entre ajustement et souplesse",
        intro: "Disposer de davantage d’exemples aide souvent, mais leur qualité et la flexibilité du modèle déterminent s’il apprend une structure durable ou mémorise du bruit.",
      },
      {
        eyebrow: "Préservez l’honnêteté du test",
        title: "Les données d’entraînement et de test n’ont pas le même rôle",
        intro: "Apprendre et s’évaluer sur les mêmes exemples revient à réviser un corrigé, puis à passer exactement le même examen.",
      },
    ],
    questions: [
      {
        prompt: "Qu’est-ce qu’une feature ?",
        options: ["Une caractéristique mesurable fournie en entrée", "Toujours la réponse correcte", "Le score final du test"],
        answer: 0,
        explanation: "Les features sont les caractéristiques d’entrée à partir desquelles le modèle estime une régularité.",
      },
      {
        prompt: "Pourquoi conserver un jeu de test séparé ?",
        options: ["Pour obtenir une évaluation honnête sur des données nouvelles", "Pour ralentir l’entraînement", "Pour ajouter davantage de labels"],
        answer: 0,
        explanation: "Un jeu de test resté intact estime la capacité de la procédure finale à fonctionner au-delà des données d’entraînement.",
      },
      {
        prompt: "Quel signal indique généralement un surapprentissage ?",
        options: ["Un score d’entraînement élevé et un score de test faible", "Deux scores qui progressent ensemble", "Un petit fichier de données"],
        answer: 0,
        explanation: "Un écart important entre entraînement et test suggère que le modèle a mémorisé des détails qui ne se généralisent pas.",
      },
    ],
    mission: {
      title: "Concevoir une expérience d’apprentissage fiable",
      prompt: "Imaginez un modèle chargé d’identifier des produits endommagés sur des photographies. Repérez les décisions nécessaires avant d’accorder du crédit à son score.",
      steps: [
        "Définir précisément ce qui constitue un dommage et qui attribue les labels.",
        "Collecter des images couvrant différents éclairages, appareils, produits et types de dommages.",
        "Séparer les exemples de validation et de test de ceux utilisés pour l’entraînement.",
        "Mesurer séparément les dommages manqués et les fausses alertes sur de nouvelles images.",
      ],
      completion: "Vous avez posé les bases d’une véritable expérience de Machine Learning.",
    },
    previous: { id: "M1", title: "Qu’est-ce que l’intelligence artificielle ?" },
    next: { id: "M3", title: "Les grandes familles de systèmes d’IA" },
  },
  M3: {
    hero: "À chaque problème,\nson système d’IA.",
    subtitle: "Classez les principaux modes d’apprentissage, identifiez le feedback dont chacun dépend et choisissez une approche adaptée à la tâche.",
    hook: {
      question: "Tous les modèles d’IA apprennent-ils à partir de réponses correctes ?",
      options: ["Oui, toutes les données doivent être labellisées", "Non, le feedback peut prendre plusieurs formes", "Seuls les modèles génératifs apprennent"],
      answer: 1,
      explanation: "Certains systèmes apprennent à partir de labels, d’autres découvrent une structure, apprennent grâce à des récompenses ou modélisent les régularités nécessaires à la génération.",
    },
    goals: [
      "Distinguer apprentissage supervisé, non supervisé, Reinforcement Learning et IA générative",
      "Identifier la nature du feedback nécessaire à chaque approche",
      "Choisir une approche à partir du problème et des données disponibles",
    ],
    visualSteps: [
      { label: "Tâche", title: "Quel résultat attend-on ?", text: "Prédire, regrouper, générer ou choisir une action." },
      { label: "Feedback", title: "Quel signal permet d’apprendre ?", text: "Labels, structure, récompenses ou régularités dans les exemples." },
      { label: "Système", title: "Adapter la méthode aux données", text: "Le protocole d’apprentissage découle de la tâche." },
    ],
    chapters: [
      { eyebrow: "Classez les approches", title: "Les systèmes apprennent grâce à des feedbacks différents", intro: "La question utile n’est pas « quel algorithme paraît le plus avancé ? », mais « quelle information indique au système qu’il progresse ? »." },
      { eyebrow: "Quatre grandes familles", title: "Labels, structure, récompenses et génération", intro: "Ces catégories se combinent souvent dans les produits réels, mais elles constituent une première carte claire des problèmes d’apprentissage." },
      { eyebrow: "Choisir avec discernement", title: "Partez de la tâche, des données et du coût des erreurs", intro: "Deux équipes disposant de données semblables peuvent avoir besoin de systèmes différents si leurs décisions, leurs feedbacks ou les conséquences d’une erreur diffèrent." },
    ],
    questions: [
      { prompt: "Quelle approche apprend à partir de cibles explicites ?", options: ["Apprentissage supervisé", "Apprentissage non supervisé", "Recherche aléatoire"], answer: 0, explanation: "L’apprentissage supervisé utilise des couples entrée-cible comme signal d’apprentissage." },
      { prompt: "Quel signal guide un agent de Reinforcement Learning ?", options: ["Des récompenses et leurs conséquences", "Uniquement des images labellisées", "Une table de sorties fixe"], answer: 0, explanation: "L’agent relie ses actions aux récompenses ultérieures par interaction avec un environnement." },
      { prompt: "Quelle limite importante concerne les contenus générés ?", options: ["Un résultat plausible peut néanmoins être faux", "Ils ne peuvent contenir que des nombres", "Ils ne reflètent jamais les données d’entraînement"], answer: 0, explanation: "La plausibilité statistique d’un résultat ne garantit pas son exactitude factuelle." },
    ],
    mission: {
      title: "Choisir une approche d’IA",
      prompt: "Une équipe de suivi de la faune dispose de nombreuses images non labellisées, de quelques annotations d’experts et souhaite détecter des animaux rares.",
      steps: [
        "Explorer la structure de la collection non labellisée avec une méthode non supervisée.",
        "Entraîner et valider un détecteur supervisé sur le sous-ensemble annoté par les experts.",
        "Mesurer les animaux rares manqués indépendamment de l’accuracy globale.",
        "Conserver une validation experte pour les observations incertaines ou importantes.",
      ],
      completion: "Vous avez combiné plusieurs approches en fonction des données réellement disponibles.",
    },
    previous: { id: "M2", title: "Comment les machines apprennent" },
    next: { id: "M4", title: "L’IA dans le monde réel" },
  },
  M4: {
    hero: "L’IA dans\nle monde réel.",
    subtitle: "Suivez le chemin qui relie une donnée brute à une décision humaine, repérez où la valeur apparaît et pourquoi un modèle précis peut malgré tout échouer.",
    hook: {
      question: "Le travail est-il terminé lorsqu’un modèle produit une prédiction ?",
      options: ["Oui, la prédiction constitue le produit", "Non, elle doit s’intégrer à un système humain plus large", "Seulement si l’accuracy dépasse 50 %"],
      answer: 1,
      explanation: "Une prédiction ne crée de valeur que si elle parvient à la bonne personne, au bon moment, avec une action utile et des garanties adaptées.",
    },
    goals: ["Relier entrée, modèle, sortie et action humaine", "Expliquer pourquoi le workflow compte autant que l’accuracy", "Comprendre le suivi nécessaire après le déploiement"],
    visualSteps: [
      { label: "Observer", title: "Collecter un signal", text: "Images, texte, comportements, capteurs ou dossiers." },
      { label: "Estimer", title: "Exécuter un modèle", text: "Transformer l’entrée en score, prédiction ou contenu généré." },
      { label: "Agir", title: "Intégrer le workflow", text: "Une personne ou un système décide de la suite." },
    ],
    chapters: [
      { eyebrow: "Suivez le pipeline", title: "Un modèle n’est qu’une composante d’un système plus large", intro: "Une application d’IA réelle comprend la collecte des données, les interfaces, le jugement humain, les règles, le suivi et le feedback, pas seulement un algorithme." },
      { eyebrow: "Au-delà de l’accuracy", title: "Un même score peut masquer des conséquences très différentes", intro: "Manquer une recommandation musicale est gênant ; manquer un signal médical peut être dangereux. L’évaluation doit refléter les personnes concernées et le coût de chaque erreur." },
      { eyebrow: "Après le lancement", title: "Un système déployé doit rester sous surveillance", intro: "Les données, les usages, les capteurs et les règles évoluent. Un modèle performant l’année dernière peut perdre progressivement son utilité." },
    ],
    questions: [
      { prompt: "Pourquoi le modèle ne constitue-t-il pas à lui seul le produit d’IA ?", options: ["Il doit être relié aux données, aux personnes et aux décisions", "Un modèle ne peut produire aucun nombre", "Tout produit nécessite un robot"], answer: 0, explanation: "La valeur comme les risques émergent du système sociotechnique complet qui entoure le modèle." },
      { prompt: "Pourquoi distinguer fausses alertes et éléments manqués ?", options: ["Leurs coûts réels sont souvent différents", "Ils se produisent toujours à la même fréquence", "L’accuracy les supprime déjà"], answer: 0, explanation: "Deux systèmes de même accuracy peuvent répartir leurs erreurs de manière très différente." },
      { prompt: "Pourquoi surveiller un modèle après son déploiement ?", options: ["Son environnement et ses données peuvent évoluer", "Le déploiement fige le monde", "Le suivi crée automatiquement des labels"], answer: 0, explanation: "Un changement de distribution ou de workflow peut dégrader les performances après la mise en service." },
    ],
    mission: {
      title: "Auditer un workflow d’IA",
      prompt: "Imaginez un système qui classe les demandes adressées au support client. Retracez tout le parcours, du message initial jusqu’à sa résolution.",
      steps: [
        "Définir les signaux utilisés et vérifier si les données sensibles sont réellement nécessaires.",
        "Préciser le sens du score de priorité et les erreurs les plus coûteuses.",
        "Fournir aux équipes le contexte, un droit de correction et un moyen de signaler les erreurs.",
        "Surveiller les délais et les résultats selon les langues et les groupes de clients.",
      ],
      completion: "Vous avez évalué un système d’IA comme un workflow complet, et non comme un simple modèle.",
    },
    previous: { id: "M3", title: "Les grandes familles de systèmes d’IA" },
    next: { id: "M5", title: "Éthique et société" },
  },
  M5: {
    hero: "Éthique, équité\net société.",
    subtitle: "Examinez qui bénéficie du système, qui supporte ses erreurs, comment les données reflètent l’histoire et pourquoi l’IA responsable relève d’une pratique de conception continue.",
    hook: {
      question: "Un modèle peut-il être précis en moyenne et néanmoins défavoriser certains groupes ?",
      options: ["Non, l’accuracy garantit l’équité", "Oui, une moyenne peut masquer des écarts importants", "Seulement si le code cesse de fonctionner"],
      answer: 1,
      explanation: "Une moyenne globale peut sembler satisfaisante alors que les taux d’erreur ou l’accès au service diffèrent fortement entre groupes.",
    },
    goals: ["Repérer les biais dans les données, les objectifs et le déploiement", "Comparer les résultats entre groupes concernés", "Identifier les exigences de vie privée, de transparence et de responsabilité"],
    visualSteps: [
      { label: "Qui ?", title: "Cartographier les personnes concernées", text: "Inclure utilisateurs, non-utilisateurs, travailleurs et communautés." },
      { label: "Comment ?", title: "Mesurer les résultats", text: "Ne pas se limiter à un score moyen." },
      { label: "Réagir", title: "Organiser la responsabilité", text: "Prévoir contrôle, recours, suivi et correction." },
    ],
    chapters: [
      { eyebrow: "Rendez l’écart visible", title: "L’équité ne se lit pas dans une moyenne unique", intro: "Le choix d’un seuil et la représentation des données peuvent produire des résultats différents selon les groupes. Manipulez ce laboratoire simplifié pour observer l’écart." },
      { eyebrow: "Origine des biais", title: "Les biais peuvent apparaître à chaque étape du système", intro: "Les données peuvent refléter des inégalités historiques, les labels des jugements subjectifs, l’objectif des effets omis et le déploiement un usage non prévu." },
      { eyebrow: "Responsabilité", title: "La redevabilité exige une organisation humaine", intro: "Affirmer que « l’algorithme a décidé » masque les choix des équipes et des institutions. Un système responsable désigne des propriétaires, des voies d’escalade et des moyens de contester un résultat." },
    ],
    questions: [
      { prompt: "Pourquoi l’accuracy globale peut-elle masquer une injustice ?", options: ["Les groupes peuvent subir des taux d’erreur différents", "L’accuracy ne contient aucun nombre", "L’équité ne concerne que les robots"], answer: 0, explanation: "Une mesure agrégée peut dissimuler qui subit les fausses alertes, les éléments manqués ou les restrictions d’accès." },
      { prompt: "Qu’est-ce qu’un biais de représentation ?", options: ["Certains groupes ou certaines situations sont trop peu représentés", "Tous les groupes disposent de données identiques", "L’interface utilise une mauvaise couleur"], answer: 0, explanation: "Lorsqu’une population pertinente apparaît trop rarement, le comportement appris risque d’être moins fiable pour elle." },
      { prompt: "Quels mécanismes favorisent la responsabilité ?", options: ["Des responsables identifiés, un suivi, un contrôle et un recours", "Le secret absolu", "La suppression de toute supervision humaine"], answer: 0, explanation: "La responsabilité dépend de processus capables d’expliquer, de contester et de corriger les résultats." },
    ],
    mission: {
      title: "Effectuer un contrôle préalable d’IA responsable",
      prompt: "Un établissement scolaire souhaite repérer les élèves susceptibles d’avoir besoin d’aide. Définissez les garanties nécessaires avant tout déploiement.",
      steps: [
        "Associer élèves, familles, enseignants et équipes d’accompagnement à la définition de l’objectif.",
        "Vérifier si les labels historiques reflètent des inégalités d’accès ou des jugements subjectifs.",
        "Empêcher que le score devienne une sanction automatique ou une trace permanente.",
        "Prévoir contrôle humain, droit de recours, limites de conservation et suivi des résultats.",
      ],
      completion: "Vous avez transformé des principes éthiques en garanties de conception concrètes.",
    },
    previous: { id: "M4", title: "L’IA dans le monde réel" },
    next: { id: "M6", title: "Premiers pas avec les outils d’IA" },
  },
  M6: {
    hero: "Bien travailler avec\nles outils d’IA.",
    subtitle: "Choisissez une tâche adaptée, rédigez des prompts plus clairs, vérifiez les résultats importants et construisez un workflow qui vous laisse la maîtrise.",
    hook: {
      question: "Qu’est-ce qui améliore généralement le plus la réponse d’un outil d’IA ?",
      options: ["Un objectif, un contexte et un format de sortie explicites", "Écrire uniquement en majuscules", "Supposer que la première réponse est correcte"],
      answer: 0,
      explanation: "Une demande précise réduit l’ambiguïté. La vérification reste indispensable, car même un excellent prompt ne garantit pas une réponse exacte.",
    },
    goals: ["Associer les outils d’IA aux tâches qui leur conviennent", "Rédiger un prompt avec objectif, contexte, contraintes et format", "Vérifier les résultats importants et protéger les données sensibles"],
    visualSteps: [
      { label: "Cadrer", title: "Définir le travail attendu", text: "Formuler le résultat recherché plutôt qu’une demande vague." },
      { label: "Guider", title: "Fournir le contexte utile", text: "Préciser le public, les contraintes, les exemples et le format." },
      { label: "Vérifier", title: "Examiner le résultat", text: "Contrôler les affirmations importantes et améliorer par itérations." },
    ],
    chapters: [
      { eyebrow: "Choisissez la tâche", title: "Les outils d’IA sont des collaborateurs, pas des oracles", intro: "Ils sont utiles pour transformer, explorer, rédiger, classer ou expliquer. Ils deviennent risqués lorsqu’on leur accorde une autorité incontestable." },
      { eyebrow: "Entraînez-vous au prompting", title: "Un bon prompt rend la réussite observable", intro: "Un prompt utile précise le travail, son destinataire, la forme attendue et les contraintes importantes. Construisez-en un ci-dessous." },
      { eyebrow: "Faites confiance, puis vérifiez", title: "La fluidité d’un texte ne constitue pas une preuve", intro: "Une réponse confiante et bien rédigée peut contenir des faits inventés, un contexte incomplet ou des erreurs de raisonnement. Le niveau de vérification doit suivre le niveau de risque." },
    ],
    questions: [
      { prompt: "Qu’est-ce qui rend un prompt plus utile ?", options: ["Un objectif, un contexte, des contraintes et un format clairs", "Davantage de ponctuation", "L’absence de public cible"], answer: 0, explanation: "Un contexte précis permet d’évaluer et d’améliorer plus facilement le résultat." },
      { prompt: "Pourquoi vérifier une réponse pourtant fluide ?", options: ["La fluidité ne garantit pas l’exactitude", "L’IA ne sait écrire que de la poésie", "La vérification raccourcit les prompts"], answer: 0, explanation: "Un texte généré peut sembler assuré tout en contenant des erreurs factuelles ou logiques." },
      { prompt: "Quelles informations faut-il éviter de partager sans nécessité ?", options: ["Les données personnelles, confidentielles ou sensibles pour la sécurité", "Le format de sortie souhaité", "Un sujet public"], answer: 0, explanation: "La minimisation des données réduit les risques pour la vie privée, la confidentialité et la sécurité." },
    ],
    mission: {
      title: "Construire votre premier workflow d’IA responsable",
      prompt: "Utilisez un outil d’IA pour créer un plan d’apprentissage d’une page consacré à une compétence qui vous intéresse.",
      steps: [
        "Préciser la compétence, votre niveau actuel, le temps disponible et le résultat recherché.",
        "Demander une organisation hebdomadaire avec pratique, feedback et petit projet.",
        "Vérifier les ressources proposées, les faits avancés et le réalisme du rythme.",
        "Réécrire le plan avec votre propre voix et supprimer ce que vous ne suivriez pas réellement.",
      ],
      completion: "Vous terminez le parcours débutant avec un workflow pratique placé sous contrôle humain.",
    },
    previous: { id: "M5", title: "Éthique et société" },
  },
};

const contentFr: Record<string, string> = {
  "Example": "Exemple",
  "One row or object": "Une observation ou un objet",
  "A house, email, photo, customer, or sound clip.": "Une maison, un e-mail, une photographie, un client ou un extrait sonore.",
  "Features": "Features",
  "Useful descriptions": "Caractéristiques utiles",
  "Size, words, pixels, history, location, or measurements.": "Taille, mots, pixels, historique, position ou mesures.",
  "Label": "Label",
  "The target answer": "La réponse cible",
  "Spam/not spam, price, category, or future outcome.": "Spam ou non, prix, catégorie ou résultat futur.",
  "Prediction": "Prédiction",
  "The model's estimate": "L’estimation du modèle",
  "Its best answer after applying the learned pattern.": "Sa meilleure réponse après application de la régularité apprise.",
  "The first hard truth": "Une première réalité importante",
  "A model can only learn from signals present in its examples. Missing, incorrect, or unrepresentative data creates limits before training even starts.": "Un modèle ne peut apprendre qu’à partir des signaux présents dans ses exemples. Des données manquantes, erronées ou non représentatives imposent des limites avant même le début de l’entraînement.",
  "Training set": "Jeu d’entraînement",
  "Changes the model's parameters.": "Modifie les paramètres du modèle.",
  "Validation set": "Jeu de validation",
  "Guides choices during development.": "Guide les choix pendant le développement.",
  "Test set": "Jeu de test",
  "Estimates final performance once.": "Estime une seule fois la performance finale.",
  "Data leakage": "Fuite de données",
  "If information from the test set influences training, the final score is no longer an honest estimate of performance on new data.": "Si des informations du jeu de test influencent l’entraînement, le score final ne mesure plus honnêtement la performance sur de nouvelles données.",
  "Correct answers": "Réponses correctes",
  "Supervised learning": "Apprentissage supervisé",
  "Learn a mapping from inputs to known targets.": "Apprendre une relation entre des entrées et des cibles connues.",
  "No labels": "Sans labels",
  "Unsupervised learning": "Apprentissage non supervisé",
  "Find clusters, structure, or compressed representations.": "Découvrir des groupes, une structure ou des représentations compressées.",
  "Actions + rewards": "Actions + récompenses",
  "Reinforcement learning": "Reinforcement Learning",
  "Learn behavior through consequences over time.": "Apprendre un comportement à partir de ses conséquences dans le temps.",
  "Create examples": "Créer des exemples",
  "Generative AI": "IA générative",
  "Model patterns well enough to produce new content.": "Modéliser suffisamment bien les régularités pour produire de nouveaux contenus.",
  "Define outcome": "Définir le résultat",
  "State the behavior that creates value.": "Formuler le comportement qui crée de la valeur.",
  "Inspect evidence": "Examiner les données disponibles",
  "Identify labels, feedback, and data limits.": "Identifier labels, feedbacks et limites des données.",
  "Evaluate risk": "Évaluer le risque",
  "Measure the mistakes that matter in context.": "Mesurer les erreurs importantes dans le contexte réel.",
  "The simplest adequate system often wins": "Le système adéquat le plus simple est souvent préférable",
  "A complex model adds maintenance, cost, and new failure modes. Choose complexity when evidence shows it meaningfully improves the outcome.": "Un modèle complexe ajoute de la maintenance, des coûts et de nouveaux modes de défaillance. N’adoptez cette complexité que si les résultats montrent une amélioration réellement utile.",
  "False alarm": "Fausse alerte",
  "The system flags what is safe": "Le système signale à tort une situation sûre",
  "Can waste attention, create cost, or unfairly burden people.": "Peut mobiliser inutilement l’attention, créer des coûts ou pénaliser certaines personnes.",
  "Miss": "Élément manqué",
  "The system overlooks what matters": "Le système ne repère pas un élément important",
  "Can hide fraud, defects, risks, or needed support.": "Peut masquer une fraude, un défaut, un risque ou un besoin d’accompagnement.",
  "Delay": "Retard",
  "The answer arrives too late": "La réponse arrive trop tard",
  "A correct prediction can still be useless outside the workflow window.": "Une prédiction exacte peut devenir inutile si elle arrive hors du délai du workflow.",
  "Adoption": "Adoption",
  "People do not trust or use it": "Les personnes ne lui font pas confiance ou ne l’utilisent pas",
  "Value disappears when the interface and process do not fit.": "La valeur disparaît lorsque l’interface ou le processus ne convient pas.",
  "A better question": "Une question plus pertinente",
  "Instead of asking only “How accurate is the model?”, ask “What decisions change, for whom, and what happens when it is wrong?”": "Au lieu de demander uniquement « quelle est l’accuracy du modèle ? », demandez « quelles décisions changent, pour qui, et que se passe-t-il lorsque le modèle se trompe ? »",
  "Observe": "Observer",
  "Track performance, failures, and affected groups.": "Suivre la performance, les défaillances et les groupes concernés.",
  "Investigate": "Analyser",
  "Review drift, complaints, and surprising outcomes.": "Examiner la dérive, les réclamations et les résultats inattendus.",
  "Improve": "Améliorer",
  "Update data, process, model, or safeguards.": "Mettre à jour les données, le processus, le modèle ou les garanties.",
  "Collection": "Collecte",
  "Representation bias": "Biais de représentation",
  "Some people or situations appear too rarely in the data.": "Certaines personnes ou situations apparaissent trop rarement dans les données.",
  "Labels": "Labels",
  "Measurement bias": "Biais de mesure",
  "The recorded target is an imperfect proxy for what matters.": "La cible enregistrée ne représente qu’imparfaitement ce qui compte réellement.",
  "Objective": "Objectif",
  "Optimization bias": "Biais d’optimisation",
  "The chosen metric rewards behavior that misses stakeholder needs.": "La métrique choisie récompense un comportement qui néglige les besoins des parties prenantes.",
  "Use": "Usage",
  "Deployment bias": "Biais de déploiement",
  "A model is applied in a setting or decision it was not designed for.": "Le modèle est appliqué à un contexte ou à une décision pour lesquels il n’a pas été conçu.",
  "Before launch": "Avant le lancement",
  "Assess purpose, affected groups, risks, and alternatives.": "Évaluer l’objectif, les groupes concernés, les risques et les alternatives.",
  "During use": "Pendant l’utilisation",
  "Provide oversight, explanations, overrides, and appeal.": "Prévoir supervision, explications, correction et recours.",
  "After outcomes": "Après les résultats",
  "Monitor, investigate harm, correct, and communicate.": "Surveiller, analyser les préjudices, corriger et communiquer.",
  "Sometimes the responsible choice is not to automate": "Le choix responsable consiste parfois à ne pas automatiser",
  "If benefits are weak, harms are difficult to control, or meaningful appeal is impossible, a non-AI process may be the better design.": "Si les bénéfices sont faibles, les préjudices difficiles à maîtriser ou le recours impossible, un processus sans IA peut constituer la meilleure conception.",
  "Strong fit": "Usage adapté",
  "Draft and transform": "Rédiger et transformer",
  "Summarize, reformat, brainstorm, translate, or create a first version.": "Résumer, reformater, explorer des idées, traduire ou produire une première version.",
  "Explore possibilities": "Explorer des possibilités",
  "Generate alternatives, questions, outlines, or test cases.": "Produire des alternatives, des questions, des plans ou des cas de test.",
  "Verify carefully": "Vérification attentive",
  "Facts and calculations": "Faits et calculs",
  "Check against trustworthy sources or independent tools.": "Contrôler avec des sources fiables ou des outils indépendants.",
  "Human decision": "Décision humaine",
  "High-stakes judgment": "Décision à fort enjeu",
  "Medical, legal, financial, hiring, and safety decisions need qualified oversight.": "Les décisions médicales, juridiques, financières, de recrutement ou de sécurité exigent une supervision qualifiée.",
  "Mark claims": "Repérer les affirmations",
  "Identify facts, numbers, quotes, and assumptions.": "Identifier les faits, nombres, citations et hypothèses.",
  "Check evidence": "Contrôler les preuves",
  "Use primary or trusted independent sources.": "Consulter des sources primaires ou indépendantes fiables.",
  "Revise": "Réviser",
  "Correct errors and ask a sharper follow-up.": "Corriger les erreurs et formuler une relance plus précise.",
  "Keep the workflow safe": "Préserver la sûreté du workflow",
  "Remove sensitive details before sharing, verify important claims, and keep a person responsible for the final result.": "Retirez les informations sensibles avant tout partage, vérifiez les affirmations importantes et confiez la responsabilité du résultat final à une personne.",
};

function localizeNode(value: unknown): unknown {
  if (typeof value === "string") return contentFr[value] ?? value;
  if (Array.isArray(value)) return value.map(localizeNode);
  if (isValidElement(value)) {
    const props = Object.fromEntries(
      Object.entries(value.props as Record<string, unknown>).map(([key, prop]) => [
        key,
        localizeNode(prop),
      ])
    );
    return cloneElement(value, props);
  }
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [key, localizeNode(item)])
    );
  }
  return value;
}

export function localizeBeginnerLesson(
  lesson: BeginnerLessonDefinition,
  locale: Locale
): BeginnerLessonDefinition {
  if (locale !== "fr") return lesson;
  const copy = frenchLessons[lesson.moduleId];
  if (!copy) return lesson;

  return {
    ...lesson,
    ...copy,
    chapters: lesson.chapters.map((chapter, index) => ({
      ...chapter,
      ...copy.chapters[index],
      content: localizeNode(chapter.content) as ReactNode,
    })),
  };
}
