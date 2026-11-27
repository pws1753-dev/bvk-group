import type { SolutionPageContent } from "@/lib/content/types";
import { docs, img } from "../assets";
import { sustainabilityBand, standardCta } from "../shared";

export const about: SolutionPageContent = {
  slug: "about",
  breadcrumb: "About",
  faqs: [
    {
      question: "What does BVK Hydrotech manufacture?",
      answer:
        "Precision woven and knitted metal mesh, and finished components made from it, for green hydrogen electrolysers, fuel cells and industrial filtration. The range covers rolls, die-cut and laser-cut parts, corrugated and flattened profiles, and fabricated filter elements.",
    },
    {
      question: "Where is BVK Hydrotech located?",
      answer:
        "The manufacturing plant is in the Industrial Area, Jhotwara, Jaipur 302012, Rajasthan, India. BVK exports to more than 25 countries.",
    },
    {
      question: "How old is the company?",
      answer:
        "BVK Group began its industrial journey in 1963, giving it more than sixty years in technical woven mesh. It is a family business now in its fourth generation. BVK Hydrotech is the group's hydrogen and energy mesh arm.",
    },
    {
      question: "How large is the operation?",
      answer:
        "BVK has 2M+ sqm of weaving capacity and converts 650+ MT of metal into mesh each year on an integrated weaving platform.",
    },
    {
      question: "Which certifications does BVK Hydrotech hold?",
      answer:
        "IATF 16949:2016, ISO 9001:2015, ISO 14001:2015, ISO 45001:2018 and ISO 50001:2018, plus DSIR recognition for in-house R&D from the Government of India. Material compliance covers CE marking, RoHS and REACH.",
    },
    {
      question: "What other companies are in the BVK Group?",
      answer:
        "The group includes BVK Hydrotech, WMW India (WMW Industries Ltd.), Deco Mesh Solutions, BVK Infrasoft, the Disha Foundation and The Jeypore School. Across the group, BVK is present in precision industrial filtration, IT & Infocom, education and real estate.",
    },
  ],
  hero: {
    eyebrow: "BVK Hydrotech India Pvt. Ltd.",
    title: "About BVK",
    titleAccent: "Hydrotech",
    subtitle:
      "A BVK Group company from Jaipur, weaving technical mesh since 1963 — now applying six decades of filtration discipline to green hydrogen and fuel cells.",
    features: [
      { icon: "calendar", title: "Since 1963" },
      { icon: "ruler", title: "2M+ sqm Capacity" },
      { icon: "globe", title: "25+ Countries" },
      { icon: "trending", title: "650+ MT p.a." },
    ],
    primary: { label: "Talk to Our Team", href: "/contact" },
    secondary: { label: "Download Brochure", href: docs.greenEnergy, external: true },
    image: {
      src: img.weavingMes,
      alt: "Weaving floor with looms and the MES control station at BVK in Jaipur",
    },
  },
  benefits: [
    { icon: "calendar", title: "Founded 1963", text: "Four generations of family ownership." },
    { icon: "factory", title: "Integrated Plant", text: "Weaving to finishing in one facility." },
    { icon: "globe", title: "German Equipment", text: "Equipment origin: Germany." },
    { icon: "turbine", title: "31% Renewable", text: "Renewable-energy consumption in FY 2025–26." },
  ],
  overview: {
    eyebrow: "The group",
    title: "A portfolio to meet",
    titleAccent: "all your needs",
    body: "BVK Hydrotech India Pvt. Ltd. is a BVK Group company based in Jaipur. It applies the group's industrial heritage since 1963 to precision woven and knitted metal mesh, finished components, hydrogen applications, fuel cells and filtration.",
    action: { label: "See Our Capability", href: "/engineering-manufacturing" },
    image: {
      src: img.teamGroup,
      alt: "The BVK team standing together on the factory floor",
    },
    badge: { title: "Four generations", text: "of family ownership" },
  },
  components: {
    eyebrow: "Three pillars",
    title: "What customers are",
    titleAccent: "actually buying",
    intro:
      "BVK's competent technical team, multiple certifications and nearly two decades of experience in the energy space generate trust for long-term relationships.",
    image: {
      src: img.gembaReview,
      alt: "BVK team reviewing the Gemba quality board",
    },
    callouts: [
      {
        title: "R&D & Prototyping",
        text: "BVK uses Computational Fluid Dynamics and rapid prototyping to analyse flow dynamics within the mesh structure.",
      },
      {
        title: "Strong Supply Chain Network",
        text: "A reliable and certified supply chain network enables risk mitigation and robust supply.",
      },
      {
        title: "Certified Processes",
        text: "An integrated IMS covering quality, environment, safety and energy management.",
      },
      {
        title: "Integrated Process Harmonization",
        text: "Process reliability ensures product accuracy — a result of collaboration between us and our customers.",
      },
      {
        title: "Sustainable Volume Production",
        text: "650+ MT of metal a year, converted on an integrated weaving platform.",
      },
      {
        title: "Technical Team",
        text: "Nearly two decades of experience specifically in the energy space.",
      },
    ],
  },
  features: {
    eyebrow: "Group companies",
    title: "The BVK",
    titleAccent: "group",
    body: "BVK Group is a diversified enterprise with a presence in precision industrial filtration, IT & Infocom, education and real estate.",
    points: [
      "BVK Hydrotech",
      "WMW India (WMW Industries Ltd.)",
      "Deco Mesh Solutions",
      "BVK Infrasoft",
      "Disha Foundation",
      "The Jeypore School",
    ],
    image: {
      src: img.materialRacks,
      alt: "Stainless steel material storage at the BVK plant",
    },
    badge: { title: "Jaipur, Rajasthan", text: "Industrial Area, Jhotwara" },
  },
  groupCompanies: {
    eyebrow: "The BVK Group",
    title: "Six companies,",
    titleAccent: "one family",
    intro:
      "A diversified enterprise with a presence in precision industrial filtration, IT & Infocom, education and real estate since 1963. BVK Hydrotech is the group's hydrogen and energy mesh arm.",
    companies: [
      {
        name: "BVK Hydrotech",
        note: "Precision mesh for hydrogen, fuel cells and filtration",
        logo: { src: "/bvk-assets/group-logos/bvk-hydrotech-logo.webp", alt: "BVK Hydrotech logo" },
        current: true,
      },
      {
        name: "WMW India (WMW Industries Ltd.)",
        note: "Technical woven mesh solutions",
        logo: { src: "/bvk-assets/group-logos/wmw-industries-logo.webp", alt: "WMW Metal Fabrics Ltd and WMW Industries Ltd logo" },
        href: "https://www.wmwindia.com/",
      },
      {
        name: "Deco Mesh Solutions",
        note: "Architectural mesh",
        logo: { src: "/bvk-assets/group-logos/deco-mesh-solutions-logo.webp", alt: "Deco Mesh Solutions logo" },
        href: "https://www.bvkgroup.in/products/deco-mesh-solutions",
      },
      {
        name: "BVK Infrasoft",
        note: "IT & Infocom",
        logo: { src: "/bvk-assets/group-logos/bvk-infrasoft-logo.webp", alt: "BVK Infrasoft logo" },
        href: "https://www.bvkgroup.in/bvk-infrasoft",
      },
      {
        name: "Disha Foundation",
        note: "Center for special education",
        logo: { src: "/bvk-assets/group-logos/disha-foundation-logo.webp", alt: "Disha Foundation, Center for Special Education, logo" },
        href: "https://dishafoundation.org/",
      },
      {
        name: "The Jeypore School",
        note: "For alternative education",
        logo: { src: "/bvk-assets/group-logos/the-jeypore-school-logo.webp", alt: "The Jeypore School logo" },
        href: "https://thejeyporeschool.org/",
      },
    ],
  },
  team: {
    eyebrow: "Leadership",
    title: "The family behind",
    titleAccent: "the mesh",
    intro:
      "BVK is run by three people from the Khaitan family, who carry a business started in 1963 into its fourth generation. Between them they set the group's direction, run its operations and open its markets overseas.",
    members: [
      {
        name: "Basantt Khaitan",
        role: "Chairman",
        company: "BVK Group",
        bio: "Over five decades of building family enterprises. He forged technical collaborations and joint ventures with global technology partners and helped make BVK India's largest maker of metal-based technical textiles, present in more than 25 countries.",
        image: {
          src: "/bvk-assets/team/basantt-khaitan-chairman-bvk-group.webp",
          alt: "Portrait of Basantt Khaitan, Chairman of BVK Group",
        },
        // No personal profile could be confirmed; this is the group's company page.
        linkedin: "https://in.linkedin.com/company/bvk-group-india",
        linkedinLabel: "BVK Group India on LinkedIn",
        years: "50+",
        focus: ["Governance", "Long-term planning", "Innovation", "Sustainability"],
      },
      {
        name: "Madhur Khaitan",
        role: "Managing Director",
        company: "BVK Group",
        bio: "Eighteen years of leadership with a global, forward-looking outlook. He drives transformation across the group, including Industry 4.0 practices and technologies, and leads key operations with a focus on agility, efficiency and modernisation.",
        image: {
          src: "/bvk-assets/team/madhur-khaitan-managing-director-bvk-group.webp",
          alt: "Portrait of Madhur Khaitan, Managing Director of BVK Group",
        },
        linkedin: "https://www.linkedin.com/in/madhur-khaitan-006a1632/",
        years: "18",
        focus: ["Operations", "Industry 4.0", "Modernisation", "Efficiency"],
      },
      {
        name: "Harsh Khaitan",
        role: "Joint Managing Director",
        company: "BVK Group",
        bio: "A decade of leadership, expanding BVK's footprint overseas. He oversees global sales, marketing and business development, and leads the product enhancement roadmap with a focus on innovation, customer-centric design and performance.",
        image: {
          src: "/bvk-assets/team/harsh-khaitan-joint-managing-director-bvk-group.webp",
          alt: "Portrait of Harsh Khaitan, Joint Managing Director of BVK Group",
        },
        linkedin: "https://www.linkedin.com/in/harshkhaitan/",
        years: "10",
        focus: ["Global sales", "Business development", "Product roadmap"],
      },
    ],
  },
  specs: {
    caption: "BVK Hydrotech at a glance",
    columns: ["Field", "Detail"],
    rows: [
      { parameter: "Legal entity", value: "BVK Hydrotech India Pvt. Ltd., a BVK Group company" },
      { parameter: "Group founded", value: "1963 — over 60 years in technical woven mesh" },
      { parameter: "Location", value: "Industrial Area, Jhotwara, Jaipur 302012, Rajasthan, India" },
      { parameter: "Weaving capacity", value: "2M+ sqm" },
      { parameter: "Annual metal volume", value: "650+ MT per annum" },
      { parameter: "Equipment origin", value: "Germany" },
      { parameter: "Export reach", value: "25+ countries" },
      {
        parameter: "Management systems",
        value: "IATF 16949:2016, ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, ISO 50001:2018",
      },
      { parameter: "Recognition", value: "DSIR-recognised in-house R&D" },
      { parameter: "Material compliance", value: "CE marking, RoHS compliant, REACH compliant" },
      { parameter: "Renewable energy", value: "31% of consumption in FY 2025–26" },
    ],
  },
  sustainability: sustainabilityBand,
  applications: {
    eyebrow: "Our facility",
    title: "Where the work",
    titleAccent: "happens",
    intro:
      "Photographs of the Jaipur plant.",
    cards: [
      {
        image: { src: img.warping, alt: "Wire warping at BVK" },
        icon: "spool",
        title: "Warping",
        text: "Wire preparation and alignment ahead of weaving.",
      },
      {
        image: { src: img.weavingFloor, alt: "Weaving floor at BVK" },
        icon: "factory",
        title: "Weaving",
        text: "German-origin looms producing technical mesh.",
      },
      {
        image: { src: img.annealing, alt: "Annealing at BVK" },
        icon: "flame",
        title: "Annealing",
        text: "Heat treatment altering material properties.",
      },
      {
        image: { src: img.slitting, alt: "Slitting at BVK" },
        icon: "scissors",
        title: "Slitting",
        text: "Precision conversion to finished width.",
      },
    ],
  },
  why: {
    eyebrow: "How buyers work with us",
    title: "Guidance before",
    titleAccent: "quotation",
    intro:
      "BVK does not quote a catalogue line against an enquiry. The first exchange is technical, because a mesh specified without understanding the duty will fail in service regardless of how well it is made.",
    cards: [
      {
        icon: "headset",
        title: "Share the Duty",
        text: "Drawings, chemistry, operating conditions and expected volume.",
      },
      {
        icon: "microscope",
        title: "Receive Guidance",
        text: "Material and mesh-structure recommendation with the reasoning.",
      },
      {
        icon: "box",
        title: "Prototype & Validate",
        text: "Samples tested against agreed norms before the route is frozen.",
      },
      {
        icon: "trending",
        title: "Scale With Control",
        text: "Series supply under documented process controls and traceability.",
      },
    ],
  },
  tiles: [
    {
      image: { src: img.weavingFloor, alt: "Manufacturing floor" },
      title: "Engineering & Manufacturing",
      href: "/engineering-manufacturing",
    },
    {
      image: { src: img.flowLab, alt: "Engineers reviewing a flow simulation of a mesh component at BVK" },
      title: "R&D, CFD & Prototyping",
      href: "/rd-cfd-prototyping",
    },
    {
      image: { src: img.solarMountains, alt: "Rooftop solar installation at the BVK plant in Jaipur" },
      title: "Sustainability",
      href: "/sustainability",
    },
  ],
  cta: standardCta({
    title: "Delivering excellence\n…together",
    body: "Whether you are qualifying a new supplier, developing a hydrogen component or replacing an import, start with a conversation about the application.",
    brochure: docs.greenEnergy,
    eyebrow: "Work with BVK",
  }),
};

export const sustainability: SolutionPageContent = {
  slug: "sustainability",
  breadcrumb: "Sustainability",
  hero: {
    eyebrow: "Sustainably grow",
    title: "Sustainability",
    titleAccent: "at BVK",
    subtitle:
      "In FY 2025–26, 31% of BVK's energy consumption came from renewable sources, supported by certified environmental, energy and safety management systems.",
    features: [
      { icon: "turbine", title: "31% Renewable" },
      { icon: "leaf", title: "ISO 14001" },
      { icon: "bolt", title: "ISO 50001" },
      { icon: "shield", title: "ISO 45001" },
    ],
    primary: { label: "Talk to Our Team", href: "/contact" },
    secondary: { label: "Download Brochure", href: docs.greenEnergy, external: true },
    image: {
      src: img.solarMountains,
      alt: "Rooftop solar installation at the BVK plant in Jaipur",
    },
  },
  benefits: [
    {
      icon: "leaf",
      title: "31% Renewable Energy",
      text: "Of energy consumption in FY 2025–26.",
    },
    {
      icon: "leaf",
      title: "Environmental Management",
      text: "ISO 14001-certified systems.",
    },
    {
      icon: "bolt",
      title: "Energy Management",
      text: "ISO 50001-certified systems.",
    },
    {
      icon: "shield",
      title: "Health & Safety",
      text: "ISO 45001-certified systems.",
    },
  ],
  overview: {
    eyebrow: "Overview",
    title: "Responsibility",
    titleAccent: "in action",
    body: "BVK works to reduce the environmental impact of manufacturing through renewable-energy use and certified environmental and energy management systems. The renewable share was 31% in FY 2025–26 and is reviewed at the end of each financial year.",
    action: { label: "See Our Commitments", href: "#components" },
    image: {
      src: img.womenTechnician,
      alt: "BVK technician holding a woven mesh sample on the weaving floor",
    },
    badge: { title: "Helping customers", text: "achieve their own ESG goals" },
  },
  components: {
    eyebrow: "Commitments",
    title: "Where sustainability",
    titleAccent: "actually shows up",
    intro:
      "Six areas from BVK's sustainability programme.",
    image: {
      src: img.dishaChildren,
      alt: "Children celebrating at the Disha Foundation, the BVK Group school for children with special needs",
    },
    callouts: [
      {
        title: "Renewable Energy",
        text: "31% of energy consumption came from renewable sources in FY 2025–26.",
      },
      {
        title: "Digital Energy Management",
        text: "A digital energy management system driving conservation across the plant.",
      },
      {
        title: "Certified Systems",
        text: "ISO 14001 environmental and ISO 50001 energy management systems.",
      },
      {
        title: "Social Responsibility",
        text: "The group's corporate social responsibility work, including the Disha Foundation and The Jeypore School.",
      },
    ],
  },
  features: {
    eyebrow: "Supply chain impact",
    title: "Why a supplier's footprint",
    titleAccent: "becomes yours",
    body: "If you are building electrolysers or fuel cells, your product's environmental case depends partly on where its components came from. These are the things a customer's sustainability team usually asks us for.",
    points: [
      "Renewable share of manufacturing energy — 31% in FY 2025–26",
      "Energy management system certification — ISO 50001:2018",
      "Environmental management system certification — ISO 14001:2015",
      "Occupational health and safety certification — ISO 45001:2018",
      "Material compliance declarations — RoHS and REACH",
    ],
    image: {
      src: img.hydrogenValley,
      alt: "Illustration: Hydrogen plant set in a forested valley",
    },
    badge: { title: "Certified systems", text: "ISO 14001 and ISO 50001" },
  },
  specs: {
    caption: "Sustainability commitments and evidence",
    columns: ["Commitment", "Position today", "Evidence"],
    rows: [
      {
        parameter: "Renewable energy share",
        value: "31% of energy consumption",
        note: "FY 2025–26 confirmed figure",
      },
      {
        parameter: "Renewable self-reliance",
        value: "100% — target",
        note: "Green Energy Brochure",
      },
      {
        parameter: "ESG programme",
        value: "Goals set for 2030",
        note: "Group ESG objectives",
      },
      {
        parameter: "Environmental management",
        value: "Certified",
        note: "ISO 14001:2015",
      },
      {
        parameter: "Occupational health & safety",
        value: "Certified",
        note: "ISO 45001:2018",
      },
      {
        parameter: "Material compliance",
        value: "Declared",
        note: "RoHS and REACH declarations",
      },
    ],
  },
  sustainability: {
    eyebrow: "The goal",
    title: "Measured renewable-energy progress",
    body: "Renewable sources accounted for 31% of BVK's energy consumption in FY 2025–26. The figure is reviewed at the end of each financial year.",
    stats: [
      { icon: "turbine", value: "31%", text: "Renewable-energy consumption in FY 2025–26" },
    ],
    image: { src: img.forestValley, alt: "" },
  },
  why: {
    eyebrow: "Beyond compliance",
    title: "A circular",
    titleAccent: "approach",
    intro:
      "BVK combines measured renewable-energy use with certified environmental and energy management systems, while continuing to improve resource efficiency across manufacturing.",
    cards: [
      {
        icon: "recycle",
        title: "Circular Packaging",
        text: "Reusable and recyclable across repeat supply programmes.",
      },
      {
        icon: "cpu",
        title: "Digital Conservation",
        text: "A digital energy management system driving conservation.",
      },
      {
        icon: "handshake",
        title: "Social Responsibility",
        text: "Strong commitment through the group's education and foundation work.",
      },
      {
        icon: "award",
        title: "Audited, Not Asserted",
        text: "ISO 14001, ISO 45001 and ISO 50001 certified management systems.",
      },
    ],
  },
  tiles: [
    {
      image: { src: img.electrolyzerPlant, alt: "Illustration: Electrolyser plant" },
      title: "Energy & Clean Tech",
      href: "/energy-clean-tech",
    },
    {
      image: { src: img.weavingFloor, alt: "Manufacturing floor" },
      title: "Engineering & Manufacturing",
      href: "/engineering-manufacturing",
    },
    {
      image: { src: img.teamHands, alt: "BVK team members joining hands in the boardroom" },
      title: "About BVK Hydrotech",
      href: "/about",
    },
  ],
  cta: standardCta({
    title: "Need our sustainability\ndocumentation?",
    body: "For a supplier assessment, tell us which framework you report under and which documents you need.",
    brochure: docs.greenEnergy,
    eyebrow: "Sustainably grow",
  }),
};
