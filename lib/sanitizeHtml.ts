const ALLOWED_TAGS = new Set([
  "b",
  "strong",
  "i",
  "em",
  "u",
  "span",
  "a",
  "br",
  "p",
  "div",
  "ul",
  "ol",
  "li",
]);

export function sanitizeRichHtml(input: string): string {
  if (!input) return "";

  let html = input
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");

  html = html.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, (match, rawTag: string, rawAttrs: string) => {
    const tag = rawTag.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) {
      return "";
    }
    if (match.startsWith("</")) {
      return `</${tag}>`;
    }

    const keptAttrs: string[] = [];

    if (tag === "a") {
      const hrefMatch = rawAttrs.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      const href = (hrefMatch?.[1] || hrefMatch?.[2] || "").trim();
      if (/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(href)) {
        keptAttrs.push(`href="${href.replace(/"/g, "&quot;")}"`);
        if (/^https?:\/\//i.test(href)) {
          keptAttrs.push('target="_blank"', 'rel="noopener noreferrer"');
        }
      }
    }

    const styleMatch = rawAttrs.match(/style\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if (styleMatch) {
      const styleText = styleMatch[1] || styleMatch[2] || "";
      const safeRules: string[] = [];
      for (const declaration of styleText.split(";")) {
        const [prop, val] = declaration.split(":").map((part) => part?.trim());
        if (!prop || !val) continue;
        const lowerProp = prop.toLowerCase();
        if (
          lowerProp === "color" &&
          /^(#[0-9a-fA-F]{3,8}|rgb\([0-9,\s]+\))$/.test(val)
        ) {
          safeRules.push(`color:${val}`);
        }
        if (lowerProp === "text-align" && /^(left|center|right|justify)$/.test(val)) {
          safeRules.push(`text-align:${val}`);
        }
      }
      if (safeRules.length > 0) {
        keptAttrs.push(`style="${safeRules.join(";")}"`);
      }
    }

    const attrString = keptAttrs.length > 0 ? ` ${keptAttrs.join(" ")}` : "";
    return `<${tag}${attrString}>`;
  });

  return html;
}
