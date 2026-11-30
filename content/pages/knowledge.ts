import type { SolutionPageContent } from "@/lib/content/types";
import { docs, img } from "../assets";
import { standardCta } from "../shared";

export const resources: SolutionPageContent = {
  slug: "resources",
  breadcrumb: "Resources",
  faqs: [
    {
      question: "Which brochures can I download?",
      answer:
        "Four: the Green Energy Brochure covering precision woven mesh for electrolysers and fuel cells, the Filter Elements brochure covering woven mesh layers for high-efficiency filter elements, the Knitted Mesh Brochure covering functional advantages and parameters, and the Green Hydrogen Knitted Mesh leaflet covering knit types and stack applications. All open as PDFs.",
    },
    {
      question: "Which certifications does BVK refer to?",
      answer:
        "Current certificates and declarations are supplied through the qualification process after their entity, validity and scope have been checked for the requested product or programme.",
    },
    {
      question: "Is there a datasheet for a specific mesh specification?",
      answer:
        "The brochures describe general material and process capability. For a specific component, share the application and requirements through the technical enquiry form for review.",
    },
  ],
  hero: {
    eyebrow: "Downloads",
    title: "Resources &",
    titleAccent: "Downloads",
    subtitle:
      "Approved brochures and technical literature for vendor qualification, internal circulation and early engineering review.",
    features: [
      { icon: "file", title: "Brochures" },
      { icon: "flask", title: "Technical Data" },
      { icon: "badge", title: "Certifications" },
      { icon: "headset", title: "Engineer Access" },
    ],
    primary: { label: "Request Specific Data", href: "/contact" },
    secondary: { label: "Green Energy Brochure", href: docs.greenEnergy, external: true },
    image: {
      src: img.membraneRoll,
      alt: "Illustration: Precision mesh roll featured in BVK technical literature",
    },
  },
  benefits: [
    { icon: "file", title: "Four Brochures", text: "Green energy, filter elements, knitted mesh and hydrogen." },
    { icon: "badge", title: "Qualification Documents", text: "Current documents supplied after scope review." },
    { icon: "flask", title: "Material Data", text: "Fourteen alloys with AISI/UNS designations." },
    { icon: "headset", title: "Direct Contact", text: "For anything specific to your component." },
  ],
  overview: {
    eyebrow: "What is available",
    title: "Literature for the",
    titleAccent: "qualification stage",
    body: "These documents are written for engineers and buyers who need to assess BVK before an RFQ: what we make, in which materials, to which standards, and how the process is controlled. They are not a substitute for a technical conversation — anything specific to your component is best taken up with the team directly.",
    action: { label: "Ask an Engineer", href: "/contact" },
    image: {
      src: img.gembaBoard,
      alt: "Gemba quality management board at the BVK plant",
    },
    badge: { title: "Need something else?", text: "Contact the team" },
  },
  downloads: {
    eyebrow: "Downloads",
    title: "Available",
    titleAccent: "documents",
    intro: "Four documents covering the product range. Each opens as a PDF in a new tab.",
    items: [
      {
        title: "Green Energy Brochure",
        text: "Precision woven mesh solutions for electrolysers and fuel cells: company credentials, the material table, process capability, sustainability and industries served.",
        href: docs.greenEnergy,
        format: "PDF · Brochure",
      },
      {
        title: "Green Hydrogen Knitted Mesh Solutions",
        text: "Knit types (Voltra Lite, Voltra +, Voltra Max), machine and wire parameters, stack applications and the standards referenced.",
        href: docs.hydrogenLeaflet,
        format: "PDF · Leaflet",
      },
      {
        title: "Filter Elements Brochure",
        text: "Woven mesh for high-efficiency filter elements: protective, support and sleeve layers, flow-fatigue and pressure stability, materials and the filter types it suits.",
        href: docs.filterElements,
        format: "PDF · Brochure",
      },
      {
        title: "Knitted Mesh Brochure",
        text: "Functional advantages, key parameters, finishing and forming options, and the BVK competitive edge for knitted mesh.",
        href: docs.knittedMesh,
        format: "PDF · Brochure",
      },
    ],
  },
  features: {
    eyebrow: "Inside the documents",
    title: "What the brochures",
    titleAccent: "cover",
    body: "Together the four documents cover the company, the product range and the process behind it.",
    points: [
      "Fourteen-alloy material table with material number, description and AISI/UNS designation",
      "Company credentials, certifications and industries served",
      "Process capability: treatments, coatings and quality control",
      "Filter element mesh: protective, support and sleeve layers, and the filter types they suit",
      "Knit types and their stack applications",
      "Knitted mesh parameters: wire diameter, knit type, forming and finishing",
      "Sustainability and ESG commitments",
    ],
    image: {
      src: img.materialRacks,
      alt: "Stainless steel material storage racks at the BVK plant",
    },
    badge: { title: "Four documents", text: "PDF, opens in a new tab" },
  },
  why: {
    eyebrow: "Using these documents",
    title: "Written for",
    titleAccent: "technical readers",
    intro:
      "The brochures assume you already know what mesh is. They are structured around the decisions an engineer actually has to make.",
    cards: [
      {
        icon: "flask",
        title: "Material Tables",
        text: "Fourteen alloys with material number, description and AISI/UNS equivalent.",
      },
      {
        icon: "ruler",
        title: "Parameter Ranges",
        text: "Wire diameter, knit type, corrugation and forming options.",
      },
      {
        icon: "cog",
        title: "Process Capability",
        text: "Treatment, coating, forming and quality control routes described.",
      },
      {
        icon: "shapes",
        title: "Application Mapping",
        text: "Which mesh function serves which position in a stack or filter.",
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
      image: { src: img.knittedMacro, alt: "Illustration: Knitted mesh detail" },
      title: "Knitted Mesh Solutions",
      href: "/knitted-mesh-solutions",
    },
    {
      image: { src: img.flowLab, alt: "Engineers reviewing a flow simulation of a mesh component at BVK" },
      title: "R&D, CFD & Prototyping",
      href: "/rd-cfd-prototyping",
    },
  ],
  cta: standardCta({
    title: "Need a document\nthat is not here?",
    body: "Tell us what your qualification process requires for review by the team.",
    brochure: docs.knittedMesh,
    eyebrow: "Resources",
  }),
};

export const insights: SolutionPageContent = {
  slug: "insights",
  breadcrumb: "Insights",
  faqs: [
    {
      question: "What is the difference between woven and knitted wire mesh?",
      answer:
        "Woven mesh is made by interlacing wires at right angles, giving a defined and repeatable aperture — the right choice when retention and flow have to be predictable. Knitted mesh is made from interlocking loops, giving high porosity and the ability to compress and conform to an irregular shape. Choosing wrongly cannot be corrected further down the process.",
    },
    {
      question: "How do I choose between retention and pressure drop?",
      answer:
        "You trade them, you do not choose them independently. Tightening the aperture to retain smaller particles raises pressure drop across the element. State the budget for both and the geometry follows; state only one and the specification is underdetermined.",
    },
    {
      question: "Which alloy should I specify?",
      answer:
        "The medium decides, not the budget. Stainless 304 is the default where chemistry is mild, 316 where chlorides are present, 904L for aggressive acids, nickel grades for alkaline service and conductivity, and Hastelloy C-22 or Alloy 625 where stainless will not survive. Starting from price usually costs more over the life of the part.",
    },
    {
      question: "How does wire diameter affect mesh performance?",
      answer:
        "Wire diameter affects pore size, surface area, stiffness and conductivity simultaneously. It is not a free variable: changing it to adjust one property can move the others.",
    },
    {
      question: "Does treatment really change how mesh performs?",
      answer:
        "Substantially. Micro-structure annealing alters formability, coating changes surface area and contact resistance, and corrugation sets the spring rate. The same woven roll can produce two components that behave very differently.",
    },
    {
      question: "What should be validated before moving from prototype to production?",
      answer:
        "A good prototype proves the geometry works; it does not prove the process is capable of repeating it. Process capability is established through a documented control plan and the Production Part Approval procedure before series release.",
    },
  ],
  hero: {
    eyebrow: "Knowledge Center",
    title: "Engineering",
    titleAccent: "Insights",
    subtitle:
      "How mesh decisions are actually made: choosing an alloy, setting geometry, and knowing what to validate before a prototype becomes a production part.",
    features: [
      { icon: "flask", title: "Material Choice" },
      { icon: "ruler", title: "Geometry" },
      { icon: "cog", title: "Process Effects" },
      { icon: "trending", title: "Scale-Up" },
    ],
    primary: { label: "Ask an Engineer", href: "/contact" },
    secondary: { label: "Download Brochure", href: docs.greenEnergy, external: true },
    image: {
      src: img.knittedMacro,
      alt: "Illustration: Macro detail of knitted metal mesh structure",
    },
  },
  benefits: [
    { icon: "flask", title: "Alloy Selection", text: "Matching metal to chemistry and duty." },
    { icon: "ruler", title: "Geometry Effects", text: "How aperture and density drive behaviour." },
    { icon: "flame", title: "Treatment Impact", text: "Why the same mesh behaves differently." },
    { icon: "listChecks", title: "Validation", text: "What to test before you commit." },
  ],
  overview: {
    eyebrow: "Why this page exists",
    title: "Most mesh problems are",
    titleAccent: "specification problems",
    body: "A mesh specified against an incomplete picture of the duty can fail in service however well it is made. A micron rating without a pressure drop budget. An alloy chosen for cost without checking the medium. A knit density set by what was available rather than by the stack. This page collects the reasoning we go through with customers, so that the conversation can start further along.",
    action: { label: "Read the Notes", href: "#components" },
    image: {
      src: img.meshTestingLab,
      alt: "Quality engineer inspecting a woven mesh roll at BVK",
    },
    badge: { title: "Six checkpoints", text: "before specifying mesh" },
  },
  components: {
    eyebrow: "Engineering notes",
    title: "Six things worth",
    titleAccent: "knowing first",
    intro:
      "Six points worth settling before a mesh is specified.",
    image: {
      src: img.wovenMeshSurface,
      alt: "Precision woven mesh structure",
    },
    callouts: [
      {
        title: "Woven or knitted is the first question",
        text: "Woven gives a defined, repeatable aperture. Knitted gives porosity and the ability to compress and conform. Choosing wrongly here cannot be fixed by adjusting anything downstream.",
      },
      {
        title: "Retention and pressure drop are traded, not chosen",
        text: "Tightening the aperture to improve retention raises pressure drop. State the budget for both and the geometry follows; state only one and the specification is underdetermined.",
      },
      {
        title: "Treatment changes the part as much as the weave",
        text: "Annealing, coating and forming alter hardness, formability, contact resistance and surface area. The same woven roll can produce two very different components.",
      },
      {
        title: "Alloy is set by the medium, not by the budget",
        text: "304 is the default, 316 for chlorides, 904L for aggressive acids, nickel for alkaline and conductivity, Hastelloy where stainless will not survive. Starting from price usually costs more.",
      },
      {
        title: "Wire diameter drives more than pore size",
        text: "Wire diameter sets surface area, stiffness and conductivity at the same time. It is rarely a free variable.",
      },
      {
        title: "Validate the batch, not the sample",
        text: "A good prototype proves the geometry works. It does not prove the process is capable. That is what control plans and Production Part Approval are for.",
      },
    ],
  },
  features: {
    eyebrow: "Before you RFQ",
    title: "What to have",
    titleAccent: "ready",
    body: "These inputs give the technical team enough context to begin an application review.",
    points: [
      "Application and which position in the assembly the mesh occupies",
      "Medium, chemistry and concentration",
      "Operating and excursion temperature",
      "Flow rate and allowable pressure drop",
      "Retention requirement, and whether absolute or nominal",
      "Mechanical loading — clamping force, vibration, cleaning cycles",
      "Finished geometry, thickness budget and tolerances",
      "Expected annual volume and prototype timeline",
      "Certification and country-of-destination requirements",
    ],
    image: {
      src: img.flowLab,
      alt: "Engineers reviewing a flow simulation of a mesh component at BVK",
    },
    badge: { title: "Nine inputs", text: "turn an enquiry into a specification" },
  },
  why: {
    eyebrow: "Our position",
    title: "We would rather",
    titleAccent: "say no",
    intro:
      "Mesh is not the right answer to every separation or conduction problem. Where it is not, saying so early costs us an order and saves you a programme.",
    cards: [
      {
        icon: "microscope",
        title: "Model Before Making",
        text: "CFD and simulation can rule an approach out before tooling exists.",
      },
      {
        icon: "handshake",
        title: "Close Cooperation",
        text: "Filtration is rarely plug-and-play; it needs supplier and customer working together.",
      },
      {
        icon: "box",
        title: "Prototype Honestly",
        text: "Samples tested against norms both sides agreed, not a best-case demonstration.",
      },
      {
        icon: "fileCheck",
        title: "Document the Limits",
        text: "Where a specification has a boundary, it belongs in the control plan.",
      },
    ],
  },
  tiles: [
    {
      image: { src: img.wovenMeshSurface, alt: "Woven mesh" },
      title: "Woven Mesh Solutions",
      href: "/woven-mesh-solutions",
    },
    {
      image: { src: img.knittedMacro, alt: "Illustration: Knitted mesh" },
      title: "Knitted Mesh Solutions",
      href: "/knitted-mesh-solutions",
    },
    {
      image: { src: img.annealing, alt: "Annealing line" },
      title: "Process & Treatments",
      href: "/process-treatments",
    },
  ],
  cta: standardCta({
    title: "Have a question this\npage did not answer?",
    body: "Our application engineers answer technical questions directly, whether or not there is an order behind them.",
    eyebrow: "Knowledge Center",
    primaryLabel: "Ask an Engineer",
  }),
};

export const faqs: SolutionPageContent = {
  slug: "faqs",
  breadcrumb: "FAQs",
  faqs: [
    {
      question: "Which industries and applications can benefit from NEOWeave technology?",
      answer: "NEOWeave is designed for hydrogen production and fuel-cell manufacturing. BVK also develops woven-mesh solutions for filtration, automotive, paper-production, distillation and architectural applications.",
    },
    {
      question: "Has BVK supplied electrodes to electrolyser OEMs?",
      answer: "Yes. BVK has supplied electrodes to electrolyser OEMs and organisations conducting R&D with advanced electrode designs. Customer identities are confidential under non-disclosure agreements.",
    },
    {
      question: "Which electrolyser technologies does BVK currently support?",
      answer: "BVK currently focuses on alkaline and anion-exchange-membrane (AEM) electrolyser applications. Share the stack design and operating duty so the engineering team can confirm fit for a specific project.",
    },
    {
      question: "What are the key features of NEOWeave electrode designs?",
      answer: "Advanced weaving patterns and structural designs are developed to support gas flow, mechanical strength and current distribution. The pattern can be customised around the electrolyser technology and application.",
    },
    {
      question: "What electrode sizes can BVK manufacture?",
      answer: "Electrode dimensions are reviewed against system capacity, geometry and manufacturing requirements. Submit the required diameter or drawing through the technical RFQ for a project-specific capability review.",
    },
    {
      question: "Which materials are used in NEOWeave products?",
      answer: "NEOWeave products use high-grade metal wires selected for conductivity, durability and corrosion resistance. Material selection is confirmed against the chemistry, operating conditions and required function.",
    },
    {
      question: "Is catalyst coating applied before or after weaving?",
      answer: "The catalyst-coating process is applied after the weaving stage.",
    },
    {
      question: "What operating temperatures and pressures can BVK electrodes support?",
      answer: "Operating limits depend on electrode material, coating, system design, electrolyte concentration and duty. Once the system design is shared, BVK can review the application and, where appropriate, perform project-specific CFD assessment.",
    },
    {
      question: "What performance data is available for woven-mesh electrodes?",
      answer: "Performance data depends on the selected material, catalyst and test conditions. Relevant validated data can be reviewed with the technical team against a defined application rather than treated as a universal public specification.",
    },
    {
      question: "What are the benefits of mesh electrodes over coated plates?",
      answer: "For suitable applications, mesh electrodes can support gas release, electrolyte flow, resistance to mechanical stress and lower clogging potential. The actual benefit depends on the complete cell design.",
    },
    {
      question: "How are mechanical strength and stiffness controlled?",
      answer: "BVK combines design optimisation, material selection and quality-control testing to set the required mechanical behaviour for the application.",
    },
    {
      question: "Can electrode porosity be customised?",
      answer: "Yes. Porosity can be engineered around gas flow, electrolyte circulation, mechanical performance and the customer's system requirements.",
    },
    {
      question: "What is the expected lifespan of a BVK electrode?",
      answer: "Service life depends on system design and operating conditions. Electrodes are manufactured to the customer's approved design specification; system-level performance and lifetime must be validated by the system integrator.",
    },
    {
      question: "How can catalyst coatings improve electrode performance?",
      answer: "Application-specific catalytic coatings can improve catalytic activity, durability and resistance to degradation. Results depend on the selected catalyst and operating conditions.",
    },
    {
      question: "Can BVK customise electrodes for a specific electrolyser design?",
      answer: "Yes. Subject to project review and minimum-order requirements, size, porosity, material and catalyst coating can be adapted to the customer's configuration.",
    },
    {
      question: "How are BVK electrodes tested and validated?",
      answer: "Products undergo quality checks through the manufacturing route. Project-specific validation and documentation requirements are agreed with the customer, and current qualification documents are supplied on request.",
    },
    {
      question: "What safety considerations are built into BVK electrodes?",
      answer: "Materials, geometry and coatings are selected around chemical-corrosion and thermal-stress requirements. Final safe operating limits remain specific to the customer's complete system.",
    },
    {
      question: "How are quotations prepared?",
      answer: "BVK prepares a project-specific quotation after reviewing the requirement, scale, material, geometry and level of customisation.",
    },
    {
      question: "What is the manufacturing and delivery lead time?",
      answer: "Lead time depends on order size, complexity, material availability, validation and the agreed quality requirements. The confirmed schedule is provided with the project quotation.",
    },
    {
      question: "Does BVK hold intellectual property for its weaving and coating processes?",
      answer: "BVK continues to develop proprietary weaving patterns and coating processes through its in-house R&D work. Project-specific intellectual-property details can be discussed under the appropriate confidentiality terms.",
    },
    {
      question: "What innovations is BVK currently developing for electrolyser technology?",
      answer: "BVK is developing advanced coating materials, weave patterns intended to support gas release, and additional material routes. Any performance benefit is validated against the specific application and operating conditions before it is claimed for a customer programme.",
    },
    {
      question: "How does BVK support scale-up?",
      answer: "BVK combines installed manufacturing capacity with technical and quality processes designed to move a validated configuration toward repeatable volume production.",
    },
    {
      question: "What environmental benefits can mesh electrodes provide?",
      answer: "Where validated in the complete system, engineered mesh electrodes can support energy efficiency and resource efficiency in hydrogen-production equipment.",
    },
    {
      question: "What does BVK Hydrotech make?",
      answer: "BVK Hydrotech India Pvt. Ltd., a BVK Group company, makes precision woven and knitted metal mesh and finished mesh components for electrolysers, fuel cells and industrial filtration.",
    },
    {
      question: "What are the common types of woven mesh?",
      answer: "Common woven wire mesh constructions include plain, twill and Dutch weaves. BVK reviews the required opening, flow and mechanical duty before recommending a construction.",
    },
    {
      question: "What processes and treatments does BVK offer?",
      answer: "Treatments include ultrasonic cleaning, micro-structure annealing, edge treatments and specialised coatings. Manufacturing processes include annealing, brazing and seaming, calendering, coating, laser cutting and marking, mesh cleaning, optical inspection, welding, and cutting and slitting.",
    },
  ],
  hero: {
    eyebrow: "Before you enquire",
    title: "Frequently Asked",
    titleAccent: "Questions",
    subtitle:
      "Materials, mesh types, capabilities, certifications and what we need from you to quote accurately.",
    features: [
      { icon: "flask", title: "Materials" },
      { icon: "ruler", title: "Capabilities" },
      { icon: "badge", title: "Certifications" },
      { icon: "headset", title: "Enquiry Process" },
    ],
    primary: { label: "Ask Something Else", href: "/contact" },
    secondary: { label: "Download Brochure", href: docs.greenEnergy, external: true },
    image: {
      src: img.meshRoll,
      alt: "BVK precision mesh roll",
    },
  },
  benefits: [
    { icon: "ruler", title: "Made to Requirement", text: "Geometry reviewed against the application." },
    { icon: "spool", title: "Woven & Knitted", text: "Construction selected for the required function." },
    { icon: "flask", title: "Material Review", text: "Metal selected against chemistry and duty." },
    { icon: "globe", title: "Project Support", text: "From enquiry through application review." },
  ],
  overview: {
    eyebrow: "Overview",
    title: "What we need to",
    titleAccent: "quote properly",
    body: "The most common reason a quotation takes longer than it should is an enquiry that specifies a product rather than a duty. If you already have a drawing, send it. If you do not, send the operating conditions instead — our application team would genuinely rather have the conditions, because that is what allows us to check whether the part you have in mind is the right one.",
    action: { label: "See the Inputs", href: "#components" },
    image: {
      src: img.gembaBoard,
      alt: "Technical documentation at the BVK plant",
    },
    badge: { title: "No drawing yet?", text: "Send the duty instead" },
  },
  components: {
    eyebrow: "Enquiry inputs",
    title: "Six things that",
    titleAccent: "speed up a quote",
    intro:
      "Nothing here is unusual — but an enquiry carrying all six lets the engineering team start from the application.",
    image: {
      src: img.engineeredMeshRender,
      alt: "Engineered mesh component for technical enquiry",
    },
    callouts: [
      {
        title: "Application Details",
        text: "Cell chemistry or medium, operating temperature, pressure, target porosity and the available envelope.",
      },
      {
        title: "Performance Targets",
        text: "Retention, flow rate, allowable pressure drop, conductivity or mechanical strength — whichever govern.",
      },
      {
        title: "Commercial Context",
        text: "Expected annual volume, prototype timeline and destination country.",
      },
      {
        title: "Drawings & Tolerances",
        text: "Dimensional drawings, target thickness, forming requirements and assembly constraints.",
      },
      {
        title: "Material Preference",
        text: "A preferred alloy if you have one — or the chemistry, and we will recommend it.",
      },
      {
        title: "Certification Needs",
        text: "Any standard, approval or documentation your qualification process requires.",
      },
    ],
  },
  features: {
    eyebrow: "Quick answers",
    title: "The questions we",
    titleAccent: "get most often",
    body: "Short answers to the enquiries that arrive weekly. Page-specific questions are answered in the accordion further down, and anything else is best asked directly.",
    points: [
      "Materials are selected against chemistry, conductivity and corrosion duty",
      "Woven or knitted construction is selected against the required function",
      "Geometry, density and finished form are confirmed from the application",
      "Treatments and coating routes are reviewed with the substrate design",
      "Drawings, quantity and operating conditions support a faster capability review",
      "Detailed values and validated performance data are shared through controlled technical documents",
    ],
    image: {
      src: img.stainlessMeshRoll,
      alt: "Illustration: Stainless steel mesh roll",
    },
    badge: { title: "Still unanswered?", text: "Submit it for technical review" },
  },
  why: {
    eyebrow: "How enquiries are reviewed",
    title: "An engineer,",
    titleAccent: "not a form letter",
    intro:
      "Technical enquiries are addressed on the engineering question first.",
    cards: [
      {
        icon: "headset",
        title: "Technical Review",
        text: "The application and engineering question are reviewed before a route is proposed.",
      },
      {
        icon: "microscope",
        title: "Recommendation With Reasoning",
        text: "You get the why behind a material or geometry suggestion, so you can challenge it.",
      },
      {
        icon: "box",
        title: "Prototype Route",
        text: "Where the answer is uncertain, we propose a sample and a test rather than a guess.",
      },
      {
        icon: "handshake",
        title: "Honest Scope",
        text: "If mesh is the wrong solution, or the volume does not suit us, we will say so.",
      },
    ],
  },
  tiles: [
    {
      image: { src: img.meshRoll, alt: "Precision mesh" },
      title: "Precision Mesh Solutions",
      href: "/precision-mesh-solutions",
    },
    {
      image: { src: img.membraneRoll, alt: "Illustration: Technical literature" },
      title: "Resources & Downloads",
      href: "/resources",
    },
    {
      image: { src: img.knittedMacro, alt: "Illustration: Engineering insights" },
      title: "Engineering Insights",
      href: "/insights",
    },
  ],
  cta: standardCta({
    title: "Question not\nanswered here?",
    body: "Send it with whatever detail you have. Our application engineers answer technical questions directly, whether or not there is an order behind them.",
    eyebrow: "Still have questions",
    primaryLabel: "Ask an Engineer",
  }),
};
