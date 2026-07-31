import type { Guide, MathTopic, Module, Paper, Track, TrackSlug } from "@/lib/types";
import type { Locale } from "@/lib/i18n/config";

interface FrenchModule {
  title: string;
  topics: string[];
  description: string;
}

interface FrenchTrack {
  name: string;
  tagline: string;
  prerequisites: string;
  modules: Record<string, FrenchModule>;
}

const frenchTracks: Record<TrackSlug, FrenchTrack> = {
  beginner: {
    name: "Débutant",
    tagline:
      "Aucun prérequis en mathématiques ou en programmation. Comprenez l’IA et utilisez-la avec discernement.",
    prerequisites: "Aucun",
    modules: {
      M1: {
        title: "Qu’est-ce que l’intelligence artificielle ?",
        topics: ["IA", "Machine Learning", "Capacités", "Applications"],
        description:
          "Reconnaissez les systèmes d’IA, distinguez l’apprentissage de l’automatisation à règles fixes et explorez les possibilités comme les limites des outils actuels.",
      },
      M2: {
        title: "Comment les machines apprennent",
        topics: ["Exemples", "Entraînement", "Évaluation", "Surapprentissage"],
        description:
          "Découvrez comment des exemples deviennent des prédictions et pourquoi la performance sur de nouvelles données compte davantage que la mémorisation.",
      },
      M3: {
        title: "Les grandes familles de systèmes d’IA",
        topics: ["Prédiction", "Clustering", "IA générative", "Agents"],
        description:
          "Associez chaque approche d’IA au type de tâche, aux données et au signal d’apprentissage dont elle a besoin.",
      },
      M4: {
        title: "L’IA dans le monde réel",
        topics: ["Santé", "Éducation", "Industrie", "Créativité"],
        description:
          "Suivez le parcours d’un système d’IA, depuis les données d’entrée jusqu’à la décision humaine, à travers des applications concrètes.",
      },
      M5: {
        title: "Éthique et société",
        topics: ["Biais", "Vie privée", "Transparence", "Responsabilité"],
        description:
          "Repérez les inégalités de résultat, protégez les données sensibles et transformez les principes d’IA responsable en garanties concrètes.",
      },
      M6: {
        title: "Premiers pas avec les outils d’IA",
        topics: ["Choix de l’outil", "Prompting", "Vérification", "Vie privée"],
        description:
          "Choisissez des tâches adaptées, rédigez des prompts plus précis, vérifiez les résultats importants et conservez la maîtrise de la décision.",
      },
    },
  },
  intermediate: {
    name: "Intermédiaire",
    tagline: "Construisez et entraînez de véritables modèles avec PyTorch.",
    prerequisites: "Bases de Python et parcours débutant",
    modules: {
      M1: {
        title: "Python et outils de données",
        topics: ["NumPy", "Pandas", "Matplotlib", "Train/Validation/Test"],
        description:
          "Maîtrisez les bibliothèques essentielles de la data science : calcul numérique avec NumPy, manipulation de données avec Pandas, visualisation avec Matplotlib et séparation rigoureuse des jeux de données.",
      },
      M2: {
        title: "Algorithmes fondamentaux de Machine Learning",
        topics: ["Régression linéaire", "Arbres de décision", "SVM", "k-NN", "k-Means"],
        description:
          "Étudiez les méthodes classiques : régressions linéaire et logistique, arbres et forêts aléatoires, machines à vecteurs de support, k plus proches voisins et clustering k-means.",
      },
      M3: {
        title: "Réseaux de neurones en pratique",
        topics: ["Perceptron", "Fonctions d’activation", "Backpropagation", "PyTorch"],
        description:
          "Passez du perceptron aux réseaux profonds : fonctions d’activation, forward pass, fonctions de coût et implémentation de la backpropagation avec PyTorch.",
      },
      M4: {
        title: "Entraîner un modèle en pratique",
        topics: ["SGD", "Learning rate", "Dropout", "Batch Normalization"],
        description:
          "Rendez l’entraînement fiable grâce aux variantes de SGD, aux calendriers de learning rate, au dropout, aux régularisations L1/L2, à la Batch Normalization et à l’early stopping.",
      },
      M5: {
        title: "Réseaux de neurones convolutifs",
        topics: ["Convolution", "Pooling", "ResNet", "Transfer Learning"],
        description:
          "Abordez la vision par Deep Learning : convolution, pooling, architectures de LeNet à ResNet, Transfer Learning et projet de classification d’images.",
      },
      M6: {
        title: "Modèles séquentiels et bases du NLP",
        topics: ["Tokenisation", "Word2Vec", "RNN", "LSTM"],
        description:
          "Traitez les séquences avec la tokenisation, les word embeddings, les RNN, LSTM et GRU, puis construisez un modèle d’analyse de sentiment.",
      },
      M7: {
        title: "Évaluation et sélection de modèles",
        topics: ["Précision", "Rappel", "F1", "ROC-AUC", "Validation croisée"],
        description:
          "Mesurez la qualité avec l’accuracy, la précision, le rappel, le score F1, les courbes ROC, les matrices de confusion, la validation croisée et le compromis biais-variance.",
      },
      M8: {
        title: "Introduction aux Transformers",
        topics: ["Attention", "BERT", "GPT", "Hugging Face"],
        description:
          "Comprenez le mécanisme d’attention, comparez les architectures BERT et GPT, utilisez Hugging Face Transformers et adaptez un modèle préentraîné.",
      },
      M9: {
        title: "Projet de synthèse",
        topics: ["Nettoyage des données", "EDA", "Sélection de modèle", "Rapport"],
        description:
          "Mettez l’ensemble du parcours en pratique : choisissez un problème réel, préparez et explorez les données, entraînez plusieurs modèles, évaluez-les rigoureusement et documentez vos résultats.",
      },
    },
  },
  advanced: {
    name: "Avancé",
    tagline: "Transformers depuis zéro, RLHF et lecture d’articles scientifiques.",
    prerequisites: "Parcours intermédiaire",
    modules: {
      M1: {
        title: "Architecture Transformer en profondeur",
        topics: ["Self-Attention", "Multi-Head Attention", "Encodage positionnel", "Layer Normalization"],
        description:
          "Dérivez l’architecture Transformer depuis ses fondements : Self-Attention, Multi-Head Attention, encodages positionnels absolus et rotatifs, Layer Normalization, connexions résiduelles et implémentation complète.",
      },
      M2: {
        title: "Large Language Models",
        topics: ["Lois d’échelle", "BPE", "Préentraînement", "GPT", "Capacités émergentes"],
        description:
          "Analysez les LLM : lois d’échelle de Kaplan et Chinchilla, Byte Pair Encoding, objectifs de préentraînement, famille GPT, capacités émergentes et in-context learning.",
      },
      M3: {
        title: "Entraînement à grande échelle",
        topics: ["Précision mixte", "Parallélisme des données", "Gradient Checkpointing", "AdamW"],
        description:
          "Rendez l’entraînement des grands modèles réalisable : précision mixte FP16/BF16, parallélisme des données et du modèle, Gradient Checkpointing, optimiseurs AdamW et Lion, et entraînement distribué.",
      },
      M4: {
        title: "RLHF et alignement",
        topics: ["MDP", "PPO", "Reward Modeling", "Constitutional AI"],
        description:
          "Étudiez l’alignement des modèles : processus de décision markoviens, optimisation de politique, PPO, Reward Modeling, Constitutional AI, RLAIF et questions ouvertes de l’alignement.",
      },
      M5: {
        title: "Fine-tuning efficace",
        topics: ["LoRA", "QLoRA", "Adapters", "Prompt Tuning"],
        description:
          "Comparez le fine-tuning complet aux méthodes économes en paramètres : LoRA, QLoRA, couches Adapter, Prompt Tuning, Prefix Tuning et stratégies d’évaluation.",
      },
      M6: {
        title: "Vision par ordinateur — niveau avancé",
        topics: ["ViT", "CLIP", "Modèles de diffusion", "SAM"],
        description:
          "Explorez les approches de pointe : Vision Transformers, CLIP, modèles de diffusion, architecture de Stable Diffusion et Segment Anything.",
      },
      M7: {
        title: "Modèles génératifs",
        topics: ["VAE", "GAN", "Normalizing Flows", "Mathématiques de la diffusion"],
        description:
          "Étudiez les fondements mathématiques de la génération : autoencodeurs variationnels, GAN, Normalizing Flows, modèles de diffusion et métriques FID et CLIP score.",
      },
      M8: {
        title: "Reinforcement Learning",
        topics: ["Q-Learning", "DQN", "Policy Gradients", "Actor-Critic"],
        description:
          "Apprenez par interaction : fonctions de valeur, Q-Learning, DQN, méthodes de Policy Gradient, architectures Actor-Critic et Model-Based RL.",
      },
      M9: {
        title: "Interprétabilité et sûreté",
        topics: ["Interprétabilité mécaniste", "Sparse Autoencoders", "Exemples adversariaux", "Red Teaming"],
        description:
          "Analysez et sécurisez les modèles grâce à l’interprétabilité mécaniste, la visualisation de l’attention, les Sparse Autoencoders, la robustesse adversariale et le Red Teaming des LLM.",
      },
      M10: {
        title: "Lire et conduire des travaux de recherche",
        topics: ["Lecture d’articles", "Reproduction de résultats", "Open Source"],
        description:
          "Adoptez une démarche de recherche : lecture systématique, reproduction de résultats, synthèse critique, identification des limites et contribution à des projets Open Source.",
      },
    },
  },
};

const frenchMath: Record<
  string,
  Pick<MathTopic, "title" | "description" | "connection" | "subtopics">
> = {
  "linear-algebra": {
    title: "Algèbre linéaire",
    description:
      "Vecteurs, matrices et transformations : le langage mathématique des réseaux de neurones.",
    connection:
      "Les réseaux de neurones calculent leurs prédictions avec ces objets : chaque couche effectue notamment une multiplication matricielle.",
    subtopics: [
      "Vecteurs et scalaires",
      "Produit scalaire : similarité et sommes pondérées",
      "Multiplication matricielle et couches neuronales",
      "Transposée et inverse",
      "Valeurs propres, vecteurs propres et lien avec la PCA",
    ],
  },
  calculus: {
    title: "Calcul différentiel",
    description:
      "Dérivées, gradients et règle de la chaîne : le moteur de l’apprentissage.",
    connection:
      "La descente de gradient utilise les dérivées pour déterminer la direction qui réduit le plus rapidement la fonction de coût.",
    subtopics: [
      "Fonctions et limites",
      "Ce que mesure une dérivée",
      "Dérivées partielles",
      "Règle de la chaîne et backpropagation",
      "Le gradient comme vecteur de dérivées partielles",
    ],
  },
  probability: {
    title: "Probabilités et statistique",
    description:
      "Incertitude, distributions et théorème de Bayes : les fondements de l’apprentissage à partir des données.",
    connection:
      "La cross-entropy est une log-vraisemblance négative ; la minimiser revient à effectuer une estimation par maximum de vraisemblance.",
    subtopics: [
      "Univers, événements et probabilités",
      "Probabilité conditionnelle",
      "Théorème de Bayes, Naive Bayes et Deep Learning bayésien",
      "Distributions gaussienne, de Bernoulli et catégorielle",
      "Espérance et variance",
      "Maximum de vraisemblance et fonctions de coût",
    ],
  },
  optimisation: {
    title: "Optimisation",
    description:
      "Rechercher les meilleurs paramètres grâce à la descente de gradient et à ses variantes.",
    connection:
      "Toute boucle d’entraînement résout, explicitement ou implicitement, un problème d’optimisation.",
    subtopics: [
      "Définir un problème d’optimisation",
      "Convexité et minima locaux ou globaux",
      "Dérivation complète de la descente de gradient",
      "SGD, momentum et Adam",
      "Choix du learning rate",
    ],
  },
  "information-theory": {
    title: "Théorie de l’information",
    description:
      "Entropie, cross-entropy et divergence de Kullback-Leibler pour mesurer l’incertitude et la surprise.",
    connection:
      "De nombreuses fonctions de coût utilisées en IA sont directement issues de la théorie de l’information.",
    subtopics: [
      "Entropie et mesure de l’incertitude",
      "Dérivation de la cross-entropy",
      "Divergence KL et comparaison de distributions",
      "Information mutuelle",
    ],
  },
  "linear-models": {
    title: "Modèles linéaires et statistique",
    description:
      "Compromis biais-variance, régularisation et interprétation bayésienne.",
    connection:
      "La régularisation admet une lecture bayésienne : une pénalité L2 correspond à un a priori gaussien sur les poids.",
    subtopics: [
      "Formulation mathématique du compromis biais-variance",
      "Régularisation L1/L2 comme optimisation sous contrainte",
      "Estimation MAP et a priori gaussien",
    ],
  },
};

const frenchGuides: Record<string, Pick<Guide, "title" | "description">> = {
  "start-here": {
    title: "Commencer ici — Le guide complet pour débuter",
    description: "Un parcours unique et assumé pour partir de zéro : quoi faire, dans quel ordre et quelles notions laisser de côté au début.",
  },
  "how-to-read-a-paper": {
    title: "Comment lire un article de recherche en IA",
    description: "Une méthode progressive pour lire efficacement : résumé, introduction, conclusion, figures, survol des méthodes, puis lecture approfondie.",
  },
  "notation-reference": {
    title: "Référence des notations",
    description: "Les symboles mathématiques courants des articles d’IA, avec leur nom, leur sens intuitif et un exemple contextualisé.",
  },
  "parallel-approach": {
    title: "Apprendre l’IA et les mathématiques en parallèle",
    description: "Une méthode où les besoins conceptuels de l’IA déterminent le moment opportun pour introduire chaque outil mathématique.",
  },
  faq: {
    title: "Questions fréquentes",
    description: "Des réponses directes aux questions pratiques : faut-il un GPU, choisir PyTorch ou TensorFlow, combien de temps prévoir et quel niveau mathématique est nécessaire ?",
  },
};

const frenchPapers: Record<string, Pick<Paper, "summary" | "impact">> = {
  perceptron: {
    summary: "Présente le perceptron, l’un des premiers algorithmes capables d’ajuster ses paramètres à partir de données pour résoudre une tâche de classification.",
    impact: "Ce travail a posé les bases de la recherche sur les réseaux de neurones. Il établit l’idée centrale selon laquelle une machine peut apprendre une règle de décision au lieu de la recevoir entièrement sous forme de programme.",
  },
  backpropagation: {
    summary: "Montre comment entraîner un réseau multicouche en propageant les gradients de l’erreur depuis la sortie vers les couches précédentes.",
    impact: "La backpropagation permet de calculer efficacement la contribution de chaque poids à l’erreur. Elle demeure le mécanisme fondamental de l’entraînement des réseaux de neurones modernes.",
  },
  lenet: {
    summary: "Applique un réseau convolutif à la reconnaissance de chiffres manuscrits et fournit l’un des premiers CNN réellement opérationnels.",
    impact: "LeNet démontre que les convolutions peuvent résoudre un problème de vision concret. L’enchaînement convolution-pooling qu’il popularise structure encore de nombreuses architectures.",
  },
  lstm: {
    summary: "Introduit une cellule mémoire contrôlée par des portes afin de limiter la disparition du gradient dans les réseaux récurrents.",
    impact: "Les LSTM ont rendu possible l’apprentissage de dépendances longues dans les séquences, avec des avancées majeures en reconnaissance vocale, traduction automatique et génération de texte.",
  },
  alexnet: {
    summary: "Remporte ImageNet 2012 avec une large avance grâce à un CNN profond entraîné sur GPU, déclenchant l’essor contemporain du Deep Learning.",
    impact: "Le résultat d’AlexNet convainc la communauté de l’efficacité des réseaux profonds et montre l’importance du calcul accéléré par GPU pour l’entraînement à grande échelle.",
  },
  word2vec: {
    summary: "Apprend des représentations vectorielles où des mots employés dans des contextes similaires occupent des positions proches.",
    impact: "Word2Vec rend visible la structure géométrique de certaines relations sémantiques et installe les embeddings comme outil central du traitement automatique du langage.",
  },
  gan: {
    summary: "Introduit un apprentissage adversarial dans lequel un générateur produit des exemples tandis qu’un discriminateur cherche à les distinguer des données réelles.",
    impact: "Les GAN créent un nouveau paradigme de modélisation générative et influencent durablement la synthèse d’images, l’augmentation de données et de nombreux autres domaines.",
  },
  resnet: {
    summary: "Introduit des connexions résiduelles qui permettent d’entraîner des réseaux très profonds sans dégradation systématique de leurs performances.",
    impact: "Les connexions résiduelles résolvent un obstacle majeur à la profondeur et deviennent un composant standard des architectures modernes, y compris des Transformers.",
  },
  "attention-is-all-you-need": {
    summary: "Présente l’architecture Transformer, qui remplace la récurrence par la Self-Attention pour modéliser les séquences.",
    impact: "Le Transformer est devenu l’architecture dominante de l’IA moderne. Il constitue le socle de GPT, BERT et de nombreux modèles de pointe en langage, vision et multimodalité.",
  },
  bert: {
    summary: "Préentraîne un Transformer bidirectionnel avec un objectif de langage masqué, puis obtient des résultats de référence sur onze benchmarks de NLP.",
    impact: "BERT démontre qu’un même modèle préentraîné peut être adapté à de nombreuses tâches par fine-tuning, transformant profondément la conception des systèmes de NLP.",
  },
  gpt2: {
    summary: "Montre qu’un grand modèle de langage entraîné sur des textes du Web peut accomplir plusieurs tâches sans entraînement spécifique à chacune.",
    impact: "GPT-2 révèle que l’augmentation d’échelle produit des capacités inattendues et ouvre un débat durable sur les conditions de publication responsable des modèles puissants.",
  },
  gpt3: {
    summary: "Montre qu’un modèle de 175 milliards de paramètres peut réaliser une tâche à partir de quelques exemples placés dans le prompt, sans fine-tuning.",
    impact: "GPT-3 popularise l’in-context learning et le prompting, tout en montrant que l’échelle peut faire émerger des capacités qualitativement nouvelles.",
  },
  "scaling-laws": {
    summary: "Met en évidence des lois de puissance prévisibles reliant taille du modèle, volume de données, calcul disponible et performance.",
    impact: "Ces lois offrent un cadre quantitatif pour anticiper les performances avant l’entraînement et orientent les investissements massifs dans le calcul et les données.",
  },
  chinchilla: {
    summary: "Établit que de nombreux LLM sont insuffisamment entraînés et qu’un budget optimal exige d’augmenter les données avec le nombre de paramètres.",
    impact: "Chinchilla modifie l’allocation des budgets de calcul : un modèle plus petit, entraîné sur davantage de tokens, peut surpasser un modèle beaucoup plus grand.",
  },
  llama: {
    summary: "Présente une famille de modèles à poids ouverts qui atteint des performances compétitives avec des tailles plus modestes.",
    impact: "LLaMA élargit l’accès aux modèles de fondation et accélère fortement la recherche Open Source, le fine-tuning et la création d’outils autour des LLM.",
  },
  rlhf: {
    summary: "Propose d’apprendre un reward model à partir de préférences humaines afin de guider un agent sans écrire explicitement toute la fonction de récompense.",
    impact: "Ce travail introduit le cadre du RLHF, devenu une méthode majeure pour orienter le comportement des modèles de langage vers des réponses jugées plus utiles et plus sûres.",
  },
  instructgpt: {
    summary: "Applique le RLHF à GPT-3 pour produire InstructGPT, un modèle qui suit mieux les consignes et que les évaluateurs préfèrent au modèle de base.",
    impact: "InstructGPT démontre qu’un modèle de langage brut peut devenir un assistant grâce au feedback humain ; il constitue un prédécesseur direct de ChatGPT.",
  },
  "constitutional-ai": {
    summary: "Propose un feedback généré par l’IA et guidé par des principes explicites afin de réduire la dépendance à l’annotation humaine.",
    impact: "Constitutional AI développe le paradigme RLAIF et montre qu’un ensemble de principes peut contribuer à un alignement plus scalable, tout en soulevant de nouvelles questions de gouvernance.",
  },
  vit: {
    summary: "Applique directement un Transformer à des patches d’image et atteint des performances comparables ou supérieures à celles des CNN en classification.",
    impact: "ViT montre que les Transformers peuvent remplacer les CNN pour certaines tâches de vision et contribue à unifier les architectures entre modalités.",
  },
  clip: {
    summary: "Apprend à relier images et textes à partir de 400 millions de paires collectées sur Internet.",
    impact: "CLIP crée un pont puissant entre vision et langage, permettant la classification zero-shot et servant de composant central à plusieurs modèles multimodaux et génératifs.",
  },
  ddpm: {
    summary: "Montre qu’un processus itératif de débruitage peut générer des images de grande qualité avec un entraînement plus stable que celui de nombreux GAN.",
    impact: "Les DDPM déclenchent l’essor des modèles de diffusion à l’origine de DALL·E, Stable Diffusion et d’autres systèmes de génération d’images.",
  },
  sam: {
    summary: "Présente un modèle de segmentation pilotable par prompt, entraîné sur onze millions d’images et capable de détourer une grande variété d’objets.",
    impact: "SAM transpose l’approche des foundation models à la segmentation dense et rend cette capacité réutilisable dans de nombreux workflows de vision.",
  },
  circuits: {
    summary: "Propose d’étudier les réseaux de neurones comme des circuits de features significatives reliées par des poids.",
    impact: "Ce travail fonde une partie de l’interprétabilité mécaniste : comprendre le comportement d’un réseau en reconstruisant les mécanismes internes qui produisent ses sorties.",
  },
  superposition: {
    summary: "Montre, à l’aide de modèles jouets, qu’un réseau peut encoder davantage de features que son espace ne possède de dimensions grâce à la superposition.",
    impact: "La superposition explique une part de la difficulté d’interprétation : plusieurs features se partagent des directions qui se chevauchent dans les représentations internes.",
  },
};

function translateTime(time: string) {
  return time.replace("week", "semaine").replace("weeks", "semaines");
}

export function localizeModule(
  module: Module,
  trackSlug: TrackSlug,
  locale: Locale
): Module {
  if (locale !== "fr") return module;
  const translation = frenchTracks[trackSlug].modules[module.id];
  return {
    ...module,
    ...translation,
    time: translateTime(module.time),
  };
}

export function localizeTrack(track: Track, locale: Locale): Track {
  if (locale !== "fr") return track;
  const translation = frenchTracks[track.slug as TrackSlug];
  return {
    ...track,
    name: translation.name,
    tagline: translation.tagline,
    prerequisites: translation.prerequisites,
    modules: track.modules.map((module) =>
      localizeModule(module, track.slug as TrackSlug, locale)
    ),
  };
}

export function localizeMathTopic(topic: MathTopic, locale: Locale): MathTopic {
  if (locale !== "fr") return topic;
  const translation = frenchMath[topic.slug];
  return translation ? { ...topic, ...translation } : topic;
}

export function localizeGuide(guide: Guide, locale: Locale): Guide {
  if (locale !== "fr") return guide;
  const translation = frenchGuides[guide.slug];
  return translation ? { ...guide, ...translation } : guide;
}

export function localizePaper(paper: Paper, locale: Locale): Paper {
  if (locale !== "fr") return paper;
  const translation = frenchPapers[paper.slug];
  return translation ? { ...paper, ...translation } : paper;
}
