import { BookOpen, Shield } from "lucide-react";

export const stats = [
  { value: 3, suffix: "", label: "Publications", subtext: "Under Review", icon: BookOpen },
  { value: 1, suffix: "", label: "Patents", subtext: "Filed", icon: Shield },
];

export const publications = [
  {
    title: "AI-Driven Solid-State Electrolyte Discovery",
    journal: "Advanced Energy Materials",
    year: "2026",
    authors: "Indra Sena Reddy Katta, Sahasra Sama, Santhosh Kumar, Shanmukha Aanand, P. Sai Subodh",
    description: "Accelerating discovery of next-generation solid-state battery electrolytes using molecular graph networks and active learning loops.",
    link: "#",
    status: "Under Review",
    type: "Journal Article",
    impactFactor: "-",
    citations: "-",
    researchArea: "Solid State Batteries",
  },
  {
    title: "AI-Powered Supercapacitor Analysis",
    journal: "Journal of Power Sources",
    year: "2026",
    authors: "Sreethi Balasa, Ponugoti Sai Akshith, Kaushik Pashupathi, Shivaram Pramod Reddy",
    description: "Generative AI models and high-throughput electrochemical simulations for carbon-electrode supercapacitor optimization.",
    link: "#",
    status: "Under Review",
    type: "Journal Article",
    impactFactor: "-",
    citations: "-",
    researchArea: "Battery Systems",
  },
  {
    title: "AI-Based Lithium-Ion Battery Capacity Prediction",
    journal: "npj Computational Materials",
    year: "2026",
    authors: "Sarde Raghava Manikanta, M.A Raza, A.Ashreta",
    description: "Predicting degradation pathways and cycle life of lithium-ion battery cells using deep neural network architectures.",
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
    status: "Filed",
    applicationNo: "US2024/0234567",
    title: "System and Method for Dual-Parameter Decomposition-Based Ionic Conductivity Prediction",
    filed: "May 10, 2024",
    inventors: "K. Sharma, R. Patel, A. Verma, S. Iyer",
    description: "A machine learning based method and system to predict ionic conductivity using dual-parameter decomposition models to bypass expensive DFT simulations.",
    link: "#",
    technologyArea: "AI & Materials Informatics",
    jurisdiction: "United States",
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
