/** The six letters of the name, drawn on a 100-unit grid. */
const LETTERS = {
  m: {
    width: 160,
    d: "M0 100V40A40 40 0 0 1 80 40A40 40 0 0 1 160 40V100H130V46A10 10 0 0 0 110 46V100H50V46A10 10 0 0 0 30 46V100Z",
  },
  a: {
    width: 100,
    d: "M50 0A50 50 0 0 0 50 100H100V0ZM50 34A16 16 0 1 1 50 66A16 16 0 1 1 50 34Z",
  },
  b: {
    width: 100,
    d: "M0 -60H34V0H50A50 50 0 0 1 50 100H0ZM50 34A16 16 0 1 0 50 66A16 16 0 1 0 50 34Z",
  },
  u: {
    width: 100,
    d: "M0 0H38V48A12 12 0 0 0 62 48V0H100V50A50 50 0 0 1 0 50Z",
  },
  v: { width: 112, d: "M0 0H40L56 40L72 0H112L72 100H40Z" },
  i: {
    width: 40,
    d: "M0 0H40V100H0ZM20 -60A22 22 0 1 1 20 -16A22 22 0 1 1 20 -60Z",
  },
} as const;

const GAP = 8;

export function layoutLetters(text: string) {
  let x = 0;
  const letters = [...text].map(char => {
    const letter = LETTERS[char as keyof typeof LETTERS];
    const placed = { d: letter.d, x };
    x += letter.width + GAP;
    return placed;
  });
  return { letters, width: x - GAP };
}
