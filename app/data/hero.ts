import { PROJECTS } from "./projects";

// Tip: download this photo into /public/images/hero.jpg and change the value to
// "/images/hero.jpg" so the hero never depends on an external host.
export const HERO_PHOTO =
  "https://images.pexels.com/photos/25482494/pexels-photo-25482494.jpeg?cs=srgb&dl=pexels-enesbeydilli-25482494.jpg&fm=jpg";

// Reuse the local portfolio images, so there are no random external images.
export const AVATARS = PROJECTS.map((project) => project.image);

export const ORBIT_CARDS = PROJECTS.map((project) => ({
  title: project.name,
  tag: project.category,
  src: project.image,
}));

export const SIDE_NOTES = {
  left: {
    title: "Ideas into impact.",
    text: "Strategy, design and story under one roof.",
  },
  right: {
    title: "Made to travel.",
    text: "Work that lives across every screen and shelf.",
  },
} as const;
