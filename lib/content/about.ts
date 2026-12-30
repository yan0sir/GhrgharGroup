export type Milestone = { year: string; title: string; body: string };

// Only events with a published source: ghrghar.com and its Forbes features.
// TODO(client): add the year the group entered each country.
export const milestones: Milestone[] = [
  {
    year: "1992",
    title: "The group is founded",
    body: "Ismail Ghrghar sets out to build a diversified, family-led enterprise.",
  },
  {
    year: "2018",
    title: "Manufacturing is modernised",
    body: "Mahmoud Ghrghar joins the family business. The research and development team later grows to 35 people.",
  },
  {
    year: "2023",
    title: "Pivot irrigation comes to Libya",
    body: "Ghargrow becomes the exclusive distributor of Aisco Solutions irrigation systems, part of Alkorayef Group.",
  },
  {
    year: "2024",
    title: "New homes in Tripoli",
    body: "Two communities are under way: Tajura Compound, with 470 homes, and Tripoli Hills, with 90 villas.",
  },
];
