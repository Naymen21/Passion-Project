/* The eight branch hues. A branch owns its hue everywhere it appears:
   card border on hover, node fill, progress bar, XP figure, badge,
   scene tint. Time of day is fixed per branch and never changes. */

export type Branch = {
  slug: string;
  name: string;
  hue: string;
  ink: string;
  /* one sentence, present tense, what you will DO — not what you learn */
  description: string;
  /* placeholder scene recipe: sky -> ground bands, recoloured per branch */
  scene: {
    sky: string;
    skyLow: string;
    range: string;
    mid: string;
    ground: string;
    floor: string;
    sun: string;
  };
};

export const BRANCHES: Branch[] = [
  {
    slug: "sensors",
    name: "Sensors & Data",
    hue: "#4ADE80",
    ink: "#06280F",
    description:
      "Measure something nobody has measured on your street, then publish the numbers.",
    /* bright day */
    scene: {
      sky: "#5EC8F0", skyLow: "#9BE0F5", range: "#1E7A4A",
      mid: "#2FA05C", ground: "#4ADE80", floor: "#06280F", sun: "#FDF6C8",
    },
  },
  {
    slug: "software",
    name: "Software",
    hue: "#38BDF8",
    ink: "#032235",
    description:
      "Ship tools people depend on, then maintain them after the applause.",
    /* deep blue */
    scene: {
      sky: "#0B4A73", skyLow: "#1878AD", range: "#072F4A",
      mid: "#12587F", ground: "#38BDF8", floor: "#032235", sun: "#CFF0FF",
    },
  },
  {
    slug: "media",
    name: "Media & Story",
    hue: "#FB7185",
    ink: "#3D0A14",
    description:
      "Tell the story of a thing that happened so the people it happened to recognise it.",
    /* warm overcast */
    scene: {
      sky: "#8A6B72", skyLow: "#C0929A", range: "#6E3742",
      mid: "#A6505F", ground: "#FB7185", floor: "#3D0A14", sun: "#F6DDE1",
    },
  },
  {
    slug: "environment",
    name: "Environment",
    hue: "#A78BFA",
    ink: "#241A4A",
    description:
      "Find what is being lost nearby and build the case that makes someone act.",
    /* violet twilight */
    scene: {
      sky: "#3B2C6B", skyLow: "#6A54A8", range: "#2A1F52",
      mid: "#523F86", ground: "#A78BFA", floor: "#241A4A", sun: "#E4DBFF",
    },
  },
  {
    slug: "fabrication",
    name: "Fabrication",
    hue: "#FBBF24",
    ink: "#2E1D00",
    description:
      "Make the physical object that solves it, then hand it over and watch it get used.",
    /* gold dusk */
    scene: {
      sky: "#7A4A12", skyLow: "#C9862A", range: "#5A3409",
      mid: "#96601A", ground: "#FBBF24", floor: "#2E1D00", sun: "#FFE9AE",
    },
  },
  {
    slug: "civic",
    name: "Civic & Policy",
    hue: "#F472B6",
    ink: "#3A0A22",
    description:
      "Turn a document nobody can read into something your neighbours can act on.",
    /* pink dawn */
    scene: {
      sky: "#7A2B54", skyLow: "#C4568D", range: "#5A1B3C",
      mid: "#93386A", ground: "#F472B6", floor: "#3A0A22", sun: "#FFD9EA",
    },
  },
  {
    slug: "money",
    name: "Money & Ops",
    hue: "#2DD4BF",
    ink: "#04302B",
    description:
      "Keep a small organisation running with the boring systems nobody volunteers for.",
    /* night teal */
    scene: {
      sky: "#083F42", skyLow: "#0F6D6B", range: "#052E33",
      mid: "#0C5354", ground: "#2DD4BF", floor: "#04302B", sun: "#C6F5EE",
    },
  },
  {
    slug: "repair",
    name: "Repair & Systems",
    hue: "#A3E635",
    ink: "#1D2A02",
    description:
      "Fix the thing that broke instead of replacing it, and show someone else how.",
    /* lime morning */
    scene: {
      sky: "#6E8A22", skyLow: "#A8C64A", range: "#425A10",
      mid: "#69871C", ground: "#A3E635", floor: "#1D2A02", sun: "#F2FFC9",
    },
  },
];
