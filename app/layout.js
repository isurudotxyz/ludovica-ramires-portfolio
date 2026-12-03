import "./globals.css";

export const metadata = {
  title: "Ludovica Ramires ",
  description:
    "Photographer, graphic and jewellery designer based in Rome, Italy",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
