import type { ReactNode } from "react";

// A small renderer for the rel8 legal documents: headings, paragraphs,
// bullet lists (one level of nesting), blockquotes, **bold**, *italic*,
// `code` and [links](url). Enough for policy text; not general Markdown.

type Block =
  | { kind: "h"; level: number; text: string }
  | { kind: "p"; text: string }
  | { kind: "quote"; text: string }
  | { kind: "ul"; items: { text: string; children: string[] }[] };

function parse(src: string): Block[] {
  const blocks: Block[] = [];
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  let para: string[] = [];
  let list: Extract<Block, { kind: "ul" }> | null = null;
  const flush = () => {
    if (para.length) blocks.push({ kind: "p", text: para.join(" ") });
    para = [];
    if (list) blocks.push(list);
    list = null;
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flush();
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      flush();
      blocks.push({ kind: "h", level: h[1].length, text: h[2] });
      continue;
    }
    if (line.startsWith(">")) {
      flush();
      blocks.push({ kind: "quote", text: line.replace(/^>\s?/, "") });
      continue;
    }
    const top = line.match(/^[-*]\s+(.*)$/);
    const nested = line.match(/^\s{2,}[-*]\s+(.*)$/);
    if (top) {
      if (para.length) {
        blocks.push({ kind: "p", text: para.join(" ") });
        para = [];
      }
      list ??= { kind: "ul", items: [] };
      list.items.push({ text: top[1], children: [] });
      continue;
    }
    if (nested && list?.items.length) {
      list.items[list.items.length - 1].children.push(nested[1]);
      continue;
    }
    if (list?.items.length && /^\s{2,}\S/.test(line)) {
      // Continuation of the last list item (or of its last child).
      const item = list.items[list.items.length - 1];
      if (item.children.length) item.children[item.children.length - 1] += " " + line.trim();
      else item.text += " " + line.trim();
      continue;
    }
    if (list) {
      blocks.push(list);
      list = null;
    }
    para.push(line.trim());
  }
  flush();
  return blocks;
}

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|\[[A-Z][A-Z0-9 _/:,.-]*\])/g;
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(re)) {
    if (m.index! > last) out.push(text.slice(last, m.index));
    const t = m[0];
    const key = `${keyBase}-${i++}`;
    if (t.startsWith("**")) out.push(<strong key={key} className="font-semibold text-ink">{inline(t.slice(2, -2), key)}</strong>);
    else if (t.startsWith("`")) out.push(<code key={key} className="rounded bg-surface px-1.5 py-0.5 text-[0.9em]">{t.slice(1, -1)}</code>);
    else if (t.startsWith("[") && t.includes("](")) {
      const [, label, href] = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/)!;
      out.push(<a key={key} href={href} className="text-ocean-bright underline underline-offset-2 hover:text-ink">{label}</a>);
    } else if (t.startsWith("[")) {
      // An unfilled placeholder: only reachable in development (see rel8-legal.ts).
      out.push(<mark key={key} className="rounded bg-yellow-300 px-1 text-black">{t}</mark>);
    } else out.push(<em key={key}>{inline(t.slice(1, -1), key)}</em>);
    last = m.index! + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source }: { source: string }) {
  return (
    <div className="space-y-5 leading-relaxed text-ink-soft">
      {parse(source).map((b, n) => {
        const k = `b${n}`;
        switch (b.kind) {
          case "h":
            return b.level <= 2 ? (
              <h2 key={k} className="pt-6 text-2xl font-semibold tracking-tight text-ink">{inline(b.text, k)}</h2>
            ) : (
              <h3 key={k} className="pt-3 text-lg font-semibold text-ink">{inline(b.text, k)}</h3>
            );
          case "quote":
            return (
              <blockquote key={k} className="border-l-2 border-ocean pl-4 text-ink">{inline(b.text, k)}</blockquote>
            );
          case "ul":
            return (
              <ul key={k} className="list-disc space-y-2 pl-6 marker:text-ocean">
                {b.items.map((it, j) => (
                  <li key={j}>
                    {inline(it.text, `${k}-${j}`)}
                    {it.children.length > 0 && (
                      <ul className="mt-2 list-[circle] space-y-1.5 pl-6">
                        {it.children.map((c, x) => <li key={x}>{inline(c, `${k}-${j}-${x}`)}</li>)}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            );
          default:
            return <p key={k}>{inline(b.text, k)}</p>;
        }
      })}
    </div>
  );
}
