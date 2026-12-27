import { fontData, experimental_getFontFileURL } from "astro:assets";
import satori from "satori";
import sharp from "sharp";
import type { Topic } from "@/topics";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";
import { layoutLetters } from "@/utils/glyphs";

/** Same colours as `.topic-*` in src/styles/theme.css */
const COLORS: Record<
  Topic["syllable"],
  { ground: string; glyph: string; ink: string }
> = {
  ma: { ground: "#ff9f80", glyph: "#0c3d49", ink: "#0b2a32" },
  bu: { ground: "#0f4c5a", glyph: "#ff9f80", ink: "#ffffff" },
  vi: { ground: "#dbe8ea", glyph: "#0c3d49", ink: "#0b2a32" },
};

async function loadFont(weight: number, requestUrl: URL) {
  const path = getFontPathByWeight(
    fontData["--font-schibsted-grotesk"],
    weight
  );
  if (path === undefined) throw new Error("Cannot find the font path.");
  const response = await fetch(experimental_getFontFileURL(path, requestUrl));
  return response.arrayBuffer();
}

const lettering = (
  text: string,
  {
    x,
    bottom,
    scale,
    fill,
  }: Record<"x" | "bottom" | "scale", number> & {
    fill: string;
  }
) =>
  layoutLetters(text)
    .letters.map(
      ({ d, x: offset }) =>
        `<path fill="${fill}" fill-rule="evenodd" transform="translate(${x + offset * scale} ${bottom - 100 * scale}) scale(${scale})" d="${d}"/>`
    )
    .join("");

const toPng = async (svg: string) => {
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};

/** Social preview of the site: the three syllables, edge to edge. */
export function renderSiteOgImage(): Promise<Response> {
  const tiles = (["ma", "bu", "vi"] as const).map((syllable, i) => {
    const { ground, glyph } = COLORS[syllable];
    return (
      `<rect x="${i * 400}" width="400" height="630" fill="${ground}"/>` +
      lettering(syllable, {
        x: i * 400 + 40,
        bottom: 470,
        scale: 1.19,
        fill: glyph,
      })
    );
  });
  return toPng(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${tiles.join("")}</svg>`
  );
}

/** Social preview of a post: the colour and syllable of its topic, and its title. */
export async function renderPostOgImage(
  { topic, title, author }: { topic: Topic; title: string; author: string },
  requestUrl: URL
): Promise<Response> {
  const { ground, glyph, ink } = COLORS[topic.syllable];
  const [regular, semibold] = await Promise.all([
    loadFont(400, requestUrl),
    loadFont(600, requestUrl),
  ]);

  const svg = await satori(
    {
      key: null,
      type: "div",
      props: {
        style: {
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          padding: "290px 64px 56px",
          background: ground,
          color: ink,
          fontFamily: "Schibsted Grotesk",
        },
        children: [
          {
            type: "div",
            props: {
              style: {
                maxHeight: 216,
                overflow: "hidden",
                fontWeight: 600,
                fontSize: title.length > 44 ? 58 : 76,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
              },
              children: title,
            },
          },
          {
            type: "div",
            props: {
              style: { marginTop: 24, fontSize: 32 },
              children: `mabuvi, ${author}`,
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: [
        { name: "Schibsted Grotesk", data: regular, weight: 400 },
        { name: "Schibsted Grotesk", data: semibold, weight: 600 },
      ],
    }
  );

  return toPng(
    svg.replace(
      /<\/svg>$/,
      `${lettering(topic.syllable, { x: 64, bottom: 236, scale: 1.05, fill: glyph })}</svg>`
    )
  );
}
