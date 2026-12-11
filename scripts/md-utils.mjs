/**
 * Tiny Markdown helpers for docs → home (no heavy deps).
 */

/** @param {string} raw */
export function parseFrontmatter(raw) {
  const text = String(raw).replace(/^\uFEFF/, "");
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) {
    return { meta: {}, body: text };
  }
  const end = text.indexOf("\n---", 3);
  if (end < 0) return { meta: {}, body: text };
  const fence = text.slice(4, end);
  const body = text.slice(end + 4).replace(/^\r?\n/, "");
  /** @type {Record<string, string|number>} */
  const meta = {};
  for (const line of fence.split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!m) continue;
    const key = m[1];
    let val = m[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    const num = Number(val);
    meta[key] = Number.isFinite(num) && val !== "" && !/^0\d/.test(val) ? num : val;
  }
  return { meta, body };
}

/** Escape HTML text. */
export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Minimal Markdown → HTML (headings, paragraphs, lists, tables, code, links, bold/italic).
 * @param {string} md
 */
export function markdownToHtml(md) {
  const lines = String(md).replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;
  let inCode = false;
  let codeLang = "";
  let codeBuf = [];
  let listType = null;
  let listBuf = [];
  let para = [];

  const flushPara = () => {
    if (!para.length) return;
    const text = para.join(" ").trim();
    if (text) out.push(`<p>${inline(text)}</p>`);
    para = [];
  };
  const flushList = () => {
    if (!listType) return;
    const tag = listType === "ol" ? "ol" : "ul";
    out.push(`<${tag}>${listBuf.map((li) => `<li>${inline(li)}</li>`).join("")}</${tag}>`);
    listType = null;
    listBuf = [];
  };

  while (i < lines.length) {
    const line = lines[i];

    if (inCode) {
      if (line.startsWith("```")) {
        out.push(`<pre><code class="language-${esc(codeLang)}">${esc(codeBuf.join("\n"))}</code></pre>`);
        inCode = false;
        codeBuf = [];
        codeLang = "";
      } else {
        codeBuf.push(line);
      }
      i += 1;
      continue;
    }

    if (line.startsWith("```")) {
      flushPara();
      flushList();
      inCode = true;
      codeLang = line.slice(3).trim();
      i += 1;
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flushPara();
      flushList();
      const level = heading[1].length;
      out.push(`<h${level}>${inline(heading[2].trim())}</h${level}>`);
      i += 1;
      continue;
    }

    if (/^\|(.+)\|$/.test(line) && i + 1 < lines.length && /^\|[\s-:|]+\|$/.test(lines[i + 1])) {
      flushPara();
      flushList();
      const header = line
        .slice(1, -1)
        .split("|")
        .map((c) => c.trim());
      i += 2;
      const rows = [];
      while (i < lines.length && /^\|(.+)\|$/.test(lines[i])) {
        rows.push(
          lines[i]
            .slice(1, -1)
            .split("|")
            .map((c) => c.trim()),
        );
        i += 1;
      }
      out.push(
        `<div class="docs-table-wrap"><table><thead><tr>${header
          .map((c) => `<th>${inline(c)}</th>`)
          .join("")}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
          .join("")}</tbody></table></div>`,
      );
      continue;
    }

    const ul = line.match(/^[-*]\s+(.+)$/);
    if (ul) {
      flushPara();
      if (listType && listType !== "ul") flushList();
      listType = "ul";
      listBuf.push(ul[1]);
      i += 1;
      continue;
    }
    const ol = line.match(/^\d+\.\s+(.+)$/);
    if (ol) {
      flushPara();
      if (listType && listType !== "ol") flushList();
      listType = "ol";
      listBuf.push(ol[1]);
      i += 1;
      continue;
    }

    if (!line.trim()) {
      flushPara();
      flushList();
      i += 1;
      continue;
    }

    flushList();
    para.push(line.trim());
    i += 1;
  }
  flushPara();
  flushList();
  if (inCode) {
    out.push(`<pre><code>${esc(codeBuf.join("\n"))}</code></pre>`);
  }
  return out.join("\n");
}

/** @param {string} text */
function inline(text) {
  let s = esc(text);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return s;
}

/**
 * Pull ## Meaning / ## Light / ## Dark sections from family docs.
 * @param {string} body
 */
export function parseFamilySections(body) {
  /** @type {Record<string, string>} */
  const sections = {};
  let current = null;
  const buf = [];
  const flush = () => {
    if (current) sections[current] = buf.join("\n").trim();
    buf.length = 0;
  };
  for (const line of String(body).replace(/\r\n/g, "\n").split("\n")) {
    const h = line.match(/^##\s+(Meaning|Light|Dark|Note)\s*$/i);
    if (h) {
      flush();
      current = h[1].toLowerCase();
      continue;
    }
    if (current) buf.push(line);
  }
  flush();
  return {
    meaning: sections.meaning || "",
    light: sections.light || null,
    dark: sections.dark || null,
    note: sections.note || null,
  };
}
