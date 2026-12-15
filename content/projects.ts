import type { MotifSlug } from "@/content/loom";

export type ProjectStatus = "selected" | "in-progress";

export type ProjectMedia = {
  src: string;
  alt: string;
  kind: "image" | "video";
  poster?: string;
  mobile?: string;
  portrait?: string;
};

export type ProjectSection = {
  heading: string;
  paragraphs: readonly string[];
};

export type Project = {
  slug: MotifSlug;
  title: string;
  status: ProjectStatus;
  /** Short context line, such as an organization. Omitted when empty. */
  kicker?: string;
  /** Index and case-study lede. Omitted when empty. */
  summary: string;
  sections: readonly ProjectSection[];
  /** Set when a public demo exists. Empty values are not rendered. */
  demoUrl?: string;
  /** Set when a public repository exists. Empty values are not rendered. */
  repoUrl?: string;
  /**
   * Clips and screenshots. Each src is a public URL, for example
   * /media/work/forewarned/01.jpg. Missing files are not rendered.
   */
  media: readonly ProjectMedia[];
  /** Draws the API cascade diagram. Forewarned only. */
  cascade?: boolean;
};

export const projects: readonly Project[] = [
  {
    slug: "forewarned",
    title: "Forewarned",
    status: "selected",
    kicker: "Duke Code+",
    summary:
      "I worked on threat-intelligence enrichment for Duke Code+. It supports 80+ partner universities and about 20,000 logs a day.",
    cascade: true,
    sections: [
      {
        heading: "A cascade, with a cache in front",
        paragraphs: [
          "Enrichment walks a cascade of eight paid APIs. A cache sits in front of it. If an indicator has already been resolved, the cache answers, and that lookup is not billed again.",
          "On a miss, the cascade asks the next API only when the previous one did not return what we needed. It can stop when it has an answer, rather than calling all eight every time.",
        ],
      },
      {
        heading: "Coverage against cost",
        paragraphs: [
          "At about 20,000 logs a day, across 80+ universities, calling every paid API for every log would repeat work we had already paid for. The spend sits in those repeat lookups as much as in the first time an indicator is seen.",
          "Walking farther down the cascade buys a better chance of enrichment, and each extra step is another paid call. The cache is what keeps the common case from paying that cost twice.",
        ],
      },
    ],
    media: [],
  },
  {
    slug: "run-of-show",
    demoUrl: "https://rudhmilaa-run-of-show.onrender.com/",
    repoUrl: "https://github.com/Rudhmilaa/run-of-show",
    title: "Run of Show",
    status: "selected",
    kicker: "Live demo",
    summary: "When a room closes mid-conference, which sessions actually need to move?",
    sections: [{
      heading: "Three changes across 50 sessions",
      paragraphs: [
        "In the Northline Forum demo, Main Hall closes from 1:30 to 4 p.m. A first-fit scheduler leaves one session without a slot. The constraint solver keeps all 50 on the schedule with two room changes and one time change. Organizers can compare the repair with the published schedule before releasing it.",
      ],
    }],
    media: [
      {
        kind: "video",
        src: "/media/work/run-of-show/demo.mp4",
        poster: "/media/work/run-of-show/schedule.png",
        mobile: "/media/work/run-of-show/mobile.mp4",
        portrait: "/media/work/run-of-show/portrait.png",
        alt: "Watch Main Hall close, inspect a session that moved and publish the revised schedule.",
      },
      {
        kind: "image",
        src: "/media/work/run-of-show/schedule.png",
        alt: "The striped block marks the closure. Live Editorial Desk moves to Lecture B.",
      },
      {
        kind: "image",
        src: "/media/work/run-of-show/detail.png",
        alt: "Atlas Migration Stories stays in Main Hall and starts at 5 p.m., two and a half hours later.",
      },
    ],
  },
  {
    slug: "forktrace",
    demoUrl: "https://rudhmilaa-forktrace.onrender.com/",
    repoUrl: "https://github.com/Rudhmilaa/forktrace",
    title: "Forktrace",
    status: "selected",
    kicker: "Live demo",
    summary: "A timeline shows what happens when a worker saves a thumbnail and crashes before recording success.",
    sections: [{
      heading: "The file survived the crash",
      paragraphs: [
        "The first worker leaves a thumbnail on disk and an open lease in SQLite. After the lease expires, a second worker verifies the file and adopts it. The timeline records both attempts. Select the first thumbnail lease to compare retry policies without running the job again.",
      ],
    }],
    media: [
      {
        kind: "video",
        src: "/media/work/forktrace/demo.mp4",
        poster: "/media/work/forktrace/recovery.png",
        mobile: "/media/work/forktrace/mobile.mp4",
        portrait: "/media/work/forktrace/portrait.png",
        alt: "Watch a worker crash, recover the thumbnail and compare retry policies.",
      },
      {
        kind: "image",
        src: "/media/work/forktrace/crash.png",
        alt: "The worker has exited. The thumbnail exists, but the step still has an outstanding lease.",
      },
      {
        kind: "image",
        src: "/media/work/forktrace/recovery.png",
        alt: "The second worker verifies and adopts the thumbnail. With seed 42, both policies take three attempts.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
