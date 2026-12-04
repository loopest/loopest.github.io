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
    title: "Digital FM Radio",
    cover: "https://placehold.co/600x400/1a1a1a/ffffff?text=Project+One",
    link: "https://github.com",
    preview: "https://example.com",
    status: "Completed",
    summary: "An Arduino based low cost digital FM radio.",
    description:
      "In this project I have designed and implemented an simple FM Radio device using the radio module TEA5767 with Ardunio Nano microcontroller and few more essential compoenents. The device is powered by an single 18650 Lithium-Ion battery, supported by a dedicated charging circuit. The objective of the project is to understand the principles of the radio technology and how modern radio modules like the TEA5767 work with microcontrollers. The system successully receives FM stations across the standard 87.5-108 MHz band and provides control options like manual frequency tuning, preset station selection and mute functionality. After several circuit designs on a breadboard, the final circuit was assembled on a perforated board (perf board/zero pcb). The circuit also includes a speaker connected to the board through an amplifier module, which is then linked to a TRRS module. The TRRS module is connected to the TEA5767 via an AUX connection. External speakers or headphones/earphones can also be connected to the TEA5767 module via 3.5mm jack.",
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
