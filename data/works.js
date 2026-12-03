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

export const kindLabel = (id) => kinds.find((k) => k.id === id)?.label ?? id;

export const detailsOf = (project) => {
  const client =
    project.client && project.client !== project.title ? project.client : null;
  return [client, project.brief, project.place].filter(Boolean).join(" · ");
};

export const layout = {
  commissioned: [
    {
      items: [
        {
          slug: "tdm",
          col: "1 / span 4",
          colSm: "1 / span 5",
          caption: { col: "5 / span 3", align: "end" },
        },
      ],
    },
    { items: [{ slug: "psicologi", col: "3 / -1", colSm: "2 / -1" }] },
    {
      items: [
        { slug: "3020", col: "1 / span 3", colSm: "1 / span 3" },
        {
          slug: "tredici-pietro",
          col: "5 / span 3",
          colSm: "4 / -1",
          drop: "9rem",
        },
      ],
    },
    { items: [{ slug: "industrial-kidz", col: "1 / -1", colSm: "1 / -1" }] },
  ],
  personal: [
    {
      items: [
        {
          slug: "china",
          col: "6 / -1",
          colSm: "3 / -1",
          caption: { col: "3 / span 3", align: "start" },
        },
      ],
    },
    {
      items: [
        {
          slug: "faces-from-the-baltics",
          col: "2 / span 5",
          colSm: "1 / span 5",
        },
      ],
    },
    {
      items: [
        {
          slug: "noi-amintiri",
          col: "1 / span 3",
          colSm: "1 / span 3",
          drop: "6rem",
        },
        { slug: "nexus", col: "4 / -1", colSm: "1 / -1" },
      ],
    },
    {
      items: [
        { slug: "broken-nature", col: "4 / span 3", colSm: "2 / span 4" },
      ],
    },
  ],
};

export const featured = new Set(
  Object.values(layout).flatMap((rows) =>
    rows.flatMap((row) => row.items.map((item) => item.slug)),
  ),
);
