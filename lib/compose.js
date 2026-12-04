// Lays out a project's images automatically from their shapes, on the
// gallery's 8-column grid (6 on mobile). Landscapes get wide spans, two
// portraits in a row become a staggered pair, and positions rotate so the
// sequence doesn't repeat itself.

const WIDE = ["1 / -1", "3 / -1", "2 / span 6"];
const TALL = ["1 / span 4", "5 / span 4", "3 / span 4"];
const TALL_SM = ["1 / span 5", "2 / -1"];

const isTall = (image) => image.height >= image.width;
const pad = (n) => String(n).padStart(2, "0");

export function composeRows(images) {
  const rows = [];
  let wide = 0;
  let tall = 0;

  for (let i = 0; i < images.length; i++) {
    const a = images[i];
    const b = images[i + 1];

    if (isTall(a) && b && isTall(b)) {
      rows.push([
        { image: a, number: pad(i + 1), col: "1 / span 3", colSm: "1 / span 3" },
        { image: b, number: pad(i + 2), col: "5 / span 3", colSm: "4 / -1", drop: "6rem" },
      ]);
      i++; // b is placed too
    } else if (isTall(a)) {
      rows.push([
        {
          image: a,
          number: pad(i + 1),
          col: TALL[tall % TALL.length],
          colSm: TALL_SM[tall % TALL_SM.length],
        },
      ]);
      tall++;
    } else {
      rows.push([
        { image: a, number: pad(i + 1), col: WIDE[wide % WIDE.length], colSm: "1 / -1" },
      ]);
      wide++;
    }
  }

  return rows;
}
