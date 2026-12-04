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
    images: [
      img("/plates/plate-04.jpg", 1400, 2100),
      img("/plates/plate-02.jpg", 2400, 1600),
      img("/plates/plate-01.jpg", 1600, 2000),
      img("/plates/plate-08.jpg", 1500, 1875),
      img("/plates/plate-05.jpg", 2400, 1350),
      img("/plates/plate-06.jpg", 1600, 2000),
    ],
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
    images: [
      img("/plates/plate-07.jpg", 2000, 1500),
      img("/plates/plate-03.jpg", 1500, 1500),
      img("/plates/plate-09.jpg", 2400, 1600),
      img("/plates/plate-04.jpg", 1400, 2100),
    ],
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

export const kindLabel = (id) => kinds.find((k) => k.id === id)?.label ?? id;

export const detailsOf = (project) => {
  const client =
    project.client && project.client !== project.title ? project.client : null;
  return [client, project.brief, project.place].filter(Boolean).join(" · ");
};

// The landing page: selected photographs from across the projects, in the order
// they drift past. Each one names its project, which of that project's images
// to use (0 = the first) and a size: "s", "m" or "l".
export const selected = [
  { slug: "industrial-kidz", image: 0, size: "s" },
  { slug: "tdm", image: 0, size: "l" },
  { slug: "tredici-pietro", image: 0, size: "m" },
  { slug: "psicologi", image: 0, size: "s" },
  { slug: "noi-amintiri", image: 0, size: "l" },
  { slug: "3020", image: 0, size: "m" },
  { slug: "china", image: 0, size: "s" },
  { slug: "tredici-pietro", image: 2, size: "l" },
  { slug: "nexus", image: 0, size: "m" },
  { slug: "broken-nature", image: 0, size: "s" },
  { slug: "faces-from-the-baltics", image: 0, size: "m" },
];
