import type { SolutionPageContent } from "@/lib/content/types";
import { docs, img, productPhotos } from "../assets";
import { sustainabilityBand, standardCta } from "../shared";
import { renewableEnergyStatement } from "../site-facts";

/**
 * Product pages. Every specification here is traceable to BVK's own
 * collateral — see docs/KNOWLEDGE-BASE.md. Nothing is estimated.
 */

export const electrolyserSolutions: SolutionPageContent = {
  slug: "electrolyser-solutions",
  breadcrumb: "Electrolyser Solutions",
  productGallery: {
    title: "Mesh component samples",
    intro: "Examples of circular and custom-cut mesh geometries. The component material and profile are confirmed against the application drawing.",
    photos: [
      {
        src: productPhotos.circularSamples,
        alt: "Overlapping circular mesh components in several sizes and mesh textures",
        title: "Circular mesh samples",
        caption: "A selection of round mesh components in different sizes and constructions.",
        width: 1291,
        height: 1218,
      },
      {
        src: productPhotos.tabbedDisc,
        alt: "Round mesh disc with tabs spaced around its outer edge",
        title: "Tabbed mesh disc",
        caption: "A circular part with perimeter tabs, showing how a mesh profile can be shaped to suit an assembly.",
        width: 1254,
        height: 1254,
      },
    ],
  },
  hero: {
    eyebrow: "Clean energy. Real impact.",
    title: "Electrolyser",
    titleAccent: "Solutions",
    subtitle:
      "High-performance mesh materials and precision components for efficient, reliable and scalable green hydrogen production.",
    features: [
      { icon: "bolt", title: "High Efficiency" },
      { icon: "shield", title: "Robust & Durable" },
      { icon: "leaf", title: "Sustainable Hydrogen" },
      { icon: "wrench", title: "Custom Engineered" },
    ],
    primary: { label: "Talk to Our Experts", href: "/contact" },
    secondary: { label: "Download Brochure", href: docs.hydrogenLeaflet, external: true },
    image: {
      src: img.electrolyserSplash,
      alt: "Illustration: Electrolyser stack surrounded by hydrogen bubbles in blue water",
    },
  },
  benefits: [
    {
      icon: "gauge",
      title: "High Efficiency",
      text: "Porosity tuned for reactant flow and stack contact.",
    },
    {
      icon: "shield",
      title: "Robust & Durable",
      text: "Nickel, titanium, stainless steel and specialty alloys.",
    },
    {
      icon: "bars",
      title: "Scalable Supply",
      text: "Prototype to sustainable volume production.",
    },
    {
      icon: "wrench",
      title: "Custom Engineered",
      text: "Mesh architecture set around cell chemistry and fit.",
    },
  ],
  overview: {
    eyebrow: "Overview",
    title: "Engineered for a",
    titleAccent: "Hydrogen-Powered Future",
    body: "BVK Hydrotech develops woven and knitted electrodes and mesh components for alkaline and proton exchange membrane (PEM) electrolysers. Woven cathodes and anodes, knitted elastic layers, and mesh parts are selected around the cell design.",
    action: { label: "Explore Our Solutions", href: "#components" },
    image: {
      src: img.hydrogenInspection,
      alt: "Illustration: Engineer inspecting an electrolyser assembly on a hydrogen plant platform",
    },
    badge: { title: "Building Blocks", text: "for a cleaner hydrogen value chain" },
  },
  components: {
    eyebrow: "What we offer",
    title: "Material & Component Solutions",
    titleAccent: "for Electrolysers",
    intro:
      "From electrode substrates and GDL components to custom metal mesh parts, engineered for reliable hydrogen generation.",
    image: {
      src: img.explodedStainless,
      alt: "Exploded electrolyser assembly with knitted mesh gas diffusion layers, woven cathode and anode electrodes, and a separator between end plates",
      labels: [
        { title: "Knitted Mesh GDL", x: 13, y: 8, w: 15, dot: [385, 330] },
        { title: "Woven Mesh Electrode (Cathode)", x: 30, y: 3, w: 20, dot: [560, 285] },
        { title: "Woven Mesh Electrode (Anode)", x: 54, y: 3, w: 20, dot: [880, 285] },
        { title: "Knitted Mesh GDL", x: 76, y: 8, w: 15, dot: [1060, 330] },
        { title: "Separator", x: 44, y: 82, w: 20, dot: [735, 520] },
      ],
    },
    callouts: [
      {
        icon: "layers",
        title: "MEA & GDL Components",
        text: "Mesh components for membrane electrode assemblies and gas diffusion layers, reviewed against the stack design.",
      },
      {
        icon: "spark",
        title: "Electrode Substrates & Catalyst Support",
        text: "Coating-ready woven substrates designed to carry the catalyst layer.",
      },
      {
        icon: "waves",
        title: "Flow Control",
        text: "Porosity and wire profile tuned to manage gas and liquid movement.",
      },
      {
        icon: "component",
        title: "Metal Elastic Elements",
        text: "Stack-conformable separators and elastic mesh parts in application-suitable metals.",
      },
      {
        icon: "bolt",
        title: "Current Collection",
        text: "Conductive metal pathways for current collection and distribution.",
      },
      {
        icon: "wrench",
        title: "Custom Components",
        text: "Cut, corrugated, flattened, coated or plated to drawing.",
      },
    ],
  },
  process: {
    eyebrow: "How it works",
    title: "From water to",
    titleAccent: "clean hydrogen",
    intro:
      "Electrolysis splits water into hydrogen and oxygen using renewable electricity, enabling a carbon-free energy carrier.",
    steps: [
      { icon: "droplet", title: "Water Feed", text: "Feed stream enters the electrolyser system." },
      {
        icon: "bolt",
        title: "Electrolysis",
        text: "Renewable electricity splits water into H2 and O2.",
      },
      {
        icon: "spark",
        title: "Hydrogen Output",
        text: "High-purity hydrogen is produced for use or storage.",
        symbol: "H2",
      },
      {
        icon: "waves",
        title: "Oxygen By-product",
        text: "Oxygen is vented, captured or routed as needed.",
        symbol: "O2",
      },
      {
        icon: "leaf",
        title: "Clean Energy",
        text: "Green hydrogen supports low-carbon industrial systems.",
      },
    ],
  },
  features: {
    eyebrow: "Key features",
    title: "Engineered for",
    titleAccent: "Performance",
    body: "Precision woven and knitted metal mesh delivers the permeability, conductivity and mechanical conformity your electrolyser stack needs.",
    points: [
      "Wire diameter selected against application requirements",
      "Single, double and multi-end knitted mesh options",
      "Large single-piece diameters for seamless circular components",
      "Nickel 201/202, titanium, stainless steel and specialty alloys",
      "Applicable standards and qualification documents reviewed per project",
    ],
    image: {
      src: img.heatExchangerLine,
      alt: "Illustration: Precision electrolyser assemblies on a hydrogen plant production line",
    },
    badge: { title: "Stack-tunable porosity", text: "Conductivity and pore size set per cell" },
  },
  specs: {
    caption: "Electrolyser mesh specification range",
    columns: ["Parameter", "Range", "Why it matters"],
    rows: [
      {
        parameter: "Wire diameter",
        value: "0.05 mm – 0.30 mm",
        note: "Sets pore size, surface area and stiffness of the layer",
      },
      {
        parameter: "Knit type",
        value: "Single, double and multi-end",
        note: "Controls GDL density and conductive path count",
      },
      {
        parameter: "Single-piece diameter",
        value: "Large single-piece sizes",
        note: "Sized per product and application; avoids seams in large circular stack components",
      },
      {
        parameter: "Materials",
        value: "Nickel 201 / 202, titanium, stainless steel, Hastelloy, specialty alloys",
        note: "Selected for alkaline or PEM cell designs",
      },
      {
        parameter: "Corrugation",
        value: "4 – 10 mm",
        note: "Tunes elasticity and contact pressure in the stack",
      },
      {
        parameter: "Needle gauge",
        value: "1 / 2 / 3+",
        note: "With stitch length, sets pore size and cell fit",
      },
      {
        parameter: "Surface treatment",
        value: "Degreased, annealed, coated or plated",
        note: "Cleanliness, conductivity and corrosion resistance",
      },
      {
        parameter: "Forming",
        value: "Crimped, corrugated (herringbone, W, V), flattened, laser-cut",
        note: "Matches the component envelope without secondary work",
      },
      {
        parameter: "Standards referenced",
        value: "Confirmed against the project requirement",
        note: "Applicable qualification documents are supplied on request",
      },
    ],
  },
  sustainability: sustainabilityBand,
  applications: {
    eyebrow: "Applications",
    title: "Powering Multiple",
    titleAccent: "Industries",
    intro:
      "BVK components support clean hydrogen production, storage and balance-of-plant systems.",
    cards: [
      {
        image: { src: img.solarSunrise, alt: "Illustration: Solar farm at sunrise powering green hydrogen production" },
        icon: "leaf",
        title: "Green Hydrogen Production",
        text: "Electrolysis components for renewable fuel and storage.",
      },
      {
        image: { src: img.hydrogenFilterModule, alt: "Illustration: Hydrogen plant filter module assembly" },
        icon: "filter",
        title: "BoP Filter Elements",
        text: "Balance-of-plant filtration for hydrogen systems.",
      },
      {
        image: { src: img.gasCylinderHall, alt: "Illustration: Industrial gas cylinder storage hall" },
        icon: "box",
        title: "Hydrogen Storage & BoP",
        text: "Mesh elements for support, purification and drying skids.",
      },
      {
        image: { src: img.hydrogenFacility, alt: "Illustration: Hydrogen production facility" },
        icon: "container",
        title: "Purification & Drying",
        text: "Mesh internals for H₂ purification and drying skids.",
      },
    ],
  },
  why: {
    eyebrow: "Why choose BVK Hydrotech",
    title: "Trusted Partner for",
    titleAccent: "Electrolyser Components",
    intro:
      "BVK combines advanced material science, precision manufacturing and deep industry expertise to deliver components that meet demanding performance and reliability expectations.",
    cards: [
      {
        icon: "microscope",
        title: "R&D Led",
        text: "CFD, rapid prototyping, material recommendation and mesh design optimisation.",
      },
      {
        icon: "badge",
        title: "Certified Systems",
        text: "Documented manufacturing and quality controls, with current qualification documents available on request.",
      },
      {
        icon: "factory",
        title: "Integrated Production",
        text: "Weaving, knitting, treatments, inspection and documentation under one route.",
      },
      {
        icon: "recycle",
        title: "Sustainability Focus",
        text: renewableEnergyStatement,
      },
    ],
  },
  tiles: [
    {
      image: { src: img.membraneRoll, alt: "Illustration: Close-up of a precision metal mesh roll" },
      title: "Advanced Mesh Materials",
      href: "/precision-mesh-solutions",
    },
    {
      image: { src: img.knittedMacro, alt: "Illustration: Macro detail of interwoven steel mesh" },
      title: "Precision Component Manufacturing",
      href: "/engineering-manufacturing",
    },
    {
      image: { src: img.flowLab, alt: "Engineers reviewing a flow simulation of a mesh component at BVK" },
      title: "Quality & Performance Assurance",
      href: "/rd-cfd-prototyping",
    },
  ],
  cta: standardCta({
    title: "Ready to Accelerate\nYour Hydrogen Journey?",
    body: "Connect with BVK experts to discuss electrolyser mesh, stack-fit components, material selection and prototype-to-production supply.",
    brochure: docs.hydrogenLeaflet,
  }),
};

export const fuelCellSolutions: SolutionPageContent = {
  slug: "fuel-cell-solutions",
  breadcrumb: "Fuel Cell Solutions",
  hero: {
    eyebrow: "Electrochemical power",
    title: "Fuel Cell",
    titleAccent: "Solutions",
    subtitle:
      "Woven and knitted metal mesh for gas diffusion, current collection and electrode support in reviewed fuel-cell applications.",
    features: [
      { icon: "zap", title: "High Conductivity" },
      { icon: "bubble", title: "Gas Diffusion" },
      { icon: "layers", title: "Electrode Support" },
      { icon: "target", title: "Low Pressure Drop" },
    ],
    primary: { label: "Discuss Your Stack", href: "/contact" },
    secondary: { label: "Download Brochure", href: docs.greenEnergy, external: true },
    image: {
      src: img.fuelCellStackAlt,
      alt: "Exploded fuel cell stack showing bipolar plates, frames and woven mesh layers",
    },
  },
  benefits: [
    {
      icon: "zap",
      title: "Current Collection",
      text: "Conductive pathways for collection and distribution.",
    },
    {
      icon: "wind",
      title: "Improved Gas Diffusion",
      text: "Open structure supports reactant transport.",
    },
    {
      icon: "shield",
      title: "Deformation Resistant",
      text: "Holds geometry under stack compression.",
    },
    {
      icon: "combine",
      title: "Flexible Integration",
      text: "Porosity and form matched to the cell design.",
    },
  ],
  overview: {
    eyebrow: "Overview",
    title: "Mesh built into the",
    titleAccent: "fuel cell stack",
    body: "A fuel cell converts hydrogen and oxygen into electricity, with water and heat as the only outputs. Inside the stack, metal mesh sits between the base plate, frame, interconnector and top plate, where it has to move gas, carry current and hold its shape under compression at the same time. BVK selects the weave or knit, the alloy and the finishing route around those four demands together.",
    action: { label: "See Mesh Functions", href: "#components" },
    image: {
      src: img.heatExchangerLine,
      alt: "Illustration: Fuel cell stack components on an assembly line",
    },
    badge: { title: "Application review", text: "architecture and duty confirmed per project" },
  },
  components: {
    eyebrow: "The mesh advantage",
    title: "Where mesh earns its place in a",
    titleAccent: "fuel cell",
    intro:
      "Parameters are set to suit your cell: mass transport, electrical conductivity, pressure drop and mechanical strength are traded against each other deliberately, not by accident.",
    image: {
      src: img.explodedPlate,
      alt: "Exploded plate assembly showing stacked fuel cell layers and mesh interlayers",
    },
    callouts: [
      {
        title: "High Conductivity",
        text: "A continuous metallic network keeps electrical resistance low across the active area.",
      },
      {
        title: "Improved Gas Diffusion",
        text: "Open porosity distributes reactant gas evenly over the electrode face.",
      },
      {
        title: "Porosity",
        text: "Weave or knit parameters set open area without losing structural integrity.",
      },
      {
        title: "Current Collection & Distribution",
        text: "Mesh collects current from the electrode and spreads it to the interconnector.",
      },
      {
        title: "Resistance to Deformation",
        text: "The structure holds its thickness and contact pressure under stack clamping load.",
      },
      {
        title: "Flexibility",
        text: "Knitted forms conform to irregular and layered component designs.",
      },
    ],
  },
  features: {
    eyebrow: "Design inputs",
    title: "Parameters set to",
    titleAccent: "suit your cell",
    body: "Give us the operating envelope and the mesh follows from it. These are the four inputs that decide the specification, and they are the first things our application team will ask for.",
    points: [
      "Mass transport — required reactant flow across the electrode area",
      "Electrical conductivity — target resistance and current density",
      "Pressure drop — allowable loss across the diffusion layer",
      "Mechanical strength — clamping load and deformation limits",
      "Fuel-cell architecture and operating environment",
      "Envelope — active area, thickness budget and sealing geometry",
    ],
    image: {
      src: img.fuelCellMesh,
      alt: "Fuel cell mesh components laid out for assembly",
    },
    badge: { title: "Four competing demands", text: "balanced in one specification" },
  },
  specs: {
    caption: "Fuel cell mesh selection reference",
    columns: ["Parameter", "Option", "Typical driver"],
    rows: [
      {
        parameter: "Cell chemistry",
        value: "Confirmed during application review",
        note: "Determines alloy, operating temperature and corrosion exposure",
      },
      {
        parameter: "Mesh form",
        value: "Woven or knitted",
        note: "Woven for stable aperture; knitted for conformability and porosity",
      },
      {
        parameter: "Stainless grades",
        value: "304, 304L, 316, 316L, 314, 904L",
        note: "General corrosion resistance and formability",
      },
      {
        parameter: "Nickel grades",
        value: "Ni 99.6, Ni 99.2, LC-Ni 99.2",
        note: "Conductivity and alkaline compatibility",
      },
      {
        parameter: "High-temperature alloys",
        value: "Crofer 22 (1.4760), Hastelloy C-22, Alloy 625",
        note: "Solid oxide operating temperatures and aggressive media",
      },
      {
        parameter: "Stack positions served",
        value: "Base plate, cell, frame, interconnector, top plate interfaces",
        note: "Mesh is specified per interface, not once per stack",
      },
      {
        parameter: "Finishing",
        value: "Degreased, annealed, coated, plated, laser-cut",
        note: "Contact resistance, cleanliness and assembly fit",
      },
    ],
  },
  sustainability: sustainabilityBand,
  applications: {
    eyebrow: "Applications",
    title: "Fuel cells across",
    titleAccent: "mobility and power",
    intro:
      "Public scope is organised by component function; architecture compatibility is confirmed during application review.",
    cards: [
      {
        image: { src: img.fuelCellStack, alt: "Fuel cell stack assembly" },
        icon: "layers",
        title: "Gas Diffusion Components",
        text: "Mesh for electrode support, current collection and gas diffusion.",
      },
      {
        image: { src: img.fuelCellMesh, alt: "Fuel cell mesh components" },
        icon: "zap",
        title: "Current Collection Components",
        text: "Woven and knitted mesh for electrode components.",
      },
      {
        image: { src: img.explodedPlate, alt: "Illustration: Exploded plate assembly showing stacked layers" },
        icon: "wind",
        title: "Electrode Support Components",
        text: "Mesh support reviewed against the approved stack drawing and duty.",
      },
      {
        image: { src: img.hydrogenFilterModule, alt: "Illustration: Hydrogen plant filter module" },
        icon: "container",
        title: "Hydrogen Storage Protection",
        text: "GDL, electrode supports and vent guards.",
      },
    ],
  },
  why: {
    eyebrow: "Why BVK for fuel cells",
    title: "Component supply that",
    titleAccent: "survives qualification",
    intro:
      "Process reliability ensures product accuracy — the result of collaboration between BVK and its customers.",
    cards: [
      {
        icon: "clipboard",
        title: "PPA Discipline",
        text: "Production Part Approval procedure and standardised control plans before series release.",
      },
      {
        icon: "scan",
        title: "Production Records",
        text: "Batch-level records support light-box, video and project-specific inspection.",
      },
      {
        icon: "badge",
        title: "Documented Quality",
        text: "Current qualification documents supplied after entity and scope review.",
      },
      {
        icon: "flask",
        title: "Material Breadth",
        text: "Fourteen catalogued alloys from 304 stainless to Hastelloy C-22 and LC-Ni 99.2.",
      },
    ],
  },
  tiles: [
    {
      image: { src: img.wovenMeshSurface, alt: "Precision woven mesh surface" },
      title: "Woven Mesh Solutions",
      href: "/woven-mesh-solutions",
    },
    {
      image: { src: img.knittedMacro, alt: "Illustration: Knitted mesh macro detail" },
      title: "Knitted Mesh Solutions",
      href: "/knitted-mesh-solutions",
    },
    {
      image: { src: img.electrolyserSplash, alt: "Illustration: Electrolyser stack in water" },
      title: "Electrolyser Solutions",
      href: "/electrolyser-solutions",
    },
  ],
  cta: standardCta({
    title: "Specifying a fuel cell\nmesh component?",
    body: "Send the cell chemistry, active area, target pressure drop and clamping load. Our application team will come back with a mesh route and a validation plan.",
    brochure: docs.greenEnergy,
  }),
};

export const catalystCoatedElectrodes: SolutionPageContent = {
  slug: "catalyst-coated-electrodes",
  breadcrumb: "Catalytic Mesh",
  productGallery: {
    title: "Mesh component geometries",
    intro: "These BVK mesh samples show circular and tabbed profiles. The coating, material and final dimensions of an electrode are specified separately for each project.",
    photos: [
      {
        src: productPhotos.circularSamples,
        alt: "Circular BVK mesh samples with different diameters and weave textures",
        title: "Circular mesh blanks",
        caption: "Round profiles can be assessed against active area, sealing clearance and flatness requirements.",
        width: 1291,
        height: 1218,
      },
      {
        src: productPhotos.tabbedDisc,
        alt: "Circular BVK mesh sample with perimeter tabs",
        title: "Tabbed mesh profile",
        caption: "Perimeter tabs illustrate how the edge profile can be tailored to assembly and locating features.",
        width: 1254,
        height: 1254,
      },
    ],
  },
  hero: {
    eyebrow: "Electrode substrates and catalyst support",
    title: "Catalytic",
    titleAccent: "Mesh",
    subtitle:
      "Woven mesh substrates and application-specific catalyst-coated electrodes for electrolyser development. Match the mesh, coating and finished geometry to your cell design.",
    features: [
      { icon: "layers", title: "Woven Substrates" },
      { icon: "spark", title: "Catalytic Coatings" },
      { icon: "shield", title: "Application-Specific" },
      { icon: "wrench", title: "Custom Engineered" },
    ],
    primary: { label: "Short Enquiry", href: "/contact?solution=catalyst-coated-electrodes#enquiry" },
    image: {
      src: img.wovenMeshSurface,
      alt: "Close-up of a precision woven metal mesh electrode substrate",
    },
  },
  benefits: [
    { icon: "layers", title: "Controlled Structure", text: "Woven geometry engineered around the required duty." },
    { icon: "spark", title: "Catalyst Support", text: "Coating-ready metal mesh electrode substrates." },
    { icon: "shield", title: "Material Selection", text: "Metal and coating reviewed against the operating environment." },
    { icon: "wrench", title: "Custom Development", text: "Geometry and finishing developed around the customer design." },
  ],
  overview: {
    eyebrow: "Overview",
    title: "A woven substrate for",
    titleAccent: "catalytic performance",
    body: "The woven metal mesh provides the conductive structure. The catalytic layer is applied after weaving and selected for the intended reaction. BVK reviews the substrate, coating route and finished part together because changes in open area, thickness or contact geometry can affect how the electrode fits and operates in the cell.",
    action: { label: "Start a Technical RFQ", href: "/contact?solution=catalyst-coated-electrodes#enquiry" },
    image: { src: img.surfaceCoating, alt: "Surface coating line at the BVK manufacturing plant" },
    badge: { title: "Coated after weaving", text: "One integrated development route" },
  },
  components: {
    eyebrow: "Electrode design",
    title: "Choose the right mesh",
    titleAccent: "for the cell",
    intro: "Start with the electrode duty, then specify the substrate, coating interface and finished part.",
    image: { src: img.wovenMeshSurface, alt: "Precision woven wire mesh structure" },
    callouts: [
      { icon: "bolt", title: "Alkaline cathode", text: "For hydrogen evolution, define the electrolyte, operating duty and how gas leaves the electrode surface." },
      { icon: "flask", title: "Alkaline anode", text: "For oxygen evolution, review the substrate and coating together against the oxidising conditions on the anode side." },
      { icon: "layers", title: "Substrate selection", text: "Nickel is a starting point for many alkaline projects. Confirm the grade, weave, wire diameter and open area against the cell requirements." },
      { icon: "ruler", title: "Stack fit", text: "Use the drawing to define the active area, finished profile, edge condition and contact interfaces before sampling." },
    ],
  },
  process: {
    eyebrow: "Development route",
    title: "From drawing to qualified sample",
    intro: "Agree on the part geometry and acceptance criteria before moving to a coated sample.",
    steps: [
      { icon: "flask", title: "Define the duty", text: "Share the electrode side, cell architecture, electrolyte and operating conditions." },
      { icon: "layers", title: "Select the weave", text: "Review substrate grade, open area, thickness and the required part profile." },
      { icon: "spark", title: "Coat after weaving", text: "Agree on the coating route, required coverage and any areas that must remain bare." },
      { icon: "shield", title: "Review the sample", text: "Check fit against the drawing and assess coating and cell performance against agreed criteria." },
    ],
  },
  features: {
    eyebrow: "Technical RFQ checklist",
    title: "What to send our engineers",
    body: "An application drawing and a short description of the operating conditions give the engineering team enough context to review a substrate and coating route.",
    points: [
      "Cell architecture, anode or cathode duty, electrolyte and operating temperature.",
      "Drawing with the active area, tolerances, edge details and electrical contact locations.",
      "Target mesh opening, wire diameter or open area, if already defined.",
      "Coating requirements and the acceptance criteria for the first sample.",
      "Prototype quantity and expected production volumes.",
    ],
    image: { src: img.meshTestingLab, alt: "BVK quality engineer inspecting a roll of woven mesh" },
  },
  faqs: [
    {
      question: "What is the difference between bare woven mesh and a catalyst-coated electrode?",
      answer: "Bare woven mesh provides the conductive substrate and open structure. A catalyst-coated electrode adds an active layer selected for the intended reaction and operating environment.",
    },
    {
      question: "Is the catalytic coating applied before or after weaving?",
      answer: "The mesh is woven first. The catalytic coating is applied to the woven substrate as a separate step.",
    },
    {
      question: "Can the same specification be used for an anode and a cathode?",
      answer: "Specify each side separately. The anode and cathode carry out different reactions and face different conditions, so the material and coating must be reviewed for the intended side.",
    },
    {
      question: "How should a coated mesh sample be qualified?",
      answer: "Agree on fit and dimensional checks, coating coverage or adhesion where applicable, and the electrochemical test conditions and acceptance limits for the intended cell.",
    },
  ],
  tiles: [
    { title: "Electrolyser Solutions", href: "/electrolyser-solutions", image: { src: img.electrolyserSplash, alt: "" } },
    { title: "Woven Mesh Solutions", href: "/woven-mesh-solutions", image: { src: productPhotos.neoWeave, alt: "" } },
    { title: "Process & Treatments", href: "/process-treatments", image: { src: img.surfaceCoating, alt: "" } },
  ],
  cta: standardCta({
    title: "Develop a catalyst-coated\nelectrode for your application",
    body: "Send your drawing, duty conditions and sample requirements for an engineering review.",
    eyebrow: "Technical enquiry",
    primaryLabel: "Start a Technical RFQ",
    primaryHref: "/contact?solution=catalyst-coated-electrodes#enquiry",
  }),
};

export const precisionMeshSolutions: SolutionPageContent = {
  slug: "precision-mesh-solutions",
  breadcrumb: "Precision Mesh Solutions",
  hero: {
    eyebrow: "Mesh expertise from weaving to coating",
    title: "Precision Mesh",
    titleAccent: "Solutions",
    subtitle:
      "Woven and knitted metal mesh engineered around your application — not pulled from a catalogue. Fourteen catalogued alloys, controlled apertures and finishing in one plant.",
    features: [
      { icon: "layers", title: "Woven Mesh" },
      { icon: "spool", title: "Knitted Mesh" },
      { icon: "scissors", title: "Formed Parts" },
      { icon: "flask", title: "Alloy Range" },
    ],
    primary: { label: "Request a Recommendation", href: "/contact" },
    secondary: { label: "Download Brochure", href: docs.greenEnergy, external: true },
    image: {
      src: img.meshRollCutout,
      alt: "Roll of precision stainless steel mesh",
    },
  },
  benefits: [
    {
      icon: "ruler",
      title: "Controlled Apertures",
      text: "Repeatable opening size across the roll.",
    },
    {
      icon: "flask",
      title: "14 Catalogued Alloys",
      text: "Stainless, nickel, copper and aluminium families.",
    },
    {
      icon: "cog",
      title: "Integrated Finishing",
      text: "Treatment, forming and cutting in-house.",
    },
    {
      icon: "scan",
      title: "Batch Records",
      text: "Production records are maintained through the agreed manufacturing route.",
    },
  ],
  overview: {
    eyebrow: "Overview",
    title: "Two mesh families,",
    titleAccent: "one engineering decision",
    body: "Woven mesh and knitted mesh solve different problems. Woven mesh gives you a stable, repeatable opening — the right answer when retention and flow have to be predictable. Knitted mesh gives you porosity and the ability to deform into a shape — the right answer when the part has to fit a stack or absorb load. The first thing BVK does on any enquiry is work out which of the two your component actually needs.",
    action: { label: "Compare the Families", href: "#components" },
    image: {
      src: "/bvk-assets/precision-mesh/02_precision_mesh_weaving_factory_1600x950.webp",
      alt: "BVK weaving production floor with looms in operation",
    },
    badge: { title: "Since 1963", text: "integrated weaving plant in Jaipur" },
  },
  components: {
    eyebrow: "Capability",
    title: "What a precision mesh",
    titleAccent: "component involves",
    intro:
      "Six decisions stand between an enquiry and a part that works. BVK makes all six in-house, which is why they stay consistent from the first sample to the hundredth batch.",
    image: {
      src: "/bvk-assets/precision-mesh/01_precision_mesh_hero_transparent_1920x1080.webp",
      alt: "Roll of precision woven mesh",
    },
    callouts: [
      {
        title: "Material Selection",
        text: "Alloy chosen against corrosion, temperature, conductivity and cost.",
      },
      {
        title: "Treatment",
        text: "Annealing, degreasing, coating or plating to change how the mesh behaves.",
      },
      {
        title: "Inspection",
        text: "Light-box and video inspection against a documented control plan.",
      },
      {
        title: "Mesh Geometry",
        text: "Aperture, wire diameter, knit density and weave pattern set the performance.",
      },
      {
        title: "Forming",
        text: "Crimping, corrugation, flattening, slitting and laser cutting to final shape.",
      },
      {
        title: "Documentation",
        text: "Traceability records, control plans and PPA packs for qualification.",
      },
    ],
  },
  features: {
    eyebrow: "Selection guide",
    title: "Choosing between",
    titleAccent: "woven and knitted",
    body: "There is no universally better mesh. There is only the one that suits your duty. This is the shortlist our engineers work through before recommending either.",
    points: [
      "Need a defined, repeatable opening size — choose woven",
      "Need high porosity and low weight — choose knitted",
      "Part must hold a flat, stable geometry — choose woven",
      "Part must conform to an irregular or layered shape — choose knitted",
      "Filtration with a stated retention rating — choose woven",
      "Elastic element, demister or compressible layer — choose knitted",
    ],
    image: {
      src: "/bvk-assets/precision-mesh/04_woven_vs_knitted_selection_1600x1000.webp",
      alt: "Illustration: Industrial stainless steel mesh roll",
    },
    badge: { title: "Not sure?", text: "Send the duty — we will specify it" },
  },
  specs: {
    caption: "Catalogued material range",
    columns: ["Material no.", "Description", "AISI / UNS"],
    rows: [
      { parameter: "1.4301", value: "X5 Cr Ni 18 10 (V2A)", note: "304" },
      { parameter: "1.4306", value: "X5 Cr Ni 18 11", note: "304L" },
      { parameter: "1.4401", value: "X5 Cr Ni Mo 17 12 2 (V4A)", note: "316" },
      { parameter: "1.4404", value: "X5 Cr Ni Mo 17 12 2", note: "316L" },
      { parameter: "1.4841", value: "X10 Cr Ni Si 25 20", note: "314" },
      { parameter: "1.4539", value: "X1 Cr Ni Mo Cu 25 20 5", note: "904L" },
      { parameter: "1.4760", value: "X1 Cr Ti La 22 (Crofer)", note: "S 44535" },
      { parameter: "2.4602", value: "Ni Cr 21 Mo 14 W (Hastelloy C-22)", note: "N 06022" },
      { parameter: "2.4956", value: "Ni Cr 22 Mo 9 Nb", note: "N 06625" },
      { parameter: "2.4060", value: "Ni 99.6", note: "N 02200" },
      { parameter: "2.4066", value: "Ni 99.2", note: "N 02200" },
      { parameter: "2.4068", value: "LC-Ni 99.2", note: "N 02201" },
      { parameter: "2.0060", value: "Copper", note: "E-Cu 57" },
      { parameter: "3.3555", value: "Aluminium", note: "Al Mg 5" },
    ],
  },
  sustainability: sustainabilityBand,
  applications: {
    eyebrow: "Where it is used",
    title: "One mesh capability,",
    titleAccent: "many industries",
    intro:
      "The same weaving and knitting capability serves clean energy and long-established process industries, because the underlying engineering is the same.",
    cards: [
      {
        image: { src: "/bvk-assets/precision-mesh/06_energy_hydrogen_card_900x540.webp", alt: "Illustration: Hydrogen and energy applications" },
        icon: "zap",
        title: "Energy",
        text: "Electrolysis and fuel cell stack components.",
      },
      {
        image: { src: "/bvk-assets/precision-mesh/07_automotive_card_900x540.webp", alt: "Illustration: Automotive filtration components" },
        icon: "truck",
        title: "Automotive",
        text: "Drive technology, hydraulic filters, filters and EGR.",
      },
      {
        image: { src: "/bvk-assets/precision-mesh/08_chemical_processing_card_900x540.webp", alt: "Illustration: Chemical process plant" },
        icon: "flask",
        title: "Chemical",
        text: "Filtration, separation and distillation internals.",
      },
      {
        image: { src: "/bvk-assets/precision-mesh/09_pulp_paper_filtration_card_900x540.webp", alt: "Illustration: Pulp and paper production line" },
        icon: "layers",
        title: "Pulp & Paper",
        text: "Fibre moulding, paper forming and de-watering.",
      },
    ],
  },
  why: {
    eyebrow: "Why BVK Hydrotech",
    title: "Six decades of",
    titleAccent: "weaving discipline",
    intro:
      "BVK Group has worked in precision industrial filtration since 1963. Everything since has been built on that weaving base.",
    cards: [
      {
        icon: "building",
        title: "Integrated Plant",
        text: "Integrated equipment for technical weaving.",
      },
      {
        icon: "globe",
        title: "25+ Export Countries",
        text: "Supplying customers wherever their equipment is built.",
      },
      {
        icon: "microscope",
        title: "In-house R&D",
        text: "In-house R&D centre recognised by the Government of India.",
      },
      {
        icon: "ruler",
        title: "2M+ sqm Capacity",
        text: "Annual weaving capacity supporting repeatable production.",
      },
    ],
  },
  tiles: [
    {
      image: { src: "/bvk-assets/precision-mesh/03_precision_mesh_capability_surface_1920x1080.webp", alt: "Woven mesh surface detail" },
      title: "Woven Mesh Solutions",
      href: "/woven-mesh-solutions",
    },
    {
      image: { src: "/bvk-assets/precision-mesh/11_knitted_mesh_solutions_card_1200x800.webp", alt: "Illustration: Knitted mesh macro detail" },
      title: "Knitted Mesh Solutions",
      href: "/knitted-mesh-solutions",
    },
    {
      image: { src: "/bvk-assets/precision-mesh/12_process_and_treatments_card_1200x800.webp", alt: "Annealing furnace line" },
      title: "Process & Treatments",
      href: "/process-treatments",
    },
  ],
  cta: standardCta({
    title: "Not sure which mesh\nyour part needs?",
    body: "That is the normal starting point. Send the duty, the medium and the envelope, and our application team will tell you whether woven or knitted is the right route — and why.",
    brochure: docs.greenEnergy,
  }),
};

export const wovenMeshSolutions: SolutionPageContent = {
  slug: "woven-mesh-solutions",
  breadcrumb: "Woven Mesh Solutions",
  productGallery: {
    title: "Woven mesh range",
    intro: "Compare BVK’s plain, twilled and multi-weave constructions. Aperture and material are selected for the application.",
    photos: [
      {
        src: productPhotos.primeWeave,
        alt: "Prime plain weave sample showing a regular square opening pattern",
        title: "Prime",
        caption: "Plain weave",
        width: 2048,
        height: 1536,
      },
      {
        src: productPhotos.duraWeave,
        alt: "Dura twilled weave sample showing close rows of interlaced wire",
        title: "Dura",
        caption: "Twilled weave",
        width: 2048,
        height: 1536,
      },
      {
        src: productPhotos.neoWeave,
        alt: "NEO multi-weave sample showing a crossed wire pattern",
        title: "NEO",
        caption: "Multi weave",
        width: 800,
        height: 600,
      },
    ],
  },
  hero: {
    eyebrow: "Controlled apertures",
    title: "Woven Mesh",
    titleAccent: "Solutions",
    subtitle:
      "Woven wire mesh with a stable, repeatable opening — for filtration with a stated rating, electrode support and components that must hold their geometry.",
    features: [
      { icon: "ruler", title: "Stable Aperture" },
      { icon: "filter", title: "Rated Filtration" },
      { icon: "zap", title: "Conductive Support" },
      { icon: "flask", title: "Alloy Range" },
    ],
    primary: { label: "Specify Woven Mesh", href: "/contact" },
    secondary: { label: "Download Brochure", href: docs.greenEnergy, external: true },
    image: {
      src: "/bvk-assets/woven-mesh/woven-roll-range.webp",
      alt: "Rolls of woven metal mesh in different wire diameters and apertures",
    },
  },
  benefits: [
    {
      icon: "ruler",
      title: "Repeatable Opening",
      text: "Aperture holds across the roll and between batches.",
    },
    {
      icon: "gauge",
      title: "Predictable Flow",
      text: "Retention and pressure drop balanced by design.",
    },
    {
      icon: "layers3",
      title: "3D Surface Network",
      text: "Weave increases surface area for coating and contact.",
    },
    {
      icon: "cog",
      title: "Post-Weave Finishing",
      text: "Annealing, coating, cutting and forming in-house.",
    },
  ],
  overview: {
    eyebrow: "Overview",
    title: "When the opening size",
    titleAccent: "has to be right",
    body: "Woven mesh is the answer whenever performance depends on a defined aperture: a filter with a retention rating, a screen with a flow specification, an electrode substrate whose porosity is part of the cell design. BVK controls that aperture through weaving parameters — wire diameter, weave pattern and mesh count — and then holds it through documented control plans so the hundredth roll behaves like the first.",
    action: { label: "View Weave Range", href: "#product-photos" },
    image: {
      src: img.weavingMachine,
      alt: "Illustration: Precision mesh weaving machine in operation",
    },
    badge: { title: "Weave to coating", text: "one controlled process route" },
  },
  components: {
    eyebrow: "Function",
    title: "What woven mesh",
    titleAccent: "actually does",
    intro:
      "Aperture, flow and mechanical behaviour guide which weave construction is right for your application.",
    image: {
      src: "/bvk-assets/woven-mesh/woven-curved-sheet.webp",
      alt: "Curved sheet of woven metal mesh showing the interlaced wire structure",
    },
    callouts: [
      {
        title: "Porosity Control",
        text: "By adjusting weaving parameters we control porosity precisely, which sets gas flow through the electrode and therefore efficiency.",
      },
      {
        title: "Surface-Area Coating",
        text: "Proven coating technologies applied to the woven mesh enhance surface area, improving hydrogen production and stack efficiency.",
      },
      {
        title: "Retention & Flow",
        text: "Aperture and wire size are balanced against retention rate, flow value and allowable pressure drop.",
      },
      {
        title: "Conductivity",
        text: "The woven structure creates a three-dimensional network that significantly increases surface area, improving conductivity.",
      },
      {
        title: "Mechanical Stability",
        text: "A woven geometry resists deformation, keeping the opening consistent under load.",
      },
      {
        title: "Bubble Point",
        text: "Characterised where the application requires a verified largest-pore measurement.",
      },
    ],
  },
  features: {
    eyebrow: "Engineering support",
    title: "Specified with",
    titleAccent: "evidence, not guesswork",
    body: "Before a woven specification is released, BVK's engineering team can model and test it. This is where a mesh choice stops being a catalogue lookup.",
    points: [
      "CFD analysis of flow dynamics within the mesh structure",
      "Prototyping and simulation assessments before tooling",
      "Cost evaluation across alternative weave and alloy routes",
      "Material recommendations against chemistry and temperature",
      "Mesh design optimisation for the specific component",
      "Ability to work to close tolerances",
    ],
    image: {
      src: img.wireMeshLine,
      alt: "Illustration: Industrial wire mesh production line",
    },
    badge: { title: "In-house R&D", text: "application-led development" },
  },
  specs: {
    caption: "Woven mesh alloy selection",
    columns: ["Family", "Grades", "Selected for"],
    rows: [
      {
        parameter: "Austenitic stainless",
        value: "304, 304L, 316, 316L",
        note: "General corrosion resistance, formability, cost",
      },
      {
        parameter: "Heat-resistant stainless",
        value: "314 (1.4841)",
        note: "Elevated operating temperature",
      },
      {
        parameter: "Super austenitic",
        value: "904L (1.4539)",
        note: "Aggressive chloride and acid service",
      },
      {
        parameter: "Ferritic specialty",
        value: "Crofer 22 (1.4760)",
        note: "Solid oxide cell interconnect environments",
      },
      {
        parameter: "Nickel",
        value: "Ni 99.6, Ni 99.2, LC-Ni 99.2",
        note: "Conductivity and alkaline compatibility",
      },
      {
        parameter: "Nickel alloys",
        value: "Hastelloy C-22 (2.4602), Alloy 625 (2.4956)",
        note: "Severe corrosion and high temperature",
      },
      {
        parameter: "Copper",
        value: "E-Cu 57 (2.0060)",
        note: "Electrical conductivity, shielding, heat transfer",
      },
      {
        parameter: "Aluminium",
        value: "Al Mg 5 (3.3555)",
        note: "Low weight where strength allows",
      },
    ],
  },
  sustainability: sustainabilityBand,
  applications: {
    eyebrow: "Applications",
    title: "Woven mesh across",
    titleAccent: "process and energy",
    intro:
      "Woven mesh has served industrial process plants for six decades. The same capability now goes into hydrogen equipment.",
    cards: [
      {
        image: { src: img.industryPulpPaper, alt: "Illustration: Paper forming line" },
        icon: "layers",
        title: "Pulp & Paper",
        text: "Fibre moulding, paper forming, de-watering, security watermark.",
      },
      {
        image: { src: img.industryChemical, alt: "Illustration: Chemical distillation column" },
        icon: "flask",
        title: "Chemical",
        text: "Filtration, separation and distillation internals.",
      },
      {
        image: { src: img.industryEnergy, alt: "Illustration: Electrolysis equipment" },
        icon: "zap",
        title: "Energy",
        text: "Electrode substrates, catalyst support and current collection.",
      },
      {
        image: { src: img.industryMining, alt: "Illustration: Mineral separation plant" },
        icon: "container",
        title: "Mining",
        text: "Coal washing, mineral separation, FGD, fertilizers, gypsum.",
      },
    ],
  },
  why: {
    eyebrow: "Why BVK woven mesh",
    title: "Built to be",
    titleAccent: "re-ordered",
    intro:
      "A first sample is easy. The commercial problem is the fiftieth delivery matching it. BVK's process route is designed around that.",
    cards: [
      {
        icon: "clipboard",
        title: "Control Plans",
        text: "Standardised control plans and Production Part Approval before series supply.",
      },
      {
        icon: "scan",
        title: "Inspection Regime",
        text: "Light-box and video inspection with custom-made testing equipment.",
      },
      {
        icon: "route",
        title: "Integrated Route",
        text: "Weaving, treatment, forming and inspection without an external handoff.",
      },
      {
        icon: "fileCheck",
        title: "Documentation",
        text: "Documented production and inspection records support repeatable orders.",
      },
    ],
  },
  tiles: [
    {
      image: { src: img.knittedMacro, alt: "Illustration: Knitted mesh macro detail" },
      title: "Knitted Mesh Solutions",
      href: "/knitted-mesh-solutions",
    },
    {
      image: { src: "/bvk-assets/woven-mesh/woven-filter-discs.webp", alt: "Woven mesh filter discs with stainless steel rims" },
      title: "Industrial Filtration",
      href: "/filter-solutions",
    },
    {
      image: { src: img.annealing, alt: "Annealing furnace" },
      title: "Process & Treatments",
      href: "/process-treatments",
    },
  ],
  cta: standardCta({
    title: "Need a woven mesh\nto a drawing?",
    body: "Send the aperture, wire diameter, alloy and finished form. If you only have the duty, send that instead — we will work the specification back from it.",
    brochure: docs.greenEnergy,
  }),
};

export const knittedMeshSolutions: SolutionPageContent = {
  slug: "knitted-mesh-solutions",
  breadcrumb: "Knitted Mesh Solutions",
  productGallery: {
    title: "Knitted mesh samples",
    intro: "A closer look at knitted mesh constructions and the form and finish of a large circular sample.",
    photos: [
      {
        src: productPhotos.voltraLite,
        alt: "Circular low-density knitted mesh sample on a white background",
        title: "Low-Density Knit",
        caption: "Open, low-density knit for applications where flow is a priority.",
        width: 1254,
        height: 1254,
        compact: true,
        whiteBackdrop: true,
      },
      {
        src: productPhotos.voltraPlus,
        alt: "Close-up of interlocking wire loops in a medium-density knit",
        title: "Medium-Density Knit",
        caption: "Medium-density construction that balances porosity and support.",
        width: 200,
        height: 200,
        compact: true,
        whiteBackdrop: true,
      },
      {
        src: productPhotos.roundMesh,
        alt: "Overhead view of a round wire mesh sample with a herringbone pattern",
        title: "Circular mesh sample",
        caption: "Full view of the circular profile and directional surface pattern.",
        width: 1600,
        height: 1200,
      },
      {
        src: productPhotos.roundMeshEdge,
        alt: "Side view of the finished perimeter and surface texture of the circular mesh sample",
        title: "Surface and edge detail",
        caption: "A closer view of the surface texture and finished perimeter.",
        width: 1600,
        height: 1200,
      },
    ],
  },
  hero: {
    eyebrow: "Flexible. High-performance. Application-driven.",
    title: "Knitted Mesh",
    titleAccent: "Solutions",
    subtitle:
      "Single, double and multi-end knitted wire mesh in nickel, titanium, stainless steel and specialty alloys — engineered for electrolyser stacks, GDLs and elastic elements.",
    features: [
      { icon: "wind", title: "High Porosity" },
      { icon: "zap", title: "Excellent Conductivity" },
      { icon: "combine", title: "Conformable" },
      { icon: "shield", title: "Corrosion Resistant" },
    ],
    primary: { label: "Discuss Knitted Mesh", href: "/contact" },
    secondary: { label: "Download Leaflet", href: docs.hydrogenLeaflet, external: true },
    image: {
      src: "/bvk-assets/knitted-mesh/01_Knitted_Mesh_Filter_Cartridge_Transparent.webp",
      alt: "Illustration: pleated knitted mesh filter cartridge with end caps",
    },
  },
  benefits: [
    {
      icon: "wind",
      title: "High Porosity",
      text: "Maximises reactant flow and water management.",
    },
    {
      icon: "zap",
      title: "Excellent Conductivity",
      text: "Enhances electrical pathways for improved efficiency.",
    },
    {
      icon: "combine",
      title: "Mechanical Conformability",
      text: "Fits irregular and layered component designs.",
    },
    {
      icon: "spool",
      title: "Large Single Pieces",
      text: "Seamless components for large-scale assemblies.",
    },
  ],
  overview: {
    eyebrow: "Overview",
    title: "Knitted for the",
    titleAccent: "hydrogen value chain",
    body: "BVK Hydrotech knits single, double and multi-end mesh on single-needle and double-needle machines built for green hydrogen work. The knitted loop structure gives you something a woven sheet cannot: porosity that stays open under compression, and a material that will deform into the shape of the component instead of fighting it. That is why it ends up in gas diffusion layers, separators and nickel elastic elements.",
    action: { label: "View Product Photos", href: "#product-photos" },
    image: {
      src: productPhotos.knittedDetail,
      alt: "Macro view of interlocking knitted metal wire loops",
    },
    badge: { title: "Single-piece", text: "large-diameter capability" },
  },
  components: {
    eyebrow: "Three knit types",
    title: "Engineered for the",
    titleAccent: "hydrogen stack",
    intro:
      "Density is the primary lever. Each of the three knit types sits at a different point on it, and each maps to a different position in the stack.",
    image: {
      src: "/bvk-assets/knitted-mesh/01_Knitted_Mesh_Filter_Cartridge_Transparent.webp",
      alt: "Illustration: pleated knitted mesh filter cartridge with end caps",
    },
    callouts: [
      {
        title: "Low-Density Knit",
        text: "Single wire. Open gas diffusion layers and elastic elements where flow matters most.",
      },
      {
        title: "High-Density Knit",
        text: "Dense GDL and electrode support where contact area and conductivity dominate.",
      },
      {
        title: "Gas & Liquid Permeability",
        text: "Supports optimal mass transport in electrochemical stacks.",
      },
      {
        title: "Medium-Density Knit",
        text: "Double wire. Separator duty, balancing porosity, strength and conductivity.",
      },
      {
        title: "Enhanced Surface Area",
        text: "Ridges increase surface roughness, influencing adhesion, friction and interaction with coatings and fluids.",
      },
      {
        title: "Design Flexibility",
        text: "Easily tailored to stack-specific or device-specific requirements.",
      },
    ],
  },
  features: {
    eyebrow: "Capability",
    title: "What we can",
    titleAccent: "knit and form",
    body: "The knit is only half of it. Finishing and forming decide whether the part drops into your assembly or needs secondary work.",
    points: [
      "Knit type — single, double and multi-end",
      "Wire diameter adapted to strength, porosity and conductivity needs",
      "Materials — Nickel 201/202, copper, stainless steel, titanium, Hastelloy, specialty alloys",
      "Mesh density — adjustable for porosity, permeability and mechanical resilience",
      "Forms — continuous rolls, custom die-cut geometries, laser-cut precision parts",
      "Finishing — crimped, corrugated (herringbone, W, V with variable angles) or flattened",
      "Treatments — degreased, annealed, coated or plated",
    ],
    image: {
      src: "/bvk-assets/knitted-mesh/02_Knitted_Wire_Mesh_Industrial_Closeup.webp",
      alt: "Illustration: knitted wire mesh showing the interlocking loop structure",
    },
    badge: { title: "Formed to requirement", text: "set against required elasticity" },
  },
  specs: {
    caption: "Knitted mesh parameters",
    columns: ["Parameter", "Range", "Sets"],
    rows: [
      {
        parameter: "Knit type",
        value: "Single, double, multi-end",
        note: "GDL density and conductive path count",
      },
      {
        parameter: "Wire diameter",
        value: "0.05 mm – 0.30 mm",
        note: "Pore size, surface area, stiffness",
      },
      {
        parameter: "Wires per needle",
        value: "Single / double / multi",
        note: "Density and conductivity",
      },
      {
        parameter: "Needle gauge",
        value: "1 / 2 / 3+",
        note: "With stitch length, pore size and cell fit",
      },
      {
        parameter: "Single-piece diameter",
        value: "Large single-piece sizes",
        note: "Seamless large-diameter assemblies, sized per application",
      },
      {
        parameter: "Corrugation",
        value: "4 – 10 mm",
        note: "Elasticity and contact pressure",
      },
      {
        parameter: "Materials",
        value: "Ni 201/202, titanium, stainless steel, copper, Hastelloy",
        note: "Corrosion behaviour and conductivity",
      },
      {
        parameter: "Standards",
        value: "Confirmed against the project requirement",
        note: "Applicable qualification documents are supplied on request",
      },
    ],
  },
  sustainability: sustainabilityBand,
  applications: {
    eyebrow: "Applications",
    title: "Where knitted mesh",
    titleAccent: "goes to work",
    intro:
      "Alkaline electrolysers, fuel cells and hydrogen balance-of-plant equipment are the core. Beyond them, anywhere a compressible, permeable metal layer is needed.",
    cards: [
      {
        image: { src: img.electrolyserMotion, alt: "Illustration: Alkaline electrolyser stack" },
        icon: "bolt",
        title: "Alkaline Electrolysers",
        text: "Nickel elastic elements, separators and stack core layers.",
      },
      {
        image: { src: img.fuelCellStack, alt: "Fuel cell stack assembly" },
        icon: "layers",
        title: "Fuel Cells & H₂ Storage",
        text: "GDL, electrode supports and vent guards.",
      },
      {
        image: { src: img.hydrogenFilterModule, alt: "Illustration: Hydrogen plant filter module" },
        icon: "filter",
        title: "BoP Filter Elements",
        text: "Balance-of-plant filtration and support structures.",
      },
      {
        image: { src: img.gasCylinderHall, alt: "Illustration: Hydrogen purification and storage" },
        icon: "container",
        title: "Purification & Drying",
        text: "Mesh internals for H₂ purification and drying skids.",
      },
    ],
  },
  why: {
    eyebrow: "The BVK competitive edge",
    title: "More than mesh —",
    titleAccent: "confidence",
    intro:
      "With the ability to produce custom sizes in a single piece, BVK enables seamless integration into advanced systems. Integrated R&D and prototyping, supported by CFD modelling, ensures optimal structure and performance from concept to scale-up.",
    cards: [
      {
        icon: "spool",
        title: "Seamless Integration",
        text: "Single-piece capability removes joints from large circular components.",
      },
      {
        icon: "microscope",
        title: "CFD-Backed Development",
        text: "Flow modelling and prototyping before scale-up.",
      },
      {
        icon: "globe",
        title: "Certified Sourcing",
        text: "Global certified material sourcing with a documented supply chain.",
      },
      {
        icon: "recycle",
        title: "ESG-Compliant Manufacturing",
        text: "Powered by renewables, with Industry 4.0 process control.",
      },
    ],
  },
  tiles: [
    {
      image: { src: img.electrolyserSplash, alt: "Illustration: Electrolyser stack" },
      title: "Electrolyser Solutions",
      href: "/electrolyser-solutions",
    },
    {
      image: { src: img.fuelCellMesh, alt: "Fuel cell mesh components" },
      title: "Fuel Cell Solutions",
      href: "/fuel-cell-solutions",
    },
    {
      image: { src: img.wovenMeshSurface, alt: "Woven mesh surface" },
      title: "Woven Mesh Solutions",
      href: "/woven-mesh-solutions",
    },
  ],
  cta: standardCta({
    title: "Engineering mesh\nfor the future",
    body: "Tell us the cell chemistry, the envelope and the density you are targeting. BVK combines design, material science and process know-how to turn that into a knitted component.",
    brochure: docs.knittedMesh,
  }),
};
