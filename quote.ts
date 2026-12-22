// Matches the transcript's persisted quote chip. The composer expands the full
// text to a blockquote on send; only the preview is flattened and shortened.
export function quote(text: string) {
  const excerpt = text.trim().replace(/\r\n?/g, "\n");
  const preview = excerpt.replace(/\s+/g, " ");
  return {
    kind: "quote" as const,
    id: `quote:selection:${crypto.randomUUID()}`,
    label: preview.length > 200 ? `${preview.slice(0, 199).replace(/[\uD800-\uDBFF]$/, "")}…` : preview,
    text: excerpt,
  };
}
