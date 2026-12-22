// Mirror pi.transcript's quotedValue. The built-in Quote callback only accepts
// whole answers, so selections need the same composer segments here.
export type QuoteChip = { kind: "quote"; id: string; label: string; text: string };

export function quote(selection: string): (string | QuoteChip)[] {
  const text = selection.trim().replace(/\r\n?/g, "\n");
  if (!text) return [];
  const lines = text.split("\n");
  if (text.length <= 200 && lines.length <= 3) {
    const markdown = lines.map(line => line ? `> ${line}` : ">").join("\n");
    return [`${markdown}\n\n`];
  }

  const preview = text.replace(/\s+/g, " ");
  const label = preview.length > 200 ? `${preview.slice(0, 199).replace(/[\uD800-\uDBFF]$/, "")}…` : preview;
  return [{ kind: "quote", id: `quote:selection:${crypto.randomUUID()}`, label, text }, "\n"];
}
