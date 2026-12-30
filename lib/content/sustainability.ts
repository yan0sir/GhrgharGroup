export type Pillar = {
  key: string;
  title: string;
  summary: string;
  points: { title: string; body: string }[];
};

// Condensed from ghrghar.com/sustainability. The impact counters there show 0,
// so they are left out until the client supplies real figures.
export const pillars: Pillar[] = [
  {
    key: "accountability",
    title: "Accountability",
    summary: "We answer for how we operate.",
    points: [
      {
        title: "Responsible operations",
        body: "Our farms and restaurants put local sourcing first, cut waste and use only what they need.",
      },
      {
        title: "A culture of innovation",
        body: "Good ideas are shared between divisions, from automotive to agriculture, and scaled when they work.",
      },
      {
        title: "Care for the environment",
        body: "We use eco-efficient building materials and greener farming methods to reduce our impact.",
      },
    ],
  },
  {
    key: "transparency",
    title: "Transparency",
    summary: "We grow in the open, and for the long term.",
    points: [
      {
        title: "Sustainable growth",
        body: "Every expansion is weighed on its environmental, social and economic effects.",
      },
      {
        title: "Careful market entry",
        body: "We study the data before entering a market, and check that it fits our long-term plan.",
      },
      {
        title: "Efficient logistics",
        body: "Reliable supply chains move our products and services across borders with less waste.",
      },
    ],
  },
  {
    key: "trust",
    title: "Trust",
    summary: "People and communities come first.",
    points: [
      {
        title: "Local jobs",
        body: "We hire locally wherever we operate, which supports the economies around us.",
      },
      {
        title: "Training and mentoring",
        body: "We build our people's skills, and back young talent with mentoring, workshops and vocational training.",
      },
      {
        title: "Working with communities",
        body: "Social responsibility is part of how each business runs, beyond giving to good causes.",
      },
    ],
  },
  {
    key: "excellence",
    title: "Excellence",
    summary: "Better technology means less waste.",
    points: [
      {
        title: "Automation",
        body: "Automated processes reduce manual effort and errors in logistics, construction and operations.",
      },
      {
        title: "Better use of data",
        body: "Real-time data improves our forecasts and guides where we invest.",
      },
      {
        title: "Smart buildings",
        body: "Connected sensors help our buildings use less energy and stay safe.",
      },
    ],
  },
  {
    key: "integrity",
    title: "Integrity",
    summary: "We build partnerships that last.",
    points: [
      {
        title: "Lasting relationships",
        body: "We choose long-term collaboration over short-term transactions.",
      },
      {
        title: "Shaped around the client",
        body: "We listen to clients, suppliers and stakeholders, and shape the solution together.",
      },
      {
        title: "Shared innovation",
        body: "We develop new ideas side by side with our partners.",
      },
    ],
  },
];
