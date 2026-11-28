export type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  image: string;
};

export const PROJECTS: Project[] = [
  {
    number: "01",
    name: "The Good Earth",
    category: "Brand Identity",
    description:
      "A thoughtful visual identity inspired by nature, simplicity and everyday rituals.",
    image: "/images/good-earth.jpg",
  },
  {
    number: "02",
    name: "Atelier Homes",
    category: "Digital Experience",
    description:
      "A refined digital experience for a contemporary interior design studio.",
    image: "/images/atelier-homes.jpg",
  },
  {
    number: "03",
    name: "Sunday Rituals",
    category: "Creative Campaign",
    description:
      "A playful campaign celebrating slow mornings and little everyday moments.",
    image: "/images/sunday-rituals.jpg",
  },
  {
    number: "04",
    name: "Bloom & Co.",
    category: "Content & Storytelling",
    description:
      "A visual storytelling direction built around colour, nature and emotion.",
    image: "/images/bloom-co.jpg",
  },
];
