export const projectTabs = ["All", "Ongoing", "Completed"];

export interface Milestone {
  title: string;
  status: "Completed" | "In Progress" | "Pending";
  date: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface LatestUpdate {
  text: string;
  date: string;
}

export interface RelatedPublication {
  title: string;
  journal: string;
  year: string;
  link: string;
}

export interface ProjectUpdate {
  title: string;
  text: string;
  date: string;
  category: string;
}

export interface ProjectDetail {
  id: number;
  title: string;
  status: "Ongoing" | "Completed";
  category: string;
  description: string;
  subtitle: string;
  image: string;
  progress: number;
  startDate: string;
  completionDate: string;
  teamCount: number;
  about: string;
  objectives: string[];
  technologies: string[];
  milestones: Milestone[];
  metrics: Metric[];
  latestUpdate: LatestUpdate;
  relatedPublication: RelatedPublication;
  updates: ProjectUpdate[];
}

export const projects: ProjectDetail[] = [
  {
    id: 1,
    title: "Next-Gen Cathode Materials",
    status: "Ongoing",
    category: "Energy Storage",
    description: "AI-driven design of high-energy cathode materials for lithium-ion batteries.",
    subtitle: "AI-driven discovery and optimization of high-energy cathode materials for next-generation lithium-ion batteries.",
    image: "/images/1_7_643_Li_Ion_Batteries_Royalty_Free.png",
    progress: 65,
    startDate: "Feb 2026",
    completionDate: "July 2026",
    teamCount: 8,
    about: "We use machine learning and high-throughput simulations to discover, screen, and optimize novel cathode materials with higher energy density, improved safety, and longer cycle life.",
    objectives: [
      "Discover novel high-energy cathode compositions",
      "Optimize for stability, safety, and manufacturability",
      "Validate top candidates through synthesis and testing",
      "Enable next-gen lithium-ion battery performance"
    ],
    technologies: [
      "Machine Learning",
      "Density Functional Theory",
      "High-Throughput Screening",
      "Materials Informatics",
      "Python, PyTorch, ASE"
    ],
    milestones: [
      { title: "Literature Review", status: "Completed", date: "Jan 2024" },
      { title: "AI Screening", status: "In Progress", date: "Apr 2024" },
      { title: "Synthesis", status: "Pending", date: "Jul 2024" },
      { title: "Experimental Validation", status: "Pending", date: "Oct 2024" },
      { title: "Publication", status: "Pending", date: "Dec 2025" }
    ],
    metrics: [
      { value: "1,250+", label: "Materials Screened" },
      { value: "28", label: "Top Candidates" },
      { value: "3", label: "Validated Compositions" }
    ],
    latestUpdate: {
      text: "AI model trained on 50K+ candidate structures shows 92% accuracy.",
      date: "2 days ago"
    },
    relatedPublication: {
      title: "High-Entropy Cathode Materials for Li-Ion Batteries",
      journal: "J. Materials Chem. A",
      year: "2024",
      link: "/achievements/publications"
    },
    updates: [
      {
        title: "AI Model Accuracy Reaches 92%",
        text: "AI model trained on 50K+ candidate structures shows 92% accuracy in predicting cathode phase stability.",
        date: "2 days ago",
        category: "AI Modeling"
      },
      {
        title: "First Synthesis Batch Completed",
        text: "Completed chemical synthesis of the first batch of Al-doped cathode variants. Prepared for electrochemical validation.",
        date: "2 weeks ago",
        category: "Synthesis"
      },
      {
        title: "DFT Workflows Configured",
        text: "Automated high-throughput DFT screening workflows set up on our supercomputing cluster. Commencing bulk analysis of 10K compositions.",
        date: "1 month ago",
        category: "High-Throughput Simulation"
      },
      {
        title: "Project Kickoff",
        text: "Initial project setup completed, computing nodes allocated, and milestones finalized for next-gen energy storage research.",
        date: "Jan 10, 2024",
        category: "Milestone"
      }
    ]
  },
  {
    id: 2,
    title: "Solid-State Battery Initiative",
    status: "Ongoing",
    category: "Solid State",
    description: "Designing safe and durable solid-state batteries using AI and advanced simulations.",
    subtitle: "Developing stable, high-conductivity solid electrolytes and interfaces to enable next-generation solid-state battery technology.",
    image: "/images/2_Chinese_Academy_announced_a_breakthrough.png",
    progress: 40,
    startDate: "Feb 2026",
    completionDate: "July 2026",
    teamCount: 12,
    about: "This project focuses on resolving the critical interfacial issues and electrolyte degradation in solid-state batteries using generative machine learning models and molecular dynamics simulations.",
    objectives: [
      "Identify high-conductivity solid electrolyte materials",
      "Model and mitigate dendritic growth at interfaces",
      "Establish dry-room cell assembly procedures",
      "Demonstrate pouch cell prototypes with >400 Wh/kg"
    ],
    technologies: [
      "Generative Modeling",
      "Molecular Dynamics",
      "Interfacial Engineering",
      "Phase-field Modeling",
      "High-Performance Computing"
    ],
    milestones: [
      { title: "Material Screening", status: "Completed", date: "Jun 2024" },
      { title: "Interface Modeling", status: "In Progress", date: "Sep 2024" },
      { title: "Electrolyte Synthesis", status: "Pending", date: "Dec 2024" },
      { title: "Cell Fabrication", status: "Pending", date: "Mar 2025" },
      { title: "Prototype Testing", status: "Pending", date: "Sep 2026" }
    ],
    metrics: [
      { value: "4,800+", label: "Electrolytes Screened" },
      { value: "15", label: "Synthesized Samples" },
      { value: "2", label: "Patent Applications" }
    ],
    latestUpdate: {
      text: "Successfully synthesized a new sulfide-based solid electrolyte with >5 mS/cm conductivity.",
      date: "1 week ago"
    },
    relatedPublication: {
      title: "High-Throughput Screening of Solid Electrolytes",
      journal: "Energy Storage Materials",
      year: "2024",
      link: "/achievements/publications"
    },
    updates: [
      {
        title: "Sulfide-based Electrolyte Synthesized",
        text: "Successfully synthesized a new sulfide-based solid electrolyte with >5 mS/cm conductivity at room temperature.",
        date: "1 week ago",
        category: "Synthesis"
      },
      {
        title: "LLZO Interfacial Calculations Finished",
        text: "Completed boundary resistance calculations for LLZO interfaces, providing insights to eliminate lithium dendrite formation.",
        date: "3 weeks ago",
        category: "Molecular Dynamics"
      },
      {
        title: "Materials Informatics Database Set Up",
        text: "Database containing 4,800+ solid electrolytes initialized and connected to the generative model pipelines.",
        date: "1 month ago",
        category: "Data Engineering"
      },
      {
        title: "Solid-State Project Initiated",
        text: "Officially started the project. Team assignments finalized and resource allocation completed for dry-room facility.",
        date: "Mar 01, 2024",
        category: "Milestone"
      }
    ]
  },
  {
    id: 3,
    title: "Electrolyte Innovation Lab",
    status: "Completed",
    category: "Liquid & Gel Electrolytes",
    description: "High-conductivity electrolytes for long-life batteries.",
    subtitle: "Formulating novel liquid and gel polymer electrolyte compositions optimized for high-voltage cells and wide temperature windows.",
    image: "/images/8_Nanoscale_Silver_Coating_Could_Unlock.png",
    progress: 100,
    startDate: "Feb 2026",
    completionDate: "July 2026",
    teamCount: 6,
    about: "Our innovation lab completed the development of high-voltage additive formulations that form a stable SEI layer, suppressing electrolyte decomposition under extreme conditions.",
    objectives: [
      "Develop high-stability fluorinated solvents",
      "Optimize additive mixtures for graphite/silicon anodes",
      "Conduct long-term calendar and cycle life testing",
      "Transfer formulations to commercial manufacturing partners"
    ],
    technologies: [
      "Electrochemical Impedance Spectroscopy",
      "DFT Additive Screening",
      "Automated Formulation",
      "Gas Chromatography-MS",
      "Active Learning Optimization"
    ],
    milestones: [
      { title: "Additive Modeling", status: "Completed", date: "Dec 2022" },
      { title: "Formulation Testing", status: "Completed", date: "Apr 2023" },
      { title: "Pouch Cell Validation", status: "Completed", date: "Aug 2023" },
      { title: "Tech Transfer", status: "Completed", date: "Nov 2023" },
      { title: "Final Report", status: "Completed", date: "Dec 2023" }
    ],
    metrics: [
      { value: "350+", label: "Formulations Tested" },
      { value: "1,500+", label: "Cycles Demonstrated" },
      { value: "100%", label: "Technology Transferred" }
    ],
    latestUpdate: {
      text: "Licensed electrolyte formulation to an industrial battery manufacturer for commercialization.",
      date: "Dec 15, 2023"
    },
    relatedPublication: {
      title: "Machine Learning Potentials for Battery Materials",
      journal: "npj Computational Materials",
      year: "2023",
      link: "/achievements/publications"
    },
    updates: [
      {
        title: "Commercial Licensing Complete",
        text: "Successfully signed technology licensing agreement with a major battery manufacturer to commercialize our high-voltage additive formula.",
        date: "Dec 15, 2023",
        category: "Commercialization"
      },
      {
        title: "Technology Transfer Initiated",
        text: "Initiated technology transfer procedures, delivering chemical recipes and synthesis protocols to engineering teams.",
        date: "Nov 12, 2023",
        category: "Tech Transfer"
      },
      {
        title: "Pouch Cell Cycle Target Achieved",
        text: "Achieved the targeted 1,500 cycles with 85% capacity retention in full pouch cells using our automated Active Learning formulations.",
        date: "Aug 20, 2023",
        category: "Validation"
      },
      {
        title: "First Active Learning Formulation Complete",
        text: "Completed the first automated screening loop, testing 350 electrolyte additive mixtures and identifying 3 promising co-solvents.",
        date: "Apr 10, 2023",
        category: "Data Science"
      }
    ]
  },
  {
    id: 4,
    title: "Degradation Prediction Platform",
    status: "Ongoing",
    category: "AI Models",
    description: "AI models to predict degradation mechanisms and extend battery lifespan.",
    subtitle: "Building physics-informed machine learning platforms to diagnose SOH (State of Health) and predict battery RUL (Remaining Useful Life).",
    image: "/images/10_Single_blue_lithium_ion_battery_cell.png",
    progress: 50,
    startDate: "Feb 2026",
    completionDate: "July 2026",
    teamCount: 10,
    about: "We are developing cloud-connected diagnostic models that monitor battery telemetry data in real-time, predicting failure modes and optimizing fast-charging profiles dynamically.",
    objectives: [
      "Collect high-fidelity cycling datasets from diverse cells",
      "Develop physics-informed neural network (PINN) architectures",
      "Deploy real-time diagnostic APIs for cloud BMS integration",
      "Demonstrate 15% increase in battery pack cycle life"
    ],
    technologies: [
      "Physics-Informed ML",
      "Time-Series Deep Learning",
      "BMS Firmware Integration",
      "Cloud Diagnostics API",
      "Anomaly Detection"
    ],
    milestones: [
      { title: "Data Ingestion", status: "Completed", date: "Dec 2023" },
      { title: "Model Architecture", status: "Completed", date: "Mar 2024" },
      { title: "API Development", status: "In Progress", date: "Jun 2024" },
      { title: "Pack Testing", status: "Pending", date: "Sep 2024" },
      { title: "Deployment", status: "Pending", date: "Mar 2025" }
    ],
    metrics: [
      { value: "10,000+", label: "Cells Monitored" },
      { value: "98%", label: "Anomalies Predicted" },
      { value: "<2%", label: "State of Health Error" }
    ],
    latestUpdate: {
      text: "Released the v0.5 API beta, showing 98% accuracy in predicting SOH precursors.",
      date: "3 days ago"
    },
    relatedPublication: {
      title: "Generative AI for Electrolyte Additive Discovery",
      journal: "ChemRxiv",
      year: "2024",
      link: "/achievements/publications"
    },
    updates: [
      {
        title: "API Beta Release v0.5",
        text: "Released the v0.5 API beta to early diagnostic testing partners, demonstrating 98% accuracy in thermal runaway prediction.",
        date: "3 days ago",
        category: "Software Release"
      },
      {
        title: "PINN Architecture Finalized",
        text: "Finalized the physics-informed neural network model architecture, integrating electrochemical physics constants into the loss functions.",
        date: "Mar 10, 2024",
        category: "Model Design"
      },
      {
        title: "Ingestion of 10,000 Cell Datasets",
        text: "Successfully parsed and processed cycle datasets from 10,000 cells. Created an open-source battery cycling database.",
        date: "Dec 20, 2023",
        category: "Data Ingestion"
      },
      {
        title: "Anomaly Engine Started",
        text: "Set up real-time packet parsing engine for BMS telemetry streams and initialized anomaly detection tests.",
        date: "Oct 15, 2023",
        category: "Milestone"
      }
    ]
  }
];
