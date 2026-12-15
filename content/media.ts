/**
 * Media paths and crop. Local files live under /public and are served
 * from the same URL. The page hides a path when the file is not there.
 *
 * Higgsfield shot (silent, macro to overhead):
 *   file: public/media/hero/higgsfield.mp4
 *   url:  /media/hero/higgsfield.mp4
 *
 * Portrait: public/media/portrait.jpg
 * Résumé:   public/media/resume.pdf
 *
 * Crop nudges the video only. The poster is already drawn to the frame,
 * so leave scale at 1 until the shot needs to register to the motifs.
 * x and y are CSS object-position values.
 */
export const heroMedia = {
  poster: "/media/hero/poster.svg",
  video: "/media/hero/higgsfield.mp4",
  crop: {
    x: "50%",
    y: "50%",
    scale: 1,
  },
} as const;

export const portraitMedia = {
  src: "/media/portrait.jpg",
  alt: "Portrait of Rudhmila Hoque",
} as const;

export const resumeMedia = {
  src: "/media/resume.pdf",
  label: "Download résumé (PDF)",
} as const;
