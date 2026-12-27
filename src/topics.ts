/**
 * The three topics of the blog. Each one owns a syllable of the name, and with
 * it a colour (see `.topic-*` in src/styles/theme.css). A post takes the look of
 * the first of its tags that matches a topic.
 */
export const topics = [
  {
    syllable: "ma",
    name: "Desarrollo agéntico",
    tag: "desarrollo-agentico",
    description:
      "Programar con agentes: qué se les puede delegar y qué conviene revisar.",
  },
  {
    syllable: "bu",
    name: "Harness",
    tag: "harness",
    description:
      "Todo lo que rodea al modelo: herramientas, contexto, permisos y memoria.",
  },
  {
    syllable: "vi",
    name: "Pipelines de agentes",
    tag: "pipelines-de-agentes",
    description:
      "Cómo repartir un trabajo entre varios agentes y verificar lo que entregan.",
  },
] as const;

export type Topic = (typeof topics)[number];

export function getTopic(tagSlugs: string[]): Topic {
  return topics.find(({ tag }) => tagSlugs.includes(tag)) ?? topics[0];
}
