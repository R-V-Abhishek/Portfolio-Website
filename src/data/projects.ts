export type Collection = "ai" | "passion" | "coursework";
export interface Project {
  slug: string;
  title: string;
  summary: string;
  collection: Collection;
  topics: string[];
  technologies: string[];
  status?: string;
  order: number;
  homePlacement?: "featured" | "selected";
  repository?: string;
  demo?: string;
  demoLabel?: string;
  detail?: string;
  figure: string;
}
const repo = (name: string) => `https://github.com/R-V-Abhishek/${name}`;
const entries: Project[] = [
  {
    slug: "swarasync",
    title: "SwaraSync",
    summary:
      "A Carnatic singing practice assistant. It locks the singer's tonic, tracks pitch on a 22-shruti grid, and checks each phrase against the grammar of 101 ragas, on the web or fully on-device on Android and iOS.",
    collection: "ai",
    topics: ["Signal Processing"],
    technologies: ["Python", "FastAPI", "Flutter", "ONNX Runtime"],
    order: 1,
    homePlacement: "featured",
    figure: "music",
  },
  {
    slug: "recycleguard",
    title: "ReCycleGuard",
    summary:
      "An audited agent for e-waste compliance reconciliation. It investigates evidence one logged tool call at a time within fixed budgets, and every finding passes a deterministic gate and human review. Pre-registered experiments tested what the model actually added.",
    collection: "ai",
    topics: ["Agentic AI", "NLP"],
    technologies: ["LangGraph", "FastAPI", "llama.cpp", "Pydantic"],
    order: 2,
    homePlacement: "selected",
    repository: repo("ReCycleGuard"),
    figure: "agent",
  },
  {
    slug: "network-intrusion-detection",
    title: "Network Intrusion Detection",
    summary:
      "Two-stage classification on streaming network records: a binary model screens traffic, a multiclass model names the attack, and alerts land in durable and live stores behind a dashboard.",
    collection: "ai",
    topics: ["ML Systems"],
    technologies: ["Spark", "Kafka", "Cassandra", "Redis", "Jenkins"],
    order: 3,
    homePlacement: "selected",
    repository: repo("network-intrusion-detection-nosql"),
    figure: "network",
  },
  {
    slug: "expense-logger",
    title: "Expense Logger",
    summary:
      "A conversational expense tracker exploring explicit intent routing, thread memory, and a persistent ledger. Small graphs, understandable decisions.",
    collection: "ai",
    topics: ["Agentic AI", "NLP"],
    technologies: ["LangGraph", "Gemini", "Streamlit", "SQLite"],
    order: 4,
    repository: repo("Expense-Logger"),
    figure: "agent",
  },
  {
    slug: "fcn-syncnet",
    title: "FCN-SyncNet",
    summary:
      "Audio-visual sync detection: a fully convolutional network built on pretrained SyncNet weights, comparing regression and classification formulations of the offset, with a calibrated sync test.",
    collection: "ai",
    topics: ["Computer Vision"],
    technologies: ["PyTorch", "OpenCV", "librosa"],
    order: 5,
    repository: repo("Syncnet_FCN"),
    figure: "vision",
  },
  {
    slug: "rust-tokenizer",
    title: "Rust NLP tokenizer",
    summary:
      "Text cleaning, tokenization, and word counting in Rust, exposed to Python through PyO3.",
    collection: "ai",
    topics: ["NLP"],
    technologies: ["Rust", "Python", "PyO3"],
    order: 6,
    repository: repo("rust-nlp-tokenizer"),
    figure: "agent",
  },
  {
    slug: "peek",
    title: "Peek",
    summary:
      "Circle to Search for Firefox and Zen. Press a shortcut, drag a box around anything on the page, and search it with Google Lens or Bing. No account, API key, or tracking. Also works on Firefox for Android.",
    collection: "passion",
    topics: ["Browser extension"],
    technologies: ["JavaScript", "WebExtensions"],
    status: "On Firefox Add-ons",
    order: 7,
    repository: repo("Peek"),
    demo: "https://addons.mozilla.org/firefox/addon/peek-circle-to-search/",
    demoLabel: "Install the add-on",
    figure: "select",
  },
  {
    slug: "ghostty-hints",
    title: "Ghostty hints",
    summary:
      "A fork of the Ghostty terminal for copying without the mouse. With my key bindings, Cmd+P then F, H, or U labels every file path, hash, or URL on screen; type a label to copy it. Extends quick-select work by Graziano Misuraca and link configuration by Josh Bode.",
    collection: "passion",
    topics: ["Developer tools"],
    technologies: ["Zig", "GitHub Actions"],
    order: 8,
    repository: repo("ghostty"),
    figure: "hints",
  },
  {
    slug: "artfolio",
    title: "ArtFolio",
    summary:
      "A place for creative people to build a professional story through portfolios, profiles, and community.",
    collection: "passion",
    topics: ["Creative software"],
    technologies: ["Flutter", "Dart", "Firebase"],
    order: 9,
    repository: repo("ArtFolio"),
    figure: "art",
  },
  {
    slug: "ca-study-companion",
    title: "CA Study Companion",
    summary:
      "An invitation-only study app built on past exam questions. A pipeline extracts questions and suggests syllabus topics with an LLM, but nothing is published until a person reviews it. Self-hosted, with release bundles, backups, and recovery drills.",
    collection: "passion",
    topics: ["Learning tools"],
    technologies: ["FastAPI", "PostgreSQL", "React", "Auth0"],
    status: "Invitation-only",
    order: 10,
    repository: repo("CA_Study_Guide"),
    figure: "study",
  },
  {
    slug: "saffronspice",
    title: "SaffronSpice",
    summary:
      "A restaurant platform bringing menus, reservations, and ordering into one full-stack application.",
    collection: "passion",
    topics: ["Web applications"],
    technologies: ["React", "Node.js", "MongoDB"],
    order: 11,
    repository: repo("SaffronSpice"),
    figure: "spice",
  },
  {
    slug: "concrete-de-svr",
    title: "Differential Evolution vs. random search",
    summary:
      "Tuning an SVR for concrete strength under matched search budgets and a frozen holdout. The optimisers tied; a pre-registered feature change cut error by about a fifth.",
    collection: "coursework",
    topics: ["Optimisation"],
    technologies: ["Python", "scikit-learn", "NumPy"],
    order: 12,
    repository: repo("concrete-strength-de-svr"),
    figure: "network",
  },
  {
    slug: "media-experiments",
    title: "Audio & video formatting",
    summary:
      "Image generation, audio synthesis, resampling, and command-line media experiments.",
    collection: "coursework",
    topics: ["Media systems"],
    technologies: ["Python", "JavaScript"],
    order: 13,
    repository: repo("AMAGI_Course-VideoAndAudioFormatting"),
    figure: "music",
  },
  {
    slug: "aqi",
    title: "Air quality prediction",
    summary:
      "Preprocessing, exploratory analysis, and regression and classification model comparisons.",
    collection: "coursework",
    topics: ["Machine learning"],
    technologies: ["Python"],
    order: 14,
    repository: repo("AQI-Prediction-and-Health-Classification"),
    figure: "network",
  },
  {
    slug: "titanic",
    title: "Titanic dataset EDA",
    summary:
      "Cleaning, visualization, and analysis of passenger survival patterns.",
    collection: "coursework",
    topics: ["Data analysis"],
    technologies: ["Pandas", "Seaborn"],
    order: 15,
    repository: repo("Titanic-Dataset-EDA"),
    figure: "network",
  },
  {
    slug: "restaking",
    title: "EigenLayer restaking API",
    summary:
      "An Express API for restaker delegations, validator information, and aggregated rewards.",
    collection: "coursework",
    topics: ["Backend systems"],
    technologies: ["Node.js", "Express", "MongoDB"],
    order: 16,
    repository: repo("eigen-restaking-api"),
    figure: "agent",
  },
  {
    slug: "atm",
    title: "An ATM, parsed",
    summary:
      "A Flex and Bison exercise in lexical analysis, parsing, and session management.",
    collection: "coursework",
    topics: ["Compilers"],
    technologies: ["Flex", "Bison"],
    order: 17,
    repository: repo("atm_project"),
    figure: "study",
  },
];
export const topics = [
  "All",
  "Computer Vision",
  "NLP",
  "Agentic AI",
  "ML Systems",
  "Signal Processing",
];
export const collectionNames = {
  ai: "AI & ML",
  passion: "Passion Projects",
  coursework: "Coursework & Explorations",
};

export const projects = entries.sort((a, b) => a.order - b.order);
