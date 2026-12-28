/** Widest version available for each file in /public/work; every one also has a 720px version. */
const WORK_WIDTHS: Record<string, number> = {
  tunivance: 1440,
  "tunivance-2": 1440,
  "tunivance-3": 1440,
  "tunivance-4": 1440,
  "smash-crunch": 1440,
  jobtest: 1280,
  "ai-dev-factory": 1600,
  "ai-dev-factory-2": 1600,
  "ai-dev-factory-3": 1600,
  "chess-tn": 1600,
  "chess-tn-2": 1600,
  "houma-7": 1280,
  "houma-7-2": 1280,
  "houma-7-3": 1280,
  "houma-7-4": 1280,
  "jebel-ressas": 1440,
};

export interface ImageSource {
  base: string;
  widths: readonly [number, number];
  width: number;
  height: number;
}

export function workImage(name: string): ImageSource {
  const width = WORK_WIDTHS[name];
  if (!width) throw new Error(`Unknown work image "${name}"`);
  return { base: `/work/${name}`, widths: [720, width], width, height: width * 0.625 };
}

/** Portraits cropped so the eyes sit at the same point in all four. */
export const alignedPortrait = (name: string): ImageSource => ({
  base: `/portrait/iheb-el-ech-${name}-aligned`,
  widths: [720, 1120],
  width: 1120,
  height: 1400,
});

export const portrait = (name: string): ImageSource => ({
  base: `/portrait/iheb-el-ech-${name}`,
  widths: [640, 1120],
  width: 1120,
  height: 1400,
});

/** The suit portrait in the three shapes search engines ask for: square, 4:3 and 16:9. */
export const PROFILE_PHOTOS = ["1x1", "4x3", "16x9"].map((shape) => `/portrait/iheb-el-ech-${shape}.jpg`);

/** Address of the largest version of an image. */
export const fullSize = ({ base, width }: ImageSource) => `${base}-${width}.webp`;

export const certificateImage = (name: string): ImageSource => ({
  base: `/certificates/${name}`,
  widths: [360, 1100],
  width: 1100,
  height: 850,
});
