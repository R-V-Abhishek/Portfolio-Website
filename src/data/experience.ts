export const experiences = [
  {
    title: "Club Coordinator",
    organization: "Ninaad · BMSCE",
    dates: "Sep 2025–Jul 2026",
    summary:
      "Organized classical and contemporary music events, coordinating outreach, stage logistics, and club administration.",
  },
  {
    title: "Design Lead",
    organization: "DSYNC · BMSCE",
    dates: "2024–2025",
    summary:
      "Directed visual design and branding for college events and promotional campaigns.",
  },
  {
    title: "Active Volunteer",
    organization: "Karnataka Ganakala Parishat",
    dates: "2019–present",
    summary:
      "Helped coordinate classical concerts and cultural conferences through hospitality and on-ground logistics.",
  },
];
export const credentials: {
  name: string;
  issuer: string;
  date: string;
  distinction?: string;
  certificate?: string;
}[] = [
  {
    name: "Knowledge Representation and Reasoning",
    issuer: "NPTEL · IIT Madras",
    date: "Apr 2026",
  },
  {
    name: "Introduction to Large Language Models",
    issuer: "NPTEL · IIT Delhi",
    date: "Nov 2025",
  },
  {
    name: "Exploratory Data Analysis for Machine Learning",
    issuer: "IBM · Coursera",
    date: "Jul 2025",
  },
];
export const achievements = [
  {
    title: "Top 6 National Finalist",
    organization: "17th Unisys Innovation Program",
    summary: "SwaraSync · Carnatic music practice assistant",
  },
  {
    title: "1st Place",
    organization: "Amagi Video Engineering Workshop",
    summary: "Video engineering",
  },
  {
    title: "Winner",
    organization: "BMSCE Ideathon & Hackathon",
    summary: "AI application built with Langflow",
  },
];
export const pillars = [
  {
    title: "Detection & dataset quality",
    text: "Finding coverage gaps, then improving the data and the detector together.",
    anchor: "coverage",
    tools: ["Python", "YOLO", "DINOv2", "Optuna"],
  },
  {
    title: "Real-time video reframing",
    text: "Keeping speakers, graphics, and text in frame as layouts change live.",
    anchor: "reframing",
    tools: ["Computer vision", "Active speaker detection"],
  },
  {
    title: "Evaluation & benchmarking",
    text: "Regression harnesses, model bake-offs, and honest LLM experiments.",
    anchor: "evaluation",
    tools: ["Human-labelled evaluation", "Gemini"],
  },
  {
    title: "Media pipelines",
    text: "Making previews useful earlier through progressive rendering.",
    anchor: "media",
    tools: ["FFmpeg", "HLS", "MCP"],
  },
];
