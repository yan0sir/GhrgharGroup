import type { Company, ImageRef } from "./types";

const img = (slug: string, n: number, alt: string): ImageRef => ({
  src: `/images/companies/${slug}-${n}.jpg`,
  alt,
});

// From ghrghar.com/companies (copy lightly edited for typos and length).
// country: null where the current site doesn't say. Facts are only the
// fields the current site lists, plus the contact details and social pages
// the companies publish on their own sites.
export const companies: Company[] = [
  {
    slug: "ghargrow-agro-industries",
    name: "Ghargrow Agro-Industries",
    industry: "agriculture",
    country: "libya",
    city: "Benghazi",
    summary:
      "Farming equipment, irrigation systems, seeds and machinery for Libyan agriculture.",
    description: [
      "Ghargrow Agro-Industries is a leading agricultural solutions provider in Libya, specialising in advanced farming equipment, irrigation systems, seeds, fertilisers and agricultural machinery.",
      "As one of Libya's largest distributors of CLAAS tractors and Western irrigation systems, Ghargrow supports farmers with innovative technology, product training, maintenance and after-sales service that improve productivity, sustainability and long-term growth.",
    ],
    hq: "Benghazi, Libya",
    phones: [
      { number: "+218 92 606 0194", label: "Benghazi" },
      { number: "+218 92 606 0197", label: "Sabha" },
      { number: "+218 92 606 0195", label: "Jalu" },
    ],
    email: "info@ghargrow.com",
    website: "https://www.ghargrow.com/",
    social: [
      {
        platform: "facebook",
        url: "https://www.facebook.com/profile.php?id=61550705035262",
      },
      {
        platform: "instagram",
        url: "https://www.instagram.com/ghargrow_official/",
      },
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/company/ghargrow-agro-industries/",
      },
    ],
    images: [
      img(
        "ghargrow-agro-industries",
        1,
        "Tractor towing a pivot irrigation system",
      ),
      img(
        "ghargrow-agro-industries",
        3,
        "Western pivot irrigation over a green field",
      ),
      img("ghargrow-agro-industries", 2, "Ghargrow Agro-Industries logo"),
    ],
  },
  {
    slug: "lodge-hill-farms",
    name: "Lodge Hill Farms",
    industry: "agriculture",
    country: "uk",
    city: "Scotland",
    summary:
      "260 acres of pasture in the Scottish Heartlands, raising grass-fed cattle and sheep.",
    description: [
      "Lodge Hill Farm spans 260 acres in the heart of the Scottish Heartlands, with nutrient-rich pastures ideal for sustainable livestock farming.",
      "The farm can support more than 2,000 grass-fed cattle and sheep, producing high-quality meat while caring for the health and wellbeing of the animals. Its rolling landscapes and natural grazing bring modern agriculture and traditional, sustainable methods together.",
    ],
    hq: "Scotland, United Kingdom",
    images: [
      img("lodge-hill-farms", 1, "Aerial view of pastures at Lodge Hill Farm"),
      img("lodge-hill-farms", 2, "Farm buildings beside grazing fields"),
      img(
        "lodge-hill-farms",
        3,
        "Lodge Hill farmhouse and surrounding countryside",
      ),
    ],
  },
  {
    slug: "ghrghar-automotive",
    name: "Ghrghar Automotive",
    industry: "automotive",
    country: null,
    summary:
      "Design, manufacture and distribution of vehicles and automotive components.",
    description: [
      "Ghrghar Automotive designs, manufactures and distributes high-quality vehicles and automotive components, with a strong focus on engineering, innovation and safety, for commercial, government and private-sector clients.",
      "Through advanced manufacturing and industry partnerships, the company develops vehicles and systems built for performance, durability and efficiency.",
    ],
    images: [
      img("ghrghar-automotive", 2, "Cutaway of a vehicle gearbox"),
      img("ghrghar-automotive", 1, "Rows of machined automotive parts"),
      img("ghrghar-automotive", 3, "Vehicle body shell on an assembly line"),
    ],
  },
  {
    slug: "general-trading",
    name: "Ghrghar General Trading",
    industry: "general-trading",
    country: null,
    summary:
      "Sourcing and supply of products for commercial, industrial and infrastructure sectors.",
    description: [
      "Ghrghar General Trading supplies a wide range of high-quality products and solutions to commercial, industrial and infrastructure sectors.",
      "A strong supplier network, efficient logistics and streamlined supply-chain management ensure timely delivery and dependable service, making the company a trusted partner in industrial development.",
    ],
    images: [
      img("general-trading", 2, "Trader watching market screens at sunset"),
      img("general-trading", 3, "Business people exchanging documents"),
      img("general-trading", 1, "Two business people shaking hands"),
    ],
  },
  {
    slug: "acacus-restaurant",
    name: "Acacus Restaurant",
    industry: "hospitality",
    country: "egypt",
    city: "Cairo",
    summary:
      "Authentic Libyan cuisine in a casual, welcoming setting in Cairo.",
    description: [
      "Acacus is a Libyan restaurant in Cairo, offering an authentic taste of North African cuisine in a casual and welcoming setting, with traditional dishes known for rich flavours, generous portions and home-style cooking.",
      "Popular with Libyan expats and locals alike, Acacus is a unique destination in Cairo for genuine Libyan hospitality.",
    ],
    hq: "Cairo, Egypt",
    phones: [{ number: "+20 11 11729864" }],
    email: "acacuseg@gmail.com",
    images: [
      img("acacus-restaurant", 1, "Dessert served at Acacus Restaurant"),
      img("acacus-restaurant", 3, "Spread of traditional Libyan dishes"),
      img("acacus-restaurant", 2, "Acacus Restaurant logo with Libyan dishes"),
    ],
  },
  {
    slug: "chateau-de-bouillon",
    name: "Château De Bouillon",
    industry: "hospitality",
    country: "france",
    summary: "A heritage château and estate in the French countryside.",
    description: [
      "Château De Bouillon is a château in France known for its traditional French architecture and picturesque setting, surrounded by natural landscapes.",
      "It reflects the elegance and heritage of French country estates, welcoming visitors who want to experience classic architecture, scenic views and regional history.",
    ],
    hq: "France",
    images: [
      img(
        "chateau-de-bouillon",
        1,
        "Château De Bouillon façade and formal gardens",
      ),
      img("chateau-de-bouillon", 2, "Salon with a patterned tiled floor"),
      img("chateau-de-bouillon", 3, "Room with a wood stove and garden views"),
    ],
  },
  {
    slug: "firststay",
    name: "FirstStay Holiday Homes",
    industry: "hospitality",
    country: "uae",
    city: "Dubai",
    summary: "Premium short-term rentals in prime locations across Dubai.",
    description: [
      "FirstStay Holiday Homes offers a premium short-term rental experience in Dubai, with comfortable, stylish residences in prime locations across the city.",
      "With an emphasis on personal service from booking to check-out, FirstStay combines convenience, quality and hospitality for a refined stay in Dubai.",
    ],
    hq: "Dubai, United Arab Emirates",
    phones: [{ number: "+971 56 526 3886" }, { number: "+971 56 526 2120" }],
    email: "reservations@firststay.ae",
    website: "https://firststay.ae/",
    social: [
      {
        platform: "facebook",
        url: "https://www.facebook.com/people/FirstStay/61551492111944/",
      },
      {
        platform: "instagram",
        url: "https://www.instagram.com/firststay_dubai/",
      },
      { platform: "tiktok", url: "https://www.tiktok.com/@firststay_dubai" },
    ],
    images: [
      img("firststay", 1, "Balcony overlooking the Dubai skyline"),
      img("firststay", 3, "Bedroom with floor-to-ceiling city views"),
      img("firststay", 2, "FirstStay logo in a living room"),
    ],
  },
  {
    slug: "kimbo-coffee",
    name: "Kimbo Coffee",
    industry: "hospitality",
    country: "uae",
    city: "Dubai",
    summary:
      "Authentic Italian espresso from Naples for cafés, hotels and restaurants in the UAE.",
    description: [
      "Kimbo is an Italian coffee brand from Naples, best known in the UAE for supplying authentic espresso blends to cafés, hotels and restaurants.",
      "Its focus is the hospitality sector, providing coffee beans, capsules and espresso products for professional use, bringing traditional Italian espresso to food and beverage outlets.",
    ],
    hq: "Dubai, United Arab Emirates",
    phones: [{ number: "+971 4 252 2544" }, { number: "+971 56 728 7621" }],
    email: "inquiry@sadeenuae.com",
    website: "https://www.kimbo.ae/",
    whatsapp: "+971 56 728 7621",
    social: [
      { platform: "instagram", url: "https://www.instagram.com/kimbouaedxb/" },
    ],
    images: [
      img("kimbo-coffee", 1, "Cup of Kimbo espresso"),
      img("kimbo-coffee", 3, "Barista serving coffee and pastries"),
      img("kimbo-coffee", 2, "Kimbo café counter"),
    ],
  },
  {
    slug: "ghrghar-steel-fabrication",
    name: "Ghrghar Steel Fabrication",
    industry: "construction-cement",
    country: null,
    summary:
      "Structural steel processing, fabrication, machining and finishing.",
    // TODO(client): the current page names "Emerald Steel" here; confirm the
    // company's history before restoring that reference (brief §6.3).
    description: [
      "Ghrghar Steel Fabrication is a steel fabrication and machining company with over 40 years of industry experience, specialising in structural steel processing, custom fabrication, machining, sandblasting and painting.",
      "With a full-service facility and a commitment to craftsmanship, the company delivers precision-engineered solutions for projects of every size, on demanding schedules.",
    ],
    images: [
      img(
        "ghrghar-steel-fabrication",
        2,
        "Grinding steel with a shower of sparks",
      ),
      img("ghrghar-steel-fabrication", 1, "Stacked steel sheets"),
      img("ghrghar-steel-fabrication", 3, "Worker handling steel pipes"),
    ],
  },
  {
    slug: "ghrghar-construction",
    name: "Ghrghar Construction",
    industry: "construction-cement",
    country: "libya",
    summary:
      "Residential, commercial and large-scale building projects across Libya.",
    description: [
      "Ghrghar Construction is a leading construction company in Libya, delivering high-quality building and infrastructure, from residential and commercial projects to large-scale developments.",
      "Advanced techniques, a skilled team and a commitment to quality and safety mean timely delivery, fine craftsmanship and long-term value.",
    ],
    hq: "Libya",
    phones: [{ number: "+218 91 982 1900" }],
    images: [
      img(
        "ghrghar-construction",
        1,
        "Site worker in a Ghrghar Group safety vest",
      ),
      img("ghrghar-construction", 3, "Two site workers in safety vests"),
      img("ghrghar-construction", 2, "Ghrghar logo on a construction site"),
    ],
  },
  {
    slug: "ghrghar-readymix",
    name: "Ghrghar Readymix",
    industry: "construction-cement",
    country: "libya",
    summary: "Cement and ready-mix concrete for Libya's construction projects.",
    description: [
      "Ghrghar Readymix is a Libyan cement manufacturer delivering premium products for residential, commercial and infrastructure projects.",
      "Modern facilities and strict quality control ensure strength and reliability, while efficient supply-chain management and on-time delivery make it a trusted partner in Libya's construction and industrial development.",
    ],
    hq: "Libya",
    // TODO(client): the current site lists an Egyptian number for a Libyan company.
    phones: [{ number: "+20 10 16110352" }],
    images: [
      img("ghrghar-readymix", 1, "Concrete being poured at sunrise"),
      img("ghrghar-readymix", 2, "Fleet of Ghrghar concrete mixer trucks"),
      img("ghrghar-readymix", 3, "Ghrghar Group mixer truck on site"),
    ],
  },
  {
    slug: "ghrghar-logistics",
    name: "Ghrghar Logistics",
    industry: "logistics",
    country: "uae",
    summary: "Freight, warehousing and supply-chain services from the UAE.",
    // TODO(client): the current company page has no description; this is
    // drawn from the Logistics industry page.
    description: [
      "Ghrghar Logistics provides freight forwarding, warehousing and supply-chain services from the United Arab Emirates, moving goods safely and efficiently for the group and its partners.",
    ],
    hq: "United Arab Emirates",
    images: [
      img("ghrghar-logistics", 1, "Container ship at sea, seen from above"),
      img("ghrghar-logistics", 2, "Aeroplane over stacked shipping containers"),
      img("ghrghar-logistics", 3, "Forklift moving a shipping container"),
    ],
  },
  {
    slug: "ghrghar-manufacturing",
    name: "Ghrghar Manufacturing",
    industry: "manufacturing",
    country: "uae",
    summary:
      "Steel fabrication and spare parts for automotive, construction and industry.",
    description: [
      "Ghrghar Manufacturing specialises in high-quality steel fabrication and spare parts, delivering custom-engineered solutions built for durability, precision and performance.",
      "Advanced technology, skilled people and strict quality control produce reliable, cost-effective products for automotive, construction and industrial applications.",
    ],
    hq: "United Arab Emirates",
    images: [
      img("ghrghar-manufacturing", 1, "Welder at work"),
      img("ghrghar-manufacturing", 2, "Machined spare parts and gears"),
    ],
  },
  {
    slug: "ghrghar-towers",
    name: "Ghrghar Towers",
    industry: "real-estate",
    country: "egypt",
    city: "Cairo",
    summary:
      "Six towers in central Cairo with residential apartments and hotel suites.",
    description: [
      "Six prime towers in the heart of Cairo, combining elegant residential apartments and hotel suites with modern interiors, spacious layouts and panoramic city views.",
      "Fitness centres, rooftop lounges, fine dining and a 24/7 concierge serve long-term residents and short-stay guests alike.",
    ],
    hq: "Cairo, Egypt",
    phones: [{ number: "+20 10 19403994" }],
    images: [
      img("ghrghar-towers", 1, "Ghrghar Towers against a blue sky"),
      img("ghrghar-towers", 3, "Ornate tower façade with balconies"),
      img("ghrghar-towers", 2, "Marble entrance lobby"),
    ],
  },
  {
    slug: "tajura-compound",
    name: "Tajura Compound",
    industry: "real-estate",
    country: "libya",
    city: "Tripoli",
    summary: "A secure community of contemporary villas in Tajura, Tripoli.",
    description: [
      "Tajura Compound is a premium residential development in Tripoli, offering modern living in a secure, well-planned community of contemporary villas and landscaped surroundings.",
      "Located in the growing Tajura area, it offers a peaceful lifestyle with easy access to the heart of Tripoli.",
    ],
    hq: "Tripoli, Libya",
    phones: [{ number: "+218 91 982 1900" }],
    images: [
      img("tajura-compound", 1, "Aerial view of villas at Tajura Compound"),
      img("tajura-compound", 3, "Modern white villas at Tajura Compound"),
      img("tajura-compound", 2, "Tajura Hills Compound logo"),
    ],
  },
  {
    slug: "tripoli-hills",
    name: "Tripoli Hills",
    industry: "real-estate",
    country: "libya",
    city: "Tripoli",
    summary:
      "An exclusive, family-oriented villa community on Airport Road, Tripoli.",
    description: [
      "Tripoli Hills is an exclusive villa community on Airport Road in Tripoli, designed for modern family living in a secure, well-planned environment.",
      "A range of contemporary villa models, landscaped surroundings and shared spaces combine privacy and comfort with easy connections to the city.",
    ],
    hq: "Tripoli, Libya",
    phones: [{ number: "+218 91 982 1900" }],
    images: [
      img("tripoli-hills", 1, "Row of villas at Tripoli Hills"),
      img("tripoli-hills", 3, "Street of white villas under a blue sky"),
      img("tripoli-hills", 2, "Tripoli Hills Compound logo"),
    ],
  },
  {
    slug: "saif-residence",
    name: "Saif Residences",
    industry: "real-estate",
    country: "egypt",
    summary: "Modern homes with green spaces and community amenities in Egypt.",
    description: [
      "Saif Residences is a modern residential development in Egypt, with thoughtfully planned homes, quality finishes and community amenities in a secure, welcoming environment.",
      "Contemporary architecture, green spaces and convenient access offer a balanced lifestyle for families and professionals.",
    ],
    hq: "Egypt",
    images: [
      img("saif-residence", 2, "Saif Residences lit up at night"),
      img(
        "saif-residence",
        1,
        "Rendering of Saif Residences with planted terraces",
      ),
      img("saif-residence", 3, "Saif Residences glowing at dusk"),
    ],
  },
  {
    slug: "9inesolutions",
    name: "9ine Marketing Solutions",
    industry: "digital-solutions",
    country: "uae",
    city: "Dubai",
    summary:
      "A Dubai digital agency for branding, websites, SEO and social media.",
    description: [
      "9ine Marketing Solutions is a Dubai-based digital marketing agency that helps businesses build, grow and scale their brands.",
      "Its services span branding, website design and development, SEO and SEM, social media, advertising, influencer marketing, content, photography, video and email and SMS marketing, always focused on measurable results.",
    ],
    hq: "O14 Tower, Marasi Drive, Dubai, United Arab Emirates",
    phones: [{ number: "+971 50 377 0523" }],
    email: "sales@9inesolutions.com",
    website: "https://9inesolutions.com/",
    whatsapp: "+971 50 377 0523",
    social: [
      {
        platform: "facebook",
        url: "https://www.facebook.com/people/9ine-Marketing-Solutions/61586723916956/",
      },
      { platform: "instagram", url: "https://www.instagram.com/9inesolutions" },
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/company/9ine-marketing-solutions",
      },
      { platform: "tiktok", url: "https://www.tiktok.com/@9inesolutions" },
    ],
    images: [
      img(
        "9inesolutions",
        2,
        "9ine Marketing Solutions logo on a dark background",
      ),
      img("9inesolutions", 1, "Laptop showing a website wireframe"),
      img("9inesolutions", 3, "Phone surrounded by social media icons"),
    ],
  },
];

export const companyBySlug = Object.fromEntries(
  companies.map((c) => [c.slug, c]),
) as Record<string, Company>;
