export interface AeroChallengeItem {
  value: string;
  suffix?: string;
  label: string;
  description: string;
  iconName: string;
}

export interface AeroWorkflowStep {
  title: string;
  description: string;
  iconName: string;
}

export interface AeroLayerItem {
  title: string;
  thickness: string;
  material: string;
  description: string;
}

export interface AeroResultItem {
  value: string;
  suffix?: string;
  label: string;
  description: string;
  iconName: string;
}

export interface AeroTechItem {
  name: string;
  category: "AI & Optimization" | "Simulation" | "Manufacturing";
  description: string;
}

export interface AeroGalleryItem {
  title: string;
  description: string;
  image: string;
}

export interface AeroFutureApp {
  title: string;
  description: string;
  bullets: string[];
}

export const advancedMaterialsData = {
  hero: {
    title: "Advanced Materials",
    subtitle: "AI-Driven Discovery for Next-Generation Applications",
    tagline: "AI-driven inverse design of novel material architectures for breakthrough technological advancements.",
    description: "Engineering next-generation materials with extreme performance characteristics, using machine learning and multi-scale simulation to unlock new possibilities across industries.",
  },
  overview: {
    title: "Engineering for the Extreme",
    paragraphs: [
      "Modern gas turbines operate under thermodynamic conditions that push structural materials to their absolute physical limits. To increase thrust and fuel efficiency, engine combustion chambers must run at temperatures far exceeding the melting points of conventional nickel-based superalloys.",
      "Crystal Paradigm is pioneering the search for ultra-high-temperature material systems using an AI-first approach. By combining machine learning with thermodynamic (CALPHAD) calculations and high-fidelity multi-scale simulations, we discover novel composition spaces and optimize structural architectures to withstand extreme environments.",
      "Our research successfully designs, validates and optimizes functionally graded materials (FGMs)â€”blending refractory metals and protective thermal ceramics in continuous gradients to prevent structural delamination under intense thermomechanical stress."
    ],
    image: "/images/aerospace_turbine_panel.png",
  },
  challenges: [
    {
      value: "1400",
      suffix: "Â°C",
      label: "Operating Temperature",
      description: "Turbine inlet temperatures exceed the safe operational limit of standard commercial alloys, necessitating advanced thermal barrier coatings.",
      iconName: "Flame"
    },
    {
      value: "15,000",
      suffix: " RPM",
      label: "Rotational Speed",
      description: "Severe centrifugal loading creates massive mechanical stress fields across the rotating turbine blade structure.",
      iconName: "RotateCw"
    },
    {
      value: "Oxidation",
      suffix: "",
      label: "Resistance Required",
      description: "Corrosive hot combustion gases trigger rapid structural oxidation, demanding self-healing protective layer oxides.",
      iconName: "Shield"
    }
  ] as AeroChallengeItem[],
  workflow: [
    {
      title: "Alloy Database",
      description: "Curated dataset of 100+ known refractory alloys forms the database foundation.",
      iconName: "Database"
    },
    {
      title: "Machine Learning",
      description: "Random Forest and Gradient Boosting models act as fast screening surrogates.",
      iconName: "Cpu"
    },
    {
      title: "Differential Evolution",
      description: "Constrained global optimization searches the 9-element compositional space.",
      iconName: "Workflow"
    },
    {
      title: "Thermal Screening",
      description: "Rapid 1D thermoelastic FEA filters candidates based on thermal expansion matching.",
      iconName: "Activity"
    },
    {
      title: "3D FEA Validation",
      description: "High-fidelity FEniCS simulations evaluate stresses over 10,000 thermal cycles.",
      iconName: "Target"
    },
    {
      title: "Manufacturing Recipe",
      description: "Generates printable 11-layer gradient recipes ready for LENS additive printing.",
      iconName: "Layers"
    }
  ] as AeroWorkflowStep[],
  architecture: {
    title: "11-Layer Functionally Graded Architecture",
    description: "Traditional ceramic-to-metal interfaces fail due to thermal expansion mismatch. Our AI pipeline resolves this by designing an 11-layer gradient interface that transitions smoothly from a refractory alloy core to a zirconate ceramic shell.",
    layers: [
      {
        title: "Thermal Barrier Coating (TBC)",
        thickness: "Layers 9-11 (Outer)",
        material: "Lanthanum Zirconate (LZO) Ceramic",
        description: "Low thermal conductivity (k < 1.5 W/mK) isolates the metallic core from the 1400Â°C gas stream."
      },
      {
        title: "Functionally Graded Interface",
        thickness: "Layers 2-8 (Transition)",
        material: "Metal-Ceramic FGM Gradient",
        description: "Continuously graded mix of LZO and refractory alloy prevents stress concentration and delamination."
      },
      {
        title: "Refractory Alloy Core",
        thickness: "Layer 1 (Substrate)",
        material: "9-Element Refractory High-Entropy Alloy",
        description: "Refractory High-Entropy Alloy (RHEA) containing Mo-Nb-Ta-W-Cr-V-Ti-Zr-Hf provides structural load capacity."
      }
    ] as AeroLayerItem[],
    image: "/images/aerospace_blade_architecture_panel.png"
  },
  simulation: {
    title: "Multiscale Simulation & FEA Validation",
    description: "We validate candidates through rigorous virtual testing. Using FEniCS, we evaluate thermal and mechanical stresses across the 11-layer gradient profile under severe simulated engine runs. CALPHAD models confirm thermodynamic phase stability, ensuring zero risk of brittle sigma-phase formation.",
    metrics: [
      { label: "Thermal Cycle Test", value: "10,000 Cycles" },
      { label: "FEA Solver", value: "FEniCS 3D" },
      { label: "Thermodynamic Database", value: "CALPHAD Phase Validation" },
      { label: "Force Fields Engine", value: "CHGNet ML Force Fields" }
    ],
    image: "/images/aerospace_thermal_simulation_panel.png"
  },
  results: [
    {
      value: "1.71",
      suffix: "",
      label: "3D Safety Factor",
      description: "Exceeds the 1.50 airworthiness threshold by 14% under full thermomechanical loading.",
      iconName: "ShieldCheck"
    },
    {
      value: "1400",
      suffix: "Â°C",
      label: "Operating Temperature",
      description: "Engineered to withstand direct exposures to ultra-high turbine inlet temperatures.",
      iconName: "Flame"
    },
    {
      value: "11",
      suffix: " Layers",
      label: "FGM Gradient Profile",
      description: "Optimized transition profiles eliminate abrupt interfaces, avoiding coating spallation.",
      iconName: "Layers"
    },
    {
      value: "7.5",
      suffix: " mg/cmÂ²",
      label: "Oxidation Mass Gain",
      description: "Well within the 10.0 mg/cmÂ² limit, proving long-term high-temperature durability.",
      iconName: "Activity"
    },
    {
      value: "9",
      suffix: " Elements",
      label: "Composition Optimization",
      description: "Discovered alloy blends utilizing Mo, Nb, Ta, W, Cr, V, Ti, Zr and Hf refractory atoms.",
      iconName: "Cpu"
    },
    {
      value: "TRL 3",
      suffix: "",
      label: "Technology Readiness",
      description: "Computational validation completed and verified against metallurgical constraints.",
      iconName: "Award"
    }
  ] as AeroResultItem[],
  techStack: [
    {
      name: "Random Forest & Gradient Boosting",
      category: "AI & Optimization",
      description: "Predicts alloy properties and mechanical strength directly from elemental compositions."
    },
    {
      name: "Constrained Differential Evolution",
      category: "AI & Optimization",
      description: "Heuristically searches the infinite 9-element alloy mixture space for optimal performance."
    },
    {
      name: "CALPHAD Validation",
      category: "Simulation",
      description: "Computes multi-component phase diagrams to verify solid-solution stability and prevent sigma-phase embrittlement."
    },
    {
      name: "FEniCS 3D FEA",
      category: "Simulation",
      description: "Solves coupled partial differential equations for heat transfer and thermoelastic stress across 3D geometries."
    },
    {
      name: "CHGNet ML Force Fields",
      category: "Simulation",
      description: "Enables atomic-scale structure relaxation and calculations with ab initio accuracy."
    },
    {
      name: "LENS Additive Manufacturing",
      category: "Manufacturing",
      description: "Laser Engineered Net Shaping deposits metal-ceramic powders dynamically based on generated G-code recipes."
    }
  ] as AeroTechItem[],
  gallery: [
    {
      title: "Crystal Lattice Optimization",
      description: "Atomic configuration of the 9-element refractory high-entropy alloy core, optimized via ML force fields to maximize structural stability and prevent slip deformation.",
      image: "/images/aerospace_crystal_structure_panel.png"
    },
    {
      title: "Turbine Engine Components",
      description: "Interactive turbine engine layout, modeling heat zones and pressure levels on high-temperature structural components.",
      image: "/images/aerospace_turbine_panel.png"
    },
    {
      title: "Finite Element Thermal Profile",
      description: "Simulated temperature distribution and high thermal gradient stress fields inside a turbine blade component under 1400Â°C inlet exposure.",
      image: "/images/aerospace_thermal_simulation_panel.png"
    }
  ] as AeroGalleryItem[],
  futureApps: [
    {
      title: "Commercial & Defense Jet Engines",
      description: "Higher operating temperatures directly lead to increased thrust-to-weight ratios and reduced specific fuel consumption, cutting global carbon footprints.",
      bullets: ["Hot-section turbine blades", "Combustion chamber liners", "Nozzle guide vanes"]
    },
    {
      title: "Space Propulsion Systems",
      description: "Rocket engine combustion chambers and nozzle throats require structural materials that can withstand rapid thermal expansion without structural fatigue.",
      bullets: ["Liquid rocket thruster nozzles", "Rocket combustion chambers", "Injectors & manifolds"]
    },
    {
      title: "Thermal Protection Systems (TPS)",
      description: "Hypersonic flight vehicles entering planetary atmospheres experience high frictional aero-heating, demanding stable multi-element thermal shields.",
      bullets: ["Hypersonic leading edges", "Re-entry vehicle heat shields", "Aero-shell structural panels"]
    },
    {
      title: "Advanced Additive Manufacturing",
      description: "The AI-driven gradient synthesis approach is generalizable to other fields requiring the bonding of ceramics and metals without cracking.",
      bullets: ["Industrial heat exchangers", "Tooling & extrusion dies", "Nuclear reactor components"]
    }
  ] as AeroFutureApp[],
  contact: {
    headline: "Let's Build the Future Together",
    subtext: "We collaborate with leading aerospace manufacturers, materials synthesis groups and academic institutions to accelerate technology validation. Partner with Crystal Paradigm to explore advanced high-temperature alloys and gradient coatings."
  }
};
