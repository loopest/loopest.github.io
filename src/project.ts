export type Project = {
  slug: string;
  title: string;
  cover: string;        // card image
  link: string;         // GitHub
  preview: string;      // live site
  status: string;
  summary: string;      // short info
  description: string;  // longer explanation
  images: string[];
  video?: string;
};

export const base = import.meta.env.BASE_URL.replace(/\/$/, "");

// full URLs pass through; plain filenames resolve to /projects/<slug>/<file>
export const mediaUrl = (slug: string, file: string) =>
  file.startsWith("http") ? file : `${base}/projects/${slug}/${file}`;

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Project One",
    cover: "https://placehold.co/600x400/1a1a1a/ffffff?text=Project+One",
    link: "https://github.com",
    preview: "https://example.com",
    status: "Deployed",
    summary: "One line about what this project is.",
    description:
      "A short paragraph explaining what you built, why, and what you learned.",
    images: [
      "https://placehold.co/800x500/1a1a1a/ffffff?text=Screenshot+1",
      "https://placehold.co/800x500/1a1a1a/ffffff?text=Screenshot+2",
      "https://placehold.co/800x500/1a1a1a/ffffff?text=Screenshot+3",
    ],
    // video: "demo.mp4",
  },
  {
    slug: "project-two",
    title: "Project Two",
    cover: "https://placehold.co/600x400/1a1a1a/ffffff?text=Project+Two",
    link: "https://github.com",
    preview: "https://example.com",
    status: "On Development",
    summary: "One line about project two.",
    description: "Longer explanation for project two.",
    images: [],
  },
  {
    slug: "project-three",
    title: "Project Three",
    cover: "https://placehold.co/600x400/1a1a1a/ffffff?text=Project+Three",
    link: "https://github.com",
    preview: "https://example.com",
    status: "Contributor",
    summary: "One line about project three.",
    description: "Longer explanation for project three.",
    images: [],
  },
  {
    slug: "project-four",
    title: "Project Four",
    cover: "https://placehold.co/600x400/1a1a1a/ffffff?text=Project+Four",
    link: "https://github.com",
    preview: "https://example.com",
    status: "Deployed",
    summary: "One line about project four.",
    description: "Longer explanation for project four.",
    images: [],
  },
];
