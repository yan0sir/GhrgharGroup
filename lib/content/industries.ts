import type { Industry } from "./types";

// Order and slugs follow ghrghar.com/industries. Copy condensed from the
// current industry pages (brief §5.5: about 40% of the original length).
export const industries: Industry[] = [
  {
    slug: "agriculture",
    name: "Agriculture",
    summary:
      "Sustainable farming, irrigation systems and livestock across Libya and Scotland.",
    intro:
      "Our Agriculture division advances sustainable farming and food security, supplying modern equipment, inputs and know-how to farmers, agribusinesses and governments.",
    image: {
      src: "/images/industries/agriculture.jpg",
      alt: "Tractor working a field at sunset",
    },
    capabilities: [
      "Seeds, fertilisers and crop protection",
      "Irrigation and precision-farming technology",
      "Post-harvest storage, processing and logistics",
      "Advisory services and technical support",
    ],
    pillars: [
      {
        title: "Expertise & innovation",
        body: "Precision tools and data-backed insight help farmers raise yields, conserve resources and protect food quality.",
      },
      {
        title: "Strategic partnerships",
        body: "Work with global agritech companies, local suppliers and research institutions brings the latest technology and practice to our markets.",
      },
      {
        title: "End-to-end services",
        body: "Crop planning, supply-chain support, quality assurance and training for farmers, from the first season onwards.",
      },
    ],
  },
  {
    slug: "automotive",
    name: "Automotive",
    summary:
      "Specialised vehicles, protection systems and automotive components.",
    intro:
      "Our Automotive division delivers mobility and protection solutions: specialised and armoured vehicles, commercial fleets and components for governments, security forces and businesses.",
    image: {
      src: "/images/industries/automotive.jpg",
      alt: "Cutaway of a vehicle gearbox",
    },
    capabilities: [
      "Armoured and specialised vehicles",
      "Commercial and utility vehicles",
      "Components and aftermarket parts",
      "Custom design, engineering and modification",
    ],
    pillars: [
      {
        title: "Expertise & innovation",
        body: "Rigorous engineering and quality standards for vehicles built to the highest safety and durability benchmarks.",
      },
      {
        title: "Strategic partnerships",
        body: "Collaboration with global manufacturers and technology providers gives access to advanced components and production methods.",
      },
      {
        title: "End-to-end services",
        body: "Design, customisation and assembly, through to maintenance, parts management and training for operators and technicians.",
      },
    ],
  },
  {
    slug: "general-trading",
    name: "General Trading",
    summary:
      "Sourcing and supply of industrial materials, equipment and commodities.",
    intro:
      "Our General Trading division supplies quality products, materials and equipment to industries across our markets, backed by global sourcing networks and reliable logistics.",
    image: {
      src: "/images/industries/general-trading.jpg",
      alt: "Two business people shaking hands",
    },
    capabilities: [
      "Industrial materials and equipment",
      "Consumer products and commodities",
      "Raw materials for manufacturing and construction",
      "Specialised supply for commercial and government clients",
    ],
    pillars: [
      {
        title: "Market expertise",
        body: "Experienced trade teams and global sourcing deliver consistent, timely and cost-effective supply.",
      },
      {
        title: "Strategic partnerships",
        body: "Relationships with suppliers, manufacturers and distributors worldwide widen our reach and our clients' options.",
      },
      {
        title: "End-to-end services",
        body: "Sourcing and procurement, supply-chain management, quality and compliance checks, and market intelligence.",
      },
    ],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    summary:
      "Restaurants, holiday homes, coffee and a heritage estate in France.",
    intro:
      "Our Hospitality division creates memorable guest experiences, from a Libyan restaurant in Cairo and holiday homes in Dubai to Italian coffee and a heritage château in France.",
    image: {
      src: "/images/industries/hospitality.jpg",
      alt: "Hotel bedroom with folded towels",
    },
    capabilities: [
      "Serviced residences and holiday homes",
      "Restaurants and food & beverage",
      "Event, conference and leisure facilities",
      "Tailored hospitality for corporate and private clients",
    ],
    pillars: [
      {
        title: "Service excellence",
        body: "Experienced management teams, modern technology and thorough training keep service standards consistently high.",
      },
      {
        title: "Strategic partnerships",
        body: "Work with hotel brands, design firms and service providers brings international standards, adapted to local culture.",
      },
      {
        title: "End-to-end services",
        body: "Concept and planning, property management and operations, marketing and guest engagement, and maintenance.",
      },
    ],
  },
  {
    slug: "construction-cement",
    name: "Industrial Goods & Construction",
    summary: "Ready-mix concrete, steel fabrication and building across Libya.",
    intro:
      "Our Industrial Goods & Construction division produces building materials and delivers construction projects, from ready-mix concrete and steel to residential, commercial and infrastructure work.",
    image: {
      src: "/images/industries/construction-cement.jpg",
      alt: "Concrete mixer truck on a floodlit site at night",
    },
    capabilities: [
      "Cement and concrete products",
      "Aggregates and building materials",
      "Residential, commercial and infrastructure construction",
      "Turnkey project support, from planning to handover",
    ],
    pillars: [
      {
        title: "Engineering excellence",
        body: "Modern production facilities, technical expertise and strict quality control behind every product.",
      },
      {
        title: "Strategic partnerships",
        body: "Collaboration with suppliers, contractors and technology partners brings modern, sustainable construction practice.",
      },
      {
        title: "End-to-end services",
        body: "Project planning and consulting, material supply and logistics, technical support and lifecycle maintenance.",
      },
    ],
  },
  {
    slug: "logistics",
    name: "Logistics",
    summary: "Freight, warehousing and supply-chain solutions across borders.",
    intro:
      "Our Logistics division moves goods safely and efficiently across local and global markets, with freight, warehousing and supply-chain solutions.",
    image: {
      src: "/images/industries/logistics.jpg",
      alt: "Container ship and aeroplane seen from above",
    },
    capabilities: [
      "Freight forwarding and transport management",
      "Warehousing and inventory",
      "Cold-chain and specialised cargo",
      "Customs clearance and compliance",
    ],
    pillars: [
      {
        title: "Expertise & technology",
        body: "Real-time tracking, route optimisation and data-driven planning reduce delays and costs.",
      },
      {
        title: "Strategic partnerships",
        body: "Transport providers, ports and technology partners give us a flexible, scalable network.",
      },
      {
        title: "End-to-end services",
        body: "Supply-chain consulting, e-commerce fulfilment and last-mile delivery, risk planning and performance monitoring.",
      },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    summary: "Precision steel fabrication and spare parts for industry.",
    intro:
      "Our Manufacturing division produces precision-engineered components, machinery and systems for commercial, government and defence clients.",
    image: {
      src: "/images/industries/manufacturing.jpg",
      alt: "CNC machine cutting metal",
    },
    capabilities: [
      "Precision engineering and industrial components",
      "Machinery and production systems",
      "Custom solutions for commercial and defence clients",
      "Production and assembly",
    ],
    pillars: [
      {
        title: "Engineering & production",
        body: "Full control from research and prototyping to volume production, with robust quality systems throughout.",
      },
      {
        title: "Strategic partnerships",
        body: "Global suppliers and technology partners give access to advanced materials, machinery and techniques.",
      },
      {
        title: "End-to-end solutions",
        body: "Design and prototyping, process optimisation, testing and quality assurance, and after-sales support.",
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    summary: "Residential communities and towers in Tripoli and Cairo.",
    intro:
      "Ghrghar works across the real estate value chain, from land acquisition and master planning to development, delivery and asset management.",
    image: {
      src: "/images/companies/tajura-compound-1.jpg",
      alt: "Aerial view of villas at Tajura Compound",
    },
    capabilities: [
      "Residential and mixed-use developments",
      "Commercial and office space",
      "Urban master planning",
      "Property and asset management",
    ],
    pillars: [
      {
        title: "Market impact",
        body: "Developments that support changing lifestyles, business ecosystems and sustainable urban growth.",
      },
      {
        title: "Integrated approach",
        body: "Design, engineering and execution under one roof, for control over quality, timelines and long-term value.",
      },
      {
        title: "Strategic partnerships",
        body: "Work with global developers, contractors and consultants to deliver to international standards.",
      },
    ],
  },
  {
    slug: "digital-solutions",
    name: "Digital Solutions",
    summary: "Digital marketing, web and growth services from Dubai.",
    intro:
      "Our Digital Solutions division helps businesses grow online with websites, search, email marketing and performance-driven digital strategy.",
    image: {
      src: "/images/industries/digital-solutions.jpg",
      alt: "Desk with screens showing digital dashboards",
    },
    capabilities: [
      "Website design and development",
      "SEO and digital visibility",
      "Email marketing and automation",
      "Digital consulting and analytics",
    ],
    pillars: [
      {
        title: "Expertise & innovation",
        body: "Data-driven strategy, constant testing and current tools for measurable, lasting growth.",
      },
      {
        title: "Strategic partnerships",
        body: "Global technology providers and platforms give clients access to advanced marketing tools.",
      },
      {
        title: "End-to-end services",
        body: "Ongoing website optimisation, campaign management, analytics tracking and client training.",
      },
    ],
  },
];

export const industryBySlug = Object.fromEntries(
  industries.map((i) => [i.slug, i]),
) as Record<string, Industry>;
