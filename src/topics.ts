/**
 * The three topics of the blog. Each one owns a syllable of the name, and with
 * it a colour (see `.topic-*` in src/styles/theme.css). A post takes the look of
 * the first of its tags that matches a topic.
 */
export const topics = [
  { syllable: "ma", name: "Desarrollo agéntico", tag: "desarrollo-agentico" },
  { syllable: "bu", name: "Harness", tag: "harness" },
  { syllable: "vi", name: "Pipelines de agentes", tag: "pipelines-de-agentes" },
] as const;

export type Topic = (typeof topics)[number];

export function getTopic(tagSlugs: string[]): Topic {
  return topics.find(({ tag }) => tagSlugs.includes(tag)) ?? topics[0];
}
