import type { ImageRef } from "./types";

export type Leader = {
  slug: string;
  name: string;
  role: string;
  /** What they look after, as reported by Forbes (August 2024). */
  remit: string;
  image: ImageRef;
};

export const board: Leader[] = [
  {
    slug: "omar",
    name: "Omar Ghrghar",
    role: "Vice-Chairman of the Board",
    remit: "Leads global financial investments, and asset management in Egypt.",
    image: { src: "/images/leadership/omar.jpg", alt: "Omar Ghrghar" },
  },
  {
    slug: "mahmoud",
    name: "Mahmoud Ghrghar",
    role: "Chief Executive Officer",
    remit:
      "Leads manufacturing and engineering in the UAE, and the group's business development and acquisitions.",
    image: { src: "/images/leadership/mahmoud.jpg", alt: "Mahmoud Ghrghar" },
  },
  {
    slug: "malik",
    name: "Malik Ghrghar",
    role: "Managing Partner",
    remit: "Leads real estate in Libya and trading in Asia.",
    image: { src: "/images/leadership/malik.jpg", alt: "Malik Ghrghar" },
  },
  {
    slug: "badr",
    name: "Badr Ghrghar",
    role: "Principal Managing Partner",
    remit:
      "Leads agriculture in North Africa and the UK, and real estate in Europe and the UAE.",
    image: { src: "/images/leadership/badr.jpg", alt: "Badr Ghrghar" },
  },
];
