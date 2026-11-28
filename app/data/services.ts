export type Service = {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  whatWeDo: string;
  included: string[];
  outcome: string;
};

export const SERVICES: Service[] = [
  {
    id: "brand-identity",
    number: "01",
    title: "Brand Identity",
    category: "Strategy & Identity",
    description:
      "We create distinctive brand identities that give your business its own personality and help it connect with the right audience.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
    alt: "Brand colours and creative design materials",
    whatWeDo:
      "We discover your brand's personality, understand your audience and turn your ideas into a consistent visual identity.",
    included: [
      "Brand strategy and positioning",
      "Logo design and variations",
      "Brand colours and typography",
      "Visual identity guidelines",
      "Business cards and stationery",
      "Brand assets and design elements",
    ],
    outcome:
      "A memorable and consistent brand identity with a logo, colour palette, typography and visual guidelines.",
  },
  {
    id: "digital-experiences",
    number: "02",
    title: "Digital Experiences",
    category: "Design & Development",
    description:
      "We design and build beautiful, user-friendly websites that make your business easy to discover, explore and connect with.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    alt: "Laptop displaying a digital interface",
    whatWeDo:
      "We plan, design and develop responsive websites with thoughtful layouts, smooth interactions and simple navigation.",
    included: [
      "Website planning and structure",
      "UI/UX design and prototyping",
      "Responsive website design",
      "Frontend web development",
      "Interactive features and animations",
      "Performance improvements",
    ],
    outcome:
      "A responsive, user-friendly website that represents your business and works smoothly across devices.",
  },
  {
    id: "creative-campaigns",
    number: "03",
    title: "Creative Campaigns",
    category: "Art Direction & Advertising",
    description:
      "We turn ideas into thoughtful visual campaigns that capture attention and communicate your brand's message.",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=900&q=80",
    alt: "Creative social media content on a phone",
    whatWeDo:
      "We develop creative concepts around your campaign goals and create a consistent visual direction for your brand.",
    included: [
      "Campaign ideas and concepts",
      "Creative direction and visual themes",
      "Social media campaign designs",
      "Digital advertisements",
      "Posters and promotional creatives",
      "Campaign launch visuals",
    ],
    outcome:
      "A cohesive collection of campaign creatives that helps promote your brand, products and services.",
  },
  {
    id: "content-storytelling",
    number: "04",
    title: "Content & Storytelling",
    category: "Photo, Editorial & Film",
    description:
      "We bring your brand's story to life through meaningful visuals, photography and content that connects with people.",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
    alt: "Professional camera and lens",
    whatWeDo:
      "We transform your ideas into engaging stories using photography, video and written content that reflects your brand's personality.",
    included: [
      "Brand photography and art direction",
      "Social media content creation",
      "Video editing and short-form videos",
      "Creative captions and copywriting",
      "Editorial content",
      "Visual storytelling",
    ],
    outcome:
      "A collection of consistent visual and written content that helps your audience connect with your brand.",
  },
];
