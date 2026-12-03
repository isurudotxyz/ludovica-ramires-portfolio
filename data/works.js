const img = (src, width, height) => ({ src, width, height });

export const projects = [
  // Commissions
  {
    no: "01",
    slug: "tdm",
    title: "TDM",
    kind: "commissioned",
    client: "TDM",
    brief: "",
    year: null,
    place: "",
    images: [img("/plates/plate-01.jpg", 1600, 2000)],
  },
  {
    no: "02",
    slug: "psicologi",
    title: "Psicologi",
    kind: "commissioned",
    client: "Psicologi",
    brief: "",
    year: null,
    place: "",
    images: [img("/plates/plate-02.jpg", 2400, 1600)],
  },
  {
    no: "03",
    slug: "3020",
    title: "3020",
    kind: "commissioned",
    client: "3020",
    brief: "",
    year: null,
    place: "",
    images: [img("/plates/plate-03.jpg", 1500, 1500)],
  },
  {
    no: "04",
    slug: "tredici-pietro",
    title: "Tredici Pietro",
    kind: "commissioned",
    client: "Tredici Pietro",
    brief: "",
    year: null,
    place: "",
    images: [img("/plates/plate-04.jpg", 1400, 2100)],
  },
  {
    no: "05",
    slug: "industrial-kidz",
    title: "Industrial Kidz",
    kind: "commissioned",
    client: "Industrial Kidz",
    brief: "",
    year: null,
    place: "",
    images: [img("/plates/plate-05.jpg", 2400, 1350)],
  },

  // Personal
  {
    no: "06",
    slug: "china",
    title: "China",
    kind: "personal",
    year: null,
    place: "",
    images: [img("/plates/plate-06.jpg", 1600, 2000)],
  },
  {
    no: "07",
    slug: "faces-from-the-baltics",
    title: "Faces from the Baltics",
    kind: "personal",
    year: null,
    place: "",
    images: [img("/plates/plate-07.jpg", 2000, 1500)],
  },
  {
    no: "08",
    slug: "noi-amintiri",
    title: "Noi amintiri",
    kind: "personal",
    year: null,
    place: "",
    images: [img("/plates/plate-08.jpg", 1500, 1875)],
  },
  {
    no: "09",
    slug: "nexus",
    title: "Nexus",
    kind: "personal",
    year: null,
    place: "",
    images: [img("/plates/plate-09.jpg", 2400, 1600)],
  },
  {
    no: "10",
    slug: "broken-nature",
    title: "Broken Nature",
    kind: "personal",
    year: null,
    place: "",
    images: [img("/plates/plate-03.jpg", 1500, 1500)], // placeholder reused
  },
];

export const kinds = [
  { id: "commissioned", label: "Commissioned" },
  { id: "personal", label: "Personal" },
];

// Helpers, so components don't repeat this logic.
export const coverOf = (project) => project.images[0];
export const projectsOfKind = (kind) => projects.filter((p) => p.kind === kind);
export const projectBySlug = Object.fromEntries(
  projects.map((p) => [p.slug, p]),
);
