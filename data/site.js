export const site = {
  name: "Ludovica Ramires",
  description:
    "Ludovica Ramires is a photographer, working between concert halls and open roads",
  email: "ludovicaramires@gmail.com",
  instagram: {
    handle: "@shvsti",
    url: "https://instagram.com/shvsti",
    updated: "3 December 2026",
  },
};

export const sections = [
  { href: "/", label: "Index" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const colophon = [
  ["Based in", "Rome"],
  ["Working", "Italy"],
  ["Updated", site.updated],
  [("Rights", "All rights reversed")],
];

export const contact = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  {
    label: "Instagram",
    value: site.instagram.handle,
    href: `mailto:${site.email}`,
  },
  { label: "Email", value: site.email, href: site.instagram.url },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
];
