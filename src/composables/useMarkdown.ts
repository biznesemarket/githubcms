import matter from "gray-matter";
import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";
import hljs from "highlight.js";

export interface MarkdownBlocks {
  [name: string]: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface MarkdownResult {
  frontmatter: Record<string, unknown>;
  html: string;
  blocks: MarkdownBlocks;
  faqItems: FaqItem[];
  readingTime: number;
}

// ⚠️ MarkdownIt config + extractBlocks + extractFaq дублируются с scripts/generate-content.mjs.
// При изменении логики парсинга — обновляй ОБА файла.
const markdown: MarkdownIt = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight(str: string, lang: string): string {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(str, { language: lang }).value;
      } catch (e) {
        if (import.meta.env.DEV) console.warn(`highlight.js error for language "${lang}":`, e);
      }
    }
    // Return escaped source instead of empty string for unknown languages
    return markdown.utils.escapeHtml(str);
  },
});

// ⚠️ SECURITY: This config MUST stay in sync with scripts/sanitize-config.mjs.
// The script version is the authoritative source for sanitize-html options.
// Both files share the same security posture — update BOTH when changing rules.
const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "section", "article", "details", "summary"]),
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    a: ["href", "name", "rel"],
    img: ["src", "alt", "width", "height", "loading"],
    "*": ["id", "class", "style"],
  },
  // Explicitly allow only https: and mailto: schemes on all URL attributes
  allowedSchemes: ["https", "mailto"],
  // Force rel="noopener noreferrer" on all links with target="_blank" behavior
  transformTags: {
    a: (tagName, attribs) => {
      if (attribs.target === "_blank") {
        attribs.rel = [attribs.rel, "noopener", "noreferrer"].filter(Boolean).join(" ");
        delete attribs.target;
      }
      return { tagName, attribs };
    },
  },
  allowedStyles: {
    "*": {
      // Colors — safe static values
      background: [/^#[0-9a-fA-F]{3,8}$/, /^rgba?\([\d,\s.]+\)$/, /^linear-gradient\(/, /^radial-gradient\(/, /^none$/],
      "background-color": [/^#[0-9a-fA-F]{3,8}$/, /^rgba?\([\d,\s.]+\)$/, /^transparent$/],
      // background-image: only data URIs and pixinlink.ru domain
      "background-image": [/^url\(['"]?data:image\//, /^url\(['"]?https:\/\/pixinlink\.ru\//, /^none$/, /^url\(['"]?https:\/\/placehold\.co\//],
      color: [/^#[0-9a-fA-F]{3,8}$/, /^rgba?\([\d,\s.]+\)$/, /^#fff$/, /^#ffffff$/],
      opacity: [/^[\d.]+$/],
      // Typography
      "font-size": [/^[\d.]+(px|rem|em|%)?$/],
      "font-weight": [/^[\d]+$/],
      // Dimensions
      width: [/^[\d.]+(px|%|rem|vw)?$/, /^auto$/, /^fit-content$/],
      height: [/^[\d.]+(px|%|rem|vh)?$/, /^auto$/, /^fit-content$/],
      "min-height": [/^[\d.]+(px|%|rem|vh)?$/],
      "min-width": [/^[\d.]+(px|%|rem|vw)?$/],
      "max-width": [/^[\d.]+(px|%|rem|vw)?$/],
      "max-height": [/^[\d.]+(px|%|rem|vh)?$/],
      // Spacing
      padding: [/^[\d.]+(px|rem|em|%)?(\s+[\d.]+(px|rem|em|%)?){0,3}$/],
      "padding-top": [/^[\d.]+(px|rem|em|%)?$/],
      "padding-right": [/^[\d.]+(px|rem|em|%)?$/],
      "padding-bottom": [/^[\d.]+(px|rem|em|%)?$/],
      "padding-left": [/^[\d.]+(px|rem|em|%)?$/],
      margin: [/^[\d.]+(px|rem|em|%)?(\s+[\d.]+(px|rem|em|%)?){0,3}$/, /^0 auto$/, /^auto$/],
      "margin-top": [/^[\d.]+(px|rem|em|%)?$/],
      "margin-right": [/^[\d.]+(px|rem|em|%)?$/],
      "margin-bottom": [/^[\d.]+(px|rem|em|%)?$/],
      "margin-left": [/^[\d.]+(px|rem|em|%)?$/],
      // Borders
      border: [/^[\d.]+(px)\s+(solid|dashed|dotted)\s+(#[0-9a-fA-F]{3,8}|rgba?\([\d,\s.]+\)|transparent)$/],
      "border-radius": [/^[\d.]+(px|%)?$/],
      "border-top": [/^[\d.]+(px)\s+(solid|dashed|dotted)\s+(#[0-9a-fA-F]{3,8}|rgba?\([\d,\s.]+\)|transparent)$/],
      "border-left": [/^[\d.]+(px)\s+(solid|dashed|dotted)\s+(#[0-9a-fA-F]{3,8}|rgba?\([\d,\s.]+\)|transparent)$/],
      "border-right": [/^[\d.]+(px)\s+(solid|dashed|dotted)\s+(#[0-9a-fA-F]{3,8}|rgba?\([\d,\s.]+\)|transparent)$/],
      "border-bottom": [/^[\d.]+(px)\s+(solid|dashed|dotted)\s+(#[0-9a-fA-F]{3,8}|rgba?\([\d,\s.]+\)|transparent)$/],
      // Layout — restricted positioning (no fixed/z-index overlay attacks)
      display: [/^(flex|grid|block|inline-block|inline-flex|inline|none)$/],
      flex: [/^[\d\s]*(px|rem|%)?(\s+[\d\s]*(px|rem|%)?){0,2}$/, /^1$/],
      "flex-basis": [/^[\d.]+(px|rem|%)?$/, /^auto$/],
      "flex-shrink": [/^[\d.]+$/],
      "flex-wrap": [/^(wrap|nowrap|wrap-reverse)$/],
      "flex-direction": [/^(row|column|row-reverse|column-reverse)$/],
      "grid-template-columns": [/^repeat\(/, /^[\d.]+(px|fr|rem|%)?(?:\s+[\d.]+(px|fr|rem|%)?)*$/, /^auto$/],
      "grid-template-rows": [/^[\d.]+(px|fr|rem|%)?(?:\s+[\d.]+(px|fr|rem|%)?)*$/],
      "grid-auto-flow": [/^(row|column|dense)$/],
      "align-items": [/^(center|flex-start|flex-end|stretch|baseline)$/],
      "justify-content": [/^(center|flex-start|flex-end|space-between|space-around|space-evenly)$/],
      gap: [/^[\d.]+(px|rem|%)?$/],
      // Positioning — only non-fixed, z-index capped
      position: [/^(relative|absolute|static|sticky)$/],
      top: [/^[\-\d.]+(px|rem|%)?$/],
      left: [/^[\-\d.]+(px|rem|%)?$/],
      right: [/^[\-\d.]+(px|rem|%)?$/],
      bottom: [/^[\-\d.]+(px|rem|%)?$/],
      "z-index": [/^\d{1,4}$/],
      overflow: [/^(hidden|auto|scroll|visible)$/],
      "object-fit": [/^(cover|contain|fill|none|scale-down)$/],
      "object-position": [/^[\d.]+(px|rem|%)?(\s+[\d.]+(px|rem|%)?)?$/],
      // Visual
      "box-shadow": [/^[\d\s.-]+(px)+\s+(#[0-9a-fA-F]{3,8}|rgba?\([\d,\s.]+\))$/],
      "text-align": [/^(left|center|right|justify)$/],
      "text-transform": [/^(uppercase|lowercase|capitalize|none)$/],
      "text-decoration": [/^(none|underline|line-through)$/],
      "letter-spacing": [/^[\d.]+(px|rem)?$/],
      "line-height": [/^[\d.]+$/],
      transition: [/^[\s\w\d.\-(),]+$/],
      transform: [/^(scale|translate|rotate)\(/, /^none$/],
      "backdrop-filter": [/^blur\(/],
      cursor: [/^(pointer|default|text|not-allowed)$/],
      "-webkit-background-clip": [/^(text|border-box|padding-box|content-box)$/],
      "-webkit-text-fill-color": [/^(#[0-9a-fA-F]{3,8}|rgba?\([\d,\s.]+\)|currentColor|inherit|initial)$/],
    },
  },
};

// ⚠️ СИНХРОНИЗАЦИЯ: дублируется с scripts/generate-content.mjs extractBlocks().
function extractBlocks(rawContent: string): MarkdownBlocks {
  const blocks: MarkdownBlocks = {};
  const markerRegex = /<!--\s*@block:\s*(\S+)\s*-->/gi;
  const parts = rawContent.split(markerRegex);

  for (let i = 1; i < parts.length; i += 2) {
    const name = parts[i];
    const content = (parts[i + 1] ?? "").trim();
    if (!content) {
      blocks[name] = "";
      continue;
    }
    const rendered = markdown.render(content);
    blocks[name] = sanitizeHtml(rendered, sanitizerOptions);
  }

  return blocks;
}

// ⚠️ СИНХРОНИЗАЦИЯ: дублируется с scripts/generate-content.mjs extractFaq().
function extractFaq(body: string): FaqItem[] {
  const items: FaqItem[] = [];
  const faqBlock = body.match(/(?:###?\s*FAQ|<!--\s*@block:\s*faq\s*-->)([\s\S]*?)(?=###\s|<!--\s*@block:|$)/i);

  if (!faqBlock) return items;

  const faqContent = faqBlock[1] || "";
  const qaRegex = /\*\*Q:\s*(.+?)\*\*\s*([\s\S]*?)(?=\*\*Q:\s*|$)/gi;
  let match;

  while ((match = qaRegex.exec(faqContent)) !== null) {
    items.push({
      question: match[1].trim(),
      answer: match[2].replace(/^\s*\*\*A:\s*\*\*?\s*/i, "").trim(),
    });
  }

  return items;
}

function computeReadingTime(text: string): number {
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export function useMarkdown(raw: string): MarkdownResult {
  const parsed = matter(raw);
  const body = parsed.content;

  const blocks = extractBlocks(body);
  const bodyWithoutBlocks = body.replace(/<!--\s*@block:\s*\S+\s*-->/g, "");

  const unsafeHtml = markdown.render(bodyWithoutBlocks);
  const html = sanitizeHtml(unsafeHtml, sanitizerOptions);

  const faqItems = extractFaq(bodyWithoutBlocks);
  const readingTime = computeReadingTime(bodyWithoutBlocks);

  return {
    frontmatter: parsed.data,
    html,
    blocks,
    faqItems,
    readingTime,
  };
}
