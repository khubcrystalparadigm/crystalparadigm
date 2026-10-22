import { Award, BookOpen, Shield } from "lucide-react";

export const stats = [
  {
    value: "2",
    badge: "Q1-SCI",
    label: "Publications",
    subtext: "Published",
    icon: Award,
  },
  {
    value: "4",
    label: "Publications",
    subtext: "Under Review",
    icon: BookOpen,
  },
  {
    value: "1",
    label: "Patents",
    subtext: "Published",
    icon: Shield,
  },
];

export const publications = [
  {
    title: "Physics-Informed Machine Learning for Specific Capacitance Prediction in Supercapacitors using a Curated Experimental Dataset and Composite Synergy Analysis",
    journal: "Next Materials",
    year: "2026",
    authors: "Shilpa Choudhary, Kasarapu Venkataramana, Sreethi Balasa, Kaushik Pashupathi, S. Pramod Reddy, Akshith Ponugoti.",
    description: "",
    link: "https://www.sciencedirect.com/science/article/pii/S294982282601484X",
    status: "Published",
    type: "Journal Article",
    impactFactor: "Q1-SCI",
    citations: "-",
    researchArea: "Supercapacitors & AI",
  },
  {
    title: "Temperature-driven evolution of medium entropy alloy\u2013oxide hybrids toward high-performance water splitting",
    journal: "",
    year: "2026",
    authors: "",
    description: "",
    link: "https://www.sciencedirect.com/science/article/abs/pii/S0925838826059220",
    status: "Published",
    type: "Journal Article",
    impactFactor: "Q1-SCI",
    citations: "-",
    researchArea: "Advanced Materials",
  },
  {
    title: "AI-Driven Solid-State Electrolyte Discovery",
    journal: "",
    year: "2026",
    authors: "Shilpa Choudhary, Kasarapu Venkataramana, Indra Sena Reddy Katta, Sahasra Sama, Santhosh Kumar, Shanmukha Aanand, P. Sai Subodh",
    description: "",
    link: "#",
    status: "Under Review",
    type: "Journal Article",
    impactFactor: "-",
    citations: "-",
    researchArea: "Solid State Batteries",
  },
  {
    title: "AI-Based Lithium-Ion Battery Capacity Prediction",
    journal: "",
    year: "2026",
    authors: "Shilpa Choudhary, Kasarapu Venkataramana,M.A Raza, A.Ashreta,Sarde Raghava Manikanta,",
    description: "",
    link: "#",
    status: "Under Review",
    type: "Journal Article",
    impactFactor: "-",
    citations: "-",
    researchArea: "AI & Materials Informatics",
  }
];

export const patents = [
  {
    status: "Published",
    applicationNo: "202641084226",
    title: "System and Method for Screening Crystalline Materials Using Dual Parameter Ionic Conductivity Prediction",
    filed: "2024",
    inventors: "Shilpa Choudhary, Kasarapu Venkataramana",
    description: "A machine learning based method and system to predict ionic conductivity using dual-parameter decomposition models to bypass expensive DFT simulations.",
    link: "https://iprsearch.ipindia.gov.in/PublicSearch/PublicationSearch/ApplicationStatus",
    technologyArea: "AI & Materials Informatics",
    jurisdiction: "India",
  }
];

export const highlights = {
  talks: [
    { title: "AI for Energy Materials", event: "MRS Fall Meeting 2024" },
    { title: "High-Throughput DFT Workflows", event: "ACS Spring 2024" },
    { title: "Future of Batteries with AI", event: "Battery Tech USA 2023" },
  ],
  awards: [
    { title: "Best Poster Award", event: "MRS Fall Meeting 2024" },
    { title: "Rising Researcher Award", event: "NGIT Research Conclave 2023" },
    { title: "Innovation Excellence Award", event: "Energy Storage India 2023" },
  ],
  media: [
    { title: "Feature: AI Revolutionizing Batteries", event: "Battery Insights, Nov 2024" },
    { title: "Interview: The Future of Materials", event: "Tech Talks, Oct 2023" },
    { title: "Press Release: New AI Platform", event: "PR Newswire, Aug 2023" },
  ],
};
