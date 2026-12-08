// src/theme.ts
var DEFAULTS = {
  bg: "#FFFFFF",
  fg: "#27272A"
};
var MIX = {
  /** Primary text: near-full fg */
  text: 100,
  // just use --fg directly
  /** Secondary text (group headers): fg mixed at 60% */
  textSec: 60,
  /** Muted text (edge labels, notes): fg mixed at 40% */
  textMuted: 40,
  /** Faint text (de-emphasized): fg mixed at 25% */
  textFaint: 25,
  /** Edge/connector lines: fg mixed at 50% for clear visibility */
  line: 50,
  /** Arrow head fill: fg mixed at 85% for clear visibility */
  arrow: 85,
  /** Node fill tint: fg mixed at 3% */
  nodeFill: 3,
  /** Node/group stroke: fg mixed at 20% */
  nodeStroke: 20,
  /** Group header band tint: fg mixed at 5% */
  groupHeader: 5,
  /** Inner divider strokes: fg mixed at 12% */
  innerStroke: 12,
  /** Key badge background opacity (ER diagrams) */
  keyBadge: 10
};
var THEMES = {
  "zinc-light": {
    bg: "#FFFFFF",
    fg: "#27272A"
  },
  "zinc-dark": {
    bg: "#18181B",
    fg: "#FAFAFA"
  },
  "tokyo-night": {
    bg: "#1a1b26",
    fg: "#a9b1d6",
    line: "#3d59a1",
    accent: "#7aa2f7",
    muted: "#565f89"
  },
  "tokyo-night-storm": {
    bg: "#24283b",
    fg: "#a9b1d6",
    line: "#3d59a1",
    accent: "#7aa2f7",
    muted: "#565f89"
  },
  "tokyo-night-light": {
    bg: "#d5d6db",
    fg: "#343b58",
    line: "#34548a",
    accent: "#34548a",
    muted: "#9699a3"
  },
  "catppuccin-mocha": {
    bg: "#1e1e2e",
    fg: "#cdd6f4",
    line: "#585b70",
    accent: "#cba6f7",
    muted: "#6c7086"
  },
  "catppuccin-latte": {
    bg: "#eff1f5",
    fg: "#4c4f69",
    line: "#9ca0b0",
    accent: "#8839ef",
    muted: "#9ca0b0"
  },
  "nord": {
    bg: "#2e3440",
    fg: "#d8dee9",
    line: "#4c566a",
    accent: "#88c0d0",
    muted: "#616e88"
  },
  "nord-light": {
    bg: "#eceff4",
    fg: "#2e3440",
    line: "#aab1c0",
    accent: "#5e81ac",
    muted: "#7b88a1"
  },
  "dracula": {
    bg: "#282a36",
    fg: "#f8f8f2",
    line: "#6272a4",
    accent: "#bd93f9",
    muted: "#6272a4"
  },
  "github-light": {
    bg: "#ffffff",
    fg: "#1f2328",
    line: "#d1d9e0",
    accent: "#0969da",
    muted: "#59636e"
  },
  "github-dark": {
    bg: "#0d1117",
    fg: "#e6edf3",
    line: "#3d444d",
    accent: "#4493f8",
    muted: "#9198a1"
  },
  "solarized-light": {
    bg: "#fdf6e3",
    fg: "#657b83",
    line: "#93a1a1",
    accent: "#268bd2",
    muted: "#93a1a1"
  },
  "solarized-dark": {
    bg: "#002b36",
    fg: "#839496",
    line: "#586e75",
    accent: "#268bd2",
    muted: "#586e75"
  },
  "one-dark": {
    bg: "#282c34",
    fg: "#abb2bf",
    line: "#4b5263",
    accent: "#c678dd",
    muted: "#5c6370"
  }
};
function fromShikiTheme(theme) {
  const c = theme.colors ?? {};
  const dark = theme.type === "dark";
  const tokenColor = (scope) => theme.tokenColors?.find(
    (t) => Array.isArray(t.scope) ? t.scope.includes(scope) : t.scope === scope
  )?.settings?.foreground;
  return {
    bg: c["editor.background"] ?? (dark ? "#1e1e1e" : "#ffffff"),
    fg: c["editor.foreground"] ?? (dark ? "#d4d4d4" : "#333333"),
    line: c["editorLineNumber.foreground"] ?? void 0,
    accent: c["focusBorder"] ?? tokenColor("keyword") ?? void 0,
    muted: tokenColor("comment") ?? c["editorLineNumber.foreground"] ?? void 0,
    surface: c["editor.selectionBackground"] ?? void 0,
    border: c["editorWidget.border"] ?? void 0
  };
}
function buildStyleBlock(font, hasMonoFont) {
  const fontImports = [
    `@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(font)}:wght@400;500;600;700&amp;display=swap');`,
    ...hasMonoFont ? [`@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&amp;display=swap');`] : []
  ];
  const derivedVars = `
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) ${MIX.textSec}%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) ${MIX.textMuted}%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) ${MIX.textFaint}%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) ${MIX.line}%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) ${MIX.arrow}%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) ${MIX.nodeFill}%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) ${MIX.nodeStroke}%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) ${MIX.groupHeader}%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) ${MIX.innerStroke}%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) ${MIX.keyBadge}%, var(--bg));`;
  return [
    "<style>",
    `  ${fontImports.join("\n  ")}`,
    `  text { font-family: '${font}', system-ui, sans-serif; }`,
    ...hasMonoFont ? [`  .mono { font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', ui-monospace, monospace; }`] : [],
    `  svg {${derivedVars}`,
    `  }`,
    "</style>"
  ].join("\n");
}
function svgOpenTag(width, height, colors, transparent) {
  const vars = [
    `--bg:${colors.bg}`,
    `--fg:${colors.fg}`,
    colors.line ? `--line:${colors.line}` : "",
    colors.accent ? `--accent:${colors.accent}` : "",
    colors.muted ? `--muted:${colors.muted}` : "",
    colors.surface ? `--surface:${colors.surface}` : "",
    colors.border ? `--border:${colors.border}` : ""
  ].filter(Boolean).join(";");
  const bgStyle = transparent ? "" : ";background:var(--bg)";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="${vars}${bgStyle}">`;
}

// src/text-metrics.ts
var activeMeasurer;
function withTextMeasurer(measurer, draw) {
  const previous = activeMeasurer;
  activeMeasurer = measurer;
  try {
    return draw();
  } finally {
    activeMeasurer = previous;
  }
}
function measureWithActive(text7, style) {
  return activeMeasurer?.(text7, style);
}
var NARROW_CHARS = /* @__PURE__ */ new Set(["i", "l", "t", "f", "j", "I", "1", "!", "|", ".", ",", ":", ";", "'"]);
var WIDE_CHARS = /* @__PURE__ */ new Set(["W", "M", "w", "m", "@", "%"]);
var VERY_WIDE_CHARS = /* @__PURE__ */ new Set(["W", "M"]);
var SEMI_NARROW_PUNCT = /* @__PURE__ */ new Set(["(", ")", "[", "]", "{", "}", "/", "\\", "-", '"', "`"]);
function isCombiningMark(code) {
  return code >= 768 && code <= 879 || code >= 6832 && code <= 6911 || code >= 7616 && code <= 7679 || code >= 8400 && code <= 8447 || code >= 65056 && code <= 65071;
}
function isFullwidth(code) {
  return code >= 4352 && code <= 4447 || // Hangul Jamo
  code >= 11904 && code <= 12031 || // CJK Radicals Supplement
  code >= 12032 && code <= 12255 || // Kangxi Radicals
  code >= 12288 && code <= 12351 || // CJK Symbols and Punctuation
  code >= 12352 && code <= 12447 || // Hiragana
  code >= 12448 && code <= 12543 || // Katakana
  code >= 12544 && code <= 12591 || // Bopomofo
  code >= 12592 && code <= 12687 || // Hangul Compatibility Jamo
  code >= 12688 && code <= 12799 || // Kanbun + extensions
  code >= 12800 && code <= 13311 || // Enclosed CJK + Compatibility
  code >= 13312 && code <= 19903 || // CJK Extension A
  code >= 19968 && code <= 40959 || // CJK Unified Ideographs
  code >= 44032 && code <= 55215 || // Hangul Syllables
  code >= 63744 && code <= 64255 || // CJK Compatibility Ideographs
  code >= 65280 && code <= 65376 || // Fullwidth ASCII
  code >= 65504 && code <= 65510 || // Fullwidth symbols
  code >= 131072;
}
var EMOJI_REGEX = /\p{Emoji_Presentation}|\p{Extended_Pictographic}/u;
function isEmoji(char) {
  return EMOJI_REGEX.test(char);
}
function getCharWidth(char) {
  const code = char.codePointAt(0);
  if (code === void 0) return 0;
  if (isCombiningMark(code)) return 0;
  if (isFullwidth(code) || isEmoji(char)) return 2;
  if (char === " ") return 0.3;
  if (VERY_WIDE_CHARS.has(char)) return 1.5;
  if (WIDE_CHARS.has(char)) return 1.2;
  if (NARROW_CHARS.has(char)) return 0.4;
  if (SEMI_NARROW_PUNCT.has(char)) return 0.5;
  if (char === "r") return 0.8;
  if (code >= 65 && code <= 90) return 1.2;
  if (code >= 48 && code <= 57) return 1;
  return 1;
}
function measureTextWidth(text7, fontSize, fontWeight) {
  const minPadding = fontSize * 0.15;
  const measured = measureWithActive(text7, { fontSize, fontWeight, mono: false });
  if (measured !== void 0) return measured + minPadding;
  const baseRatio = fontWeight >= 600 ? 0.6 : fontWeight >= 500 ? 0.57 : 0.54;
  let totalWidth = 0;
  for (const char of text7) {
    totalWidth += getCharWidth(char);
  }
  return totalWidth * fontSize * baseRatio + minPadding;
}
var LINE_HEIGHT_RATIO = 1.3;
function measureMultilineText(text7, fontSize, fontWeight) {
  const lines = text7.split("\n");
  const lineHeight = fontSize * LINE_HEIGHT_RATIO;
  let maxWidth = 0;
  for (const line2 of lines) {
    const plain = line2.replace(/<\/?(?:b|strong|i|em|u|s|del)\s*>/gi, "");
    const w = measureTextWidth(plain, fontSize, fontWeight);
    if (w > maxWidth) maxWidth = w;
  }
  return {
    width: maxWidth,
    height: lines.length * lineHeight,
    lines,
    lineHeight
  };
}

// src/multiline-utils.ts
function normalizeBrTags(label) {
  const unquoted = label.startsWith('"') && label.endsWith('"') ? label.slice(1, -1) : label;
  return unquoted.replace(/<br\s*\/?>/gi, "\n").replace(/\\n/g, "\n").replace(/<\/?(?:sub|sup|small|mark)\s*>/gi, "").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(?<!\*)\*([^\s*](?:[^*]*[^\s*])?)\*(?!\*)/g, "<i>$1</i>").replace(/~~(.+?)~~/g, "<s>$1</s>");
}
function escapeXml(text7) {
  return text7.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
var FORMAT_TAG_REGEX = /<(\/)?(?:(b|strong)|(i|em)|(u)|(s|del))\s*>/gi;
function parseInlineFormatting(line2) {
  const segments = [];
  let bold = false, italic = false, underline = false, strikethrough = false;
  let lastIndex = 0;
  FORMAT_TAG_REGEX.lastIndex = 0;
  let match;
  while ((match = FORMAT_TAG_REGEX.exec(line2)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: line2.slice(lastIndex, match.index), bold, italic, underline, strikethrough });
    }
    lastIndex = match.index + match[0].length;
    const isClosing = Boolean(match[1]);
    if (match[2]) bold = !isClosing;
    else if (match[3]) italic = !isClosing;
    else if (match[4]) underline = !isClosing;
    else if (match[5]) strikethrough = !isClosing;
  }
  if (lastIndex < line2.length) {
    segments.push({ text: line2.slice(lastIndex), bold, italic, underline, strikethrough });
  }
  return segments;
}
var HAS_FORMAT_TAGS = /<\/?(?:b|strong|i|em|u|s|del)\s*>/i;
function renderLineContent(line2) {
  if (!HAS_FORMAT_TAGS.test(line2)) return escapeXml(line2);
  const segments = parseInlineFormatting(line2);
  if (segments.length === 0) return "";
  const allPlain = segments.every((s) => !s.bold && !s.italic && !s.underline && !s.strikethrough);
  if (allPlain) return segments.map((s) => escapeXml(s.text)).join("");
  return segments.map((seg) => {
    const escaped = escapeXml(seg.text);
    if (!seg.bold && !seg.italic && !seg.underline && !seg.strikethrough) return escaped;
    const attrs = [];
    if (seg.bold) attrs.push('font-weight="bold"');
    if (seg.italic) attrs.push('font-style="italic"');
    const deco = [];
    if (seg.underline) deco.push("underline");
    if (seg.strikethrough) deco.push("line-through");
    if (deco.length) attrs.push(`text-decoration="${deco.join(" ")}"`);
    return `<tspan ${attrs.join(" ")}>${escaped}</tspan>`;
  }).join("");
}
function renderMultilineText(text7, cx, cy, fontSize, attrs, baselineShift = 0.35) {
  const lines = text7.split("\n");
  if (lines.length === 1) {
    const dy = fontSize * baselineShift;
    return `<text x="${cx}" y="${cy}" ${attrs} dy="${dy}">${renderLineContent(text7)}</text>`;
  }
  const lineHeight = fontSize * LINE_HEIGHT_RATIO;
  const firstDy = -((lines.length - 1) / 2) * lineHeight + fontSize * baselineShift;
  const tspans = lines.map((line2, i) => {
    const dy = i === 0 ? firstDy : lineHeight;
    return `<tspan x="${cx}" dy="${dy}">${renderLineContent(line2)}</tspan>`;
  }).join("");
  return `<text x="${cx}" y="${cy}" ${attrs}>${tspans}</text>`;
}
function renderMultilineTextWithBackground(text7, cx, cy, textWidth2, textHeight, fontSize, padding, textAttrs, bgAttrs) {
  const bgWidth = textWidth2 + padding * 2;
  const bgHeight = textHeight + padding * 2;
  const rect = `<rect x="${cx - bgWidth / 2}" y="${cy - bgHeight / 2}" width="${bgWidth}" height="${bgHeight}" ${bgAttrs} />`;
  const textEl = renderMultilineText(text7, cx, cy, fontSize, textAttrs);
  return `${rect}
${textEl}`;
}

// src/parser.ts
function parseMermaid(text7) {
  const lines = text7.split("\n").map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%"));
  if (lines.length === 0) {
    throw new Error("Empty mermaid diagram");
  }
  const header = lines[0];
  if (/^stateDiagram(-v2)?\s*$/i.test(header)) {
    return parseStateDiagram(lines);
  }
  return parseFlowchart(lines);
}
function parseFlowchart(lines) {
  const headerMatch = lines[0].match(/^(?:graph|flowchart)\s+(TD|TB|LR|BT|RL)\s*$/i);
  if (!headerMatch) {
    throw new Error(`Invalid mermaid header: "${lines[0]}". Expected "graph TD", "flowchart LR", "stateDiagram-v2", etc.`);
  }
  const direction = headerMatch[1].toUpperCase();
  const graph = {
    direction,
    nodes: /* @__PURE__ */ new Map(),
    edges: [],
    subgraphs: [],
    classDefs: /* @__PURE__ */ new Map(),
    classAssignments: /* @__PURE__ */ new Map(),
    nodeStyles: /* @__PURE__ */ new Map(),
    linkStyles: /* @__PURE__ */ new Map()
  };
  const subgraphStack = [];
  for (let i = 1; i < lines.length; i++) {
    const line2 = lines[i];
    const classDefMatch = line2.match(/^classDef\s+(\w+)\s+(.+)$/);
    if (classDefMatch) {
      const name = classDefMatch[1];
      const propsStr = classDefMatch[2];
      const props = parseStyleProps(propsStr);
      graph.classDefs.set(name, props);
      continue;
    }
    const classAssignMatch = line2.match(/^class\s+([\w,-]+)\s+(\w+)$/);
    if (classAssignMatch) {
      const nodeIds = classAssignMatch[1].split(",").map((s) => s.trim());
      const className = classAssignMatch[2];
      for (const id of nodeIds) {
        graph.classAssignments.set(id, className);
      }
      continue;
    }
    const styleMatch = line2.match(/^style\s+([\w,-]+)\s+(.+)$/);
    if (styleMatch) {
      const nodeIds = styleMatch[1].split(",").map((s) => s.trim());
      const props = parseStyleProps(styleMatch[2]);
      for (const id of nodeIds) {
        graph.nodeStyles.set(id, { ...graph.nodeStyles.get(id), ...props });
      }
      continue;
    }
    const linkStyleMatch = line2.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/);
    if (linkStyleMatch) {
      const target = linkStyleMatch[1].trim();
      const props = parseStyleProps(linkStyleMatch[2]);
      if (target === "default") {
        graph.linkStyles.set("default", { ...graph.linkStyles.get("default"), ...props });
      } else {
        const indices = target.split(",").map((s) => parseInt(s.trim(), 10));
        for (const idx of indices) {
          if (!isNaN(idx)) {
            graph.linkStyles.set(idx, { ...graph.linkStyles.get(idx), ...props });
          }
        }
      }
      continue;
    }
    const dirMatch = line2.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i);
    if (dirMatch && subgraphStack.length > 0) {
      subgraphStack[subgraphStack.length - 1].direction = dirMatch[1].toUpperCase();
      continue;
    }
    const subgraphMatch = line2.match(/^subgraph\s+(.+)$/);
    if (subgraphMatch) {
      const rest = subgraphMatch[1].trim();
      const bracketMatch = rest.match(/^([\w-]+)\s*\[(.+)\]$/);
      let id;
      let label;
      if (bracketMatch) {
        id = bracketMatch[1];
        label = normalizeBrTags(bracketMatch[2]);
      } else {
        label = normalizeBrTags(rest);
        id = rest.replace(/\s+/g, "_").replace(/[^\w]/g, "");
      }
      const sg = { id, label, nodeIds: [], children: [] };
      subgraphStack.push(sg);
      continue;
    }
    if (line2 === "end") {
      const completed = subgraphStack.pop();
      if (completed) {
        if (subgraphStack.length > 0) {
          subgraphStack[subgraphStack.length - 1].children.push(completed);
        } else {
          graph.subgraphs.push(completed);
        }
      }
      continue;
    }
    parseEdgeLine(line2, graph, subgraphStack);
  }
  return graph;
}
function parseStateDiagram(lines) {
  const graph = {
    direction: "TD",
    nodes: /* @__PURE__ */ new Map(),
    edges: [],
    subgraphs: [],
    classDefs: /* @__PURE__ */ new Map(),
    classAssignments: /* @__PURE__ */ new Map(),
    nodeStyles: /* @__PURE__ */ new Map(),
    linkStyles: /* @__PURE__ */ new Map()
  };
  const compositeStack = [];
  const compositeStateIds = /* @__PURE__ */ new Set();
  let startCount = 0;
  let endCount = 0;
  const pendingPseudostates = /* @__PURE__ */ new Map();
  const ensureUsedState = (id) => {
    const pending = pendingPseudostates.get(id);
    if (pending === void 0) {
      ensureStateNode(graph, compositeStack, id);
      return;
    }
    pendingPseudostates.delete(id);
    graph.nodes.set(id, { id, label: "", shape: pending.shape });
    pending.composite?.nodeIds.push(id);
  };
  const noteEdges = [];
  for (let i = 1; i < lines.length; i++) {
    const line2 = lines[i];
    const noteMatch = line2.match(/^note\s+(left|right)\s+of\s+([^:\s-]+)\s*(?::\s*(.*))?$/i);
    if (noteMatch) {
      const position = noteMatch[1].toLowerCase();
      const stateId = noteMatch[2];
      let text7 = noteMatch[3]?.trim();
      if (text7 === void 0) {
        const body = [];
        while (++i < lines.length && !/^end\s+note$/i.test(lines[i])) body.push(lines[i]);
        if (i >= lines.length) throw new Error(`Note on "${stateId}" without "end note"`);
        text7 = body.join("\n");
      }
      if (!compositeStateIds.has(stateId)) ensureUsedState(stateId);
      const noteId = `${stateId}----note-${noteEdges.length}`;
      registerStateNode(graph, compositeStack, { id: noteId, label: normalizeBrTags(text7), shape: "note" });
      const [source, target] = position === "left" ? [noteId, stateId] : [stateId, noteId];
      noteEdges.push({ source, target, style: "dotted", hasArrowStart: false, hasArrowEnd: false });
      continue;
    }
    const dirMatch = line2.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i);
    if (dirMatch) {
      if (compositeStack.length > 0) {
        compositeStack[compositeStack.length - 1].direction = dirMatch[1].toUpperCase();
      } else {
        graph.direction = dirMatch[1].toUpperCase();
      }
      continue;
    }
    const linkStyleMatch = line2.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/);
    if (linkStyleMatch) {
      const target = linkStyleMatch[1].trim();
      const props = parseStyleProps(linkStyleMatch[2]);
      if (target === "default") {
        graph.linkStyles.set("default", { ...graph.linkStyles.get("default"), ...props });
      } else {
        const indices = target.split(",").map((s) => parseInt(s.trim(), 10));
        for (const idx of indices) {
          if (!isNaN(idx)) {
            graph.linkStyles.set(idx, { ...graph.linkStyles.get(idx), ...props });
          }
        }
      }
      continue;
    }
    const compositeMatch = line2.match(/^state\s+(?:"([^"]+)"\s+as\s+)?([\w\p{L}]+)\s*\{$/u);
    if (compositeMatch) {
      const label = compositeMatch[1] ?? compositeMatch[2];
      const id = compositeMatch[2];
      const sg = { id, label, nodeIds: [], children: [] };
      compositeStack.push(sg);
      compositeStateIds.add(id);
      graph.nodes.delete(id);
      continue;
    }
    if (line2 === "}") {
      const completed = compositeStack.pop();
      if (completed) {
        if (compositeStack.length > 0) {
          compositeStack[compositeStack.length - 1].children.push(completed);
        } else {
          graph.subgraphs.push(completed);
        }
      }
      continue;
    }
    const pseudoMatch = line2.match(/^state\s+(.+?)\s*(?:<<(fork|join|choice)>>|\[\[(fork|join|choice)\]\])$/i);
    if (pseudoMatch) {
      const id = pseudoMatch[1];
      const kind = (pseudoMatch[2] ?? pseudoMatch[3]).toLowerCase();
      const shape = kind === "choice" ? "state-choice" : "state-fork";
      const existing = graph.nodes.get(id);
      if (existing) {
        existing.shape = shape;
        existing.label = "";
      } else {
        pendingPseudostates.set(id, { shape, composite: compositeStack[compositeStack.length - 1] });
      }
      continue;
    }
    const stateAliasMatch = line2.match(/^state\s+"([^"]+)"\s+as\s+([\w\p{L}]+)\s*$/u);
    if (stateAliasMatch) {
      const label = normalizeBrTags(stateAliasMatch[1]);
      const id = stateAliasMatch[2];
      registerStateNode(graph, compositeStack, { id, label, shape: "rounded" });
      continue;
    }
    const transitionMatch = line2.match(/^(\[\*\]|[\w\p{L}-]+)\s*(-->)\s*(\[\*\]|[\w\p{L}-]+)(?:\s*:\s*(.+))?$/u);
    if (transitionMatch) {
      let sourceId = transitionMatch[1];
      let targetId = transitionMatch[3];
      const rawTransitionLabel = transitionMatch[4]?.trim();
      const edgeLabel = rawTransitionLabel ? normalizeBrTags(rawTransitionLabel) : void 0;
      if (sourceId === "[*]") {
        startCount++;
        sourceId = `_start${startCount > 1 ? startCount : ""}`;
        registerStateNode(graph, compositeStack, { id: sourceId, label: "", shape: "state-start" });
      } else if (!compositeStateIds.has(sourceId)) {
        ensureUsedState(sourceId);
      }
      if (targetId === "[*]") {
        endCount++;
        targetId = `_end${endCount > 1 ? endCount : ""}`;
        registerStateNode(graph, compositeStack, { id: targetId, label: "", shape: "state-end" });
      } else if (!compositeStateIds.has(targetId)) {
        ensureUsedState(targetId);
      }
      graph.edges.push({
        source: sourceId,
        target: targetId,
        label: edgeLabel,
        style: "solid",
        hasArrowStart: false,
        hasArrowEnd: true
      });
      continue;
    }
    const stateDescMatch = line2.match(/^([\w\p{L}-]+)\s*:\s*(.+)$/u);
    if (stateDescMatch) {
      const id = stateDescMatch[1];
      const label = normalizeBrTags(stateDescMatch[2].trim());
      registerStateNode(graph, compositeStack, { id, label, shape: "rounded" });
      continue;
    }
  }
  for (const id of [...pendingPseudostates.keys()]) ensureUsedState(id);
  graph.edges.push(...noteEdges);
  return graph;
}
function registerStateNode(graph, compositeStack, node) {
  const isNew = !graph.nodes.has(node.id);
  if (isNew) {
    graph.nodes.set(node.id, node);
  }
  if (compositeStack.length > 0) {
    const current = compositeStack[compositeStack.length - 1];
    if (!current.nodeIds.includes(node.id)) {
      current.nodeIds.push(node.id);
    }
  }
}
function ensureStateNode(graph, compositeStack, id) {
  if (!graph.nodes.has(id)) {
    registerStateNode(graph, compositeStack, { id, label: id, shape: "rounded" });
  } else {
    if (compositeStack.length > 0) {
      const current = compositeStack[compositeStack.length - 1];
      if (!current.nodeIds.includes(id)) {
        current.nodeIds.push(id);
      }
    }
  }
}
function parseStyleProps(propsStr) {
  const cleaned = propsStr.replace(/;\s*$/, "");
  const props = {};
  for (const pair of cleaned.split(",")) {
    const colonIdx = pair.indexOf(":");
    if (colonIdx > 0) {
      const key = pair.slice(0, colonIdx).trim();
      const val = pair.slice(colonIdx + 1).trim();
      if (key && val) {
        props[key] = val;
      }
    }
  }
  return props;
}
var LINK = String.raw`[xo<]?(?:-{2,}[-xo>]|={2,}[=xo>]|-?\.+-[xo>]?)|~{3,}`;
var ARROW_REGEX = new RegExp(String.raw`^(${LINK})(?:\|([^|]*)\|)?`);
var TEXT_ARROW_REGEX = new RegExp(String.raw`^([xo<]?(?:--|==|-\.))\s+(.+?)\s+(${LINK})`);
var LINK_LIKE_REGEX = /^(?:[xo](?=[-=.])|[<\-=.~])/;
function endKindOf(ch) {
  if (ch === ">" || ch === "<") return "arrow";
  if (ch === "o") return "circle";
  if (ch === "x") return "cross";
  return void 0;
}
function strokeOf(link) {
  if (link.includes("~")) return "invisible";
  if (link.includes(".")) return "dotted";
  if (link.includes("=")) return "thick";
  return "solid";
}
function readLink(link) {
  const style = strokeOf(link);
  if (style === "invisible") return { style };
  const end = endKindOf(link[link.length - 1]);
  const start = end !== void 0 && endKindOf(link[0]) === end ? end : void 0;
  return { style, start, end };
}
function readTextLink(open, close) {
  const style = strokeOf(close);
  const openStyle = open.includes(".") ? "dotted" : open.includes("=") ? "thick" : "solid";
  if (style !== openStyle) throw new Error(`Link opened with "${open}" is closed with "${close}"`);
  const end = endKindOf(close[close.length - 1]);
  const startChar = open[0];
  const start = endKindOf(startChar);
  if (start !== void 0 && start !== end) throw new Error(`Link opened with "${open}" is closed with "${close}"`);
  return { style, start, end };
}
var NODE_PATTERNS = [
  // Triple delimiters (must be first)
  { regex: /^([\w-]+)\(\(\((.+?)\)\)\)/, shape: "doublecircle" },
  // A(((text)))
  // Double delimiters with mixed brackets
  { regex: /^([\w-]+)\(\[(.+?)\]\)/, shape: "stadium" },
  // A([text])
  { regex: /^([\w-]+)\(\((.+?)\)\)/, shape: "circle" },
  // A((text))
  { regex: /^([\w-]+)\[\[(.+?)\]\]/, shape: "subroutine" },
  // A[[text]]
  { regex: /^([\w-]+)\[\((.+?)\)\]/, shape: "cylinder" },
  // A[(text)]
  // Trapezoid variants — must come before plain [text]
  { regex: /^([\w-]+)\[\/(.+?)\\\]/, shape: "trapezoid" },
  // A[/text\]
  { regex: /^([\w-]+)\[\\(.+?)\/\]/, shape: "trapezoid-alt" },
  // A[\text/]
  // Asymmetric flag shape
  { regex: /^([\w-]+)>(.+?)\]/, shape: "asymmetric" },
  // A>text]
  // Double curly braces (hexagon) — must come before single {text}
  { regex: /^([\w-]+)\{\{(.+?)\}\}/, shape: "hexagon" },
  // A{{text}}
  // Single-char delimiters (last — most common, least specific)
  { regex: /^([\w-]+)\[(.+?)\]/, shape: "rectangle" },
  // A[text]
  { regex: /^([\w-]+)\((.+?)\)/, shape: "rounded" },
  // A(text)
  { regex: /^([\w-]+)\{(.+?)\}/, shape: "diamond" }
  // A{text}
];
var BARE_NODE_REGEX = /^([\w-]+)/;
var CLASS_SHORTHAND_REGEX = /^:::([\w][\w-]*)/;
function parseEdgeLine(line2, graph, subgraphStack) {
  let remaining = line2.trim();
  const firstGroup = consumeNodeGroup(remaining, graph, subgraphStack);
  if (!firstGroup || firstGroup.ids.length === 0) return;
  remaining = firstGroup.remaining.trim();
  let prevGroupIds = firstGroup.ids;
  while (remaining.length > 0) {
    let link;
    let edgeLabel;
    const arrowMatch = remaining.match(ARROW_REGEX);
    if (arrowMatch) {
      const rawEdgeLabel = arrowMatch[2]?.trim();
      edgeLabel = rawEdgeLabel ? normalizeBrTags(rawEdgeLabel) : void 0;
      remaining = remaining.slice(arrowMatch[0].length).trim();
      link = readLink(arrowMatch[1]);
    } else {
      const textMatch = remaining.match(TEXT_ARROW_REGEX);
      if (!textMatch) {
        if (LINK_LIKE_REGEX.test(remaining)) throw new Error(`Unreadable link in "${line2.trim()}"`);
        break;
      }
      const rawLabel = textMatch[2].trim();
      edgeLabel = rawLabel ? normalizeBrTags(rawLabel) : void 0;
      remaining = remaining.slice(textMatch[0].length).trim();
      link = readTextLink(textMatch[1], textMatch[3]);
    }
    const nextGroup = consumeNodeGroup(remaining, graph, subgraphStack);
    if (!nextGroup || nextGroup.ids.length === 0) break;
    remaining = nextGroup.remaining.trim();
    const style = link.style;
    if (style !== "invisible") {
      for (const sourceId of prevGroupIds) {
        for (const targetId of nextGroup.ids) {
          graph.edges.push({
            source: sourceId,
            target: targetId,
            label: edgeLabel,
            style,
            hasArrowStart: link.start !== void 0,
            hasArrowEnd: link.end !== void 0,
            ...link.start !== void 0 && link.start !== "arrow" ? { startKind: link.start } : {},
            ...link.end !== void 0 && link.end !== "arrow" ? { endKind: link.end } : {}
          });
        }
      }
    }
    prevGroupIds = nextGroup.ids;
  }
}
function consumeNodeGroup(text7, graph, subgraphStack) {
  const first = consumeNode(text7, graph, subgraphStack);
  if (!first) return null;
  const ids = [first.id];
  let remaining = first.remaining.trim();
  while (remaining.startsWith("&")) {
    remaining = remaining.slice(1).trim();
    const next = consumeNode(remaining, graph, subgraphStack);
    if (!next) break;
    ids.push(next.id);
    remaining = next.remaining.trim();
  }
  return { ids, remaining };
}
function consumeNode(text7, graph, subgraphStack) {
  let id = null;
  let remaining = text7;
  for (const { regex, shape } of NODE_PATTERNS) {
    const match = text7.match(regex);
    if (match) {
      id = match[1];
      const label = normalizeBrTags(match[2]);
      registerNode(graph, subgraphStack, { id, label, shape });
      remaining = text7.slice(match[0].length);
      break;
    }
  }
  if (id === null) {
    const bareMatch = text7.match(BARE_NODE_REGEX);
    if (bareMatch) {
      id = bareMatch[1];
      if (!graph.nodes.has(id)) {
        registerNode(graph, subgraphStack, { id, label: id, shape: "rectangle" });
      }
      remaining = text7.slice(bareMatch[0].length);
    }
  }
  if (id === null) return null;
  const classMatch = remaining.match(CLASS_SHORTHAND_REGEX);
  if (classMatch) {
    graph.classAssignments.set(id, classMatch[1]);
    remaining = remaining.slice(classMatch[0].length);
  }
  return { id, remaining };
}
function registerNode(graph, subgraphStack, node) {
  const isNew = !graph.nodes.has(node.id);
  if (isNew) {
    graph.nodes.set(node.id, node);
  }
  trackInSubgraph(subgraphStack, node.id);
}
function trackInSubgraph(subgraphStack, nodeId) {
  if (subgraphStack.length > 0) {
    const current = subgraphStack[subgraphStack.length - 1];
    if (!current.nodeIds.includes(nodeId)) {
      current.nodeIds.push(nodeId);
    }
  }
}

// src/ascii/types.ts
var Up = { x: 1, y: 0 };
var Down = { x: 1, y: 2 };
var Left = { x: 0, y: 1 };
var Right = { x: 2, y: 1 };
var UpperRight = { x: 2, y: 0 };
var UpperLeft = { x: 0, y: 0 };
var LowerRight = { x: 2, y: 2 };
var LowerLeft = { x: 0, y: 2 };
var Middle = { x: 1, y: 1 };
function gridCoordEquals(a, b) {
  return a.x === b.x && a.y === b.y;
}
function drawingCoordEquals(a, b) {
  return a.x === b.x && a.y === b.y;
}
function gridCoordDirection(c, dir) {
  return { x: c.x + dir.x, y: c.y + dir.y };
}
function gridKey(c) {
  return `${c.x},${c.y}`;
}
var EMPTY_STYLE = { name: "", styles: {} };

// src/ascii/ansi.ts
var DEFAULT_ASCII_THEME = {
  fg: "#27272a",
  // zinc-800 — primary text
  border: "#a1a1aa",
  // zinc-400 — node borders (12% mix)
  line: "#71717a",
  // zinc-500 — edge lines (35% mix)
  arrow: "#52525b",
  // zinc-600 — arrowheads (60% mix)
  corner: "#71717a",
  // same as line
  junction: "#a1a1aa"
  // same as border
};
function detectColorMode() {
  const proc = globalThis.process;
  if (proc) {
    if (!proc.stdout?.isTTY) {
      return "none";
    }
    const colorTerm = proc.env?.COLORTERM?.toLowerCase() ?? "";
    const term = proc.env?.TERM?.toLowerCase() ?? "";
    if (colorTerm === "truecolor" || colorTerm === "24bit") {
      return "truecolor";
    }
    if (term.includes("256color") || term.includes("256")) {
      return "ansi256";
    }
    if (term && term !== "dumb") {
      return "ansi16";
    }
    return "none";
  }
  if (typeof document !== "undefined") {
    return "html";
  }
  return "none";
}
function parseHex(hex) {
  const h = hex.replace("#", "");
  if (h.length === 3) {
    return {
      r: parseInt(h[0] + h[0], 16),
      g: parseInt(h[1] + h[1], 16),
      b: parseInt(h[2] + h[2], 16)
    };
  }
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16)
  };
}
var ESC = "\x1B[";
var RESET = `${ESC}0m`;
function truecolorFg(hex) {
  const { r: r13, g, b } = parseHex(hex);
  return `${ESC}38;2;${r13};${g};${b}m`;
}
function rgbTo256(r13, g, b) {
  const avg = (r13 + g + b) / 3;
  const maxDiff = Math.max(Math.abs(r13 - avg), Math.abs(g - avg), Math.abs(b - avg));
  if (maxDiff < 10) {
    const gray = Math.round(avg / 255 * 23);
    return 232 + Math.min(23, Math.max(0, gray));
  }
  const toIndex = (v) => {
    if (v < 48) return 0;
    if (v < 115) return 1;
    return Math.min(5, Math.floor((v - 35) / 40));
  };
  const ri = toIndex(r13);
  const gi = toIndex(g);
  const bi = toIndex(b);
  return 16 + 36 * ri + 6 * gi + bi;
}
function ansi256Fg(hex) {
  const { r: r13, g, b } = parseHex(hex);
  const index = rgbTo256(r13, g, b);
  return `${ESC}38;5;${index}m`;
}
function ansi16Fg(hex) {
  const { r: r13, g, b } = parseHex(hex);
  const luma = 0.299 * r13 + 0.587 * g + 0.114 * b;
  const bright = luma > 100 ? 0 : 60;
  let code;
  if (r13 > 180 && g < 100 && b < 100) code = 31;
  else if (g > 180 && r13 < 100 && b < 100) code = 32;
  else if (r13 > 150 && g > 150 && b < 100) code = 33;
  else if (b > 180 && r13 < 100 && g < 100) code = 34;
  else if (r13 > 150 && b > 150 && g < 100) code = 35;
  else if (g > 150 && b > 150 && r13 < 100) code = 36;
  else if (luma > 200) code = 37;
  else if (luma < 50) code = 30;
  else code = 37;
  return `${ESC}${code + bright}m`;
}
function escapeHtml(text7) {
  return text7.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function htmlSpan(hex, text7) {
  return `<span style="color:${hex}">${escapeHtml(text7)}</span>`;
}
function getRoleColor(role, theme) {
  switch (role) {
    case "text":
      return theme.fg;
    case "border":
      return theme.border;
    case "line":
      return theme.line;
    case "arrow":
      return theme.arrow;
    case "corner":
      return theme.corner ?? theme.line;
    case "junction":
      return theme.junction ?? theme.border;
    default:
      return theme.fg;
  }
}
function getAnsiColor(role, theme, mode) {
  if (mode === "none") return "";
  const hex = getRoleColor(role, theme);
  switch (mode) {
    case "truecolor":
      return truecolorFg(hex);
    case "ansi256":
      return ansi256Fg(hex);
    case "ansi16":
      return ansi16Fg(hex);
    default:
      return "";
  }
}
function colorizeLine(chars, roles, theme, mode) {
  if (mode === "none") {
    return chars.join("");
  }
  if (mode === "html") {
    return colorizeLineHtml(chars, roles, theme);
  }
  let result = "";
  let currentRole = null;
  let buffer = "";
  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    const role = roles[i] ?? null;
    if (char === " ") {
      if (buffer.length > 0) {
        if (currentRole !== null) {
          result += getAnsiColor(currentRole, theme, mode) + buffer + RESET;
        } else {
          result += buffer;
        }
        buffer = "";
        currentRole = null;
      }
      result += char;
      continue;
    }
    if (role === currentRole) {
      buffer += char;
      continue;
    }
    if (buffer.length > 0) {
      if (currentRole !== null) {
        result += getAnsiColor(currentRole, theme, mode) + buffer + RESET;
      } else {
        result += buffer;
      }
    }
    buffer = char;
    currentRole = role;
  }
  if (buffer.length > 0 && currentRole !== null) {
    result += getAnsiColor(currentRole, theme, mode) + buffer + RESET;
  } else if (buffer.length > 0) {
    result += buffer;
  }
  return result;
}
function colorizeLineHtml(chars, roles, theme) {
  let result = "";
  let currentRole = null;
  let buffer = "";
  const flush = () => {
    if (buffer.length === 0) return;
    if (currentRole !== null) {
      result += htmlSpan(getRoleColor(currentRole, theme), buffer);
    } else {
      result += escapeHtml(buffer);
    }
    buffer = "";
    currentRole = null;
  };
  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    const role = roles[i] ?? null;
    if (char === " ") {
      flush();
      result += " ";
      continue;
    }
    if (role === currentRole) {
      buffer += char;
      continue;
    }
    flush();
    buffer = char;
    currentRole = role;
  }
  flush();
  return result;
}
function colorizeText(text7, hex, mode) {
  if (mode === "none" || text7.length === 0) return text7;
  if (mode === "html") return htmlSpan(hex, text7);
  let code;
  switch (mode) {
    case "truecolor":
      code = truecolorFg(hex);
      break;
    case "ansi256":
      code = ansi256Fg(hex);
      break;
    case "ansi16":
      code = ansi16Fg(hex);
      break;
    default:
      return text7;
  }
  return `${code}${text7}${RESET}`;
}

// src/ascii/canvas.ts
function mkCanvas(x, y) {
  const canvas = [];
  for (let i = 0; i <= x; i++) {
    const col = [];
    for (let j = 0; j <= y; j++) {
      col.push(" ");
    }
    canvas.push(col);
  }
  return canvas;
}
function copyCanvas(source) {
  const [maxX2, maxY2] = getCanvasSize(source);
  return mkCanvas(maxX2, maxY2);
}
function mkRoleCanvas(x, y) {
  const roleCanvas = [];
  for (let i = 0; i <= x; i++) {
    const col = [];
    for (let j = 0; j <= y; j++) {
      col.push(null);
    }
    roleCanvas.push(col);
  }
  return roleCanvas;
}
function increaseRoleCanvasSize(roleCanvas, newX, newY) {
  const currX = roleCanvas.length - 1;
  const currY = (roleCanvas[0]?.length ?? 1) - 1;
  const targetX = Math.max(newX, currX);
  const targetY = Math.max(newY, currY);
  const grown = mkRoleCanvas(targetX, targetY);
  for (let x = 0; x < grown.length; x++) {
    for (let y = 0; y < grown[0].length; y++) {
      if (x < roleCanvas.length && y < roleCanvas[0].length) {
        grown[x][y] = roleCanvas[x][y];
      }
    }
  }
  roleCanvas.length = 0;
  roleCanvas.push(...grown);
  return roleCanvas;
}
function setRole(roleCanvas, x, y, role) {
  if (x >= roleCanvas.length || y >= (roleCanvas[0]?.length ?? 0)) {
    increaseRoleCanvasSize(roleCanvas, x, y);
  }
  roleCanvas[x][y] = role;
}
function getCanvasSize(canvas) {
  return [canvas.length - 1, (canvas[0]?.length ?? 1) - 1];
}
function increaseSize(canvas, newX, newY) {
  const [currX, currY] = getCanvasSize(canvas);
  const targetX = Math.max(newX, currX);
  const targetY = Math.max(newY, currY);
  const grown = mkCanvas(targetX, targetY);
  for (let x = 0; x < grown.length; x++) {
    for (let y = 0; y < grown[0].length; y++) {
      if (x < canvas.length && y < canvas[0].length) {
        grown[x][y] = canvas[x][y];
      }
    }
  }
  canvas.length = 0;
  canvas.push(...grown);
  return canvas;
}
var JUNCTION_CHARS = /* @__PURE__ */ new Set([
  "\u2500",
  "\u2502",
  "\u250C",
  "\u2510",
  "\u2514",
  "\u2518",
  "\u251C",
  "\u2524",
  "\u252C",
  "\u2534",
  "\u253C",
  "\u2574",
  "\u2575",
  "\u2576",
  "\u2577"
]);
function isJunctionChar(c) {
  return JUNCTION_CHARS.has(c);
}
function isAlphanumeric(c) {
  return /^[a-zA-Z0-9]$/.test(c);
}
var JUNCTION_MAP = {
  "\u2500": { "\u2502": "\u253C", "\u250C": "\u252C", "\u2510": "\u252C", "\u2514": "\u2534", "\u2518": "\u2534", "\u251C": "\u253C", "\u2524": "\u253C", "\u252C": "\u252C", "\u2534": "\u2534" },
  "\u2502": { "\u2500": "\u253C", "\u250C": "\u251C", "\u2510": "\u2524", "\u2514": "\u251C", "\u2518": "\u2524", "\u251C": "\u251C", "\u2524": "\u2524", "\u252C": "\u253C", "\u2534": "\u253C" },
  "\u250C": { "\u2500": "\u252C", "\u2502": "\u251C", "\u2510": "\u252C", "\u2514": "\u251C", "\u2518": "\u253C", "\u251C": "\u251C", "\u2524": "\u253C", "\u252C": "\u252C", "\u2534": "\u253C" },
  "\u2510": { "\u2500": "\u252C", "\u2502": "\u2524", "\u250C": "\u252C", "\u2514": "\u253C", "\u2518": "\u2524", "\u251C": "\u253C", "\u2524": "\u2524", "\u252C": "\u252C", "\u2534": "\u253C" },
  "\u2514": { "\u2500": "\u2534", "\u2502": "\u251C", "\u250C": "\u251C", "\u2510": "\u253C", "\u2518": "\u2534", "\u251C": "\u251C", "\u2524": "\u253C", "\u252C": "\u253C", "\u2534": "\u2534" },
  "\u2518": { "\u2500": "\u2534", "\u2502": "\u2524", "\u250C": "\u253C", "\u2510": "\u2524", "\u2514": "\u2534", "\u251C": "\u253C", "\u2524": "\u2524", "\u252C": "\u253C", "\u2534": "\u2534" },
  "\u251C": { "\u2500": "\u253C", "\u2502": "\u251C", "\u250C": "\u251C", "\u2510": "\u253C", "\u2514": "\u251C", "\u2518": "\u253C", "\u2524": "\u253C", "\u252C": "\u253C", "\u2534": "\u253C" },
  "\u2524": { "\u2500": "\u253C", "\u2502": "\u2524", "\u250C": "\u253C", "\u2510": "\u2524", "\u2514": "\u253C", "\u2518": "\u2524", "\u251C": "\u253C", "\u252C": "\u253C", "\u2534": "\u253C" },
  "\u252C": { "\u2500": "\u252C", "\u2502": "\u253C", "\u250C": "\u252C", "\u2510": "\u252C", "\u2514": "\u253C", "\u2518": "\u253C", "\u251C": "\u253C", "\u2524": "\u253C", "\u2534": "\u253C" },
  "\u2534": { "\u2500": "\u2534", "\u2502": "\u253C", "\u250C": "\u253C", "\u2510": "\u253C", "\u2514": "\u2534", "\u2518": "\u2534", "\u251C": "\u253C", "\u2524": "\u253C", "\u252C": "\u253C" }
};
function mergeJunctions(c1, c2) {
  return JUNCTION_MAP[c1]?.[c2] ?? c1;
}
function mergeCanvases(base, offset, useAscii, ...overlays) {
  let [maxX2, maxY2] = getCanvasSize(base);
  for (const overlay of overlays) {
    const [oX, oY] = getCanvasSize(overlay);
    maxX2 = Math.max(maxX2, oX + offset.x);
    maxY2 = Math.max(maxY2, oY + offset.y);
  }
  const merged = mkCanvas(maxX2, maxY2);
  for (let x = 0; x <= maxX2; x++) {
    for (let y = 0; y <= maxY2; y++) {
      if (x < base.length && y < base[0].length) {
        merged[x][y] = base[x][y];
      }
    }
  }
  for (const overlay of overlays) {
    for (let x = 0; x < overlay.length; x++) {
      for (let y = 0; y < overlay[0].length; y++) {
        const c = overlay[x][y];
        if (c !== " ") {
          const mx = x + offset.x;
          const my = y + offset.y;
          const current = merged[mx][my];
          if (!useAscii && isJunctionChar(c) && isJunctionChar(current)) {
            merged[mx][my] = mergeJunctions(current, c);
          } else if (isAlphanumeric(current) && isAlphanumeric(c)) {
          } else {
            merged[mx][my] = c;
          }
        }
      }
    }
  }
  return merged;
}
function canvasToString(canvas, options) {
  const [maxX2, maxY2] = getCanvasSize(canvas);
  const lines = [];
  const roleCanvas = options?.roleCanvas;
  const colorMode = options?.colorMode ?? "none";
  const theme = options?.theme ?? DEFAULT_ASCII_THEME;
  for (let y = 0; y <= maxY2; y++) {
    if (colorMode === "none" || !roleCanvas) {
      let line2 = "";
      for (let x = 0; x <= maxX2; x++) {
        line2 += canvas[x][y];
      }
      lines.push(line2);
    } else {
      const chars = [];
      const roles = [];
      for (let x = 0; x <= maxX2; x++) {
        chars.push(canvas[x][y]);
        roles.push(roleCanvas[x]?.[y] ?? null);
      }
      lines.push(colorizeLine(chars, roles, theme, colorMode));
    }
  }
  return lines.join("\n");
}
var VERTICAL_FLIP_MAP = {
  // Unicode arrows
  "\u25B2": "\u25BC",
  "\u25BC": "\u25B2",
  "\u25E4": "\u25E3",
  "\u25E3": "\u25E4",
  "\u25E5": "\u25E2",
  "\u25E2": "\u25E5",
  // ASCII arrows
  "^": "v",
  "v": "^",
  // Unicode corners
  "\u250C": "\u2514",
  "\u2514": "\u250C",
  "\u2510": "\u2518",
  "\u2518": "\u2510",
  // Rounded corners (state boxes, rounded flowchart nodes)
  "\u256D": "\u2570",
  "\u2570": "\u256D",
  "\u256E": "\u256F",
  "\u256F": "\u256E",
  // Unicode junctions (T-pieces flip vertically)
  "\u252C": "\u2534",
  "\u2534": "\u252C",
  // Box-start junctions (exit points from node boxes)
  "\u2575": "\u2577",
  "\u2577": "\u2575"
};
function flipCanvasVertically(canvas) {
  for (const col of canvas) {
    col.reverse();
  }
  for (const col of canvas) {
    for (let y = 0; y < col.length; y++) {
      const flipped = VERTICAL_FLIP_MAP[col[y]];
      if (flipped) col[y] = flipped;
    }
  }
  return canvas;
}
function flipRoleCanvasVertically(roleCanvas) {
  for (const col of roleCanvas) {
    col.reverse();
  }
  return roleCanvas;
}
function drawText(canvas, start, text7, forceOverwrite = false) {
  increaseSize(canvas, start.x + text7.length, start.y);
  for (let i = 0; i < text7.length; i++) {
    const x = start.x + i;
    const current = canvas[x][start.y];
    if (forceOverwrite || current === " ") {
      canvas[x][start.y] = text7[i];
    }
  }
}
function setCanvasSizeToGrid(canvas, columnWidth, rowHeight) {
  let maxX2 = 0;
  let maxY2 = 0;
  for (const w of columnWidth.values()) maxX2 += w;
  for (const h of rowHeight.values()) maxY2 += h;
  increaseSize(canvas, maxX2 - 1, maxY2 - 1);
}
function setRoleCanvasSizeToGrid(roleCanvas, columnWidth, rowHeight) {
  let maxX2 = 0;
  let maxY2 = 0;
  for (const w of columnWidth.values()) maxX2 += w;
  for (const h of rowHeight.values()) maxY2 += h;
  increaseRoleCanvasSize(roleCanvas, maxX2 - 1, maxY2 - 1);
}

// src/ascii/converter.ts
function convertToAsciiGraph(parsed, config) {
  const nodeMap = /* @__PURE__ */ new Map();
  let index = 0;
  const subgraphIds = /* @__PURE__ */ new Set();
  const collectIds = (sgs) => {
    for (const sg of sgs) {
      subgraphIds.add(sg.id);
      collectIds(sg.children);
    }
  };
  collectIds(parsed.subgraphs);
  for (const [id, mNode] of parsed.nodes) {
    if (subgraphIds.has(id)) continue;
    const asciiNode = {
      // Use the parser ID as the unique identity key to avoid collisions
      // when multiple nodes share the same label (e.g. A[Web Server], C[Web Server]).
      name: id,
      // The label is used for rendering inside the box.
      displayLabel: mNode.label,
      // Preserve shape from parser for shape-aware rendering
      shape: mNode.shape,
      index,
      gridCoord: null,
      drawingCoord: null,
      drawing: null,
      drawn: false,
      styleClassName: "",
      styleClass: EMPTY_STYLE
    };
    nodeMap.set(id, asciiNode);
    index++;
  }
  const nodes = [...nodeMap.values()];
  const edges = [];
  for (const mEdge of parsed.edges) {
    const from = nodeMap.get(mEdge.source);
    const to = nodeMap.get(mEdge.target);
    if (!from || !to) continue;
    edges.push({
      from,
      to,
      text: mEdge.label ?? "",
      path: [],
      labelLine: [],
      startDir: { x: 0, y: 0 },
      endDir: { x: 0, y: 0 },
      style: mEdge.style,
      hasArrowStart: mEdge.hasArrowStart,
      hasArrowEnd: mEdge.hasArrowEnd,
      startKind: mEdge.startKind,
      endKind: mEdge.endKind
    });
  }
  const subgraphs = [];
  for (const mSg of parsed.subgraphs) {
    convertSubgraph(mSg, null, nodeMap, subgraphs);
  }
  deduplicateSubgraphNodes(parsed.subgraphs, subgraphs, nodeMap, parsed);
  for (const [nodeId, className] of parsed.classAssignments) {
    const node = nodeMap.get(nodeId);
    const classDef = parsed.classDefs.get(className);
    if (node && classDef) {
      node.styleClassName = className;
      node.styleClass = { name: className, styles: classDef };
    }
  }
  return {
    nodes,
    edges,
    canvas: mkCanvas(0, 0),
    roleCanvas: mkRoleCanvas(0, 0),
    grid: /* @__PURE__ */ new Map(),
    columnWidth: /* @__PURE__ */ new Map(),
    rowHeight: /* @__PURE__ */ new Map(),
    subgraphs,
    config,
    offsetX: 0,
    offsetY: 0,
    bundles: []
    // Populated by analyzeEdgeBundles() during layout
  };
}
function convertSubgraph(mSg, parent, nodeMap, allSubgraphs) {
  let normalizedDirection;
  if (mSg.direction) {
    normalizedDirection = mSg.direction === "LR" || mSg.direction === "RL" ? "LR" : "TD";
  }
  const sg = {
    name: mSg.label,
    nodes: [],
    parent,
    children: [],
    minX: 0,
    minY: 0,
    maxX: 0,
    maxY: 0,
    direction: normalizedDirection
  };
  for (const nodeId of mSg.nodeIds) {
    const node = nodeMap.get(nodeId);
    if (node) sg.nodes.push(node);
  }
  allSubgraphs.push(sg);
  for (const childMSg of mSg.children) {
    const child = convertSubgraph(childMSg, sg, nodeMap, allSubgraphs);
    sg.children.push(child);
    for (const childNode of child.nodes) {
      if (!sg.nodes.includes(childNode)) {
        sg.nodes.push(childNode);
      }
    }
  }
  return sg;
}
function deduplicateSubgraphNodes(mermaidSubgraphs, asciiSubgraphs, nodeMap, parsed) {
  const sgMap = /* @__PURE__ */ new Map();
  buildSgMap(mermaidSubgraphs, asciiSubgraphs, sgMap);
  const nodeOwner = /* @__PURE__ */ new Map();
  function claimNodes(mSg) {
    const asciiSg = sgMap.get(mSg);
    if (!asciiSg) return;
    for (const child of mSg.children) {
      claimNodes(child);
    }
    for (const nodeId of mSg.nodeIds) {
      if (!nodeOwner.has(nodeId)) {
        nodeOwner.set(nodeId, asciiSg);
      }
    }
  }
  for (const mSg of mermaidSubgraphs) {
    claimNodes(mSg);
  }
  for (const asciiSg of asciiSubgraphs) {
    asciiSg.nodes = asciiSg.nodes.filter((node) => {
      let nodeId;
      for (const [id, n] of nodeMap) {
        if (n === node) {
          nodeId = id;
          break;
        }
      }
      if (!nodeId) return false;
      const owner = nodeOwner.get(nodeId);
      if (!owner) return true;
      return isAncestorOrSelf(asciiSg, owner);
    });
  }
}
function isAncestorOrSelf(candidate, target) {
  let current = target;
  while (current !== null) {
    if (current === candidate) return true;
    current = current.parent;
  }
  return false;
}
function buildSgMap(mSgs, aSgs, result) {
  const flatMermaid = [];
  function flatten2(sgs) {
    for (const sg of sgs) {
      flatMermaid.push(sg);
      flatten2(sg.children);
    }
  }
  flatten2(mSgs);
  for (let i = 0; i < flatMermaid.length && i < aSgs.length; i++) {
    result.set(flatMermaid[i], aSgs[i]);
  }
}

// src/ascii/pathfinder.ts
var MinHeap = class {
  items = [];
  get length() {
    return this.items.length;
  }
  push(item) {
    this.items.push(item);
    this.bubbleUp(this.items.length - 1);
  }
  pop() {
    if (this.items.length === 0) return void 0;
    const top = this.items[0];
    const last = this.items.pop();
    if (this.items.length > 0) {
      this.items[0] = last;
      this.sinkDown(0);
    }
    return top;
  }
  bubbleUp(i) {
    while (i > 0) {
      const parent = i - 1 >> 1;
      if (this.items[i].priority < this.items[parent].priority) {
        ;
        [this.items[i], this.items[parent]] = [this.items[parent], this.items[i]];
        i = parent;
      } else {
        break;
      }
    }
  }
  sinkDown(i) {
    const n = this.items.length;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < n && this.items[left].priority < this.items[smallest].priority) {
        smallest = left;
      }
      if (right < n && this.items[right].priority < this.items[smallest].priority) {
        smallest = right;
      }
      if (smallest !== i) {
        ;
        [this.items[i], this.items[smallest]] = [this.items[smallest], this.items[i]];
        i = smallest;
      } else {
        break;
      }
    }
  }
};
function heuristic(a, b) {
  const absX = Math.abs(a.x - b.x);
  const absY = Math.abs(a.y - b.y);
  if (absX === 0 || absY === 0) {
    return absX + absY;
  }
  return absX + absY + 1;
}
var MOVE_DIRS = [
  { x: 1, y: 0 },
  { x: -1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 }
];
function isFreeInGrid(grid, c) {
  if (c.x < 0 || c.y < 0) return false;
  return !grid.has(gridKey(c));
}
var SEARCH_MARGIN = 4;
function getPath(grid, from, to) {
  let maxX2 = Math.max(from.x, to.x);
  let maxY2 = Math.max(from.y, to.y);
  for (const node of new Set(grid.values())) {
    const c = node.gridCoord;
    if (!c) continue;
    maxX2 = Math.max(maxX2, c.x + 2);
    maxY2 = Math.max(maxY2, c.y + 2);
  }
  maxX2 += SEARCH_MARGIN;
  maxY2 += SEARCH_MARGIN;
  const pq = new MinHeap();
  pq.push({ coord: from, priority: 0 });
  const costSoFar = /* @__PURE__ */ new Map();
  costSoFar.set(gridKey(from), 0);
  const cameFrom = /* @__PURE__ */ new Map();
  cameFrom.set(gridKey(from), null);
  while (pq.length > 0) {
    const current = pq.pop().coord;
    if (gridCoordEquals(current, to)) {
      const path = [];
      let c = current;
      while (c !== null) {
        path.unshift(c);
        c = cameFrom.get(gridKey(c)) ?? null;
      }
      return path;
    }
    const currentCost = costSoFar.get(gridKey(current));
    for (const dir of MOVE_DIRS) {
      const next = { x: current.x + dir.x, y: current.y + dir.y };
      if (next.x > maxX2 || next.y > maxY2) continue;
      if (!isFreeInGrid(grid, next) && !gridCoordEquals(next, to)) {
        continue;
      }
      const newCost = currentCost + 1;
      const nextKey = gridKey(next);
      const existingCost = costSoFar.get(nextKey);
      if (existingCost === void 0 || newCost < existingCost) {
        costSoFar.set(nextKey, newCost);
        const priority = newCost + heuristic(next, to);
        pq.push({ coord: next, priority });
        cameFrom.set(nextKey, current);
      }
    }
  }
  return null;
}
function mergePath(path) {
  if (path.length <= 2) return path;
  const toRemove = /* @__PURE__ */ new Set();
  let step0 = path[0];
  let step1 = path[1];
  for (let idx = 2; idx < path.length; idx++) {
    const step2 = path[idx];
    const prevDx = step1.x - step0.x;
    const prevDy = step1.y - step0.y;
    const dx = step2.x - step1.x;
    const dy = step2.y - step1.y;
    if (prevDx === dx && prevDy === dy) {
      toRemove.add(idx - 1);
    }
    step0 = step1;
    step1 = step2;
  }
  return path.filter((_, i) => !toRemove.has(i));
}

// src/ascii/edge-routing.ts
function getOpposite(d) {
  if (d === Up) return Down;
  if (d === Down) return Up;
  if (d === Left) return Right;
  if (d === Right) return Left;
  if (d === UpperRight) return LowerLeft;
  if (d === UpperLeft) return LowerRight;
  if (d === LowerRight) return UpperLeft;
  if (d === LowerLeft) return UpperRight;
  return Middle;
}
function dirEquals(a, b) {
  return a.x === b.x && a.y === b.y;
}
function determineDirection(from, to) {
  if (from.x === to.x) {
    return from.y < to.y ? Down : Up;
  } else if (from.y === to.y) {
    return from.x < to.x ? Right : Left;
  } else if (from.x < to.x) {
    return from.y < to.y ? LowerRight : UpperRight;
  } else {
    return from.y < to.y ? LowerLeft : UpperLeft;
  }
}
function selfReferenceDirection(graphDirection) {
  if (graphDirection === "LR") return [Right, Down, Down, Right];
  return [Down, Right, Right, Down];
}
function determineStartAndEndDir(edge, graphDirection) {
  if (edge.from === edge.to) return selfReferenceDirection(graphDirection);
  const d = determineDirection(edge.from.gridCoord, edge.to.gridCoord);
  let preferredDir;
  let preferredOppositeDir;
  let alternativeDir;
  let alternativeOppositeDir;
  const isBackwards = graphDirection === "LR" ? dirEquals(d, Left) || dirEquals(d, UpperLeft) || dirEquals(d, LowerLeft) : dirEquals(d, Up) || dirEquals(d, UpperLeft) || dirEquals(d, UpperRight);
  if (dirEquals(d, LowerRight)) {
    if (graphDirection === "LR") {
      preferredDir = Down;
      preferredOppositeDir = Left;
      alternativeDir = Right;
      alternativeOppositeDir = Up;
    } else {
      preferredDir = Right;
      preferredOppositeDir = Up;
      alternativeDir = Down;
      alternativeOppositeDir = Left;
    }
  } else if (dirEquals(d, UpperRight)) {
    if (graphDirection === "LR") {
      preferredDir = Up;
      preferredOppositeDir = Left;
      alternativeDir = Right;
      alternativeOppositeDir = Down;
    } else {
      preferredDir = Right;
      preferredOppositeDir = Down;
      alternativeDir = Up;
      alternativeOppositeDir = Left;
    }
  } else if (dirEquals(d, LowerLeft)) {
    if (graphDirection === "LR") {
      preferredDir = Down;
      preferredOppositeDir = Down;
      alternativeDir = Left;
      alternativeOppositeDir = Up;
    } else {
      preferredDir = Left;
      preferredOppositeDir = Up;
      alternativeDir = Down;
      alternativeOppositeDir = Right;
    }
  } else if (dirEquals(d, UpperLeft)) {
    if (graphDirection === "LR") {
      preferredDir = Down;
      preferredOppositeDir = Down;
      alternativeDir = Left;
      alternativeOppositeDir = Down;
    } else {
      preferredDir = Right;
      preferredOppositeDir = Right;
      alternativeDir = Up;
      alternativeOppositeDir = Right;
    }
  } else if (isBackwards) {
    if (graphDirection === "LR" && dirEquals(d, Left)) {
      preferredDir = Down;
      preferredOppositeDir = Down;
      alternativeDir = Left;
      alternativeOppositeDir = Right;
    } else if (graphDirection === "TD" && dirEquals(d, Up)) {
      preferredDir = Right;
      preferredOppositeDir = Right;
      alternativeDir = Up;
      alternativeOppositeDir = Down;
    } else {
      preferredDir = d;
      preferredOppositeDir = getOpposite(d);
      alternativeDir = d;
      alternativeOppositeDir = getOpposite(d);
    }
  } else {
    preferredDir = d;
    preferredOppositeDir = getOpposite(d);
    alternativeDir = d;
    alternativeOppositeDir = getOpposite(d);
  }
  return [preferredDir, preferredOppositeDir, alternativeDir, alternativeOppositeDir];
}
var endpointKinds = /* @__PURE__ */ new WeakMap();
var endpointPairs = /* @__PURE__ */ new WeakMap();
var pairKey = (a, b) => [gridKey(a), gridKey(b)].sort().join("|");
function edgeEndKind(edge, end) {
  if (end === "start") return edge.hasArrowStart ? edge.startKind ?? "arrow" : "none";
  return edge.hasArrowEnd ? edge.endKind ?? "arrow" : "none";
}
function registerEdgeEnds(graph, edge) {
  if (edge.path.length === 0) return;
  let kinds = endpointKinds.get(graph);
  if (!kinds) {
    kinds = /* @__PURE__ */ new Map();
    endpointKinds.set(graph, kinds);
  }
  kinds.set(gridKey(edge.path[0]), edgeEndKind(edge, "start"));
  kinds.set(gridKey(edge.path[edge.path.length - 1]), edgeEndKind(edge, "end"));
  let pairs = endpointPairs.get(graph);
  if (!pairs) {
    pairs = /* @__PURE__ */ new Set();
    endpointPairs.set(graph, pairs);
  }
  pairs.add(pairKey(edge.path[0], edge.path[edge.path.length - 1]));
}
function endsClash(graph, from, fromKind, to, toKind) {
  if (gridCoordEquals(from, to)) return true;
  if (endpointPairs.get(graph)?.has(pairKey(from, to))) return true;
  const kinds = endpointKinds.get(graph);
  if (!kinds) return false;
  const at = (c, kind) => {
    const existing = kinds.get(gridKey(c));
    return existing !== void 0 && existing !== kind;
  };
  return at(from, fromKind) || at(to, toKind);
}
function determinePath(graph, edge) {
  const sourceSg = getNodeSubgraph(graph, edge.from);
  const targetSg = getNodeSubgraph(graph, edge.to);
  const effectiveDir = sourceSg && sourceSg === targetSg && sourceSg.direction ? sourceSg.direction : graph.config.graphDirection;
  const [preferredDir, preferredOppositeDir, alternativeDir, alternativeOppositeDir] = determineStartAndEndDir(edge, effectiveDir);
  const routeBetween = (startDir, endDir) => {
    const from = gridCoordDirection(edge.from.gridCoord, startDir);
    const to = gridCoordDirection(edge.to.gridCoord, endDir);
    const path = getPath(graph.grid, from, to);
    return { startDir, endDir, from, to, path: path ? mergePath(path) : null };
  };
  const fromKind = edgeEndKind(edge, "start");
  const toKind = edgeEndKind(edge, "end");
  const clear = (r13) => r13.path !== null && !endsClash(graph, r13.from, fromKind, r13.to, toKind);
  const use = (r13, path) => {
    edge.startDir = r13.startDir;
    edge.endDir = r13.endDir;
    edge.path = path;
    registerEdgeEnds(graph, edge);
  };
  const preferred = routeBetween(preferredDir, preferredOppositeDir);
  const alternative = routeBetween(alternativeDir, alternativeOppositeDir);
  const found = [preferred, alternative].filter((r13) => r13.path !== null).sort((a, b) => a.path.length - b.path.length);
  const first = found.find(clear);
  if (first) {
    use(first, first.path);
    return;
  }
  const sides = effectiveDir === "LR" ? [Right, Down, Up, Left] : [Down, Right, Left, Up];
  const tried = (s, t) => [preferred, alternative].some((r13) => dirEquals(r13.startDir, s) && dirEquals(r13.endDir, t));
  let best = null;
  for (const s of sides) {
    for (const t of sides) {
      if (tried(s, t)) continue;
      const r13 = routeBetween(s, t);
      if (clear(r13) && (best === null || r13.path.length < best.path.length)) best = r13;
    }
  }
  if (best) {
    use(best, best.path);
    return;
  }
  if (found.length > 0) {
    use(found[0], found[0].path);
    return;
  }
  use(preferred, [preferred.from, preferred.to]);
}
function determineLabelLine(graph, edge) {
  if (edge.text.length === 0) return;
  const lenLabel = edge.text.length;
  const pathLen = edge.path.length;
  const isVerticalFlow = graph.config.graphDirection === "TD";
  const segments = [];
  const borderColumns = /* @__PURE__ */ new Set();
  for (const node of graph.nodes) {
    if (!node.gridCoord) continue;
    borderColumns.add(node.gridCoord.x);
    borderColumns.add(node.gridCoord.x + 2);
  }
  const middleColumn = (line2) => {
    const lo = Math.min(line2[0].x, line2[1].x);
    const hi = Math.max(line2[0].x, line2[1].x);
    return lo + Math.floor((hi - lo) / 2);
  };
  const allSegments = [];
  for (let i = 1; i < pathLen; i++) {
    const p1 = edge.path[i - 1];
    const p2 = edge.path[i];
    const line2 = [p1, p2];
    const width = calculateLineWidth(graph, line2);
    const isVertical = p1.x === p2.x;
    allSegments.push({ line: line2, width, index: i, isVertical });
  }
  const offBorders = allSegments.filter((s) => !borderColumns.has(middleColumn(s.line)));
  const pool = offBorders.length > 0 ? offBorders : allSegments;
  const roomy = pool.filter((s) => !(s.isVertical && Math.abs(s.line[0].y - s.line[1].y) <= 1));
  segments.push(...roomy.length > 0 ? roomy : pool);
  const suitableSegments = segments.filter((s) => s.width >= lenLabel && s.index > 1);
  let largestLine;
  if (suitableSegments.length > 0) {
    suitableSegments.sort((a, b) => b.index - a.index);
    largestLine = suitableSegments[0].line;
  } else {
    const fallbackSegments = segments.filter((s) => s.width >= lenLabel);
    if (fallbackSegments.length > 0) {
      fallbackSegments.sort((a, b) => b.index - a.index);
      largestLine = fallbackSegments[0].line;
    } else {
      segments.sort((a, b) => b.width - a.width);
      largestLine = segments[0]?.line ?? [edge.path[0], edge.path[1]];
    }
  }
  const minX = Math.min(largestLine[0].x, largestLine[1].x);
  const maxX2 = Math.max(largestLine[0].x, largestLine[1].x);
  const middleX = minX + Math.floor((maxX2 - minX) / 2);
  const current = graph.columnWidth.get(middleX) ?? 0;
  graph.columnWidth.set(middleX, Math.max(current, lenLabel + 2));
  edge.labelLine = [largestLine[0], largestLine[1]];
}
function calculateLineWidth(graph, line2) {
  let total = 0;
  const startX = Math.min(line2[0].x, line2[1].x);
  const endX = Math.max(line2[0].x, line2[1].x);
  for (let x = startX; x <= endX; x++) {
    total += graph.columnWidth.get(x) ?? 0;
  }
  return total;
}

// src/ascii/edge-bundling.ts
function analyzeEdgeBundles(graph) {
  if (graph.config.graphDirection !== "TD") {
    return [];
  }
  const bundles = [];
  const bundledEdges = /* @__PURE__ */ new Set();
  const edgesByTarget = /* @__PURE__ */ new Map();
  for (const edge of graph.edges) {
    if (edge.from === edge.to) continue;
    const existing = edgesByTarget.get(edge.to) ?? [];
    existing.push(edge);
    edgesByTarget.set(edge.to, existing);
  }
  for (const [target, edges] of edgesByTarget) {
    if (edges.length < 2) continue;
    if (!canBundle(edges, graph)) continue;
    if (edges.some((e) => bundledEdges.has(e))) continue;
    const bundle = {
      type: "fan-in",
      edges: [...edges],
      sharedNode: target,
      otherNodes: edges.map((e) => e.from),
      junctionPoint: null,
      sharedPath: [],
      junctionDir: Middle,
      sharedNodeDir: Middle
    };
    for (const edge of edges) {
      edge.bundle = bundle;
      bundledEdges.add(edge);
    }
    bundles.push(bundle);
  }
  const edgesBySource = /* @__PURE__ */ new Map();
  for (const edge of graph.edges) {
    if (edge.from === edge.to) continue;
    if (bundledEdges.has(edge)) continue;
    const existing = edgesBySource.get(edge.from) ?? [];
    existing.push(edge);
    edgesBySource.set(edge.from, existing);
  }
  for (const [source, edges] of edgesBySource) {
    if (edges.length < 2) continue;
    if (!canBundle(edges, graph)) continue;
    const bundle = {
      type: "fan-out",
      edges: [...edges],
      sharedNode: source,
      otherNodes: edges.map((e) => e.to),
      junctionPoint: null,
      sharedPath: [],
      junctionDir: Middle,
      sharedNodeDir: Middle
    };
    for (const edge of edges) {
      edge.bundle = bundle;
      bundledEdges.add(edge);
    }
    bundles.push(bundle);
  }
  return bundles;
}
function canBundle(edges, graph) {
  if (edges.length < 2) return false;
  for (const edge of edges) {
    if (edge.from.gridCoord.y >= edge.to.gridCoord.y) return false;
  }
  const firstStyle = edges[0].style;
  const firstFromSg = getNodeSubgraph(graph, edges[0].from);
  const firstToSg = getNodeSubgraph(graph, edges[0].to);
  const first = edges[0];
  for (const edge of edges) {
    if (edge.style !== firstStyle) return false;
    if (edge.hasArrowStart) return false;
    if (edge.hasArrowEnd !== first.hasArrowEnd || edge.endKind !== first.endKind) return false;
    if (edge.text.length > 0) return false;
    const fromSg = getNodeSubgraph(graph, edge.from);
    const toSg = getNodeSubgraph(graph, edge.to);
    if (fromSg !== firstFromSg || toSg !== firstToSg) return false;
    if (fromSg !== toSg) return false;
  }
  return true;
}
function calculateJunctionPoint(graph, bundle) {
  const dir = graph.config.graphDirection;
  const sharedCoord = bundle.sharedNode.gridCoord;
  const otherCoords = bundle.otherNodes.map((n) => n.gridCoord);
  if (bundle.type === "fan-in") {
    const minX = Math.min(...otherCoords.map((c) => c.x));
    const maxX2 = Math.max(...otherCoords.map((c) => c.x));
    const minY2 = Math.min(...otherCoords.map((c) => c.y));
    const maxY2 = Math.max(...otherCoords.map((c) => c.y));
    if (dir === "TD") {
      const junctionY = sharedCoord.y - 1;
      const centerX = Math.floor((minX + maxX2) / 2) + 1;
      const junctionX = sharedCoord.x + 1;
      return { x: junctionX, y: junctionY };
    } else {
      const junctionX = sharedCoord.x - 1;
      const junctionY = sharedCoord.y + 1;
      return { x: junctionX, y: junctionY };
    }
  } else {
    const minX = Math.min(...otherCoords.map((c) => c.x));
    const maxX2 = Math.max(...otherCoords.map((c) => c.x));
    const minY2 = Math.min(...otherCoords.map((c) => c.y));
    const maxY2 = Math.max(...otherCoords.map((c) => c.y));
    if (dir === "TD") {
      const junctionY = sharedCoord.y + 3;
      const junctionX = sharedCoord.x + 1;
      return { x: junctionX, y: junctionY };
    } else {
      const junctionX = sharedCoord.x + 3;
      const junctionY = sharedCoord.y + 1;
      return { x: junctionX, y: junctionY };
    }
  }
}
function routeBundledEdges(graph, bundle) {
  const dir = graph.config.graphDirection;
  bundle.junctionPoint = calculateJunctionPoint(graph, bundle);
  const junction = bundle.junctionPoint;
  if (bundle.type === "fan-in") {
    bundle.junctionDir = dir === "TD" ? Up : Left;
    bundle.sharedNodeDir = dir === "TD" ? Down : Right;
    const targetCoord = bundle.sharedNode.gridCoord;
    const targetEntry = dir === "TD" ? { x: targetCoord.x + 1, y: targetCoord.y } : { x: targetCoord.x, y: targetCoord.y + 1 };
    const sharedPath = getPath(graph.grid, junction, targetEntry);
    bundle.sharedPath = sharedPath ? mergePath(sharedPath) : [junction, targetEntry];
    for (const edge of bundle.edges) {
      const sourceCoord = edge.from.gridCoord;
      const sourceExit = dir === "TD" ? { x: sourceCoord.x + 1, y: sourceCoord.y + 2 } : { x: sourceCoord.x + 2, y: sourceCoord.y + 1 };
      const pathToJunction = getPath(graph.grid, sourceExit, junction);
      edge.pathToJunction = pathToJunction ? mergePath(pathToJunction) : [sourceExit, junction];
      edge.startDir = dir === "TD" ? Down : Right;
      edge.endDir = dir === "TD" ? Up : Left;
      edge.path = [...edge.pathToJunction, ...bundle.sharedPath.slice(1)];
    }
  } else {
    bundle.junctionDir = dir === "TD" ? Down : Right;
    bundle.sharedNodeDir = dir === "TD" ? Up : Left;
    const sourceCoord = bundle.sharedNode.gridCoord;
    const sourceExit = dir === "TD" ? { x: sourceCoord.x + 1, y: sourceCoord.y + 2 } : { x: sourceCoord.x + 2, y: sourceCoord.y + 1 };
    const sharedPath = getPath(graph.grid, sourceExit, junction);
    bundle.sharedPath = sharedPath ? mergePath(sharedPath) : [sourceExit, junction];
    for (const edge of bundle.edges) {
      const targetCoord = edge.to.gridCoord;
      const targetEntry = dir === "TD" ? { x: targetCoord.x + 1, y: targetCoord.y } : { x: targetCoord.x, y: targetCoord.y + 1 };
      const pathToJunction = getPath(graph.grid, junction, targetEntry);
      edge.pathToJunction = pathToJunction ? mergePath(pathToJunction) : [junction, targetEntry];
      edge.startDir = dir === "TD" ? Down : Right;
      edge.endDir = dir === "TD" ? Up : Left;
      edge.path = [...bundle.sharedPath, ...edge.pathToJunction.slice(1)];
    }
  }
}
function processBundles(graph) {
  for (const bundle of graph.bundles) {
    routeBundledEdges(graph, bundle);
  }
}

// src/ascii/multiline-utils.ts
function splitLines(label) {
  return label.split("\n");
}
function maxLineWidth(label) {
  const lines = splitLines(label);
  return Math.max(...lines.map((l) => l.length), 0);
}
function lineCount(label) {
  return splitLines(label).length;
}

// src/ascii/shapes/corners.ts
var SHAPE_CORNERS = {
  // Standard rectangular shapes
  rectangle: {
    unicode: { tl: "\u250C", tr: "\u2510", bl: "\u2514", br: "\u2518" },
    ascii: { tl: "+", tr: "+", bl: "+", br: "+" }
  },
  rounded: {
    unicode: { tl: "\u256D", tr: "\u256E", bl: "\u2570", br: "\u256F" },
    ascii: { tl: ".", tr: ".", bl: "'", br: "'" }
  },
  // Circular shapes - use circle markers at corners
  circle: {
    unicode: { tl: "\u25EF", tr: "\u25EF", bl: "\u25EF", br: "\u25EF" },
    ascii: { tl: "o", tr: "o", bl: "o", br: "o" }
  },
  doublecircle: {
    unicode: { tl: "\u25CE", tr: "\u25CE", bl: "\u25CE", br: "\u25CE" },
    ascii: { tl: "@", tr: "@", bl: "@", br: "@" }
  },
  // Diamond - decision nodes
  diamond: {
    unicode: { tl: "\u25C7", tr: "\u25C7", bl: "\u25C7", br: "\u25C7" },
    ascii: { tl: "<", tr: ">", bl: "<", br: ">" }
  },
  // Hexagon - process nodes (crop corners — monospace-safe, distinct from rectangle)
  hexagon: {
    unicode: { tl: "\u231C", tr: "\u231D", bl: "\u231E", br: "\u231F" },
    ascii: { tl: "*", tr: "*", bl: "*", br: "*" }
  },
  // Stadium/pill shape
  stadium: {
    unicode: { tl: "(", tr: ")", bl: "(", br: ")" },
    ascii: { tl: "(", tr: ")", bl: "(", br: ")" }
  },
  // Subroutine - double vertical bars
  subroutine: {
    unicode: { tl: "\u255F", tr: "\u2562", bl: "\u255F", br: "\u2562" },
    ascii: { tl: "|", tr: "|", bl: "|", br: "|" }
  },
  // Cylinder/database
  cylinder: {
    unicode: { tl: "\u256D", tr: "\u256E", bl: "\u2570", br: "\u256F" },
    ascii: { tl: ".", tr: ".", bl: "'", br: "'" }
  },
  // Asymmetric/flag - pointer on left side
  asymmetric: {
    unicode: { tl: "\u25B7", tr: "\u2510", bl: "\u25B7", br: "\u2518" },
    ascii: { tl: ">", tr: "+", bl: ">", br: "+" }
  },
  // Trapezoid - wider at bottom (top corners slope inward)
  trapezoid: {
    unicode: { tl: "/", tr: "\\", bl: "\u2514", br: "\u2518" },
    ascii: { tl: "/", tr: "\\", bl: "+", br: "+" }
  },
  // Trapezoid-alt - wider at top (bottom corners slope inward)
  "trapezoid-alt": {
    unicode: { tl: "\u250C", tr: "\u2510", bl: "\\", br: "/" },
    ascii: { tl: "+", tr: "+", bl: "\\", br: "/" }
  },
  // State diagram pseudostates (special handling, not corner-based)
  "state-start": {
    unicode: { tl: "\u25CF", tr: "\u25CF", bl: "\u25CF", br: "\u25CF" },
    ascii: { tl: "*", tr: "*", bl: "*", br: "*" }
  },
  // Fork and join bars are drawn filled (draw.ts); the corners are part of the bar
  "state-fork": {
    unicode: { tl: "\u2501", tr: "\u2501", bl: "\u2501", br: "\u2501" },
    ascii: { tl: "=", tr: "=", bl: "=", br: "=" }
  },
  // A note: a box with its top right corner folded, as in pictures
  note: {
    unicode: { tl: "\u250C", tr: "\u2572", bl: "\u2514", br: "\u2518" },
    ascii: { tl: "+", tr: "\\", bl: "+", br: "+" }
  },
  // A choice is a diamond without a label
  "state-choice": {
    unicode: { tl: "\u25C7", tr: "\u25C7", bl: "\u25C7", br: "\u25C7" },
    ascii: { tl: "<", tr: ">", bl: "<", br: ">" }
  },
  "state-end": {
    unicode: { tl: "\u25C9", tr: "\u25C9", bl: "\u25C9", br: "\u25C9" },
    ascii: { tl: "@", tr: "@", bl: "@", br: "@" }
  }
};
function getCorners(shape, useAscii) {
  const corners = SHAPE_CORNERS[shape] ?? SHAPE_CORNERS.rectangle;
  return useAscii ? corners.ascii : corners.unicode;
}

// src/ascii/shapes/rectangle.ts
function getBoxDimensions(label, options) {
  const lines = splitLines(label);
  const maxLineWidth3 = Math.max(...lines.map((l) => l.length), 0);
  const lineCount3 = lines.length;
  const innerWidth = 2 * options.padding + maxLineWidth3;
  const width = innerWidth + 2;
  const rawInnerHeight = lineCount3 + 2 * options.padding;
  const innerHeight = rawInnerHeight % 2 === 0 ? rawInnerHeight + 1 : rawInnerHeight;
  const height = innerHeight + 2;
  return {
    width,
    height,
    labelArea: {
      x: 1 + options.padding,
      y: 1 + options.padding,
      width: maxLineWidth3,
      height: lineCount3
    },
    // Grid layout: [border=1, content, border=1]
    gridColumns: [1, innerWidth, 1],
    gridRows: [1, innerHeight, 1]
  };
}
function renderBox(label, dimensions, corners, useAscii) {
  const { width, height } = dimensions;
  const canvas = mkCanvas(width - 1, height - 1);
  const from = { x: 0, y: 0 };
  const to = { x: width - 1, y: height - 1 };
  const hLine = useAscii ? "-" : "\u2500";
  const vLine = useAscii ? "|" : "\u2502";
  for (let x = from.x + 1; x < to.x; x++) {
    canvas[x][from.y] = hLine;
    canvas[x][to.y] = hLine;
  }
  for (let y = from.y + 1; y < to.y; y++) {
    canvas[from.x][y] = vLine;
    canvas[to.x][y] = vLine;
  }
  canvas[from.x][from.y] = corners.tl;
  canvas[to.x][from.y] = corners.tr;
  canvas[from.x][to.y] = corners.bl;
  canvas[to.x][to.y] = corners.br;
  const lines = splitLines(label);
  const w = width - 1;
  const h = height - 1;
  const centerY = Math.floor(h / 2);
  const startY = centerY - Math.floor((lines.length - 1) / 2);
  for (let i = 0; i < lines.length; i++) {
    const line2 = lines[i];
    const textX = Math.floor(w / 2) - Math.ceil(line2.length / 2) + 1;
    for (let j = 0; j < line2.length; j++) {
      const x = textX + j;
      const y = startY + i;
      if (x >= 0 && x < canvas.length && y >= 0 && y < canvas[0].length) {
        canvas[x][y] = line2[j];
      }
    }
  }
  return canvas;
}
function getBoxAttachmentPoint(dir, dimensions, baseCoord) {
  const { width, height } = dimensions;
  const centerX = baseCoord.x + Math.floor(width / 2);
  const centerY = baseCoord.y + Math.floor(height / 2);
  if (dirEquals(dir, Up)) return { x: centerX, y: baseCoord.y };
  if (dirEquals(dir, Down)) return { x: centerX, y: baseCoord.y + height - 1 };
  if (dirEquals(dir, Left)) return { x: baseCoord.x, y: centerY };
  if (dirEquals(dir, Right)) return { x: baseCoord.x + width - 1, y: centerY };
  if (dirEquals(dir, UpperLeft)) return { x: baseCoord.x, y: baseCoord.y };
  if (dirEquals(dir, UpperRight)) return { x: baseCoord.x + width - 1, y: baseCoord.y };
  if (dirEquals(dir, LowerLeft)) return { x: baseCoord.x, y: baseCoord.y + height - 1 };
  if (dirEquals(dir, LowerRight)) return { x: baseCoord.x + width - 1, y: baseCoord.y + height - 1 };
  return { x: centerX, y: centerY };
}
var rectangleRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    const corners = getCorners("rectangle", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};

// src/ascii/shapes/diamond.ts
var diamondRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    const corners = getCorners("diamond", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};

// src/ascii/shapes/circle.ts
var circleRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    const corners = getCorners("circle", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};

// src/ascii/shapes/state.ts
var stateStartRenderer = {
  getDimensions(_label, _options) {
    const width = 5;
    const height = 3;
    return {
      width,
      height,
      labelArea: { x: 2, y: 1, width: 1, height: 1 },
      gridColumns: [1, 3, 1],
      gridRows: [1, 1, 1]
    };
  },
  render(_label, dimensions, options) {
    const { width, height } = dimensions;
    const canvas = mkCanvas(width - 1, height - 1);
    const centerX = Math.floor(width / 2);
    if (!options.useAscii) {
      canvas[0][0] = "\u256D";
      canvas[1][0] = "\u2500";
      canvas[2][0] = "\u2500";
      canvas[3][0] = "\u2500";
      canvas[4][0] = "\u256E";
      canvas[0][1] = "\u2502";
      canvas[centerX][1] = "\u25CF";
      canvas[4][1] = "\u2502";
      canvas[0][2] = "\u2570";
      canvas[1][2] = "\u2500";
      canvas[2][2] = "\u2500";
      canvas[3][2] = "\u2500";
      canvas[4][2] = "\u256F";
    } else {
      canvas[0][0] = ".";
      canvas[1][0] = "-";
      canvas[2][0] = "-";
      canvas[3][0] = "-";
      canvas[4][0] = ".";
      canvas[0][1] = "|";
      canvas[centerX][1] = "*";
      canvas[4][1] = "|";
      canvas[0][2] = "'";
      canvas[1][2] = "-";
      canvas[2][2] = "-";
      canvas[3][2] = "-";
      canvas[4][2] = "'";
    }
    return canvas;
  },
  getAttachmentPoint(dir, dimensions, baseCoord) {
    const { width, height } = dimensions;
    const centerX = baseCoord.x + Math.floor(width / 2);
    const centerY = baseCoord.y + Math.floor(height / 2);
    if (dirEquals(dir, Up)) return { x: centerX, y: baseCoord.y };
    if (dirEquals(dir, Down)) return { x: centerX, y: baseCoord.y + height - 1 };
    if (dirEquals(dir, Left)) return { x: baseCoord.x, y: centerY };
    if (dirEquals(dir, Right)) return { x: baseCoord.x + width - 1, y: centerY };
    return { x: centerX, y: centerY };
  }
};
var stateEndRenderer = {
  getDimensions(_label, _options) {
    const width = 5;
    const height = 3;
    return {
      width,
      height,
      labelArea: { x: 2, y: 1, width: 1, height: 1 },
      gridColumns: [1, 3, 1],
      gridRows: [1, 1, 1]
    };
  },
  render(_label, dimensions, options) {
    const { width, height } = dimensions;
    const canvas = mkCanvas(width - 1, height - 1);
    const centerX = Math.floor(width / 2);
    if (!options.useAscii) {
      canvas[0][0] = "\u2554";
      canvas[1][0] = "\u2550";
      canvas[2][0] = "\u2550";
      canvas[3][0] = "\u2550";
      canvas[4][0] = "\u2557";
      canvas[0][1] = "\u2551";
      canvas[centerX][1] = "\u25CE";
      canvas[4][1] = "\u2551";
      canvas[0][2] = "\u255A";
      canvas[1][2] = "\u2550";
      canvas[2][2] = "\u2550";
      canvas[3][2] = "\u2550";
      canvas[4][2] = "\u255D";
    } else {
      canvas[0][0] = "#";
      canvas[1][0] = "=";
      canvas[2][0] = "=";
      canvas[3][0] = "=";
      canvas[4][0] = "#";
      canvas[0][1] = "#";
      canvas[centerX][1] = "*";
      canvas[4][1] = "#";
      canvas[0][2] = "#";
      canvas[1][2] = "=";
      canvas[2][2] = "=";
      canvas[3][2] = "=";
      canvas[4][2] = "#";
    }
    return canvas;
  },
  getAttachmentPoint(dir, dimensions, baseCoord) {
    const { width, height } = dimensions;
    const centerX = baseCoord.x + Math.floor(width / 2);
    const centerY = baseCoord.y + Math.floor(height / 2);
    if (dirEquals(dir, Up)) return { x: centerX, y: baseCoord.y };
    if (dirEquals(dir, Down)) return { x: centerX, y: baseCoord.y + height - 1 };
    if (dirEquals(dir, Left)) return { x: baseCoord.x, y: centerY };
    if (dirEquals(dir, Right)) return { x: baseCoord.x + width - 1, y: centerY };
    return { x: centerX, y: centerY };
  }
};
var stateForkRenderer = {
  getDimensions(_label, options) {
    const upright = options.direction === "LR";
    const width = upright ? 3 : 7;
    const height = upright ? 5 : 3;
    return {
      width,
      height,
      labelArea: { x: Math.floor(width / 2), y: Math.floor(height / 2), width: 0, height: 0 },
      gridColumns: upright ? [1, 1, 1] : [1, 5, 1],
      gridRows: upright ? [1, 3, 1] : [1, 1, 1]
    };
  },
  render(_label, dimensions, options) {
    const { width, height } = dimensions;
    const canvas = mkCanvas(width - 1, height - 1);
    const bar = options.useAscii ? options.direction === "LR" ? "#" : "=" : options.direction === "LR" ? "\u2503" : "\u2501";
    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) canvas[x][y] = bar;
    }
    return canvas;
  },
  getAttachmentPoint: stateStartRenderer.getAttachmentPoint
};

// src/ascii/shapes/rounded.ts
var roundedRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    const corners = getCorners("rounded", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};

// src/ascii/shapes/stadium.ts
var stadiumRenderer = {
  getDimensions(label, options) {
    const lines = splitLines(label);
    const maxLineWidth3 = Math.max(...lines.map((l) => l.length), 0);
    const lineCount3 = lines.length;
    const innerWidth = 2 * options.padding + maxLineWidth3;
    const width = innerWidth + 4;
    const innerHeight = lineCount3 + 2 * options.padding;
    const height = Math.max(innerHeight + 2, 3);
    return {
      width,
      height,
      labelArea: {
        x: 2 + options.padding,
        y: 1 + options.padding,
        width: maxLineWidth3,
        height: lineCount3
      },
      gridColumns: [2, innerWidth, 2],
      gridRows: [1, innerHeight, 1]
    };
  },
  render(label, dimensions, options) {
    const { width, height } = dimensions;
    const canvas = mkCanvas(width - 1, height - 1);
    const centerY = Math.floor(height / 2);
    const hChar = options.useAscii ? "-" : "\u2500";
    if (height === 3) {
      canvas[0][centerY] = "(";
      canvas[width - 1][centerY] = ")";
    } else if (!options.useAscii) {
      canvas[0][0] = "\u256D";
      for (let x = 1; x < width - 1; x++) canvas[x][0] = hChar;
      canvas[width - 1][0] = "\u256E";
      for (let y = 1; y < height - 1; y++) {
        canvas[0][y] = "\u2502";
        canvas[width - 1][y] = "\u2502";
      }
      canvas[0][height - 1] = "\u2570";
      for (let x = 1; x < width - 1; x++) canvas[x][height - 1] = hChar;
      canvas[width - 1][height - 1] = "\u256F";
    } else {
      for (let y = 0; y < height; y++) {
        canvas[0][y] = "(";
        canvas[width - 1][y] = ")";
      }
      for (let x = 1; x < width - 1; x++) {
        canvas[x][0] = hChar;
        canvas[x][height - 1] = hChar;
      }
    }
    const lines = splitLines(label);
    const startY = centerY - Math.floor((lines.length - 1) / 2);
    for (let i = 0; i < lines.length; i++) {
      const line2 = lines[i];
      const textX = Math.floor(width / 2) - Math.floor(line2.length / 2);
      for (let j = 0; j < line2.length; j++) {
        const x = textX + j;
        const y = startY + i;
        if (x > 0 && x < width - 1 && y >= 0 && y < height) {
          canvas[x][y] = line2[j];
        }
      }
    }
    return canvas;
  },
  getAttachmentPoint: getBoxAttachmentPoint
};

// src/ascii/shapes/hexagon.ts
var hexagonRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    const corners = getCorners("hexagon", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};

// src/ascii/shapes/special.ts
var subroutineRenderer = {
  getDimensions(label, options) {
    const lines = splitLines(label);
    const maxLineWidth3 = Math.max(...lines.map((l) => l.length), 0);
    const lineCount3 = lines.length;
    const innerWidth = 2 * options.padding + maxLineWidth3;
    const width = innerWidth + 4;
    const innerHeight = lineCount3 + 2 * options.padding;
    const height = innerHeight + 2;
    return {
      width,
      height,
      labelArea: {
        x: 2 + options.padding,
        y: 1 + options.padding,
        width: maxLineWidth3,
        height: lineCount3
      },
      gridColumns: [2, innerWidth, 2],
      gridRows: [1, innerHeight, 1]
    };
  },
  render(label, dimensions, options) {
    const { width, height } = dimensions;
    const canvas = mkCanvas(width - 1, height - 1);
    const hChar = options.useAscii ? "-" : "\u2500";
    const vChar = options.useAscii ? "|" : "\u2502";
    canvas[0][0] = options.useAscii ? "+" : "\u250C";
    canvas[1][0] = options.useAscii ? "+" : "\u252C";
    for (let x = 2; x < width - 2; x++) canvas[x][0] = hChar;
    canvas[width - 2][0] = options.useAscii ? "+" : "\u252C";
    canvas[width - 1][0] = options.useAscii ? "+" : "\u2510";
    for (let y = 1; y < height - 1; y++) {
      canvas[0][y] = vChar;
      canvas[1][y] = vChar;
      canvas[width - 2][y] = vChar;
      canvas[width - 1][y] = vChar;
    }
    canvas[0][height - 1] = options.useAscii ? "+" : "\u2514";
    canvas[1][height - 1] = options.useAscii ? "+" : "\u2534";
    for (let x = 2; x < width - 2; x++) canvas[x][height - 1] = hChar;
    canvas[width - 2][height - 1] = options.useAscii ? "+" : "\u2534";
    canvas[width - 1][height - 1] = options.useAscii ? "+" : "\u2518";
    const lines = splitLines(label);
    const centerY = Math.floor(height / 2);
    const startY = centerY - Math.floor((lines.length - 1) / 2);
    for (let i = 0; i < lines.length; i++) {
      const line2 = lines[i];
      const textX = Math.floor(width / 2) - Math.floor(line2.length / 2);
      for (let j = 0; j < line2.length; j++) {
        const x = textX + j;
        const y = startY + i;
        if (x > 1 && x < width - 2 && y > 0 && y < height - 1) {
          canvas[x][y] = line2[j];
        }
      }
    }
    return canvas;
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var doublecircleRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    const corners = getCorners("doublecircle", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var cylinderRenderer = {
  getDimensions(label, options) {
    const lines = splitLines(label);
    const maxLineWidth3 = Math.max(...lines.map((l) => l.length), 0);
    const lineCount3 = lines.length;
    const innerWidth = 2 * options.padding + maxLineWidth3;
    const width = innerWidth + 2;
    const innerHeight = lineCount3 + 2 * options.padding + 2;
    const height = innerHeight + 2;
    return {
      width,
      height,
      labelArea: {
        x: 1 + options.padding,
        y: 2 + options.padding,
        width: maxLineWidth3,
        height: lineCount3
      },
      gridColumns: [1, innerWidth, 1],
      gridRows: [2, innerHeight - 2, 2]
    };
  },
  render(label, dimensions, options) {
    const { width, height } = dimensions;
    const canvas = mkCanvas(width - 1, height - 1);
    const hChar = options.useAscii ? "-" : "\u2500";
    const vChar = options.useAscii ? "|" : "\u2502";
    canvas[0][0] = options.useAscii ? "." : "\u256D";
    for (let x = 1; x < width - 1; x++) canvas[x][0] = hChar;
    canvas[width - 1][0] = options.useAscii ? "." : "\u256E";
    canvas[0][1] = vChar;
    for (let x = 1; x < width - 1; x++) canvas[x][1] = hChar;
    canvas[width - 1][1] = vChar;
    for (let y = 2; y < height - 2; y++) {
      canvas[0][y] = vChar;
      canvas[width - 1][y] = vChar;
    }
    canvas[0][height - 2] = vChar;
    for (let x = 1; x < width - 1; x++) canvas[x][height - 2] = hChar;
    canvas[width - 1][height - 2] = vChar;
    canvas[0][height - 1] = options.useAscii ? "'" : "\u2570";
    for (let x = 1; x < width - 1; x++) canvas[x][height - 1] = hChar;
    canvas[width - 1][height - 1] = options.useAscii ? "'" : "\u256F";
    const lines = splitLines(label);
    const centerY = Math.floor(height / 2);
    const startY = centerY - Math.floor((lines.length - 1) / 2);
    for (let i = 0; i < lines.length; i++) {
      const line2 = lines[i];
      const textX = Math.floor(width / 2) - Math.floor(line2.length / 2);
      for (let j = 0; j < line2.length; j++) {
        const x = textX + j;
        const y = startY + i;
        if (x > 0 && x < width - 1 && y > 1 && y < height - 2) {
          canvas[x][y] = line2[j];
        }
      }
    }
    return canvas;
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var asymmetricRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    const corners = getCorners("asymmetric", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var trapezoidRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    const corners = getCorners("trapezoid", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var trapezoidAltRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    const corners = getCorners("trapezoid-alt", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};

// src/ascii/shapes/index.ts
var shapeRegistry = /* @__PURE__ */ new Map([
  // Core shapes
  ["rectangle", rectangleRenderer],
  ["rounded", roundedRenderer],
  ["diamond", diamondRenderer],
  ["stadium", stadiumRenderer],
  ["circle", circleRenderer],
  // Batch 1 additions
  ["subroutine", subroutineRenderer],
  ["doublecircle", doublecircleRenderer],
  ["hexagon", hexagonRenderer],
  // Batch 2 additions
  ["cylinder", cylinderRenderer],
  ["asymmetric", asymmetricRenderer],
  ["trapezoid", trapezoidRenderer],
  ["trapezoid-alt", trapezoidAltRenderer],
  // State diagram pseudo-states
  ["state-start", stateStartRenderer],
  ["state-end", stateEndRenderer],
  ["state-fork", stateForkRenderer],
  // A choice is sized as a diamond without a label
  ["state-choice", diamondRenderer]
]);
function getShapeRenderer(shape) {
  return shapeRegistry.get(shape) ?? rectangleRenderer;
}
function getShapeDimensions(shape, label, options) {
  const renderer = getShapeRenderer(shape);
  return renderer.getDimensions(label, options);
}
function getShapeAttachmentPoint(shape, dir, dimensions, baseCoord) {
  const renderer = getShapeRenderer(shape);
  return renderer.getAttachmentPoint(dir, dimensions, baseCoord);
}

// src/ascii/draw.ts
function drawNode(node, graph) {
  return drawBoxWithGridDimensions(node, graph);
}
function drawBoxWithGridDimensions(node, graph) {
  const gc = node.gridCoord;
  const useAscii = graph.config.useAscii;
  let w = 0;
  for (let i = 0; i < 2; i++) {
    w += graph.columnWidth.get(gc.x + i) ?? 0;
  }
  let h = 0;
  for (let i = 0; i < 2; i++) {
    h += graph.rowHeight.get(gc.y + i) ?? 0;
  }
  const from = { x: 0, y: 0 };
  const to = { x: w, y: h };
  const box2 = mkCanvas(Math.max(from.x, to.x), Math.max(from.y, to.y));
  const corners = getCorners(node.shape, useAscii);
  const isDoubleBox = node.shape === "state-end";
  const hChar = useAscii ? isDoubleBox ? "=" : "-" : isDoubleBox ? "\u2550" : "\u2500";
  const vChar = useAscii ? isDoubleBox ? "\u2016" : "|" : isDoubleBox ? "\u2551" : "\u2502";
  const doubleCorners = useAscii ? { tl: "#", tr: "#", bl: "#", br: "#" } : { tl: "\u2554", tr: "\u2557", bl: "\u255A", br: "\u255D" };
  const effectiveCorners = isDoubleBox ? doubleCorners : corners;
  for (let x = from.x + 1; x < to.x; x++) box2[x][from.y] = hChar;
  for (let x = from.x + 1; x < to.x; x++) box2[x][to.y] = hChar;
  for (let y = from.y + 1; y < to.y; y++) box2[from.x][y] = vChar;
  for (let y = from.y + 1; y < to.y; y++) box2[to.x][y] = vChar;
  box2[from.x][from.y] = effectiveCorners.tl;
  box2[to.x][from.y] = effectiveCorners.tr;
  box2[from.x][to.y] = effectiveCorners.bl;
  box2[to.x][to.y] = effectiveCorners.br;
  if (node.shape === "state-fork") {
    const upright = graph.config.graphDirection === "LR";
    const bar = useAscii ? upright ? "#" : "=" : upright ? "\u2503" : "\u2501";
    for (let x = from.x; x <= to.x; x++) {
      for (let y = from.y; y <= to.y; y++) box2[x][y] = bar;
    }
  }
  if (node.shape === "state-start" || node.shape === "state-end") {
    const point = mkCanvas(Math.max(from.x, to.x), Math.max(from.y, to.y));
    const { cx, cy } = pseudoStateBounds(node, graph);
    const dc = node.drawingCoord;
    point[cx - dc.x][cy - dc.y] = pseudoStateMark(node.shape, useAscii);
    return point;
  }
  const label = node.displayLabel;
  const lines = splitLines(label);
  const textCenterY = from.y + Math.floor(h / 2);
  const startY = textCenterY - Math.floor((lines.length - 1) / 2);
  for (let i = 0; i < lines.length; i++) {
    const line2 = lines[i];
    const textX = from.x + Math.floor(w / 2) - Math.ceil(line2.length / 2) + 1;
    for (let j = 0; j < line2.length; j++) {
      if (textX + j >= 0 && textX + j < box2.length && startY + i >= 0 && startY + i < box2[0].length) {
        box2[textX + j][startY + i] = line2[j];
      }
    }
  }
  return box2;
}
function drawBox(node, graph) {
  return drawNode(node, graph);
}
function drawMultiBox(sections, useAscii, padding = 1) {
  let maxTextWidth = 0;
  for (const section of sections) {
    for (const line2 of section) {
      maxTextWidth = Math.max(maxTextWidth, line2.length);
    }
  }
  const innerWidth = maxTextWidth + 2 * padding;
  const boxWidth = innerWidth + 2;
  let totalLines = 0;
  for (const section of sections) {
    totalLines += Math.max(section.length, 1);
  }
  const numDividers = sections.length - 1;
  const boxHeight = totalLines + numDividers + 2;
  const hLine = useAscii ? "-" : "\u2500";
  const vLine = useAscii ? "|" : "\u2502";
  const tl = useAscii ? "+" : "\u250C";
  const tr = useAscii ? "+" : "\u2510";
  const bl = useAscii ? "+" : "\u2514";
  const br = useAscii ? "+" : "\u2518";
  const divL = useAscii ? "+" : "\u251C";
  const divR = useAscii ? "+" : "\u2524";
  const canvas = mkCanvas(boxWidth - 1, boxHeight - 1);
  canvas[0][0] = tl;
  for (let x = 1; x < boxWidth - 1; x++) canvas[x][0] = hLine;
  canvas[boxWidth - 1][0] = tr;
  canvas[0][boxHeight - 1] = bl;
  for (let x = 1; x < boxWidth - 1; x++) canvas[x][boxHeight - 1] = hLine;
  canvas[boxWidth - 1][boxHeight - 1] = br;
  for (let y = 1; y < boxHeight - 1; y++) {
    canvas[0][y] = vLine;
    canvas[boxWidth - 1][y] = vLine;
  }
  let row = 1;
  for (let s = 0; s < sections.length; s++) {
    const section = sections[s];
    const lines = section.length > 0 ? section : [""];
    for (const line2 of lines) {
      const startX = 1 + padding;
      for (let i = 0; i < line2.length; i++) {
        canvas[startX + i][row] = line2[i];
      }
      row++;
    }
    if (s < sections.length - 1) {
      canvas[0][row] = divL;
      for (let x = 1; x < boxWidth - 1; x++) canvas[x][row] = hLine;
      canvas[boxWidth - 1][row] = divR;
      row++;
    }
  }
  return canvas;
}
var LINE_CHARS = {
  solid: {
    h: { unicode: "\u2500", ascii: "-" },
    v: { unicode: "\u2502", ascii: "|" }
  },
  dotted: {
    h: { unicode: "\u2504", ascii: "." },
    v: { unicode: "\u2506", ascii: ":" }
  },
  thick: {
    h: { unicode: "\u2501", ascii: "=" },
    v: { unicode: "\u2503", ascii: "\u2016" }
  }
};
function drawLine(canvas, from, to, offsetFrom, offsetTo, useAscii, style = "solid") {
  const dir = determineDirection(from, to);
  const drawnCoords = [];
  const chars = LINE_CHARS[style];
  const hChar = useAscii ? chars.h.ascii : chars.h.unicode;
  const vChar = useAscii ? chars.v.ascii : chars.v.unicode;
  if (dirEquals(dir, Up)) {
    for (let y = from.y - offsetFrom; y >= to.y - offsetTo; y--) {
      drawnCoords.push({ x: from.x, y });
      canvas[from.x][y] = vChar;
    }
  } else if (dirEquals(dir, Down)) {
    for (let y = from.y + offsetFrom; y <= to.y + offsetTo; y++) {
      drawnCoords.push({ x: from.x, y });
      canvas[from.x][y] = vChar;
    }
  } else if (dirEquals(dir, Left)) {
    for (let x = from.x - offsetFrom; x >= to.x - offsetTo; x--) {
      drawnCoords.push({ x, y: from.y });
      canvas[x][from.y] = hChar;
    }
  } else if (dirEquals(dir, Right)) {
    for (let x = from.x + offsetFrom; x <= to.x + offsetTo; x++) {
      drawnCoords.push({ x, y: from.y });
      canvas[x][from.y] = hChar;
    }
  } else if (dirEquals(dir, UpperLeft)) {
    for (let x = from.x - offsetFrom; x >= to.x; x--) {
      drawnCoords.push({ x, y: from.y });
      canvas[x][from.y] = hChar;
    }
    for (let y = from.y - 1; y >= to.y - offsetTo; y--) {
      drawnCoords.push({ x: to.x, y });
      canvas[to.x][y] = vChar;
    }
  } else if (dirEquals(dir, UpperRight)) {
    for (let x = from.x + offsetFrom; x <= to.x; x++) {
      drawnCoords.push({ x, y: from.y });
      canvas[x][from.y] = hChar;
    }
    for (let y = from.y - 1; y >= to.y - offsetTo; y--) {
      drawnCoords.push({ x: to.x, y });
      canvas[to.x][y] = vChar;
    }
  } else if (dirEquals(dir, LowerLeft)) {
    for (let x = from.x - offsetFrom; x >= to.x; x--) {
      drawnCoords.push({ x, y: from.y });
      canvas[x][from.y] = hChar;
    }
    for (let y = from.y + 1; y <= to.y + offsetTo; y++) {
      drawnCoords.push({ x: to.x, y });
      canvas[to.x][y] = vChar;
    }
  } else if (dirEquals(dir, LowerRight)) {
    const dx = to.x - from.x;
    if (dx <= 1) {
      for (let y = from.y + offsetFrom; y <= to.y + offsetTo; y++) {
        drawnCoords.push({ x: from.x, y });
        canvas[from.x][y] = vChar;
      }
    } else {
      for (let x = from.x + offsetFrom; x <= to.x; x++) {
        drawnCoords.push({ x, y: from.y });
        canvas[x][from.y] = hChar;
      }
      for (let y = from.y + 1; y <= to.y + offsetTo; y++) {
        drawnCoords.push({ x: to.x, y });
        canvas[to.x][y] = vChar;
      }
    }
  }
  return drawnCoords;
}
function drawArrow(graph, edge) {
  if (edge.path.length === 0) {
    const empty = copyCanvas(graph.canvas);
    return [empty, empty, empty, empty, empty, empty];
  }
  const labelCanvas = drawArrowLabel(graph, edge);
  const [pathCanvas, linesDrawn, lineDirs] = drawPath(graph, edge.path, edge.style);
  const boxStartCanvas = drawBoxStart(graph, edge.path, linesDrawn[0], edge.from.shape);
  let arrowHeadEndCanvas;
  if (edge.hasArrowEnd) {
    arrowHeadEndCanvas = drawArrowHead(
      graph,
      linesDrawn[linesDrawn.length - 1],
      lineDirs[lineDirs.length - 1],
      edge.endKind
    );
  } else {
    arrowHeadEndCanvas = copyCanvas(graph.canvas);
  }
  let arrowHeadStartCanvas;
  if (edge.hasArrowStart && linesDrawn.length > 0) {
    const firstLine = linesDrawn[0];
    const firstPoint = firstLine[0];
    const startDir = reverseDirection(lineDirs[0]);
    const arrowPos = { x: firstPoint.x, y: firstPoint.y };
    if (dirEquals(lineDirs[0], Right)) arrowPos.x = firstPoint.x - 1;
    else if (dirEquals(lineDirs[0], Left)) arrowPos.x = firstPoint.x + 1;
    else if (dirEquals(lineDirs[0], Down)) arrowPos.y = firstPoint.y - 1;
    else if (dirEquals(lineDirs[0], Up)) arrowPos.y = firstPoint.y + 1;
    const syntheticLine = [firstPoint, arrowPos];
    arrowHeadStartCanvas = drawArrowHead(graph, syntheticLine, startDir, edge.startKind);
  } else {
    arrowHeadStartCanvas = copyCanvas(graph.canvas);
  }
  const cornersCanvas = drawCorners(graph, edge.path);
  return [pathCanvas, boxStartCanvas, arrowHeadEndCanvas, arrowHeadStartCanvas, cornersCanvas, labelCanvas];
}
function reverseDirection(dir) {
  if (dirEquals(dir, Up)) return Down;
  if (dirEquals(dir, Down)) return Up;
  if (dirEquals(dir, Left)) return Right;
  if (dirEquals(dir, Right)) return Left;
  if (dirEquals(dir, UpperLeft)) return LowerRight;
  if (dirEquals(dir, UpperRight)) return LowerLeft;
  if (dirEquals(dir, LowerLeft)) return UpperRight;
  if (dirEquals(dir, LowerRight)) return UpperLeft;
  return Middle;
}
function drawPath(graph, path, style = "solid") {
  const canvas = copyCanvas(graph.canvas);
  let previousCoord = path[0];
  const linesDrawn = [];
  const lineDirs = [];
  for (let i = 1; i < path.length; i++) {
    const nextCoord = path[i];
    const prevDC = gridToDrawingCoord(graph, previousCoord);
    const nextDC = gridToDrawingCoord(graph, nextCoord);
    if (drawingCoordEquals(prevDC, nextDC)) {
      previousCoord = nextCoord;
      continue;
    }
    const dir = determineDirection(previousCoord, nextCoord);
    const segment = drawLine(canvas, prevDC, nextDC, 1, -1, graph.config.useAscii, style);
    if (segment.length === 0) segment.push(prevDC);
    linesDrawn.push(segment);
    lineDirs.push(dir);
    previousCoord = nextCoord;
  }
  return [canvas, linesDrawn, lineDirs];
}
function drawBoxStart(graph, path, firstLine, sourceShape) {
  const canvas = copyCanvas(graph.canvas);
  if (graph.config.useAscii) return canvas;
  if (sourceShape === "state-start" || sourceShape === "state-end") {
    return canvas;
  }
  const from = firstLine[0];
  const dir = determineDirection(path[0], path[1]);
  if (dirEquals(dir, Up)) canvas[from.x][from.y + 1] = "\u2534";
  else if (dirEquals(dir, Down)) canvas[from.x][from.y - 1] = "\u252C";
  else if (dirEquals(dir, Left)) canvas[from.x + 1][from.y] = "\u2524";
  else if (dirEquals(dir, Right)) canvas[from.x - 1][from.y] = "\u251C";
  return canvas;
}
function endShapeChar(kind, useAscii) {
  if (kind === "circle") return useAscii ? "o" : "\u25CF";
  if (kind === "cross") return useAscii ? "x" : "\xD7";
  return void 0;
}
function drawArrowHead(graph, lastLine, fallbackDir, kind) {
  const canvas = copyCanvas(graph.canvas);
  if (lastLine.length === 0) return canvas;
  const from = lastLine[0];
  const lastPos = lastLine[lastLine.length - 1];
  let dir = determineDirection(from, lastPos);
  if (lastLine.length === 1 || dirEquals(dir, Middle)) dir = fallbackDir;
  let char;
  if (!graph.config.useAscii) {
    if (dirEquals(dir, Up)) char = "\u25B2";
    else if (dirEquals(dir, Down)) char = "\u25BC";
    else if (dirEquals(dir, Left)) char = "\u25C4";
    else if (dirEquals(dir, Right)) char = "\u25BA";
    else if (dirEquals(dir, UpperRight)) char = "\u25E5";
    else if (dirEquals(dir, UpperLeft)) char = "\u25E4";
    else if (dirEquals(dir, LowerRight)) char = "\u25E2";
    else if (dirEquals(dir, LowerLeft)) char = "\u25E3";
    else {
      if (dirEquals(fallbackDir, Up)) char = "\u25B2";
      else if (dirEquals(fallbackDir, Down)) char = "\u25BC";
      else if (dirEquals(fallbackDir, Left)) char = "\u25C4";
      else if (dirEquals(fallbackDir, Right)) char = "\u25BA";
      else if (dirEquals(fallbackDir, UpperRight)) char = "\u25E5";
      else if (dirEquals(fallbackDir, UpperLeft)) char = "\u25E4";
      else if (dirEquals(fallbackDir, LowerRight)) char = "\u25E2";
      else if (dirEquals(fallbackDir, LowerLeft)) char = "\u25E3";
      else char = "\u25CF";
    }
  } else {
    if (dirEquals(dir, Up)) char = "^";
    else if (dirEquals(dir, Down)) char = "v";
    else if (dirEquals(dir, Left)) char = "<";
    else if (dirEquals(dir, Right)) char = ">";
    else {
      if (dirEquals(fallbackDir, Up)) char = "^";
      else if (dirEquals(fallbackDir, Down)) char = "v";
      else if (dirEquals(fallbackDir, Left)) char = "<";
      else if (dirEquals(fallbackDir, Right)) char = ">";
      else char = "*";
    }
  }
  canvas[lastPos.x][lastPos.y] = endShapeChar(kind, graph.config.useAscii) ?? char;
  return canvas;
}
function drawCorners(graph, path) {
  const canvas = copyCanvas(graph.canvas);
  for (let idx = 1; idx < path.length - 1; idx++) {
    const coord = path[idx];
    const dc = gridToDrawingCoord(graph, coord);
    const prevDir = determineDirection(path[idx - 1], coord);
    const nextDir = determineDirection(coord, path[idx + 1]);
    let corner;
    if (!graph.config.useAscii) {
      if (dirEquals(prevDir, Right) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Left)) {
        corner = "\u2510";
      } else if (dirEquals(prevDir, Right) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Left)) {
        corner = "\u2518";
      } else if (dirEquals(prevDir, Left) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Right)) {
        corner = "\u250C";
      } else if (dirEquals(prevDir, Left) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Right)) {
        corner = "\u2514";
      } else {
        corner = "+";
      }
    } else {
      corner = "+";
    }
    canvas[dc.x][dc.y] = corner;
  }
  return canvas;
}
function drawArrowLabel(graph, edge) {
  const canvas = copyCanvas(graph.canvas);
  if (edge.text.length === 0) return canvas;
  const drawingLine = lineToDrawing(graph, edge.labelLine);
  let isUpwardEdge;
  if (edge.path.length >= 2) {
    const startY = edge.path[0].y;
    const endY = edge.path[edge.path.length - 1].y;
    if (endY < startY) {
      isUpwardEdge = true;
    } else if (endY > startY) {
      isUpwardEdge = false;
    }
  }
  drawTextOnLine(canvas, drawingLine, edge.text, isUpwardEdge);
  return canvas;
}
function drawTextOnLine(canvas, line2, label, isUpwardEdge) {
  if (line2.length < 2) return;
  const minX = Math.min(line2[0].x, line2[1].x);
  const maxX2 = Math.max(line2[0].x, line2[1].x);
  const minY2 = Math.min(line2[0].y, line2[1].y);
  const maxY2 = Math.max(line2[0].y, line2[1].y);
  const middleX = minX + Math.floor((maxX2 - minX) / 2);
  let middleY = minY2 + Math.floor((maxY2 - minY2) / 2);
  if (isUpwardEdge !== void 0 && minX === maxX2) {
    const segmentHeight = maxY2 - minY2;
    const offset = Math.max(1, Math.floor(segmentHeight / 4));
    if (isUpwardEdge) {
      middleY = middleY + offset;
    } else {
      middleY = middleY - offset;
    }
  }
  const lines = splitLines(label);
  const startY = middleY - Math.floor((lines.length - 1) / 2);
  for (let i = 0; i < lines.length; i++) {
    const lineText2 = lines[i];
    const startX = middleX - Math.floor(lineText2.length / 2);
    drawText(canvas, { x: startX, y: startY + i }, lineText2.replaceAll(" ", LABEL_SPACE));
  }
}
var LABEL_SPACE = "\xA0";
function getNodeAttachmentPoint(graph, node, dir) {
  const gc = node.gridCoord;
  let w = 0;
  for (let i = 0; i < 2; i++) {
    w += graph.columnWidth.get(gc.x + i) ?? 0;
  }
  let h = 0;
  for (let i = 0; i < 2; i++) {
    h += graph.rowHeight.get(gc.y + i) ?? 0;
  }
  const gridDimensions = {
    width: w + 1,
    height: h + 1,
    labelArea: { x: 0, y: 0, width: 0, height: 0 },
    gridColumns: [0, 0, 0],
    gridRows: [0, 0, 0]
  };
  const baseCoord = node.drawingCoord;
  return getShapeAttachmentPoint(node.shape, dir, gridDimensions, baseCoord);
}
function drawBundledEdgeSegment(graph, edge, bundle) {
  const empty = copyCanvas(graph.canvas);
  if (!edge.pathToJunction || edge.pathToJunction.length === 0) {
    return [empty, empty, empty, empty, empty, empty];
  }
  const pathCanvas = copyCanvas(graph.canvas);
  const useAscii = graph.config.useAscii;
  const drawingPath = edge.pathToJunction.map((gc, idx) => {
    if (bundle.type === "fan-in" && idx === 0) {
      return getNodeAttachmentPoint(graph, edge.from, edge.startDir);
    }
    if (bundle.type === "fan-out" && idx === edge.pathToJunction.length - 1) {
      return getNodeAttachmentPoint(graph, edge.to, edge.endDir);
    }
    return gridToDrawingCoord(graph, gc);
  });
  for (let i = 1; i < drawingPath.length; i++) {
    const from = drawingPath[i - 1];
    const to = drawingPath[i];
    if (!drawingCoordEquals(from, to)) {
      drawLine(pathCanvas, from, to, 1, -1, useAscii, edge.style);
    }
  }
  const cornersCanvas = copyCanvas(graph.canvas);
  for (let idx = 1; idx < edge.pathToJunction.length - 1; idx++) {
    const coord = edge.pathToJunction[idx];
    const dc = gridToDrawingCoord(graph, coord);
    const prevDir = determineDirection(edge.pathToJunction[idx - 1], coord);
    const nextDir = determineDirection(coord, edge.pathToJunction[idx + 1]);
    let corner;
    if (!useAscii) {
      if (dirEquals(prevDir, Right) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Left)) {
        corner = "\u2510";
      } else if (dirEquals(prevDir, Right) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Left)) {
        corner = "\u2518";
      } else if (dirEquals(prevDir, Left) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Right)) {
        corner = "\u250C";
      } else if (dirEquals(prevDir, Left) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Right)) {
        corner = "\u2514";
      } else {
        corner = "+";
      }
    } else {
      corner = "+";
    }
    cornersCanvas[dc.x][dc.y] = corner;
  }
  const boxStartCanvas = copyCanvas(graph.canvas);
  if (bundle.type === "fan-in" && edge.pathToJunction.length >= 2) {
    const firstPoint = drawingPath[0];
    const dir = determineDirection(edge.pathToJunction[0], edge.pathToJunction[1]);
    if (!useAscii) {
      if (dirEquals(dir, Up)) boxStartCanvas[firstPoint.x][firstPoint.y] = "\u2534";
      else if (dirEquals(dir, Down)) boxStartCanvas[firstPoint.x][firstPoint.y] = "\u252C";
      else if (dirEquals(dir, Left)) boxStartCanvas[firstPoint.x][firstPoint.y] = "\u2524";
      else if (dirEquals(dir, Right)) boxStartCanvas[firstPoint.x][firstPoint.y] = "\u251C";
    }
  }
  const labelCanvas = copyCanvas(graph.canvas);
  return [pathCanvas, boxStartCanvas, empty, empty, cornersCanvas, labelCanvas];
}
function drawBundleSharedPath(graph, bundle) {
  const pathCanvas = copyCanvas(graph.canvas);
  const cornersCanvas = copyCanvas(graph.canvas);
  if (bundle.sharedPath.length < 2) {
    return [pathCanvas, cornersCanvas];
  }
  const useAscii = graph.config.useAscii;
  const style = bundle.edges[0]?.style ?? "solid";
  const graphDir = graph.config.graphDirection;
  const drawingPath = bundle.sharedPath.map((gc, idx) => {
    if (bundle.type === "fan-in" && idx === bundle.sharedPath.length - 1) {
      const entryDir = graphDir === "TD" ? Up : Left;
      return getNodeAttachmentPoint(graph, bundle.sharedNode, entryDir);
    }
    if (bundle.type === "fan-out" && idx === 0) {
      const exitDir = graphDir === "TD" ? Down : Right;
      return getNodeAttachmentPoint(graph, bundle.sharedNode, exitDir);
    }
    return gridToDrawingCoord(graph, gc);
  });
  for (let i = 1; i < drawingPath.length; i++) {
    const from = drawingPath[i - 1];
    const to = drawingPath[i];
    if (!drawingCoordEquals(from, to)) {
      drawLine(pathCanvas, from, to, 1, -1, useAscii, style);
    }
  }
  for (let idx = 1; idx < bundle.sharedPath.length - 1; idx++) {
    const coord = bundle.sharedPath[idx];
    const dc = gridToDrawingCoord(graph, coord);
    const prevDir = determineDirection(bundle.sharedPath[idx - 1], coord);
    const nextDir = determineDirection(coord, bundle.sharedPath[idx + 1]);
    let corner;
    if (!useAscii) {
      if (dirEquals(prevDir, Right) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Left)) {
        corner = "\u2510";
      } else if (dirEquals(prevDir, Right) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Left)) {
        corner = "\u2518";
      } else if (dirEquals(prevDir, Left) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Right)) {
        corner = "\u250C";
      } else if (dirEquals(prevDir, Left) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Right)) {
        corner = "\u2514";
      } else {
        corner = "+";
      }
    } else {
      corner = "+";
    }
    cornersCanvas[dc.x][dc.y] = corner;
  }
  return [pathCanvas, cornersCanvas];
}
function drawBundleArrowhead(graph, bundle) {
  const canvas = copyCanvas(graph.canvas);
  if (bundle.sharedPath.length < 2) return canvas;
  const lastIdx = bundle.sharedPath.length - 1;
  const secondLast = bundle.sharedPath[lastIdx - 1];
  const last = bundle.sharedPath[lastIdx];
  const dir = determineDirection(secondLast, last);
  const graphDir = graph.config.graphDirection;
  const entryDir = graphDir === "TD" ? Up : Left;
  const dc = getNodeAttachmentPoint(graph, bundle.sharedNode, entryDir);
  if (graphDir === "TD") dc.y -= 1;
  else dc.x -= 1;
  let char;
  if (!graph.config.useAscii) {
    if (dirEquals(dir, Up)) char = "\u25B2";
    else if (dirEquals(dir, Down)) char = "\u25BC";
    else if (dirEquals(dir, Left)) char = "\u25C4";
    else if (dirEquals(dir, Right)) char = "\u25BA";
    else char = "\u25BC";
  } else {
    if (dirEquals(dir, Up)) char = "^";
    else if (dirEquals(dir, Down)) char = "v";
    else if (dirEquals(dir, Left)) char = "<";
    else if (dirEquals(dir, Right)) char = ">";
    else char = "v";
  }
  canvas[dc.x][dc.y] = endShapeChar(bundle.edges[0]?.endKind, graph.config.useAscii) ?? char;
  return canvas;
}
function drawBundledEdgeArrowhead(graph, edge) {
  const canvas = copyCanvas(graph.canvas);
  if (!edge.pathToJunction || edge.pathToJunction.length < 2) return canvas;
  const lastIdx = edge.pathToJunction.length - 1;
  const secondLast = edge.pathToJunction[lastIdx - 1];
  const last = edge.pathToJunction[lastIdx];
  const dir = determineDirection(secondLast, last);
  const graphDir = graph.config.graphDirection;
  const entryDir = graphDir === "TD" ? Up : Left;
  const dc = getNodeAttachmentPoint(graph, edge.to, entryDir);
  if (graphDir === "TD") dc.y -= 1;
  else dc.x -= 1;
  let char;
  if (!graph.config.useAscii) {
    if (dirEquals(dir, Up)) char = "\u25B2";
    else if (dirEquals(dir, Down)) char = "\u25BC";
    else if (dirEquals(dir, Left)) char = "\u25C4";
    else if (dirEquals(dir, Right)) char = "\u25BA";
    else char = "\u25BC";
  } else {
    if (dirEquals(dir, Up)) char = "^";
    else if (dirEquals(dir, Down)) char = "v";
    else if (dirEquals(dir, Left)) char = "<";
    else if (dirEquals(dir, Right)) char = ">";
    else char = "v";
  }
  canvas[dc.x][dc.y] = endShapeChar(edge.endKind, graph.config.useAscii) ?? char;
  return canvas;
}
function drawJunctionCharacter(graph, bundle) {
  const canvas = copyCanvas(graph.canvas);
  if (!bundle.junctionPoint) return canvas;
  const dc = gridToDrawingCoord(graph, bundle.junctionPoint);
  const useAscii = graph.config.useAscii;
  let hasUp = false;
  let hasDown = false;
  let hasLeft = false;
  let hasRight = false;
  if (bundle.sharedPath.length >= 2) {
    const junctionIdx = bundle.type === "fan-in" ? 0 : bundle.sharedPath.length - 1;
    const adjacentIdx = bundle.type === "fan-in" ? 1 : bundle.sharedPath.length - 2;
    const sharedDir = determineDirection(
      bundle.sharedPath[junctionIdx],
      bundle.sharedPath[adjacentIdx]
    );
    if (dirEquals(sharedDir, Down)) hasDown = true;
    else if (dirEquals(sharedDir, Up)) hasUp = true;
    else if (dirEquals(sharedDir, Right)) hasRight = true;
    else if (dirEquals(sharedDir, Left)) hasLeft = true;
  }
  for (const edge of bundle.edges) {
    if (edge.pathToJunction && edge.pathToJunction.length >= 2) {
      const junctionIdx = bundle.type === "fan-in" ? edge.pathToJunction.length - 1 : 0;
      const adjacentIdx = bundle.type === "fan-in" ? edge.pathToJunction.length - 2 : 1;
      const arrivalDir = determineDirection(
        edge.pathToJunction[adjacentIdx],
        edge.pathToJunction[junctionIdx]
      );
      if (dirEquals(arrivalDir, Down)) hasUp = true;
      else if (dirEquals(arrivalDir, Up)) hasDown = true;
      else if (dirEquals(arrivalDir, Right)) hasLeft = true;
      else if (dirEquals(arrivalDir, Left)) hasRight = true;
    }
  }
  let char;
  if (!useAscii) {
    if (hasUp && hasDown && hasLeft && hasRight) {
      char = "\u253C";
    } else if (hasDown && hasLeft && hasRight && !hasUp) {
      char = "\u252C";
    } else if (hasUp && hasLeft && hasRight && !hasDown) {
      char = "\u2534";
    } else if (hasUp && hasDown && hasRight && !hasLeft) {
      char = "\u251C";
    } else if (hasUp && hasDown && hasLeft && !hasRight) {
      char = "\u2524";
    } else if (hasLeft && hasRight) {
      char = "\u2500";
    } else if (hasUp && hasDown) {
      char = "\u2502";
    } else if (hasDown && hasRight) {
      char = "\u250C";
    } else if (hasDown && hasLeft) {
      char = "\u2510";
    } else if (hasUp && hasRight) {
      char = "\u2514";
    } else if (hasUp && hasLeft) {
      char = "\u2518";
    } else {
      char = "\u253C";
    }
  } else {
    char = "+";
  }
  canvas[dc.x][dc.y] = char;
  return canvas;
}
function drawSubgraphBox(sg, graph) {
  const width = sg.maxX - sg.minX;
  const height = sg.maxY - sg.minY;
  if (width <= 0 || height <= 0) return mkCanvas(0, 0);
  const from = { x: 0, y: 0 };
  const to = { x: width, y: height };
  const canvas = mkCanvas(width, height);
  if (!graph.config.useAscii) {
    for (let x = from.x + 1; x < to.x; x++) canvas[x][from.y] = "\u2500";
    for (let x = from.x + 1; x < to.x; x++) canvas[x][to.y] = "\u2500";
    for (let y = from.y + 1; y < to.y; y++) canvas[from.x][y] = "\u2502";
    for (let y = from.y + 1; y < to.y; y++) canvas[to.x][y] = "\u2502";
    canvas[from.x][from.y] = "\u250C";
    canvas[to.x][from.y] = "\u2510";
    canvas[from.x][to.y] = "\u2514";
    canvas[to.x][to.y] = "\u2518";
  } else {
    for (let x = from.x + 1; x < to.x; x++) canvas[x][from.y] = "-";
    for (let x = from.x + 1; x < to.x; x++) canvas[x][to.y] = "-";
    for (let y = from.y + 1; y < to.y; y++) canvas[from.x][y] = "|";
    for (let y = from.y + 1; y < to.y; y++) canvas[to.x][y] = "|";
    canvas[from.x][from.y] = "+";
    canvas[to.x][from.y] = "+";
    canvas[from.x][to.y] = "+";
    canvas[to.x][to.y] = "+";
  }
  return canvas;
}
function drawSubgraphLabel(sg, graph) {
  const width = sg.maxX - sg.minX;
  const height = sg.maxY - sg.minY;
  if (width <= 0 || height <= 0) return [mkCanvas(0, 0), { x: 0, y: 0 }];
  const canvas = mkCanvas(width, height);
  const lines = splitLines(sg.name);
  for (let i = 0; i < lines.length; i++) {
    const line2 = lines[i];
    const labelY = 1 + i;
    let labelX = Math.floor(width / 2) - Math.floor(line2.length / 2);
    if (labelX < 1) labelX = 1;
    for (let j = 0; j < line2.length; j++) {
      if (labelX + j < width && labelY < height) {
        canvas[labelX + j][labelY] = line2[j];
      }
    }
  }
  return [canvas, { x: sg.minX, y: sg.minY }];
}
function sortSubgraphsByDepth(subgraphs) {
  function getDepth(sg) {
    return sg.parent === null ? 0 : 1 + getDepth(sg.parent);
  }
  const sorted = [...subgraphs];
  sorted.sort((a, b) => getDepth(a) - getDepth(b));
  return sorted;
}
function fillRolesFromCanvas(roleCanvas, canvas, offset, role) {
  for (let x = 0; x < canvas.length; x++) {
    for (let y = 0; y < (canvas[0]?.length ?? 0); y++) {
      const char = canvas[x]?.[y];
      if (char && char !== " ") {
        const rx = x + offset.x;
        const ry = y + offset.y;
        if (rx >= 0 && ry >= 0) {
          setRole(roleCanvas, rx, ry, role);
        }
      }
    }
  }
}
function fillRolesFromCanvases(roleCanvas, canvases, offset, role) {
  for (const canvas of canvases) {
    fillRolesFromCanvas(roleCanvas, canvas, offset, role);
  }
}
function fillRolesForNodeBox(roleCanvas, canvas, offset) {
  const isBorderChar = (c) => /^[┌┐└┘├┤┬┴┼│─╭╮╰╯+\-|.':]$/.test(c);
  for (let x = 0; x < canvas.length; x++) {
    for (let y = 0; y < (canvas[0]?.length ?? 0); y++) {
      const char = canvas[x]?.[y];
      if (char && char !== " ") {
        const rx = x + offset.x;
        const ry = y + offset.y;
        if (rx >= 0 && ry >= 0) {
          setRole(roleCanvas, rx, ry, isBorderChar(char) ? "border" : "text");
        }
      }
    }
  }
}
function pseudoStateMark(shape, useAscii) {
  if (shape === "state-start") return useAscii ? "*" : "\u25CF";
  return useAscii ? "@" : "\u25CE";
}
function pseudoStateBounds(node, graph) {
  const gc = node.gridCoord;
  const dc = node.drawingCoord;
  const w = (graph.columnWidth.get(gc.x) ?? 0) + (graph.columnWidth.get(gc.x + 1) ?? 0);
  const h = (graph.rowHeight.get(gc.y) ?? 0) + (graph.rowHeight.get(gc.y + 1) ?? 0);
  const centre = gridToDrawingCoord(graph, { x: gc.x + 1, y: gc.y + 1 });
  return { left: dc.x, top: dc.y, right: dc.x + w, bottom: dc.y + h, cx: centre.x, cy: centre.y };
}
function extendPseudoStateEdges(graph) {
  const useAscii = graph.config.useAscii;
  const canvas = graph.canvas;
  const at = (x, y) => canvas[x]?.[y] ?? " ";
  const put = (x, y, ch, role) => {
    if (canvas[x] === void 0 || y < 0 || y >= canvas[x].length) return;
    canvas[x][y] = ch;
    setRole(graph.roleCanvas, x, y, role);
  };
  const V = useAscii ? "|" : "\u2502";
  const H = useAscii ? "-" : "\u2500";
  for (const node of graph.nodes) {
    if (node.shape !== "state-start" && node.shape !== "state-end") continue;
    if (!node.gridCoord || !node.drawingCoord) continue;
    const b = pseudoStateBounds(node, graph);
    const sides = [
      { x: b.cx, y: b.top - 1, dx: 0, dy: 1, line: V, connects: VERTICAL_LINE_CHARS, head: useAscii ? "v" : "\u25BC" },
      { x: b.cx, y: b.bottom + 1, dx: 0, dy: -1, line: V, connects: VERTICAL_LINE_CHARS, head: useAscii ? "^" : "\u25B2" },
      { x: b.left - 1, y: b.cy, dx: 1, dy: 0, line: H, connects: HORIZONTAL_LINE_CHARS, head: useAscii ? ">" : "\u25BA" },
      { x: b.right + 1, y: b.cy, dx: -1, dy: 0, line: H, connects: HORIZONTAL_LINE_CHARS, head: useAscii ? "<" : "\u25C4" }
    ];
    for (const side of sides) {
      const outside = at(side.x, side.y);
      const arrives = outside === side.head;
      if (!arrives && !side.connects.has(outside)) continue;
      let x = side.x + side.dx;
      let y = side.y + side.dy;
      while (x !== b.cx || y !== b.cy) {
        put(x, y, side.line, "line");
        x += side.dx;
        y += side.dy;
      }
      if (arrives) {
        put(side.x, side.y, side.line, "line");
        put(b.cx - side.dx, b.cy - side.dy, side.head, "arrow");
      }
    }
  }
}
var VERTICAL_LINE_CHARS = /* @__PURE__ */ new Set(["\u2502", "|", "\u2503", "\u254E", "\u2506", ":", "\u252C", "\u2534", "\u253C", "\u251C", "\u2524", "+"]);
var HORIZONTAL_LINE_CHARS = /* @__PURE__ */ new Set(["\u2500", "-", "\u2501", "\u254C", "\u2504", ".", "\u252C", "\u2534", "\u253C", "\u251C", "\u2524", "+"]);
function drawGraph(graph) {
  const useAscii = graph.config.useAscii;
  const zero = { x: 0, y: 0 };
  const sortedSgs = sortSubgraphsByDepth(graph.subgraphs);
  for (const sg of sortedSgs) {
    const sgCanvas = drawSubgraphBox(sg, graph);
    const offset = { x: sg.minX, y: sg.minY };
    graph.canvas = mergeCanvases(graph.canvas, offset, useAscii, sgCanvas);
    fillRolesFromCanvas(graph.roleCanvas, sgCanvas, offset, "border");
  }
  for (const node of graph.nodes) {
    if (!node.drawn && node.drawingCoord && node.drawing) {
      graph.canvas = mergeCanvases(graph.canvas, node.drawingCoord, useAscii, node.drawing);
      fillRolesForNodeBox(graph.roleCanvas, node.drawing, node.drawingCoord);
      node.drawn = true;
    }
  }
  const lineCanvases = [];
  const cornerCanvases = [];
  const arrowHeadEndCanvases = [];
  const arrowHeadStartCanvases = [];
  const boxStartCanvases = [];
  const labelCanvases = [];
  const junctionCanvases = [];
  const processedBundles = /* @__PURE__ */ new Set();
  for (const edge of graph.edges) {
    if (edge.bundle && edge.pathToJunction) {
      const bundle = edge.bundle;
      const [pathC, boxStartC, , , cornersC, labelC] = drawBundledEdgeSegment(graph, edge, bundle);
      lineCanvases.push(pathC);
      cornerCanvases.push(cornersC);
      boxStartCanvases.push(boxStartC);
      labelCanvases.push(labelC);
      if (!processedBundles.has(bundle)) {
        processedBundles.add(bundle);
        const [sharedPathC, sharedCornersC] = drawBundleSharedPath(graph, bundle);
        lineCanvases.push(sharedPathC);
        cornerCanvases.push(sharedCornersC);
        if (bundle.type === "fan-in" && bundle.edges[0]?.hasArrowEnd) {
          const arrowHeadC = drawBundleArrowhead(graph, bundle);
          arrowHeadEndCanvases.push(arrowHeadC);
        }
        const junctionC = drawJunctionCharacter(graph, bundle);
        junctionCanvases.push(junctionC);
      }
      if (bundle.type === "fan-out" && edge.hasArrowEnd) {
        const arrowHeadC = drawBundledEdgeArrowhead(graph, edge);
        arrowHeadEndCanvases.push(arrowHeadC);
      }
    } else {
      const [pathC, boxStartC, arrowHeadEndC, arrowHeadStartC, cornersC, labelC] = drawArrow(graph, edge);
      lineCanvases.push(pathC);
      cornerCanvases.push(cornersC);
      arrowHeadEndCanvases.push(arrowHeadEndC);
      arrowHeadStartCanvases.push(arrowHeadStartC);
      boxStartCanvases.push(boxStartC);
      labelCanvases.push(labelC);
    }
  }
  graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...lineCanvases);
  fillRolesFromCanvases(graph.roleCanvas, lineCanvases, zero, "line");
  graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...cornerCanvases);
  fillRolesFromCanvases(graph.roleCanvas, cornerCanvases, zero, "corner");
  graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...junctionCanvases);
  fillRolesFromCanvases(graph.roleCanvas, junctionCanvases, zero, "junction");
  graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...arrowHeadEndCanvases);
  fillRolesFromCanvases(graph.roleCanvas, arrowHeadEndCanvases, zero, "arrow");
  graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...boxStartCanvases);
  fillRolesFromCanvases(graph.roleCanvas, boxStartCanvases, zero, "junction");
  graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...arrowHeadStartCanvases);
  fillRolesFromCanvases(graph.roleCanvas, arrowHeadStartCanvases, zero, "arrow");
  graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...labelCanvases);
  fillRolesFromCanvases(graph.roleCanvas, labelCanvases, zero, "text");
  for (const column of graph.canvas) {
    for (let y = 0; y < column.length; y++) if (column[y] === LABEL_SPACE) column[y] = " ";
  }
  extendPseudoStateEdges(graph);
  for (const sg of graph.subgraphs) {
    if (sg.nodes.length === 0) continue;
    const [labelCanvas, offset] = drawSubgraphLabel(sg, graph);
    graph.canvas = mergeCanvases(graph.canvas, offset, useAscii, labelCanvas);
    fillRolesFromCanvas(graph.roleCanvas, labelCanvas, offset, "text");
  }
  if (graph.nodes.some((n) => n.shape === "state-start" || n.shape === "state-end")) trimBlankMargins(graph);
  return graph.canvas;
}
function trimBlankMargins(graph) {
  const canvas = graph.canvas;
  const height = canvas[0]?.length ?? 0;
  const blankColumn = (x) => canvas[x].every((ch) => ch === " ");
  const blankRow = (y) => canvas.every((column) => (column[y] ?? " ") === " ");
  let left = 0;
  while (left < canvas.length - 1 && blankColumn(left)) left++;
  let right = canvas.length - 1;
  while (right > left && blankColumn(right)) right--;
  let top = 0;
  while (top < height - 1 && blankRow(top)) top++;
  let bottom = height - 1;
  while (bottom > top && blankRow(bottom)) bottom--;
  const cut = (columns) => columns.slice(left, right + 1).map((column) => column.slice(top, bottom + 1));
  graph.canvas = cut(canvas);
  graph.roleCanvas = cut(graph.roleCanvas);
}

// src/ascii/grid.ts
function gridToDrawingCoord(graph, c, dir) {
  const target = dir ? { x: c.x + dir.x, y: c.y + dir.y } : c;
  let x = 0;
  for (let col = 0; col < target.x; col++) {
    x += graph.columnWidth.get(col) ?? 0;
  }
  let y = 0;
  for (let row = 0; row < target.y; row++) {
    y += graph.rowHeight.get(row) ?? 0;
  }
  const colW = graph.columnWidth.get(target.x) ?? 0;
  const rowH = graph.rowHeight.get(target.y) ?? 0;
  return {
    x: x + Math.floor(colW / 2) + graph.offsetX,
    y: y + Math.floor(rowH / 2) + graph.offsetY
  };
}
function lineToDrawing(graph, line2) {
  return line2.map((c) => gridToDrawingCoord(graph, c));
}
function reserveSpotInGrid(graph, node, requested, effectiveDir) {
  const dir = effectiveDir ?? getEffectiveDirection2(graph, node);
  if (graph.grid.has(gridKey(requested))) {
    if (dir === "LR") {
      return reserveSpotInGrid(graph, node, { x: requested.x, y: requested.y + 4 }, dir);
    } else {
      return reserveSpotInGrid(graph, node, { x: requested.x + 4, y: requested.y }, dir);
    }
  }
  for (let dx = 0; dx < 3; dx++) {
    for (let dy = 0; dy < 3; dy++) {
      const reserved = { x: requested.x + dx, y: requested.y + dy };
      graph.grid.set(gridKey(reserved), node);
    }
  }
  node.gridCoord = requested;
  return requested;
}
function setColumnWidth(graph, node) {
  const gc = node.gridCoord;
  const padding = graph.config.boxBorderPadding;
  const shapeDims = getShapeDimensions(node.shape, node.displayLabel, {
    useAscii: graph.config.useAscii,
    padding,
    direction: graph.config.graphDirection
  });
  const colWidths = shapeDims.gridColumns;
  const rowHeights = shapeDims.gridRows;
  for (let idx = 0; idx < colWidths.length; idx++) {
    const xCoord = gc.x + idx;
    const current = graph.columnWidth.get(xCoord) ?? 0;
    graph.columnWidth.set(xCoord, Math.max(current, colWidths[idx]));
  }
  for (let idx = 0; idx < rowHeights.length; idx++) {
    const yCoord = gc.y + idx;
    const current = graph.rowHeight.get(yCoord) ?? 0;
    graph.rowHeight.set(yCoord, Math.max(current, rowHeights[idx]));
  }
  if (gc.x > 0) {
    const current = graph.columnWidth.get(gc.x - 1) ?? 0;
    graph.columnWidth.set(gc.x - 1, Math.max(current, graph.config.paddingX));
  }
  if (gc.y > 0) {
    let basePadding = graph.config.paddingY;
    if (hasIncomingEdgeFromOutsideSubgraph(graph, node)) {
      const subgraphOverhead = 4;
      basePadding += subgraphOverhead;
    }
    const current = graph.rowHeight.get(gc.y - 1) ?? 0;
    graph.rowHeight.set(gc.y - 1, Math.max(current, basePadding));
  }
}
function increaseGridSizeForPath(graph, path) {
  for (const c of path) {
    if (!graph.columnWidth.has(c.x)) {
      graph.columnWidth.set(c.x, Math.floor(graph.config.paddingX / 2));
    }
    if (!graph.rowHeight.has(c.y)) {
      graph.rowHeight.set(c.y, Math.floor(graph.config.paddingY / 2));
    }
  }
}
function isNodeInAnySubgraph(graph, node) {
  return graph.subgraphs.some((sg) => sg.nodes.includes(node));
}
function getNodeSubgraph(graph, node) {
  let innermost = null;
  for (const sg of graph.subgraphs) {
    if (sg.nodes.includes(node)) {
      if (!innermost || isAncestorOrSelf2(innermost, sg)) {
        innermost = sg;
      }
    }
  }
  return innermost;
}
function isAncestorOrSelf2(candidate, target) {
  let current = target;
  while (current !== null) {
    if (current === candidate) return true;
    current = current.parent;
  }
  return false;
}
function getEffectiveDirection2(graph, node) {
  const sg = getNodeSubgraph(graph, node);
  if (sg?.direction) {
    return sg.direction;
  }
  return graph.config.graphDirection;
}
function hasIncomingEdgeFromOutsideSubgraph(graph, node) {
  const nodeSg = getNodeSubgraph(graph, node);
  if (!nodeSg) return false;
  let hasExternalEdge = false;
  for (const edge of graph.edges) {
    if (edge.to === node) {
      const sourceSg = getNodeSubgraph(graph, edge.from);
      if (sourceSg !== nodeSg) {
        hasExternalEdge = true;
        break;
      }
    }
  }
  if (!hasExternalEdge) return false;
  for (const otherNode of nodeSg.nodes) {
    if (otherNode === node || !otherNode.gridCoord) continue;
    let otherHasExternal = false;
    for (const edge of graph.edges) {
      if (edge.to === otherNode) {
        const sourceSg = getNodeSubgraph(graph, edge.from);
        if (sourceSg !== nodeSg) {
          otherHasExternal = true;
          break;
        }
      }
    }
    if (otherHasExternal && otherNode.gridCoord.y < node.gridCoord.y) {
      return false;
    }
  }
  return true;
}
function calculateSubgraphBoundingBox(graph, sg) {
  if (sg.nodes.length === 0) return;
  let minX = 1e6;
  let minY2 = 1e6;
  let maxX2 = -1e6;
  let maxY2 = -1e6;
  for (const child of sg.children) {
    calculateSubgraphBoundingBox(graph, child);
    if (child.nodes.length > 0) {
      minX = Math.min(minX, child.minX);
      minY2 = Math.min(minY2, child.minY);
      maxX2 = Math.max(maxX2, child.maxX);
      maxY2 = Math.max(maxY2, child.maxY);
    }
  }
  for (const node of sg.nodes) {
    if (!node.drawingCoord || !node.drawing) continue;
    const nodeMinX = node.drawingCoord.x;
    const nodeMinY = node.drawingCoord.y;
    const nodeMaxX = nodeMinX + node.drawing.length - 1;
    const nodeMaxY = nodeMinY + node.drawing[0].length - 1;
    minX = Math.min(minX, nodeMinX);
    minY2 = Math.min(minY2, nodeMinY);
    maxX2 = Math.max(maxX2, nodeMaxX);
    maxY2 = Math.max(maxY2, nodeMaxY);
  }
  const subgraphPadding = 2;
  const subgraphLabelSpace = 2;
  sg.minX = minX - subgraphPadding;
  sg.minY = minY2 - subgraphPadding - subgraphLabelSpace;
  sg.maxX = maxX2 + subgraphPadding;
  sg.maxY = maxY2 + subgraphPadding;
}
function ensureSubgraphSpacing(graph) {
  const minSpacing = 1;
  const rootSubgraphs = graph.subgraphs.filter((sg) => sg.parent === null && sg.nodes.length > 0);
  for (let i = 0; i < rootSubgraphs.length; i++) {
    for (let j = i + 1; j < rootSubgraphs.length; j++) {
      const sg1 = rootSubgraphs[i];
      const sg2 = rootSubgraphs[j];
      if (sg1.minX < sg2.maxX && sg1.maxX > sg2.minX) {
        if (sg1.maxY >= sg2.minY - minSpacing && sg1.minY < sg2.minY) {
          sg2.minY = sg1.maxY + minSpacing + 1;
        } else if (sg2.maxY >= sg1.minY - minSpacing && sg2.minY < sg1.minY) {
          sg1.minY = sg2.maxY + minSpacing + 1;
        }
      }
      if (sg1.minY < sg2.maxY && sg1.maxY > sg2.minY) {
        if (sg1.maxX >= sg2.minX - minSpacing && sg1.minX < sg2.minX) {
          sg2.minX = sg1.maxX + minSpacing + 1;
        } else if (sg2.maxX >= sg1.minX - minSpacing && sg2.minX < sg1.minX) {
          sg1.minX = sg2.maxX + minSpacing + 1;
        }
      }
    }
  }
}
function calculateSubgraphBoundingBoxes(graph) {
  for (const sg of graph.subgraphs) {
    calculateSubgraphBoundingBox(graph, sg);
  }
  ensureSubgraphSpacing(graph);
}
function offsetDrawingForSubgraphs(graph) {
  if (graph.subgraphs.length === 0) return;
  let minX = 0;
  let minY2 = 0;
  for (const sg of graph.subgraphs) {
    minX = Math.min(minX, sg.minX);
    minY2 = Math.min(minY2, sg.minY);
  }
  const offsetX = -minX;
  const offsetY = -minY2;
  if (offsetX === 0 && offsetY === 0) return;
  graph.offsetX = offsetX;
  graph.offsetY = offsetY;
  for (const sg of graph.subgraphs) {
    sg.minX += offsetX;
    sg.minY += offsetY;
    sg.maxX += offsetX;
    sg.maxY += offsetY;
  }
  for (const node of graph.nodes) {
    if (node.drawingCoord) {
      node.drawingCoord.x += offsetX;
      node.drawingCoord.y += offsetY;
    }
  }
}
function createMapping(graph) {
  const dir = graph.config.graphDirection;
  const highestPositionPerLevel = new Array(100).fill(0);
  const nodesFound = /* @__PURE__ */ new Set();
  const initialRoots = [];
  for (const node of graph.nodes) {
    if (node.shape === "note") continue;
    if (!nodesFound.has(node.name)) {
      initialRoots.push(node);
    }
    nodesFound.add(node.name);
    for (const child of getChildren(graph, node)) {
      nodesFound.add(child.name);
    }
  }
  const rootNodes = initialRoots.filter((node) => {
    const nodeSg = getNodeSubgraph(graph, node);
    if (!nodeSg) return true;
    for (const edge of graph.edges) {
      if (edge.to === node) {
        const sourceSg = getNodeSubgraph(graph, edge.from);
        if (sourceSg !== nodeSg) {
          return false;
        }
      }
    }
    return true;
  });
  let hasExternalRoots = false;
  let hasSubgraphRootsWithEdges = false;
  for (const node of rootNodes) {
    if (isNodeInAnySubgraph(graph, node)) {
      if (getChildren(graph, node).length > 0) hasSubgraphRootsWithEdges = true;
    } else {
      hasExternalRoots = true;
    }
  }
  const shouldSeparate = dir === "LR" && hasExternalRoots && hasSubgraphRootsWithEdges;
  let externalRootNodes;
  let subgraphRootNodes = [];
  if (shouldSeparate) {
    externalRootNodes = rootNodes.filter((n) => !isNodeInAnySubgraph(graph, n));
    subgraphRootNodes = rootNodes.filter((n) => isNodeInAnySubgraph(graph, n));
  } else {
    externalRootNodes = rootNodes;
  }
  for (const node of externalRootNodes) {
    const requested = dir === "LR" ? { x: 0, y: highestPositionPerLevel[0] } : { x: highestPositionPerLevel[0], y: 0 };
    reserveSpotInGrid(graph, graph.nodes[node.index], requested);
    highestPositionPerLevel[0] = highestPositionPerLevel[0] + 4;
  }
  if (shouldSeparate && subgraphRootNodes.length > 0) {
    const subgraphLevel = 4;
    for (const node of subgraphRootNodes) {
      const requested = dir === "LR" ? { x: subgraphLevel, y: highestPositionPerLevel[subgraphLevel] } : { x: highestPositionPerLevel[subgraphLevel], y: subgraphLevel };
      reserveSpotInGrid(graph, graph.nodes[node.index], requested);
      highestPositionPerLevel[subgraphLevel] = highestPositionPerLevel[subgraphLevel] + 4;
    }
  }
  let placedCount = externalRootNodes.length + subgraphRootNodes.length;
  const noteCount = graph.nodes.filter((n) => n.shape === "note").length;
  while (placedCount < graph.nodes.length - noteCount) {
    const prevCount = placedCount;
    for (const node of graph.nodes) {
      if (node.gridCoord === null) continue;
      const gc = node.gridCoord;
      for (const child of getChildren(graph, node)) {
        if (child.gridCoord !== null) continue;
        const parentSg = getNodeSubgraph(graph, node);
        const childSg = getNodeSubgraph(graph, child);
        const edgeDir = parentSg && parentSg === childSg && parentSg.direction ? parentSg.direction : graph.config.graphDirection;
        const childLevel = edgeDir === "LR" ? gc.x + 4 : gc.y + 4;
        let highestPosition;
        if (edgeDir !== graph.config.graphDirection) {
          highestPosition = edgeDir === "LR" ? gc.y : gc.x;
        } else {
          highestPosition = highestPositionPerLevel[childLevel];
        }
        const requested = edgeDir === "LR" ? { x: childLevel, y: highestPosition } : { x: highestPosition, y: childLevel };
        reserveSpotInGrid(graph, graph.nodes[child.index], requested, edgeDir);
        if (edgeDir === graph.config.graphDirection) {
          highestPositionPerLevel[childLevel] = highestPosition + 4;
        }
        placedCount++;
      }
    }
    if (placedCount === prevCount) break;
  }
  placeNotes(graph);
  for (const node of graph.nodes) {
    setColumnWidth(graph, node);
  }
  graph.bundles = analyzeEdgeBundles(graph);
  processBundles(graph);
  for (const edge of graph.edges) {
    if (edge.bundle) registerEdgeEnds(graph, edge);
  }
  for (const edge of graph.edges) {
    if (edge.bundle && edge.path.length > 0) {
      increaseGridSizeForPath(graph, edge.path);
      determineLabelLine(graph, edge);
      continue;
    }
    determinePath(graph, edge);
    increaseGridSizeForPath(graph, edge.path);
    determineLabelLine(graph, edge);
  }
  for (const node of graph.nodes) {
    node.drawingCoord = gridToDrawingCoord(graph, node.gridCoord);
    node.drawing = drawBox(node, graph);
  }
  setCanvasSizeToGrid(graph.canvas, graph.columnWidth, graph.rowHeight);
  setRoleCanvasSizeToGrid(graph.roleCanvas, graph.columnWidth, graph.rowHeight);
  calculateSubgraphBoundingBoxes(graph);
  offsetDrawingForSubgraphs(graph);
}
function getEdgesFromNode(graph, node) {
  return graph.edges.filter((e) => e.from.name === node.name);
}
function getChildren(graph, node) {
  return getEdgesFromNode(graph, node).map((e) => e.to).filter((child) => child.shape !== "note");
}
function placeNotes(graph) {
  const axis = graph.config.graphDirection === "LR" ? "y" : "x";
  for (const note of graph.nodes) {
    if (note.shape !== "note") continue;
    const edge = graph.edges.find((e) => e.from === note || e.to === note);
    const state = edge === void 0 ? void 0 : edge.from === note ? edge.to : edge.from;
    const before = edge?.from === note;
    const stateCoord = state?.gridCoord ?? { x: 0, y: 0 };
    const spot = { ...stateCoord, [axis]: stateCoord[axis] + (before ? -4 : 4) };
    if (spot[axis] < 0 || graph.grid.has(gridKey(spot))) {
      openLine(graph, axis, before ? stateCoord[axis] : spot[axis]);
      if (before) spot[axis] = (state?.gridCoord ?? stateCoord)[axis] - 4;
    }
    reserveSpotInGrid(graph, graph.nodes[note.index], spot, axis === "x" ? "TD" : "LR");
  }
}
function openLine(graph, axis, from) {
  const placed = graph.nodes.filter((n) => n.gridCoord !== null);
  graph.grid.clear();
  for (const node of placed) {
    const gc = node.gridCoord;
    node.gridCoord = gc[axis] >= from ? { ...gc, [axis]: gc[axis] + 4 } : gc;
    for (let dx = 0; dx < 3; dx++) {
      for (let dy = 0; dy < 3; dy++) {
        graph.grid.set(gridKey({ x: node.gridCoord.x + dx, y: node.gridCoord.y + dy }), node);
      }
    }
  }
}

// src/sequence/parser.ts
function parseSequenceDiagram(lines) {
  const diagram = {
    actors: [],
    messages: [],
    blocks: [],
    notes: []
  };
  const actorIds = /* @__PURE__ */ new Set();
  const blockStack = [];
  const numbering = { on: false, next: 1, step: 1 };
  let openBox;
  let pendingCreate;
  let pendingDestroy;
  for (let i = 1; i < lines.length; i++) {
    const line2 = lines[i];
    const boxMatch = line2.match(/^box\b\s*(.*)$/i);
    if (boxMatch) {
      if (openBox) throw new Error('"box" inside a box');
      openBox = { label: normalizeBrTags(boxLabel(boxMatch[1].trim())), actorIds: [] };
      continue;
    }
    if (openBox && /^end$/i.test(line2)) {
      diagram.boxes ??= [];
      diagram.boxes.push(openBox);
      openBox = void 0;
      continue;
    }
    const actorMatch = line2.match(/^(create\s+)?(participant|actor)\s+(\S+?)(?:\s+as\s+(.+))?$/);
    if (actorMatch) {
      const type = actorMatch[2];
      const id = actorMatch[3];
      const rawLabel = actorMatch[4]?.trim() ?? id;
      const label = normalizeBrTags(rawLabel);
      if (actorMatch[1] !== void 0) {
        if (actorIds.has(id)) throw new Error(`"create" of "${id}", which already exists`);
        pendingCreate = id;
      }
      if (!actorIds.has(id)) {
        actorIds.add(id);
        diagram.actors.push({ id, label, type });
      }
      if (openBox && !diagram.boxes?.some((b) => b.actorIds.includes(id))) openBox.actorIds.push(id);
      continue;
    }
    const destroyMatch = line2.match(/^destroy\s+(\S+)$/);
    if (destroyMatch) {
      pendingDestroy = destroyMatch[1];
      continue;
    }
    const noteMatch = line2.match(/^Note\s+(left of|right of|over)\s+([^:]+):\s*(.+)$/i);
    if (noteMatch) {
      const posStr = noteMatch[1].toLowerCase();
      const actorsStr = noteMatch[2].trim();
      const text7 = normalizeBrTags(noteMatch[3].trim());
      const noteActorIds = actorsStr.split(",").map((s) => s.trim());
      for (const aid of noteActorIds) {
        ensureActor(diagram, actorIds, aid);
      }
      let position = "over";
      if (posStr === "left of") position = "left";
      else if (posStr === "right of") position = "right";
      diagram.notes.push({
        actorIds: noteActorIds,
        text: text7,
        position,
        afterIndex: diagram.messages.length - 1
      });
      continue;
    }
    const blockMatch = line2.match(/^(loop|alt|opt|par_over|par|critical|break|rect)\b\s*(.*)$/i);
    if (blockMatch) {
      const keyword = blockMatch[1].toLowerCase();
      const blockType = keyword === "par_over" ? "par" : keyword;
      const rawBlockLabel = blockMatch[2]?.trim() ?? "";
      const label = normalizeBrTags(rawBlockLabel);
      blockStack.push({
        type: blockType,
        label,
        startIndex: diagram.messages.length,
        dividers: []
      });
      continue;
    }
    const dividerMatch = line2.match(/^(else|and|option)\b\s*(.*)$/i);
    if (dividerMatch) {
      const keyword = dividerMatch[1].toLowerCase();
      const open = blockStack[blockStack.length - 1];
      if (open === void 0 || open.type !== DIVIDER_BLOCK[keyword]) {
        throw new Error(`"${keyword}" outside a ${DIVIDER_BLOCK[keyword]} block`);
      }
      const rawDividerLabel = dividerMatch[2]?.trim() ?? "";
      const label = normalizeBrTags(rawDividerLabel);
      open.dividers.push({
        index: diagram.messages.length,
        label
      });
      continue;
    }
    if (/^end$/i.test(line2)) {
      const completed = blockStack.pop();
      if (completed === void 0) throw new Error('"end" without an open block');
      diagram.blocks.push({
        type: completed.type,
        label: completed.label,
        startIndex: completed.startIndex,
        endIndex: Math.max(diagram.messages.length - 1, completed.startIndex),
        dividers: completed.dividers
      });
      continue;
    }
    const autoMatch = line2.match(/^autonumber(?:\s+(off|\d+)(?:\s+(\d+))?)?$/);
    if (autoMatch) {
      if (autoMatch[1] === "off") {
        numbering.on = false;
      } else {
        numbering.on = true;
        if (autoMatch[1] !== void 0) numbering.next = Number(autoMatch[1]);
        if (autoMatch[2] !== void 0) numbering.step = Number(autoMatch[2]);
      }
      continue;
    }
    const activationMatch = line2.match(/^(activate|deactivate)\s+(.+)$/);
    if (activationMatch) {
      const actorId = activationMatch[2].trim();
      ensureActor(diagram, actorIds, actorId);
      diagram.activationEvents ??= [];
      diagram.activationEvents.push({
        actorId,
        activate: activationMatch[1] === "activate",
        afterIndex: diagram.messages.length - 1
      });
      continue;
    }
    const msgMatch = line2.match(
      /^(.+?)\s*(<<-->>|<<->>|-->>|->>|--x|-x|--\)|-\)|-->|->)\s*([+-]?)\s*([^:]+?)\s*:\s*(.*)$/
    );
    if (msgMatch) {
      const from = msgMatch[1].trim();
      const arrow3 = msgMatch[2];
      const activationMark = msgMatch[3];
      const to = msgMatch[4];
      const label = normalizeBrTags(msgMatch[5].trim());
      ensureActor(diagram, actorIds, from);
      ensureActor(diagram, actorIds, to);
      const msg = {
        from,
        to,
        label,
        lineStyle: arrow3.includes("--") ? "dashed" : "solid",
        arrowHead: arrowHeadOf(arrow3)
      };
      if (arrow3.startsWith("<<")) msg.bidirectional = true;
      if (numbering.on) {
        msg.number = numbering.next;
        numbering.next += numbering.step;
      }
      if (activationMark === "+") msg.activate = true;
      if (activationMark === "-") msg.deactivate = true;
      if (pendingCreate !== void 0) {
        if (to !== pendingCreate) throw new Error(`"create" of "${pendingCreate}" without a message to it`);
        diagram.actors.find((a) => a.id === pendingCreate).createdAt = diagram.messages.length;
        pendingCreate = void 0;
      } else if (pendingDestroy !== void 0) {
        if (to !== pendingDestroy && from !== pendingDestroy) {
          throw new Error(`"destroy" of "${pendingDestroy}" without a message to or from it`);
        }
        diagram.actors.find((a) => a.id === pendingDestroy).destroyedAt = diagram.messages.length;
        pendingDestroy = void 0;
      }
      diagram.messages.push(msg);
      continue;
    }
  }
  const unclosed = blockStack[blockStack.length - 1];
  if (unclosed !== void 0) throw new Error(`"${unclosed.type}" block without "end"`);
  if (openBox) throw new Error('"box" without "end"');
  return diagram;
}
function boxLabel(text7) {
  const fn = text7.match(/^(?:rgba?|hsla?)\([^)]*\)\s*(.*)$/i);
  if (fn) return fn[1];
  const [first = "", ...rest] = text7.split(/\s+/);
  const isColour = /^#[0-9a-f]{3,8}$/i.test(first) || CSS_COLOUR_NAMES.has(first.toLowerCase());
  return isColour ? rest.join(" ") : text7;
}
var CSS_COLOUR_NAMES = new Set("transparent aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen".split(" "));
var DIVIDER_BLOCK = { else: "alt", and: "par", option: "critical" };
function arrowHeadOf(arrow3) {
  if (arrow3.endsWith(">>")) return "filled";
  if (arrow3.endsWith(")")) return "open";
  if (arrow3.endsWith("x")) return "cross";
  return "none";
}
function ensureActor(diagram, actorIds, id) {
  if (!actorIds.has(id)) {
    actorIds.add(id);
    diagram.actors.push({ id, label: id, type: "participant" });
  }
}

// src/ascii/sequence.ts
function renderSequenceAscii(text7, config, colorMode, theme) {
  const lines = text7.split("\n").map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%"));
  const diagram = parseSequenceDiagram(lines);
  if (diagram.actors.length === 0) return "";
  for (const msg of diagram.messages) {
    if (msg.number !== void 0) msg.label = `${msg.number}. ${msg.label}`;
  }
  const useAscii = config.useAscii;
  const H = useAscii ? "-" : "\u2500";
  const V = useAscii ? "|" : "\u2502";
  const TL = useAscii ? "+" : "\u250C";
  const TR = useAscii ? "+" : "\u2510";
  const BL = useAscii ? "+" : "\u2514";
  const BR = useAscii ? "+" : "\u2518";
  const JT = useAscii ? "+" : "\u252C";
  const JB = useAscii ? "+" : "\u2534";
  const JL = useAscii ? "+" : "\u251C";
  const JR = useAscii ? "+" : "\u2524";
  const actorIdx = /* @__PURE__ */ new Map();
  diagram.actors.forEach((a, i) => actorIdx.set(a.id, i));
  const boxPad = 1;
  const actorBoxWidths = diagram.actors.map((a) => maxLineWidth(a.label) + 2 * boxPad + 2);
  const halfBox = actorBoxWidths.map((w) => Math.ceil(w / 2));
  const actorBoxHeights = diagram.actors.map((a) => lineCount(a.label) + 2);
  const actorBoxH = Math.max(...actorBoxHeights, 3);
  const adjMaxWidth = new Array(Math.max(diagram.actors.length - 1, 0)).fill(0);
  for (let m = 0; m < diagram.messages.length; m++) {
    const msg = diagram.messages[m];
    const fi = actorIdx.get(msg.from);
    const ti = actorIdx.get(msg.to);
    if (fi === ti) continue;
    const lo = Math.min(fi, ti);
    const hi = Math.max(fi, ti);
    const needed = maxLineWidth(msg.label) + 4 + (diagram.actors[ti].createdAt === m ? halfBox[ti] : 0);
    const numGaps = hi - lo;
    const perGap = Math.ceil(needed / numGaps);
    for (let g = lo; g < hi; g++) {
      adjMaxWidth[g] = Math.max(adjMaxWidth[g], perGap);
    }
  }
  const llX = [halfBox[0]];
  for (let i = 1; i < diagram.actors.length; i++) {
    const gap = Math.max(
      halfBox[i - 1] + halfBox[i] + 2,
      adjMaxWidth[i - 1] + 2,
      10
    );
    llX[i] = llX[i - 1] + gap;
  }
  const msgArrowY = [];
  const msgLabelY = [];
  const blockStartY = /* @__PURE__ */ new Map();
  const blockEndY = /* @__PURE__ */ new Map();
  const divYMap = /* @__PURE__ */ new Map();
  const notePositions = [];
  const createdBoxTop = /* @__PURE__ */ new Map();
  const destroyRow = /* @__PURE__ */ new Map();
  let curY = actorBoxH;
  for (let m = 0; m < diagram.messages.length; m++) {
    for (let b = 0; b < diagram.blocks.length; b++) {
      if (diagram.blocks[b].startIndex === m) {
        curY += 2;
        blockStartY.set(b, curY - 1);
      }
    }
    for (let b = 0; b < diagram.blocks.length; b++) {
      for (let d = 0; d < diagram.blocks[b].dividers.length; d++) {
        if (diagram.blocks[b].dividers[d].index === m) {
          curY += 1;
          divYMap.set(`${b}:${d}`, curY);
          curY += 1;
        }
      }
    }
    curY += 1;
    const msg = diagram.messages[m];
    const isSelf = msg.from === msg.to;
    const msgLineCount = lineCount(msg.label);
    if (isSelf) {
      msgLabelY[m] = curY + 1;
      msgArrowY[m] = curY;
      curY += 2 + msgLineCount;
    } else {
      msgLabelY[m] = curY;
      msgArrowY[m] = curY + msgLineCount;
      curY += msgLineCount + 1;
      const ti = actorIdx.get(msg.to);
      if (diagram.actors[ti].createdAt === m) {
        createdBoxTop.set(ti, msgArrowY[m] - 1);
        curY += Math.max(actorBoxHeights[ti] - 3, 0);
      }
    }
    for (const id of [msg.to, msg.from]) {
      const i = actorIdx.get(id);
      if (diagram.actors[i].destroyedAt === m && !destroyRow.has(i)) destroyRow.set(i, curY);
    }
    for (let n = 0; n < diagram.notes.length; n++) {
      if (diagram.notes[n].afterIndex === m) {
        curY += 1;
        const note = diagram.notes[n];
        const nLines = splitLines(note.text);
        const nWidth = Math.max(...nLines.map((l) => l.length)) + 4;
        const nHeight = nLines.length + 2;
        const aIdx = actorIdx.get(note.actorIds[0]) ?? 0;
        let nx;
        if (note.position === "left") {
          nx = llX[aIdx] - nWidth - 1;
        } else if (note.position === "right") {
          nx = llX[aIdx] + 2;
        } else {
          if (note.actorIds.length >= 2) {
            const aIdx2 = actorIdx.get(note.actorIds[1]) ?? aIdx;
            nx = Math.floor((llX[aIdx] + llX[aIdx2]) / 2) - Math.floor(nWidth / 2);
          } else {
            nx = llX[aIdx] - Math.floor(nWidth / 2);
          }
        }
        nx = Math.max(0, nx);
        notePositions.push({ x: nx, y: curY, width: nWidth, height: nHeight, lines: nLines });
        curY += nHeight;
      }
    }
    for (let b = 0; b < diagram.blocks.length; b++) {
      if (diagram.blocks[b].endIndex === m) {
        curY += 1;
        blockEndY.set(b, curY);
        curY += 1;
      }
    }
  }
  curY += 1;
  const footerY = curY;
  const totalH = footerY + actorBoxH;
  const lastLL = llX[llX.length - 1] ?? 0;
  const lastHalf = halfBox[halfBox.length - 1] ?? 0;
  let totalW = lastLL + lastHalf + 2;
  for (let m = 0; m < diagram.messages.length; m++) {
    const msg = diagram.messages[m];
    if (msg.from === msg.to) {
      const fi = actorIdx.get(msg.from);
      const selfRight = llX[fi] + 6 + 2 + msg.label.length;
      totalW = Math.max(totalW, selfRight + 1);
    }
  }
  for (const np of notePositions) {
    totalW = Math.max(totalW, np.x + np.width + 1);
  }
  const canvas = mkCanvas(totalW, totalH - 1);
  const rc = mkRoleCanvas(totalW, totalH - 1);
  function setC(x, y, ch, role) {
    if (x >= 0 && x < canvas.length && y >= 0 && y < (canvas[0]?.length ?? 0)) {
      canvas[x][y] = ch;
      setRole(rc, x, y, role);
    }
  }
  function drawActorBox(cx, topY, label) {
    const lines2 = splitLines(label);
    const maxW = maxLineWidth(label);
    const w = maxW + 2 * boxPad + 2;
    const h = lines2.length + 2;
    const left = cx - Math.floor(w / 2);
    setC(left, topY, TL, "border");
    for (let x = 1; x < w - 1; x++) setC(left + x, topY, H, "border");
    setC(left + w - 1, topY, TR, "border");
    for (let i = 0; i < lines2.length; i++) {
      const row = topY + 1 + i;
      setC(left, row, V, "border");
      setC(left + w - 1, row, V, "border");
      const line2 = lines2[i];
      const ls = left + 1 + boxPad + Math.floor((maxW - line2.length) / 2);
      for (let j = 0; j < line2.length; j++) {
        setC(ls + j, row, line2[j], "text");
      }
    }
    const bottomY = topY + h - 1;
    setC(left, bottomY, BL, "border");
    for (let x = 1; x < w - 1; x++) setC(left + x, bottomY, H, "border");
    setC(left + w - 1, bottomY, BR, "border");
  }
  const lifelineTop = (i) => {
    const top = createdBoxTop.get(i);
    return top === void 0 ? actorBoxH : top + actorBoxHeights[i];
  };
  const lifelineBottom = (i) => {
    const row = destroyRow.get(i);
    return row === void 0 ? footerY : row - 1;
  };
  for (let i = 0; i < diagram.actors.length; i++) {
    const x = llX[i];
    for (let y = lifelineTop(i); y <= lifelineBottom(i); y++) {
      setC(x, y, V, "line");
    }
    const row = destroyRow.get(i);
    if (row !== void 0) setC(x, row, useAscii ? "X" : "\xD7", "arrow");
  }
  const activeV = useAscii ? "#" : "\u2503";
  const activationStacks = /* @__PURE__ */ new Map();
  const activationRanges = [];
  const startActivation = (actorId, row) => {
    if (!activationStacks.has(actorId)) activationStacks.set(actorId, []);
    activationStacks.get(actorId).push(row);
  };
  const endActivation = (actorId, row) => {
    const top = activationStacks.get(actorId)?.pop();
    if (top !== void 0) activationRanges.push({ actorId, top, bottom: row });
  };
  const firstRow = msgArrowY[0] ?? actorBoxH;
  for (const event of diagram.activationEvents ?? []) {
    if (event.afterIndex === -1 && event.activate) startActivation(event.actorId, firstRow);
  }
  for (let m = 0; m < diagram.messages.length; m++) {
    const msg = diagram.messages[m];
    const row = msgArrowY[m];
    if (msg.activate) startActivation(msg.to, row);
    if (msg.deactivate) endActivation(msg.from, row);
    for (const event of diagram.activationEvents ?? []) {
      if (event.afterIndex !== m) continue;
      if (event.activate) startActivation(event.actorId, row);
      else endActivation(event.actorId, row);
    }
  }
  for (const [actorId, stack] of activationStacks) {
    for (const top of stack) activationRanges.push({ actorId, top, bottom: footerY - 1 });
  }
  for (const { actorId, top, bottom } of activationRanges) {
    const i = actorIdx.get(actorId) ?? 0;
    const x = llX[i];
    for (let y = Math.max(top, lifelineTop(i)); y <= Math.min(bottom, lifelineBottom(i)); y++) setC(x, y, activeV, "line");
  }
  for (let i = 0; i < diagram.actors.length; i++) {
    const actor = diagram.actors[i];
    const top = createdBoxTop.get(i) ?? 0;
    const destroyed = destroyRow.has(i);
    drawActorBox(llX[i], top, actor.label);
    if (!destroyed) drawActorBox(llX[i], footerY, actor.label);
    if (!useAscii) {
      setC(llX[i], lifelineTop(i) - 1, JT, "junction");
      if (!destroyed) setC(llX[i], footerY, JB, "junction");
    }
  }
  for (let m = 0; m < diagram.messages.length; m++) {
    const msg = diagram.messages[m];
    const fi = actorIdx.get(msg.from);
    const ti = actorIdx.get(msg.to);
    const fromX = llX[fi];
    let toX = llX[ti];
    const isSelf = fi === ti;
    if (!isSelf && createdBoxTop.has(ti) && diagram.actors[ti].createdAt === m) {
      const left = toX - Math.floor(actorBoxWidths[ti] / 2);
      toX = fromX < toX ? left : left + actorBoxWidths[ti] - 1;
    }
    const isDashed = msg.lineStyle === "dashed";
    const lineChar2 = isDashed ? useAscii ? "." : "\u254C" : H;
    const headChar = (right) => {
      switch (msg.arrowHead) {
        case "filled":
          return right ? useAscii ? ">" : "\u25B6" : useAscii ? "<" : "\u25C0";
        case "open":
          return right ? useAscii ? ")" : "\u25B7" : useAscii ? "(" : "\u25C1";
        case "cross":
          return useAscii ? "x" : "\xD7";
        default:
          return lineChar2;
      }
    };
    const headRole = msg.arrowHead === "none" ? "line" : "arrow";
    if (isSelf) {
      const y0 = msgArrowY[m];
      const loopW = Math.max(4, 4);
      if (msg.bidirectional && msg.arrowHead !== "none") setC(fromX, y0, headChar(false), headRole);
      else setC(fromX, y0, JL, "junction");
      for (let x = fromX + 1; x < fromX + loopW; x++) setC(x, y0, lineChar2, "line");
      setC(fromX + loopW, y0, useAscii ? "+" : "\u2510", "corner");
      setC(fromX + loopW, y0 + 1, V, "line");
      const labelX = fromX + loopW + 2;
      for (let i = 0; i < msg.label.length; i++) {
        if (labelX + i < totalW) setC(labelX + i, y0 + 1, msg.label[i], "text");
      }
      setC(fromX, y0 + 2, msg.arrowHead === "none" ? JL : headChar(false), msg.arrowHead === "none" ? "junction" : headRole);
      for (let x = fromX + 1; x < fromX + loopW; x++) setC(x, y0 + 2, lineChar2, "line");
      setC(fromX + loopW, y0 + 2, useAscii ? "+" : "\u2518", "corner");
    } else {
      const labelY = msgLabelY[m];
      const arrowY = msgArrowY[m];
      const leftToRight = fromX < toX;
      const midX = Math.floor((fromX + toX) / 2);
      const msgLines = splitLines(msg.label);
      for (let lineIdx = 0; lineIdx < msgLines.length; lineIdx++) {
        const line2 = msgLines[lineIdx];
        const labelStart = midX - Math.floor(line2.length / 2);
        const y = labelY + lineIdx;
        for (let i = 0; i < line2.length; i++) {
          const lx = labelStart + i;
          if (lx >= 0 && lx < totalW) setC(lx, y, line2[i], "text");
        }
      }
      if (leftToRight) {
        for (let x = fromX + 1; x < toX; x++) setC(x, arrowY, lineChar2, "line");
        if (msg.arrowHead !== "none") setC(toX, arrowY, headChar(true), headRole);
        if (msg.bidirectional && msg.arrowHead !== "none") setC(fromX, arrowY, headChar(false), headRole);
      } else {
        for (let x = toX + 1; x < fromX; x++) setC(x, arrowY, lineChar2, "line");
        if (msg.arrowHead !== "none") setC(toX, arrowY, headChar(false), headRole);
        if (msg.bidirectional && msg.arrowHead !== "none") setC(fromX, arrowY, headChar(true), headRole);
      }
    }
  }
  for (let b = 0; b < diagram.blocks.length; b++) {
    const block = diagram.blocks[b];
    const topY = blockStartY.get(b);
    const botY = blockEndY.get(b);
    if (topY === void 0 || botY === void 0) continue;
    let minLX = totalW;
    let maxLX = 0;
    for (let m = block.startIndex; m <= block.endIndex; m++) {
      if (m >= diagram.messages.length) break;
      const msg = diagram.messages[m];
      const f = actorIdx.get(msg.from) ?? 0;
      const t = actorIdx.get(msg.to) ?? 0;
      minLX = Math.min(minLX, llX[Math.min(f, t)]);
      maxLX = Math.max(maxLX, llX[Math.max(f, t)]);
    }
    const bLeft = Math.max(0, minLX - 4);
    const bRight = Math.min(totalW - 1, maxLX + 4);
    setC(bLeft, topY, TL, "border");
    for (let x = bLeft + 1; x < bRight; x++) setC(x, topY, H, "border");
    setC(bRight, topY, TR, "border");
    const hdrLabel = block.label ? `${block.type} [${block.label}]` : block.type;
    const hdrLines = splitLines(hdrLabel);
    for (let lineIdx = 0; lineIdx < hdrLines.length && topY + lineIdx < botY; lineIdx++) {
      const line2 = hdrLines[lineIdx];
      for (let i = 0; i < line2.length && bLeft + 1 + i < bRight; i++) {
        setC(bLeft + 1 + i, topY + lineIdx, line2[i], "text");
      }
    }
    setC(bLeft, botY, BL, "border");
    for (let x = bLeft + 1; x < bRight; x++) setC(x, botY, H, "border");
    setC(bRight, botY, BR, "border");
    for (let y = topY + 1; y < botY; y++) {
      setC(bLeft, y, V, "border");
      setC(bRight, y, V, "border");
    }
    for (let d = 0; d < block.dividers.length; d++) {
      const dY = divYMap.get(`${b}:${d}`);
      if (dY === void 0) continue;
      const dashChar = isDashedH();
      setC(bLeft, dY, JL, "junction");
      for (let x = bLeft + 1; x < bRight; x++) setC(x, dY, dashChar, "line");
      setC(bRight, dY, JR, "junction");
      const dLabel = block.dividers[d].label;
      if (dLabel) {
        const dStr = `[${dLabel}]`;
        for (let i = 0; i < dStr.length && bLeft + 1 + i < bRight; i++) {
          setC(bLeft + 1 + i, dY, dStr[i], "text");
        }
      }
    }
  }
  for (const np of notePositions) {
    increaseSize(canvas, np.x + np.width, np.y + np.height);
    increaseRoleCanvasSize(rc, np.x + np.width, np.y + np.height);
    setC(np.x, np.y, TL, "border");
    for (let x = 1; x < np.width - 1; x++) setC(np.x + x, np.y, H, "border");
    setC(np.x + np.width - 1, np.y, TR, "border");
    for (let l = 0; l < np.lines.length; l++) {
      const ly = np.y + 1 + l;
      setC(np.x, ly, V, "border");
      setC(np.x + np.width - 1, ly, V, "border");
      for (let i = 0; i < np.lines[l].length; i++) {
        setC(np.x + 2 + i, ly, np.lines[l][i], "text");
      }
    }
    const by = np.y + np.height - 1;
    setC(np.x, by, BL, "border");
    for (let x = 1; x < np.width - 1; x++) setC(np.x + x, by, H, "border");
    setC(np.x + np.width - 1, by, BR, "border");
  }
  const art = canvasToString(canvas, { roleCanvas: rc, colorMode, theme });
  if (!diagram.boxes?.length) return art;
  return `${boxHeader()}
${art}`;
  function boxHeader() {
    const row = [];
    const put = (x, ch) => {
      while (row.length <= x) row.push(" ");
      if (x >= 0) row[x] = ch;
    };
    for (const box2 of diagram.boxes ?? []) {
      const idx = box2.actorIds.map((id) => actorIdx.get(id)).filter((i) => i !== void 0);
      if (idx.length === 0) continue;
      let left = Math.min(...idx.map((i) => llX[i] - Math.floor(actorBoxWidths[i] / 2)));
      let right = Math.max(...idx.map((i) => llX[i] - Math.floor(actorBoxWidths[i] / 2) + actorBoxWidths[i] - 1));
      const text8 = box2.label ? ` ${box2.label} ` : "";
      const lack = text8.length + 2 - (right - left + 1);
      if (lack > 0) {
        left -= Math.ceil(lack / 2);
        right += Math.floor(lack / 2);
      }
      left = Math.max(0, left);
      put(left, useAscii ? "+" : "\u250C");
      for (let x = left + 1; x < right; x++) put(x, useAscii ? "-" : "\u2500");
      put(right, useAscii ? "+" : "\u2510");
      const start = left + Math.floor((right - left + 1 - text8.length) / 2);
      for (let j = 0; j < text8.length; j++) put(start + j, text8[j]);
    }
    return row.join("").replace(/\s+$/, "");
  }
  function isDashedH() {
    return useAscii ? "-" : "\u254C";
  }
}

// src/class/parser.ts
function parseClassDiagram(lines) {
  const diagram = {
    classes: [],
    relationships: [],
    namespaces: []
  };
  const classMap = /* @__PURE__ */ new Map();
  let currentNamespace = null;
  let currentClass = null;
  let braceDepth = 0;
  for (let i = 1; i < lines.length; i++) {
    const line2 = lines[i];
    if (currentClass && braceDepth > 0) {
      if (line2 === "}") {
        braceDepth--;
        if (braceDepth === 0) {
          currentClass = null;
        }
        continue;
      }
      const annotMatch = line2.match(/^<<(\w+)>>$/);
      if (annotMatch) {
        currentClass.annotation = annotMatch[1];
        continue;
      }
      const member = parseMember(line2);
      if (member) {
        if (member.isMethod) {
          currentClass.methods.push(member.member);
        } else {
          currentClass.attributes.push(member.member);
        }
      }
      continue;
    }
    const nsMatch = line2.match(/^namespace\s+(\S+)\s*\{$/);
    if (nsMatch) {
      currentNamespace = { name: nsMatch[1], classIds: [] };
      continue;
    }
    if (line2 === "}" && currentNamespace) {
      diagram.namespaces.push(currentNamespace);
      currentNamespace = null;
      continue;
    }
    const classBlockMatch = line2.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*\{$/);
    if (classBlockMatch) {
      const id = classBlockMatch[1];
      const generic = classBlockMatch[2];
      const cls = ensureClass(classMap, id);
      if (generic) {
        cls.label = `${id}<${generic}>`;
      }
      currentClass = cls;
      braceDepth = 1;
      if (currentNamespace) {
        currentNamespace.classIds.push(id);
      }
      continue;
    }
    const classOnlyMatch = line2.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*$/);
    if (classOnlyMatch) {
      const id = classOnlyMatch[1];
      const generic = classOnlyMatch[2];
      const cls = ensureClass(classMap, id);
      if (generic) {
        cls.label = `${id}<${generic}>`;
      }
      if (currentNamespace) {
        currentNamespace.classIds.push(id);
      }
      continue;
    }
    const inlineAnnotMatch = line2.match(/^class\s+(\S+?)\s*\{\s*<<(\w+)>>\s*\}$/);
    if (inlineAnnotMatch) {
      const cls = ensureClass(classMap, inlineAnnotMatch[1]);
      cls.annotation = inlineAnnotMatch[2];
      continue;
    }
    const inlineAttrMatch = line2.match(/^(\S+?)\s*:\s*(.+)$/);
    if (inlineAttrMatch) {
      const rest = inlineAttrMatch[2];
      if (!rest.match(/<\|--|--|\*--|o--|-->|\.\.>|\.\.\|>/)) {
        const cls = ensureClass(classMap, inlineAttrMatch[1]);
        const member = parseMember(rest);
        if (member) {
          if (member.isMethod) {
            cls.methods.push(member.member);
          } else {
            cls.attributes.push(member.member);
          }
        }
        continue;
      }
    }
    const rel = parseRelationship(line2);
    if (rel) {
      ensureClass(classMap, rel.from);
      ensureClass(classMap, rel.to);
      diagram.relationships.push(rel);
      continue;
    }
  }
  diagram.classes = [...classMap.values()];
  return diagram;
}
function ensureClass(classMap, id) {
  let cls = classMap.get(id);
  if (!cls) {
    cls = { id, label: id, attributes: [], methods: [] };
    classMap.set(id, cls);
  }
  return cls;
}
function parseMember(line2) {
  const trimmed = line2.trim().replace(/;$/, "");
  if (!trimmed) return null;
  let visibility = "";
  let rest = trimmed;
  if (/^[+\-#~]/.test(rest)) {
    visibility = rest[0];
    rest = rest.slice(1).trim();
  }
  const methodMatch = rest.match(/^(.+?)\(([^)]*)\)(?:\s*(.+))?$/);
  if (methodMatch) {
    const name2 = methodMatch[1].trim();
    const params = methodMatch[2]?.trim() || void 0;
    const type2 = methodMatch[3]?.trim();
    const isStatic2 = name2.endsWith("$") || rest.includes("$");
    const isAbstract2 = name2.endsWith("*") || rest.includes("*");
    return {
      member: {
        visibility,
        name: name2.replace(/[$*]$/, ""),
        type: type2 || void 0,
        isStatic: isStatic2,
        isAbstract: isAbstract2,
        isMethod: true,
        params
      },
      isMethod: true
    };
  }
  const parts = rest.split(/\s+/);
  let name;
  let type;
  if (parts.length >= 2) {
    type = parts[0];
    name = parts.slice(1).join(" ");
  } else {
    name = parts[0] ?? rest;
  }
  const isStatic = name.endsWith("$");
  const isAbstract = name.endsWith("*");
  return {
    member: {
      visibility,
      name: name.replace(/[$*]$/, ""),
      type: type || void 0,
      isStatic,
      isAbstract,
      isMethod: false
    },
    isMethod: false
  };
}
function parseRelationship(line2) {
  const match = line2.match(
    /^(\S+?)\s+(?:"([^"]*?)"\s+)?(<\||\*|o|<|\(\))?(--|\.\.)(\|>|\*|o|>|\(\))?\s+(?:"([^"]*?)"\s+)?(\S+?)(?:\s*:\s*(.+))?$/
  );
  if (!match) return null;
  const from = match[1];
  const rawFromCardinality = match[2];
  const fromCardinality = rawFromCardinality ? normalizeBrTags(rawFromCardinality) : void 0;
  const fromEnd = END_MARKERS[match[3] ?? ""] ?? "none";
  const dashed = match[4] === "..";
  const toEnd = END_MARKERS[match[5] ?? ""] ?? "none";
  const rawToCardinality = match[6];
  const toCardinality = rawToCardinality ? normalizeBrTags(rawToCardinality) : void 0;
  const to = match[7];
  const rawLabel = match[8]?.trim();
  const label = rawLabel ? normalizeBrTags(rawLabel) : void 0;
  const { type, markerAt } = summarizeEnds(fromEnd, toEnd, dashed);
  return { from, to, type, markerAt, label, fromCardinality, toCardinality, fromEnd, toEnd, dashed };
}
var END_MARKERS = {
  "<|": "triangle",
  "|>": "triangle",
  "*": "filled-diamond",
  "o": "diamond",
  "<": "arrow",
  ">": "arrow",
  "()": "lollipop"
};
var MARKER_RANK = ["triangle", "filled-diamond", "diamond", "arrow", "lollipop", "none"];
function summarizeEnds(fromEnd, toEnd, dashed) {
  const markerAt = MARKER_RANK.indexOf(fromEnd) < MARKER_RANK.indexOf(toEnd) ? "from" : "to";
  const marker = markerAt === "from" ? fromEnd : toEnd;
  switch (marker) {
    case "triangle":
      return { type: dashed ? "realization" : "inheritance", markerAt };
    case "filled-diamond":
      return { type: "composition", markerAt };
    case "diamond":
      return { type: "aggregation", markerAt };
    case "arrow":
      return { type: dashed ? "dependency" : "association", markerAt };
    default:
      return { type: "link", markerAt };
  }
}
function relationshipEnds(rel) {
  if (rel.fromEnd !== void 0 || rel.toEnd !== void 0) {
    return { fromEnd: rel.fromEnd ?? "none", toEnd: rel.toEnd ?? "none", dashed: rel.dashed ?? false };
  }
  const byType = {
    inheritance: "triangle",
    realization: "triangle",
    composition: "filled-diamond",
    aggregation: "diamond",
    association: "arrow",
    dependency: "arrow",
    link: "none"
  };
  const marker = byType[rel.type];
  return {
    fromEnd: rel.markerAt === "from" ? marker : "none",
    toEnd: rel.markerAt === "to" ? marker : "none",
    dashed: rel.dashed ?? (rel.type === "dependency" || rel.type === "realization")
  };
}

// src/ascii/class-diagram.ts
function classifyBoxChar(ch) {
  if (/^[┌┐└┘├┤┬┴┼│─╭╮╰╯+\-|]$/.test(ch)) return "border";
  return "text";
}
function formatMember(m) {
  const vis = m.visibility || "";
  const type = m.type ? `: ${m.type}` : "";
  return `${vis}${m.name}${type}`;
}
function buildClassSections(cls) {
  const header = [];
  if (cls.annotation) header.push(`<<${cls.annotation}>>`);
  const nameLines2 = splitLines(cls.label);
  header.push(...nameLines2);
  const attrs = cls.attributes.map(formatMember);
  const methods = cls.methods.map(formatMember);
  if (attrs.length === 0 && methods.length === 0) return [header];
  if (methods.length === 0) return [header, attrs];
  return [header, attrs, methods];
}
function endMarkerChar(marker, useAscii, pointsUp) {
  switch (marker) {
    case "triangle":
      return pointsUp ? useAscii ? "^" : "\u25B3" : useAscii ? "v" : "\u25BD";
    case "arrow":
      return pointsUp ? useAscii ? "^" : "\u25B2" : useAscii ? "v" : "\u25BC";
    case "filled-diamond":
      return useAscii ? "*" : "\u25C6";
    case "diamond":
      return useAscii ? "o" : "\u25C7";
    case "lollipop":
      return useAscii ? "O" : "\u25CB";
    default:
      return "";
  }
}
function renderClassAscii(text7, config, colorMode, theme) {
  const lines = text7.split("\n").map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%"));
  const diagram = parseClassDiagram(lines);
  if (diagram.classes.length === 0) return "";
  const useAscii = config.useAscii;
  const hGap = 4;
  const vGap = 3;
  const classSections = /* @__PURE__ */ new Map();
  const classBoxW = /* @__PURE__ */ new Map();
  const classBoxH = /* @__PURE__ */ new Map();
  for (const cls of diagram.classes) {
    const sections = buildClassSections(cls);
    classSections.set(cls.id, sections);
    let maxTextW = 0;
    for (const section of sections) {
      for (const line2 of section) maxTextW = Math.max(maxTextW, line2.length);
    }
    const boxW = maxTextW + 4;
    let totalLines = 0;
    for (const section of sections) totalLines += Math.max(section.length, 1);
    const boxH = totalLines + (sections.length - 1) + 2;
    classBoxW.set(cls.id, boxW);
    classBoxH.set(cls.id, boxH);
  }
  const classById = /* @__PURE__ */ new Map();
  for (const cls of diagram.classes) classById.set(cls.id, cls);
  const parents = /* @__PURE__ */ new Map();
  const children = /* @__PURE__ */ new Map();
  for (const rel of diagram.relationships) {
    const isHierarchical = rel.type === "inheritance" || rel.type === "realization";
    const parentId = isHierarchical && rel.markerAt === "to" ? rel.to : rel.from;
    const childId = isHierarchical && rel.markerAt === "to" ? rel.from : rel.to;
    if (!parents.has(childId)) parents.set(childId, /* @__PURE__ */ new Set());
    parents.get(childId).add(parentId);
    if (!children.has(parentId)) children.set(parentId, /* @__PURE__ */ new Set());
    children.get(parentId).add(childId);
  }
  const level = /* @__PURE__ */ new Map();
  const roots = diagram.classes.filter((c) => !parents.has(c.id) || parents.get(c.id).size === 0);
  const queue = roots.map((c) => c.id);
  for (const id of queue) level.set(id, 0);
  const levelCap = diagram.classes.length - 1;
  let qi = 0;
  while (qi < queue.length) {
    const id = queue[qi++];
    const childSet = children.get(id);
    if (!childSet) continue;
    for (const childId of childSet) {
      const newLevel = (level.get(id) ?? 0) + 1;
      if (newLevel > levelCap) continue;
      if (!level.has(childId) || level.get(childId) < newLevel) {
        level.set(childId, newLevel);
        queue.push(childId);
      }
    }
  }
  for (const cls of diagram.classes) {
    if (!level.has(cls.id)) level.set(cls.id, 0);
  }
  const maxLevel = Math.max(...[...level.values()], 0);
  const levelGroups = Array.from({ length: maxLevel + 1 }, () => []);
  for (const cls of diagram.classes) {
    levelGroups[level.get(cls.id)].push(cls.id);
  }
  const xOf = /* @__PURE__ */ new Map();
  const levelMaxH = [];
  for (let lv = 0; lv <= maxLevel; lv++) {
    let currentX = 0;
    let maxH = 0;
    for (const id of levelGroups[lv]) {
      xOf.set(id, currentX);
      currentX += classBoxW.get(id) + hGap;
      maxH = Math.max(maxH, classBoxH.get(id));
    }
    levelMaxH[lv] = maxH;
  }
  const levelOf = (id) => level.get(id);
  const centerOf = (id) => xOf.get(id) + Math.floor(classBoxW.get(id) / 2);
  const relEnds = diagram.relationships.map((rel) => {
    const lf = levelOf(rel.from);
    const lt = levelOf(rel.to);
    const dir = lt > lf ? "down" : lt < lf ? "up" : "same";
    const ends = relationshipEnds(rel);
    const fromSide = dir === "up" ? "top" : "bottom";
    const toSide = dir === "down" ? "top" : "bottom";
    const fromMarker = endMarkerChar(ends.fromEnd, useAscii, fromSide === "bottom");
    const toMarker = endMarkerChar(ends.toEnd, useAscii, toSide === "bottom");
    const style = ends.dashed ? "dashed" : "solid";
    const fromKey = [rel.from, fromSide, fromMarker, style, rel.fromCardinality ?? ""].join("\n");
    const toKey = [rel.to, toSide, toMarker, style, rel.toCardinality ?? ""].join("\n");
    return {
      dir,
      fromMarker,
      toMarker,
      fromKey,
      toKey,
      neighbor: Math.abs(lt - lf) === 1,
      upperKey: dir === "down" ? fromKey : toKey,
      lowerKey: dir === "down" ? toKey : fromKey
    };
  });
  const sideGroups = /* @__PURE__ */ new Map();
  const addToSide = (key, otherCenter) => {
    const side = key.split("\n").slice(0, 2).join("\n");
    if (!sideGroups.has(side)) sideGroups.set(side, /* @__PURE__ */ new Map());
    const groups = sideGroups.get(side);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(otherCenter);
  };
  diagram.relationships.forEach((rel, i) => {
    addToSide(relEnds[i].fromKey, centerOf(rel.to));
    addToSide(relEnds[i].toKey, centerOf(rel.from));
  });
  const pointX = /* @__PURE__ */ new Map();
  const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const placeAlong = (side, groups, avoid) => {
    const box2 = side.split("\n")[0];
    const left = xOf.get(box2);
    const w = classBoxW.get(box2);
    const lo = left + Math.min(1, w - 1);
    const hi = left + Math.max(w - 2, 0);
    const clamp2 = (x) => Math.min(hi, Math.max(lo, x));
    const center = left + Math.floor(w / 2);
    const entries = [...groups.entries()].map(([key, others]) => ({ key, want: groups.size === 1 ? center : clamp2(Math.round(mean(others))) })).sort((a, b) => a.want - b.want);
    const cols = [];
    entries.forEach((e, i) => {
      let c = i === 0 ? e.want : Math.max(e.want, cols[i - 1] + 2);
      while (c < hi && avoid(e.key, c)) c++;
      cols.push(c);
    });
    for (let i = entries.length - 1; i >= 0; i--) {
      const limit = i === entries.length - 1 ? hi : cols[i + 1] - 2;
      if (cols[i] <= limit) continue;
      let c = limit;
      while (c > lo && avoid(entries[i].key, c)) c--;
      cols[i] = c;
    }
    entries.forEach((e, i) => pointX.set(e.key, Math.max(left, cols[i])));
  };
  const ownTargets = /* @__PURE__ */ new Map();
  const nextLevelTargets = /* @__PURE__ */ new Set();
  for (const ends of relEnds) {
    if (!ends.neighbor) continue;
    if (!ownTargets.has(ends.upperKey)) ownTargets.set(ends.upperKey, /* @__PURE__ */ new Set());
    ownTargets.get(ends.upperKey).add(ends.lowerKey);
    nextLevelTargets.add(ends.lowerKey);
  }
  const sideIsBottom = (side) => side.split("\n")[1] === "bottom";
  for (const [side, groups] of sideGroups) {
    if (!sideIsBottom(side)) placeAlong(side, groups, () => false);
  }
  for (const [side, groups] of sideGroups) {
    if (!sideIsBottom(side)) continue;
    const lv = levelOf(side.split("\n")[0]);
    const below = /* @__PURE__ */ new Map();
    for (const [topSide, topGroups] of sideGroups) {
      if (sideIsBottom(topSide) || levelOf(topSide.split("\n")[0]) !== lv + 1) continue;
      for (const key of topGroups.keys()) {
        if (!nextLevelTargets.has(key)) continue;
        const col = pointX.get(key);
        below.set(col, [...below.get(col) ?? [], key]);
      }
    }
    placeAlong(side, groups, (key, col) => {
      const own = ownTargets.get(key);
      const at = below.get(col);
      if (!own || !at) return false;
      return !at.every((target) => own.has(target));
    });
  }
  const buses = /* @__PURE__ */ new Map();
  diagram.relationships.forEach((rel, i) => {
    const ends = relEnds[i];
    if (!ends.neighbor) return;
    const key = ends.upperKey;
    const trunk = pointX.get(key);
    const toX = pointX.get(ends.lowerKey);
    const level2 = Math.min(levelOf(rel.from), levelOf(rel.to));
    const bus = buses.get(key) ?? { key, level: level2, trunk, targets: [], x1: trunk, x2: trunk };
    bus.targets.push(toX);
    bus.x1 = Math.min(bus.x1, toX);
    bus.x2 = Math.max(bus.x2, toX);
    buses.set(key, bus);
  });
  const overlap2 = (a, b) => a.x1 <= b.x2 + 1 && b.x1 <= a.x2 + 1;
  const inside = (x, bus) => x > bus.x1 && x < bus.x2;
  const higherFirst = (a, b) => {
    if (overlap2(a, b)) {
      if (inside(a.trunk, b) !== inside(b.trunk, a)) return inside(a.trunk, b) ? -1 : 1;
      const aBranch = a.targets.some((t) => inside(t, b));
      const bBranch = b.targets.some((t) => inside(t, a));
      if (aBranch !== bBranch) return aBranch ? 1 : -1;
    }
    return a.trunk - b.trunk;
  };
  const rowOf = /* @__PURE__ */ new Map();
  const levelRows = [];
  for (let lv = 0; lv <= maxLevel; lv++) {
    const ordered = [...buses.values()].filter((bus) => bus.level === lv).sort(higherFirst);
    let rows = 0;
    ordered.forEach((bus, i) => {
      const row = Math.max(-1, ...ordered.slice(0, i).filter((other) => overlap2(other, bus)).map((other) => rowOf.get(other.key))) + 1;
      rowOf.set(bus.key, row);
      rows = Math.max(rows, row + 1);
    });
    levelRows[lv] = rows;
  }
  const levelY = [];
  const placed = /* @__PURE__ */ new Map();
  let currentY = 0;
  for (let lv = 0; lv <= maxLevel; lv++) {
    const group = levelGroups[lv];
    if (group.length === 0) continue;
    levelY[lv] = currentY;
    for (const id of group) {
      placed.set(id, {
        cls: classById.get(id),
        sections: classSections.get(id),
        x: xOf.get(id),
        y: currentY,
        width: classBoxW.get(id),
        height: classBoxH.get(id)
      });
    }
    currentY += levelMaxH[lv] + Math.max(vGap, levelRows[lv] + 2);
  }
  let totalW = 0;
  let totalH = 0;
  for (const p of placed.values()) {
    totalW = Math.max(totalW, p.x + p.width);
    totalH = Math.max(totalH, p.y + p.height);
  }
  totalW += 4;
  totalH += 2;
  const canvas = mkCanvas(totalW - 1, totalH - 1);
  const rc = mkRoleCanvas(totalW - 1, totalH - 1);
  function setC(x, y, ch, role) {
    if (x >= 0 && x < canvas.length && y >= 0 && y < (canvas[0]?.length ?? 0)) {
      canvas[x][y] = ch;
      setRole(rc, x, y, role);
    }
  }
  for (const p of placed.values()) {
    const boxCanvas = drawMultiBox(p.sections, useAscii);
    for (let bx = 0; bx < boxCanvas.length; bx++) {
      for (let by = 0; by < boxCanvas[0].length; by++) {
        const ch = boxCanvas[bx][by];
        if (ch !== " ") {
          const cx = p.x + bx;
          const cy = p.y + by;
          if (cx < totalW && cy < totalH) {
            setC(cx, cy, ch, classifyBoxChar(ch));
          }
        }
      }
    }
  }
  const boxOccupancy = [];
  for (const p of placed.values()) {
    boxOccupancy.push({
      x1: p.x,
      x2: p.x + p.width - 1,
      y1: p.y,
      y2: p.y + p.height - 1
    });
  }
  function isInsideBox(x, y, excludeIds) {
    for (const [id, p] of placed.entries()) {
      if (excludeIds?.has(id)) continue;
      if (x >= p.x && x <= p.x + p.width - 1 && y >= p.y && y <= p.y + p.height - 1) {
        return true;
      }
    }
    return false;
  }
  function findClearColumn(startX, y1, y2, excludeIds) {
    let clear = true;
    for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
      if (isInsideBox(startX, y, excludeIds)) {
        clear = false;
        break;
      }
    }
    if (clear) return startX;
    for (let offset = 1; offset < totalW + 10; offset++) {
      const rightX = startX + offset;
      clear = true;
      for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
        if (isInsideBox(rightX, y, excludeIds)) {
          clear = false;
          break;
        }
      }
      if (clear) return rightX;
      const leftX = startX - offset;
      if (leftX >= 0) {
        clear = true;
        for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
          if (isInsideBox(leftX, y, excludeIds)) {
            clear = false;
            break;
          }
        }
        if (clear) return leftX;
      }
    }
    return totalW + 2;
  }
  const H = useAscii ? "-" : "\u2500";
  const V = useAscii ? "|" : "\u2502";
  const dashH = useAscii ? "." : "\u254C";
  const dashV = useAscii ? ":" : "\u250A";
  const UP3 = 1;
  const DOWN3 = 2;
  const LEFT3 = 4;
  const RIGHT3 = 8;
  const links = /* @__PURE__ */ new Map();
  const link = (x, y, bits, dashed) => {
    const key = `${x},${y}`;
    const cell = links.get(key) ?? { x, y, bits: 0, solid: false };
    cell.bits |= bits;
    cell.solid ||= !dashed;
    links.set(key, cell);
  };
  const linkV = (x, y1, y2, joinTop, joinBottom, dashed) => {
    for (let y = y1; y <= y2; y++) {
      link(x, y, (y > y1 || joinTop ? UP3 : 0) | (y < y2 || joinBottom ? DOWN3 : 0), dashed);
    }
  };
  const linkH = (x1, x2, y, dashed) => {
    for (let x = x1; x <= x2; x++) {
      link(x, y, (x > x1 ? LEFT3 : 0) | (x < x2 ? RIGHT3 : 0), dashed);
    }
  };
  const linkChar = (bits, solid) => {
    const v = bits & (UP3 | DOWN3);
    const h = bits & (LEFT3 | RIGHT3);
    if (!h) return solid ? V : dashV;
    if (!v) return solid ? H : dashH;
    if (useAscii) return v === (UP3 | DOWN3) || h === (LEFT3 | RIGHT3) ? "+" : H;
    const table = {
      [UP3 | RIGHT3]: "\u2514",
      [UP3 | LEFT3]: "\u2518",
      [DOWN3 | RIGHT3]: "\u250C",
      [DOWN3 | LEFT3]: "\u2510",
      [UP3 | DOWN3 | RIGHT3]: "\u251C",
      [UP3 | DOWN3 | LEFT3]: "\u2524",
      [LEFT3 | RIGHT3 | DOWN3]: "\u252C",
      [LEFT3 | RIGHT3 | UP3]: "\u2534"
    };
    return table[bits] ?? "\u253C";
  };
  const markers = [];
  const labels = [];
  const cards = /* @__PURE__ */ new Map();
  const card = (x, y, text8, away) => {
    if (text8) cards.set(`${x},${y}`, { x, y, text: text8.replace(/\n/g, " "), away });
  };
  const textCells = /* @__PURE__ */ new Set();
  for (const [relIndex, rel] of diagram.relationships.entries()) {
    const fromP = placed.get(rel.from);
    const toP = placed.get(rel.to);
    if (!fromP || !toP) continue;
    const dashed = relationshipEnds(rel).dashed;
    const lineH = dashed ? dashH : H;
    const lineV = dashed ? dashV : V;
    const ends = relEnds[relIndex];
    const excludeIds = /* @__PURE__ */ new Set([rel.from, rel.to]);
    const fromCX = pointX.get(ends.fromKey);
    const fromBY = fromP.y + fromP.height - 1;
    const toCX = pointX.get(ends.toKey);
    const toTY = toP.y;
    if (ends.neighbor) {
      const down = ends.dir === "down";
      const upperP = down ? fromP : toP;
      const lowerP = down ? toP : fromP;
      const upperX = pointX.get(ends.upperKey);
      const lowerX = pointX.get(ends.lowerKey);
      const upperBY = upperP.y + upperP.height - 1;
      const lowerTY = lowerP.y;
      const lv = levelOf(down ? rel.from : rel.to);
      const rowY = levelY[lv] + levelMaxH[lv] + 1 + rowOf.get(ends.upperKey);
      linkV(upperX, upperBY + 1, rowY, true, false, dashed);
      linkH(Math.min(upperX, lowerX), Math.max(upperX, lowerX), rowY, dashed);
      linkV(lowerX, rowY, lowerTY - 1, false, true, dashed);
      const upperMarker = down ? ends.fromMarker : ends.toMarker;
      const lowerMarker = down ? ends.toMarker : ends.fromMarker;
      if (upperMarker) markers.push({ x: upperX, y: upperBY + 1, ch: upperMarker });
      if (lowerMarker) markers.push({ x: lowerX, y: lowerTY - 1, ch: lowerMarker });
      card(upperX, upperBY + 1, down ? rel.fromCardinality : rel.toCardinality, 1);
      card(lowerX, lowerTY - 1, down ? rel.toCardinality : rel.fromCardinality, -1);
    } else if (fromBY < toTY) {
      const routeX = findClearColumn(fromCX, fromBY + 1, toTY - 1, excludeIds);
      const needsDetour = routeX !== fromCX;
      if (routeX >= totalW) {
        increaseSize(canvas, routeX + 2, totalH);
      }
      if (needsDetour) {
        const exitY = fromBY + 1;
        const entryY = toTY - 1;
        const lx1 = Math.min(fromCX, routeX);
        const rx1 = Math.max(fromCX, routeX);
        for (let x = lx1; x <= rx1; x++) {
          setC(x, exitY, lineH, "line");
        }
        if (!useAscii && exitY < (canvas[0]?.length ?? 0)) {
          if (fromCX < routeX) {
            setC(fromCX, exitY, "\u2514", "corner");
            setC(routeX, exitY, "\u2510", "corner");
          } else {
            setC(fromCX, exitY, "\u2518", "corner");
            setC(routeX, exitY, "\u250C", "corner");
          }
        }
        for (let y = exitY + 1; y <= entryY; y++) {
          setC(routeX, y, lineV, "line");
        }
        if (routeX !== toCX) {
          const lx2 = Math.min(routeX, toCX);
          const rx2 = Math.max(routeX, toCX);
          for (let x = lx2; x <= rx2; x++) {
            setC(x, entryY, lineH, "line");
          }
          if (!useAscii && entryY < (canvas[0]?.length ?? 0)) {
            if (routeX < toCX) {
              setC(routeX, entryY, "\u2514", "corner");
              setC(toCX, entryY, "\u2510", "corner");
            } else {
              setC(routeX, entryY, "\u2518", "corner");
              setC(toCX, entryY, "\u250C", "corner");
            }
          }
        }
        if (ends.toMarker) markers.push({ x: toCX, y: entryY, ch: ends.toMarker });
        if (ends.fromMarker) markers.push({ x: fromCX, y: fromBY + 1, ch: ends.fromMarker });
        card(toCX, entryY, rel.toCardinality, -1);
        card(fromCX, fromBY + 1, rel.fromCardinality, 1);
      } else {
        const midY = fromBY + Math.floor((toTY - fromBY) / 2);
        for (let y = fromBY + 1; y <= midY; y++) {
          setC(fromCX, y, lineV, "line");
        }
        if (fromCX !== toCX && midY < (canvas[0]?.length ?? 0)) {
          const lx = Math.min(fromCX, toCX);
          const rx = Math.max(fromCX, toCX);
          for (let x = lx; x <= rx; x++) {
            setC(x, midY, lineH, "line");
          }
          if (!useAscii) {
            setC(fromCX, midY, fromCX < toCX ? "\u2514" : "\u2518", "corner");
            setC(toCX, midY, fromCX < toCX ? "\u2510" : "\u250C", "corner");
          }
        }
        for (let y = midY + 1; y < toTY; y++) {
          setC(toCX, y, lineV, "line");
        }
        if (ends.toMarker) markers.push({ x: toCX, y: toTY - 1, ch: ends.toMarker });
        if (ends.fromMarker) markers.push({ x: fromCX, y: fromBY + 1, ch: ends.fromMarker });
        card(toCX, toTY - 1, rel.toCardinality, -1);
        card(fromCX, fromBY + 1, rel.fromCardinality, 1);
      }
    } else if (toP.y + toP.height - 1 < fromP.y) {
      const fromTY = fromP.y;
      const toBY = toP.y + toP.height - 1;
      const midY = toBY + Math.floor((fromTY - toBY) / 2);
      for (let y = fromTY - 1; y >= midY; y--) {
        setC(fromCX, y, lineV, "line");
      }
      if (fromCX !== toCX) {
        const lx = Math.min(fromCX, toCX);
        const rx = Math.max(fromCX, toCX);
        for (let x = lx; x <= rx; x++) {
          setC(x, midY, lineH, "line");
        }
        if (!useAscii && midY >= 0 && midY < totalH) {
          setC(fromCX, midY, fromCX < toCX ? "\u250C" : "\u2510", "corner");
          setC(toCX, midY, fromCX < toCX ? "\u2518" : "\u2514", "corner");
        }
      }
      for (let y = midY - 1; y > toBY; y--) {
        setC(toCX, y, lineV, "line");
      }
      if (ends.fromMarker) markers.push({ x: fromCX, y: fromTY - 1, ch: ends.fromMarker });
      if (ends.toMarker) markers.push({ x: toCX, y: toBY + 1, ch: ends.toMarker });
      card(fromCX, fromTY - 1, rel.fromCardinality, -1);
      card(toCX, toBY + 1, rel.toCardinality, 1);
    } else {
      const detourY = Math.max(fromBY, toP.y + toP.height - 1) + 2;
      increaseSize(canvas, totalW, detourY + 1);
      increaseRoleCanvasSize(rc, totalW, detourY + 1);
      for (let y = fromBY + 1; y <= detourY; y++) {
        setC(fromCX, y, lineV, "line");
      }
      const lx = Math.min(fromCX, toCX);
      const rx = Math.max(fromCX, toCX);
      for (let x = lx; x <= rx; x++) {
        setC(x, detourY, lineH, "line");
      }
      for (let y = detourY - 1; y >= toP.y + toP.height; y--) {
        setC(toCX, y, lineV, "line");
      }
      if (ends.fromMarker) markers.push({ x: fromCX, y: fromBY + 1, ch: ends.fromMarker });
      if (ends.toMarker) markers.push({ x: toCX, y: toP.y + toP.height, ch: ends.toMarker });
      card(fromCX, fromBY + 1, rel.fromCardinality, 1);
      card(toCX, toP.y + toP.height, rel.toCardinality, 1);
    }
    const label = rel.label;
    if (label) labels.push(() => {
      const lines2 = splitLines(label);
      const maxLabelWidth = Math.max(...lines2.map((l) => l.length)) + 2;
      let baseMidY;
      let idealMidX;
      if (fromBY < toTY) {
        baseMidY = Math.floor((fromBY + 1 + toTY - 1) / 2);
        idealMidX = Math.floor((fromCX + toCX) / 2);
      } else if (toP.y + toP.height - 1 < fromP.y) {
        const toBY = toP.y + toP.height - 1;
        baseMidY = Math.floor((toBY + 1 + fromP.y - 1) / 2);
        idealMidX = Math.floor((fromCX + toCX) / 2);
      } else {
        baseMidY = Math.max(fromBY, toP.y + toP.height - 1) + 2;
        idealMidX = Math.floor((fromCX + toCX) / 2);
      }
      let labelY = baseMidY;
      const halfHeight = Math.floor(lines2.length / 2);
      let labelInBox = false;
      for (let i = 0; i < lines2.length; i++) {
        const y = labelY - halfHeight + i;
        const idealLabelStart = idealMidX - Math.floor(maxLabelWidth / 2);
        const labelStart = Math.max(0, idealLabelStart);
        for (let x = labelStart; x < labelStart + maxLabelWidth; x++) {
          if (isInsideBox(x, y, excludeIds)) {
            labelInBox = true;
            break;
          }
        }
        if (labelInBox) break;
      }
      if (labelInBox) {
        const gapTop = fromBY + 1;
        const gapBottom = toTY - 1;
        for (let y = gapTop; y <= gapBottom; y++) {
          let clearRow = true;
          const idealLabelStart = idealMidX - Math.floor(maxLabelWidth / 2);
          const labelStart = Math.max(0, idealLabelStart);
          for (let x = labelStart; x < labelStart + maxLabelWidth; x++) {
            if (isInsideBox(x, y, excludeIds)) {
              clearRow = false;
              break;
            }
          }
          if (clearRow) {
            labelY = y;
            break;
          }
        }
      }
      const startY = labelY - halfHeight;
      for (let lineIdx = 0; lineIdx < lines2.length; lineIdx++) {
        const paddedLine = ` ${lines2[lineIdx]} `;
        const idealLabelStart = idealMidX - Math.floor(paddedLine.length / 2);
        const labelStart = Math.max(0, idealLabelStart);
        const y = startY + lineIdx;
        const labelEnd = labelStart + paddedLine.length;
        if (labelEnd > 0 && y >= 0) {
          increaseSize(canvas, Math.max(labelEnd, 1), Math.max(y + 1, 1));
          increaseRoleCanvasSize(rc, Math.max(labelEnd, 1), Math.max(y + 1, 1));
        }
        for (let i = 0; i < paddedLine.length; i++) {
          const lx = labelStart + i;
          if (lx >= 0 && y >= 0) {
            setC(lx, y, paddedLine[i], "text");
            textCells.add(`${lx},${y}`);
          }
        }
      }
    });
  }
  for (const cell of links.values()) {
    const ch = linkChar(cell.bits, cell.solid);
    setC(cell.x, cell.y, ch, ch === H || ch === V || ch === dashH || ch === dashV ? "line" : "corner");
  }
  for (const m of markers) setC(m.x, m.y, m.ch, "arrow");
  for (const draw of labels) draw();
  const isFree = (x, y) => {
    if (x < 0 || y < 0) return false;
    if (isInsideBox(x, y) || textCells.has(`${x},${y}`)) return false;
    return (canvas[x]?.[y] ?? " ") === " ";
  };
  const fits = (x0, y, len) => {
    for (let x = x0 - 1; x <= x0 + len; x++) {
      if (!isFree(x, y)) return false;
    }
    return true;
  };
  for (const { x, y, text: text8, away } of cards.values()) {
    let at = null;
    for (let k = 0; k < 3 && !at; k++) {
      const row = y + away * k;
      for (const x0 of [x + 2, x - 1 - text8.length]) {
        if (fits(x0, row, text8.length)) {
          at = { x: x0, y: row };
          break;
        }
      }
    }
    at ??= { x: x + 2, y };
    increaseSize(canvas, at.x + text8.length + 1, at.y + 1);
    increaseRoleCanvasSize(rc, at.x + text8.length + 1, at.y + 1);
    for (let i = 0; i < text8.length; i++) {
      setC(at.x + i, at.y, text8[i], "text");
      textCells.add(`${at.x + i},${at.y}`);
    }
  }
  const art = canvasToString(canvas, { roleCanvas: rc, colorMode, theme });
  const labelOf = new Map(diagram.classes.map((c) => [c.id, c.label]));
  const namespaces = diagram.namespaces.filter((ns) => ns.classIds.length > 0).map((ns) => `namespace ${ns.name}: ${ns.classIds.map((id) => labelOf.get(id) ?? id).join(", ")}`);
  return namespaces.length > 0 ? `${art.replace(/\s+$/, "")}

${namespaces.join("\n")}` : art;
}

// src/er/parser.ts
function parseErDiagram(lines) {
  const diagram = {
    entities: [],
    relationships: []
  };
  const entityMap = /* @__PURE__ */ new Map();
  let currentEntity = null;
  for (let i = 1; i < lines.length; i++) {
    const line2 = lines[i];
    if (currentEntity) {
      if (line2 === "}") {
        currentEntity = null;
        continue;
      }
      const attr = parseAttribute(line2);
      if (attr) {
        currentEntity.attributes.push(attr);
      }
      continue;
    }
    if (SKIPPED_STATEMENT.test(line2)) continue;
    const entityMatch = line2.match(ENTITY_LINE);
    if (entityMatch) {
      const id = unquote(entityMatch[1]);
      const entity = ensureEntity(entityMap, id);
      if (entityMatch[2] !== void 0) entity.label = normalizeBrTags(unquote(entityMatch[2]));
      if (entityMatch[3] === "{") currentEntity = entity;
      continue;
    }
    const rel = parseRelationshipLine(line2);
    if (rel) {
      ensureEntity(entityMap, rel.entity1);
      ensureEntity(entityMap, rel.entity2);
      diagram.relationships.push(rel);
      continue;
    }
    if (RELATIONSHIP_LIKE.test(line2)) throw new Error(`Unreadable relationship: "${line2}"`);
    if (/\{\s*$/.test(line2)) throw new Error(`Unreadable entity: "${line2}"`);
  }
  diagram.entities = [...entityMap.values()];
  return diagram;
}
function ensureEntity(entityMap, id) {
  let entity = entityMap.get(id);
  if (!entity) {
    entity = { id, label: id, attributes: [] };
    entityMap.set(id, entity);
  }
  return entity;
}
function parseAttribute(line2) {
  const match = line2.match(/^(\S+)\s+(\S+)(?:\s+(.+))?$/);
  if (!match) return null;
  const type = match[1];
  const name = match[2];
  const rest = match[3]?.trim() ?? "";
  const keys = [];
  let comment;
  const commentMatch = rest.match(/"([^"]*)"/);
  if (commentMatch) {
    comment = normalizeBrTags(commentMatch[1]);
  }
  const restWithoutComment = rest.replace(/"[^"]*"/, "").trim();
  for (const part of restWithoutComment.split(/\s+/)) {
    const upper = part.toUpperCase();
    if (upper === "PK" || upper === "FK" || upper === "UK") {
      keys.push(upper);
    }
  }
  return { type, name, keys, comment };
}
var NAME = String.raw`"[^"]*"|(?:[^\x00-\x7F]|[\w\-*.])+`;
var CLASSES = String.raw`(?:\s*:::[\w\-,]+)?`;
var CARDINALITY = String.raw`one or zero|one or more|one or many|zero or one|zero or more|zero or many|only one|many\(0\)|many\(1\)|many|one|1\+|0\+|1|\|o|\}o|\}\||\|\||o\||o\{|\|\{|u`;
var LINE_STYLE = String.raw`optionally to|to|--|\.\.|\.-|-\.`;
var RELATIONSHIP = new RegExp(
  `^(${NAME})${CLASSES}\\s*(${CARDINALITY})\\s*(${LINE_STYLE})\\s*(${CARDINALITY})\\s*(${NAME})${CLASSES}\\s*:\\s*(.+)$`,
  "i"
);
var ENTITY_LINE = new RegExp(`^(${NAME})(?:\\s*\\[\\s*(${NAME})\\s*\\])?${CLASSES}\\s*(\\{\\s*\\}|\\{)?$`, "i");
var RELATIONSHIP_LIKE = /--|\.\.|\.-|-\.|\sto\s/i;
var SKIPPED_STATEMENT = /^(?:title|accTitle|accDescr|direction|classDef|class|style|subgraph|end)\b/i;
function unquote(name) {
  return name.startsWith('"') && name.endsWith('"') && name.length >= 2 ? name.slice(1, -1) : name;
}
function parseRelationshipLine(line2) {
  const match = line2.match(RELATIONSHIP);
  if (!match) return null;
  const entity1 = unquote(match[1]);
  const cardinality1 = parseCardinality(match[2]);
  const lineStyle = match[3].toLowerCase();
  const cardinality2 = parseCardinality(match[4]);
  const entity2 = unquote(match[5]);
  const rawLabel = match[6].trim().replace(/^["']|["']$/g, "");
  const label = normalizeBrTags(rawLabel);
  const identifying = lineStyle === "--" || lineStyle === "to";
  return { entity1, entity2, cardinality1, cardinality2, label, identifying };
}
function parseCardinality(str) {
  switch (str.toLowerCase()) {
    case "||":
    case "one":
    case "only one":
    case "1":
      return "one";
    case "|o":
    case "o|":
    case "zero or one":
    case "one or zero":
      return "zero-one";
    case "}|":
    case "|{":
    case "one or more":
    case "one or many":
    case "many(1)":
    case "1+":
      return "many";
    case "}o":
    case "o{":
    case "zero or more":
    case "zero or many":
    case "many":
    case "many(0)":
    case "0+":
      return "zero-many";
  }
  throw new Error(`Cardinality "${str}" is not drawn`);
}

// src/ascii/er-diagram.ts
function classifyBoxChar2(ch) {
  if (/^[┌┐└┘├┤┬┴┼│─╭╮╰╯+\-|]$/.test(ch)) return "border";
  return "text";
}
function formatAttribute(attr) {
  const keyStr = attr.keys.length > 0 ? attr.keys.join(",") + " " : "   ";
  return `${keyStr}${attr.type} ${attr.name}`;
}
function buildEntitySections(entity) {
  const header = splitLines(entity.label);
  const attrs = entity.attributes.map(formatAttribute);
  if (attrs.length === 0) return [header];
  return [header, attrs];
}
function getCrowsFootChars(card, useAscii, side) {
  const horizontal = side === "right" || side === "left";
  const bar = horizontal ? useAscii ? "|" : "\u2502" : useAscii ? "-" : "\u2500";
  const crowsFoot = useAscii ? { right: ">", left: "<", bottom: "v", top: "^" } : { right: "\u2562", left: "\u255F", bottom: "\u2567", top: "\u2564" };
  const near2 = card === "one" || card === "zero-one" ? bar : crowsFoot[side];
  const far = card === "zero-one" || card === "zero-many" ? useAscii ? "o" : "\u25CB" : null;
  return [near2, far];
}
function findConnectedComponents(diagram) {
  const visited = /* @__PURE__ */ new Set();
  const components = [];
  const neighbors = /* @__PURE__ */ new Map();
  for (const ent of diagram.entities) {
    neighbors.set(ent.id, /* @__PURE__ */ new Set());
  }
  for (const rel of diagram.relationships) {
    neighbors.get(rel.entity1)?.add(rel.entity2);
    neighbors.get(rel.entity2)?.add(rel.entity1);
  }
  function dfs(startId, component) {
    const stack = [startId];
    while (stack.length > 0) {
      const nodeId = stack.pop();
      if (visited.has(nodeId)) continue;
      visited.add(nodeId);
      component.add(nodeId);
      for (const neighbor of neighbors.get(nodeId) ?? []) {
        if (!visited.has(neighbor)) {
          stack.push(neighbor);
        }
      }
    }
  }
  for (const ent of diagram.entities) {
    if (!visited.has(ent.id)) {
      const component = /* @__PURE__ */ new Set();
      dfs(ent.id, component);
      if (component.size > 0) {
        components.push(component);
      }
    }
  }
  return components;
}
var DX = [1, -1, 0, 0];
var DY = [0, 0, 1, -1];
var OPPOSITE = [1, 0, 3, 2];
var UP = 1;
var DOWN = 2;
var LEFT = 4;
var RIGHT = 8;
var DIR_BIT = [RIGHT, LEFT, DOWN, UP];
var SIDE_DIR = { right: 0, left: 1, bottom: 2, top: 3 };
var TURN_COST = 3;
var CROSS_COST = 4;
var MAX_ATTEMPTS = 6;
var MinHeap2 = class {
  items = [];
  get size() {
    return this.items.length;
  }
  push(item) {
    const a = this.items;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const p = i - 1 >> 1;
      if (a[p][0] <= a[i][0]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.items;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (; ; ) {
        const l = i * 2 + 1;
        const r13 = l + 1;
        let m = i;
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r13 < a.length && a[r13][0] < a[m][0]) m = r13;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
};
function renderErAscii(text7, config, colorMode, theme) {
  const lines = text7.split("\n").map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%"));
  const diagram = parseErDiagram(lines);
  if (diagram.entities.length === 0) return "";
  const useAscii = config.useAscii;
  const entitySections = /* @__PURE__ */ new Map();
  const entityTextW = /* @__PURE__ */ new Map();
  const entityBoxH = /* @__PURE__ */ new Map();
  const entityDividers = /* @__PURE__ */ new Map();
  for (const ent of diagram.entities) {
    const sections = buildEntitySections(ent);
    entitySections.set(ent.id, sections);
    let maxTextW = 0;
    for (const section of sections) {
      for (const line2 of section) maxTextW = Math.max(maxTextW, line2.length);
    }
    let totalLines = 0;
    const dividers = /* @__PURE__ */ new Set();
    for (const [i, section] of sections.entries()) {
      totalLines += Math.max(section.length, 1);
      if (i < sections.length - 1) dividers.add(totalLines + i + 1);
    }
    const boxH = totalLines + (sections.length - 1) + 2;
    entityTextW.set(ent.id, maxTextW);
    entityBoxH.set(ent.id, boxH);
    entityDividers.set(ent.id, dividers);
  }
  const labelLines = diagram.relationships.map((rel) => rel.label ? splitLines(rel.label) : []);
  const maxLabelW = Math.max(0, ...labelLines.flat().map((l) => l.length));
  const maxLabelH = Math.max(0, ...labelLines.map((l) => l.length));
  const components = findConnectedComponents(diagram);
  for (let attempt = 0; ; attempt++) {
    const hGap = Math.max(6, maxLabelW) + 4 * attempt;
    const vGap = 5 + 2 * attempt;
    const pad2 = 1 + Math.floor(attempt / 2);
    const result = layoutAndDraw(hGap, vGap, pad2, attempt === MAX_ATTEMPTS);
    if (result !== null) return result;
  }
  function layoutAndDraw(hGap, vGap, pad2, force) {
    const componentGap = Math.max(6, vGap);
    const originX = maxLabelW + 4;
    const originY = maxLabelH + 4;
    const placed = /* @__PURE__ */ new Map();
    let currentY = originY;
    for (const component of components) {
      const componentEntities = diagram.entities.filter((e) => component.has(e.id));
      const maxPerRow = Math.max(2, Math.ceil(Math.sqrt(componentEntities.length)));
      let currentX = originX;
      let maxRowH = 0;
      let colCount = 0;
      for (const ent of componentEntities) {
        const w = entityTextW.get(ent.id) + 2 * pad2 + 2;
        const h = entityBoxH.get(ent.id);
        if (colCount >= maxPerRow) {
          currentY += maxRowH + vGap;
          currentX = originX;
          maxRowH = 0;
          colCount = 0;
        }
        placed.set(ent.id, {
          entity: ent,
          sections: entitySections.get(ent.id),
          x: currentX,
          y: currentY,
          width: w,
          height: h
        });
        currentX += w + hGap;
        maxRowH = Math.max(maxRowH, h);
        colCount++;
      }
      currentY += maxRowH + componentGap;
    }
    let layoutW = 0;
    let layoutH = 0;
    for (const p of placed.values()) {
      layoutW = Math.max(layoutW, p.x + p.width);
      layoutH = Math.max(layoutH, p.y + p.height);
    }
    const W = layoutW + 4 + maxLabelW + 2;
    const GH = layoutH + 4 + maxLabelH + 1;
    const cellOf = (x, y) => y * W + x;
    const inBounds = (x, y) => x >= 0 && x < W && y >= 0 && y < GH;
    const box2 = new Uint8Array(W * GH);
    const ring = new Uint8Array(W * GH);
    const bits = new Uint8Array(W * GH);
    const solid = new Uint8Array(W * GH);
    const taken = new Uint8Array(W * GH);
    const halo = new Uint8Array(W * GH);
    const overlay = /* @__PURE__ */ new Map();
    for (const p of placed.values()) {
      for (let y = p.y - 1; y <= p.y + p.height; y++) {
        for (let x = p.x - 1; x <= p.x + p.width; x++) {
          if (!inBounds(x, y)) continue;
          const inside = x >= p.x && x < p.x + p.width && y >= p.y && y < p.y + p.height;
          if (inside) box2[cellOf(x, y)] = 1;
          else ring[cellOf(x, y)] = 1;
        }
      }
    }
    function portsOf(id, sides) {
      const p = placed.get(id);
      const dividers = entityDividers.get(id);
      const midX = p.x + Math.floor(p.width / 2);
      const midY = p.y + Math.floor(p.height / 2);
      const ports = [];
      for (const side of sides) {
        const dir = SIDE_DIR[side];
        const horizontal = dir < 2;
        const from = horizontal ? p.y + 1 : p.x + 1;
        const to = horizontal ? p.y + p.height - 2 : p.x + p.width - 2;
        for (let t = from; t <= to; t++) {
          if (horizontal && dividers.has(t - p.y)) continue;
          const nx = horizontal ? side === "right" ? p.x + p.width : p.x - 1 : t;
          const ny = horizontal ? t : side === "bottom" ? p.y + p.height : p.y - 1;
          const fx = nx + DX[dir];
          const fy = ny + DY[dir];
          const sx = fx + DX[dir];
          const sy = fy + DY[dir];
          if (!inBounds(nx, ny) || !inBounds(fx, fy) || !inBounds(sx, sy)) continue;
          const near2 = cellOf(nx, ny);
          const far = cellOf(fx, fy);
          const start = cellOf(sx, sy);
          if (box2[near2] || taken[near2] || bits[near2] || halo[near2]) continue;
          if (box2[far] || ring[far] || taken[far] || bits[far] || halo[far]) continue;
          if (box2[start] || ring[start] || taken[start] || bits[start] || halo[start]) continue;
          if (besideLine(fx, fy, near2, dir) || besideLine(sx, sy, far, dir)) continue;
          const ax = horizontal ? 0 : 1;
          const ay = horizontal ? 1 : 0;
          if (inBounds(nx - ax, ny - ay) && taken[cellOf(nx - ax, ny - ay)] === 1 || inBounds(nx + ax, ny + ay) && taken[cellOf(nx + ax, ny + ay)] === 1) continue;
          const cost = horizontal ? Math.abs(t - midY) * 2 : Math.abs(t - midX);
          ports.push({ side, near: near2, far, start, dir, cost });
        }
      }
      return ports;
    }
    function besideLine(x, y, from, dir) {
      for (let d = 0; d < 4; d++) {
        const ax = x + DX[d];
        const ay = y + DY[d];
        if (!inBounds(ax, ay)) continue;
        const c = cellOf(ax, ay);
        if (c === from || !bits[c]) continue;
        if (d === dir && bits[c] === (d < 2 ? UP | DOWN : LEFT | RIGHT)) continue;
        return true;
      }
      return false;
    }
    function route(from, to) {
      const n = W * GH * 4;
      const dist2 = new Float64Array(n).fill(Infinity);
      const prev = new Int32Array(n).fill(-1);
      const origin = new Int32Array(n).fill(-1);
      const heap = new MinHeap2();
      for (const [i, port] of from.entries()) {
        const id = port.start * 4 + port.dir;
        if (port.cost < dist2[id]) {
          dist2[id] = port.cost;
          origin[id] = i;
          heap.push([port.cost, id]);
        }
      }
      const goalsAt = /* @__PURE__ */ new Map();
      for (const [i, port] of to.entries()) {
        const id = port.start * 4 + OPPOSITE[port.dir];
        goalsAt.set(id, [...goalsAt.get(id) ?? [], i]);
      }
      const finishFrom = new Int32Array(to.length).fill(-1);
      const finishCost = new Float64Array(to.length).fill(Infinity);
      while (heap.size > 0) {
        const [cost, id] = heap.pop();
        if (id < 0) {
          const gi = -1 - id;
          const cells = [];
          for (let cur = finishFrom[gi]; cur >= 0; cur = prev[cur]) cells.push(cur >> 2);
          cells.reverse();
          return { a: from[origin[finishFrom[gi]]], b: to[gi], cells, cost };
        }
        if (cost > dist2[id]) continue;
        const goals = goalsAt.get(id);
        if (goals) {
          const a = from[origin[id]];
          for (const gi of goals) {
            const b = to[gi];
            if (a.near === b.near || a.near === b.far || a.far === b.near || a.far === b.far || a.start === b.far || a.far === b.start) continue;
            const total = cost + b.cost;
            if (total < finishCost[gi]) {
              finishCost[gi] = total;
              finishFrom[gi] = id;
              heap.push([total, -1 - gi]);
            }
          }
        }
        const cell = id >> 2;
        const dir = id & 3;
        const x = cell % W;
        const y = (cell - x) / W;
        for (let nd = 0; nd < 4; nd++) {
          if (nd === OPPOSITE[dir]) continue;
          const turn = nd !== dir;
          if (turn && bits[cell]) continue;
          const nx = x + DX[nd];
          const ny = y + DY[nd];
          if (!inBounds(nx, ny)) continue;
          const next = cellOf(nx, ny);
          if (box2[next] || ring[next] || taken[next] || halo[next]) continue;
          const b = bits[next];
          if (b && b !== (nd < 2 ? UP | DOWN : LEFT | RIGHT)) continue;
          if (!b && besideLine(nx, ny, cell, nd)) continue;
          const nid = next * 4 + nd;
          const ncost = cost + 1 + (turn ? TURN_COST : 0) + (b ? CROSS_COST : 0);
          if (ncost < dist2[nid]) {
            dist2[nid] = ncost;
            prev[nid] = id;
            origin[nid] = origin[id];
            heap.push([ncost, nid]);
          }
        }
      }
      return null;
    }
    function placeLabel(path, textLines) {
      const lw = Math.max(...textLines.map((l) => l.length));
      const lh = textLines.length;
      const lineAt = (x, y, mask) => inBounds(x, y) && (bits[cellOf(x, y)] & mask) !== 0;
      const fits = (x0, y0, side) => {
        for (let y = y0; y < y0 + lh; y++) {
          for (let x = x0; x < x0 + lw; x++) {
            if (!inBounds(x, y)) return false;
            const c = cellOf(x, y);
            if (box2[c] || bits[c] || taken[c]) return false;
          }
          if (inBounds(x0 - 1, y) && taken[cellOf(x0 - 1, y)] === 2) return false;
          if (inBounds(x0 + lw, y) && taken[cellOf(x0 + lw, y)] === 2) return false;
          if (side === "left" && (lineAt(x0 - 1, y, 15) || lineAt(x0 + lw, y, UP | DOWN))) return false;
          if (side === "right" && (lineAt(x0 + lw, y, 15) || lineAt(x0 - 1, y, UP | DOWN))) return false;
        }
        for (let x = x0; x < x0 + lw; x++) {
          if (side === "above" && lineAt(x, y0 + lh, LEFT | RIGHT)) return false;
          if (side === "below" && lineAt(x, y0 - 1, LEFT | RIGHT)) return false;
        }
        return true;
      };
      const put = (x0, y0, align) => {
        for (let y = y0 - 1; y <= y0 + lh; y++) {
          for (let x = x0 - 1; x <= x0 + lw; x++) {
            if (!inBounds(x, y)) continue;
            if (y >= y0 && y < y0 + lh && x >= x0 && x < x0 + lw) taken[cellOf(x, y)] = 2;
            else halo[cellOf(x, y)] = 1;
          }
        }
        textLines.forEach((line2, i) => {
          const pad3 = align === "center" ? Math.floor((lw - line2.length) / 2) : align === "right" ? lw - line2.length : 0;
          for (let j = 0; j < line2.length; j++) {
            overlay.set(cellOf(x0 + pad3 + j, y0 + i), { ch: line2[j], role: "text" });
          }
        });
      };
      const mid = (path.length - 1) / 2;
      const order2 = path.map((_, i) => i).sort((i, j) => Math.abs(i - mid) - Math.abs(j - mid) || i - j);
      for (const i of order2) {
        const x = path[i] % W;
        const y = (path[i] - x) / W;
        const other = path[i < path.length - 1 ? i + 1 : i - 1];
        const horizontal = Math.floor(other / W) === y;
        if (horizontal) {
          const step = other % W - x;
          const cx = Math.abs(mid - i) <= 0.5 ? x + (mid - i) * (i < path.length - 1 ? step : -step) : x;
          for (const [y0, side] of [[y + 1, "above"], [y - lh, "below"]]) {
            for (let k = 0; k <= Math.ceil(lw / 2); k++) {
              for (const s of k === 0 ? [0] : [k, -k]) {
                const x0 = Math.round(cx - lw / 2) + s;
                if (fits(x0, y0, side)) {
                  put(x0, y0, "center");
                  return true;
                }
              }
            }
          }
        } else {
          const y0 = y - Math.floor((lh - 1) / 2);
          if (fits(x + 2, y0, "left")) {
            put(x + 2, y0, "left");
            return true;
          }
          if (fits(x - 1 - lw, y0, "right")) {
            put(x - 1 - lw, y0, "right");
            return true;
          }
        }
      }
      return false;
    }
    const centerOf = (p) => [p.x + p.width / 2, p.y + p.height / 2];
    const order = diagram.relationships.map((rel, i) => ({ rel, i })).filter(({ rel }) => placed.has(rel.entity1) && placed.has(rel.entity2)).map(({ rel, i }) => {
      const [x1, y1] = centerOf(placed.get(rel.entity1));
      const [x2, y2] = centerOf(placed.get(rel.entity2));
      return { rel, i, d: rel.entity1 === rel.entity2 ? Infinity : Math.abs(x1 - x2) + Math.abs(y1 - y2) };
    }).sort((a, b) => a.d - b.d || a.i - b.i);
    for (const { rel, i } of order) {
      const allSides = ["right", "left", "bottom", "top"];
      let found = null;
      if (rel.entity1 === rel.entity2) {
        let best = Infinity;
        for (const side of allSides) {
          const r13 = route(portsOf(rel.entity1, [side]), portsOf(rel.entity2, allSides.filter((s) => s !== side)));
          if (r13 && r13.cost < best) {
            best = r13.cost;
            found = r13;
          }
        }
      } else {
        found = route(portsOf(rel.entity1, allSides), portsOf(rel.entity2, allSides));
      }
      if (!found) {
        if (force) continue;
        return null;
      }
      const { a, b, cells } = found;
      const path = [a.near, a.far, ...cells, b.far, b.near];
      for (let k = 0; k + 1 < path.length; k++) {
        const c1 = path[k];
        const c2 = path[k + 1];
        const d = c2 - c1 === 1 ? 0 : c2 - c1 === -1 ? 1 : c2 > c1 ? 2 : 3;
        bits[c1] |= DIR_BIT[d];
        bits[c2] |= DIR_BIT[OPPOSITE[d]];
        if (rel.identifying) {
          solid[c1] = 1;
          solid[c2] = 1;
        }
      }
      for (const [port, card] of [[a, rel.cardinality1], [b, rel.cardinality2]]) {
        const [nearCh, farCh] = getCrowsFootChars(card, useAscii, port.side);
        taken[port.near] = 1;
        taken[port.far] = 1;
        overlay.set(port.near, { ch: nearCh, role: "arrow" });
        if (farCh) overlay.set(port.far, { ch: farCh, role: "arrow" });
      }
      const textLines = labelLines[i];
      if (textLines.length > 0 && !placeLabel(path, textLines) && !force) return null;
    }
    let minX = W;
    let minY2 = GH;
    let maxX2 = 0;
    let maxY2 = 0;
    for (let c = 0; c < W * GH; c++) {
      if (box2[c] || bits[c] || overlay.has(c)) {
        minX = Math.min(minX, c % W);
        minY2 = Math.min(minY2, Math.floor(c / W));
        maxX2 = Math.max(maxX2, c % W);
        maxY2 = Math.max(maxY2, Math.floor(c / W));
      }
    }
    const canvas = mkCanvas(maxX2 - minX, maxY2 - minY2);
    const rc = mkRoleCanvas(maxX2 - minX, maxY2 - minY2);
    function setC(gx, gy, ch, role) {
      const x = gx - minX;
      const y = gy - minY2;
      if (x >= 0 && x < canvas.length && y >= 0 && y < (canvas[0]?.length ?? 0)) {
        canvas[x][y] = ch;
        setRole(rc, x, y, role);
      }
    }
    for (const p of placed.values()) {
      const boxCanvas = drawMultiBox(p.sections, useAscii, pad2);
      for (let bx = 0; bx < boxCanvas.length; bx++) {
        for (let by = 0; by < boxCanvas[0].length; by++) {
          const ch = boxCanvas[bx][by];
          if (ch !== " ") setC(p.x + bx, p.y + by, ch, classifyBoxChar2(ch));
        }
      }
    }
    const H = useAscii ? "-" : "\u2500";
    const V = useAscii ? "|" : "\u2502";
    const dashH = useAscii ? "." : "\u254C";
    const dashV = useAscii ? ":" : "\u250A";
    const corners = {
      [UP | RIGHT]: "\u2514",
      [UP | LEFT]: "\u2518",
      [DOWN | RIGHT]: "\u250C",
      [DOWN | LEFT]: "\u2510"
    };
    for (let c = 0; c < W * GH; c++) {
      const b = bits[c];
      if (!b) continue;
      const x = c % W;
      const y = Math.floor(c / W);
      const v = b & (UP | DOWN);
      const h = b & (LEFT | RIGHT);
      if (!h) setC(x, y, solid[c] ? V : dashV, "line");
      else if (!v) setC(x, y, solid[c] ? H : dashH, "line");
      else setC(x, y, useAscii ? "+" : corners[b] ?? "\u253C", "corner");
    }
    for (const [c, { ch, role }] of overlay) setC(c % W, Math.floor(c / W), ch, role);
    return canvasToString(canvas, { roleCanvas: rc, colorMode, theme });
  }
}

// src/xychart/parser.ts
function parseXYChart(lines) {
  const xAxis = {};
  const yAxis = {};
  const series = [];
  let title;
  let horizontal = false;
  for (const line2 of lines) {
    if (/^xychart(-beta)?\b/i.test(line2)) {
      if (/\bhorizontal\b/i.test(line2)) horizontal = true;
      continue;
    }
    const titleMatch = line2.match(/^title\s+"([^"]+)"/);
    if (titleMatch) {
      title = titleMatch[1];
      continue;
    }
    const xCatMatch = line2.match(/^x-axis\s+(?:"([^"]*)"\s*)?\[([^\]]+)\]/);
    if (xCatMatch) {
      if (xCatMatch[1]) xAxis.title = xCatMatch[1];
      xAxis.categories = xCatMatch[2].split(",").map((s) => s.trim());
      continue;
    }
    const xRangeMatch = line2.match(/^x-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*-->\s*(-?\d+(?:\.\d+)?)/);
    if (xRangeMatch) {
      if (xRangeMatch[1]) xAxis.title = xRangeMatch[1];
      xAxis.range = { min: parseFloat(xRangeMatch[2]), max: parseFloat(xRangeMatch[3]) };
      continue;
    }
    const yRangeMatch = line2.match(/^y-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*-->\s*(-?\d+(?:\.\d+)?)/);
    if (yRangeMatch) {
      if (yRangeMatch[1]) yAxis.title = yRangeMatch[1];
      yAxis.range = { min: parseFloat(yRangeMatch[2]), max: parseFloat(yRangeMatch[3]) };
      continue;
    }
    const yTitleOnly = line2.match(/^y-axis\s+"([^"]+)"\s*$/);
    if (yTitleOnly) {
      yAxis.title = yTitleOnly[1];
      continue;
    }
    const barMatch = line2.match(/^bar\s+\[([^\]]+)\]/);
    if (barMatch) {
      series.push({ type: "bar", data: parseNumericArray(barMatch[1]) });
      continue;
    }
    const lineMatch = line2.match(/^line\s+\[([^\]]+)\]/);
    if (lineMatch) {
      series.push({ type: "line", data: parseNumericArray(lineMatch[1]) });
      continue;
    }
  }
  if (!yAxis.range && series.length > 0) {
    const allValues = series.flatMap((s) => s.data);
    let min = Math.min(...allValues);
    let max = Math.max(...allValues);
    const span = max - min || 1;
    min = min - span * 0.1;
    max = max + span * 0.1;
    if (min > 0 && min < span * 0.5) min = 0;
    yAxis.range = { min, max };
  }
  if (!yAxis.range) {
    yAxis.range = { min: 0, max: 100 };
  }
  return { title, horizontal, xAxis, yAxis, series };
}
function parseNumericArray(str) {
  return str.split(",").map((s) => parseFloat(s.trim()));
}

// src/xychart/colors.ts
var CHART_ACCENT_FALLBACK = "#3b82f6";
function hexToHsl(hex) {
  const h = hex.replace("#", "");
  const ri = parseInt(h.substring(0, 2), 16) / 255;
  const gi = parseInt(h.substring(2, 4), 16) / 255;
  const bi = parseInt(h.substring(4, 6), 16) / 255;
  const max = Math.max(ri, gi, bi);
  const min = Math.min(ri, gi, bi);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l * 100];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let hue;
  if (max === ri) hue = ((gi - bi) / d + (gi < bi ? 6 : 0)) / 6;
  else if (max === gi) hue = ((bi - ri) / d + 2) / 6;
  else hue = ((ri - gi) / d + 4) / 6;
  return [hue * 360, s * 100, l * 100];
}
function hslToHex(h, s, l) {
  const si = s / 100;
  const li = l / 100;
  const c = (1 - Math.abs(2 * li - 1)) * si;
  const x = c * (1 - Math.abs(h / 60 % 2 - 1));
  const m = li - c / 2;
  let r13, g, b;
  if (h < 60) {
    r13 = c;
    g = x;
    b = 0;
  } else if (h < 120) {
    r13 = x;
    g = c;
    b = 0;
  } else if (h < 180) {
    r13 = 0;
    g = c;
    b = x;
  } else if (h < 240) {
    r13 = 0;
    g = x;
    b = c;
  } else if (h < 300) {
    r13 = x;
    g = 0;
    b = c;
  } else {
    r13 = c;
    g = 0;
    b = x;
  }
  const toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r13)}${toHex(g)}${toHex(b)}`;
}
function isValidHex(color) {
  return /^#[0-9a-fA-F]{6}$/.test(color);
}
function isDarkBackground(bgHex) {
  return hexToHsl(bgHex)[2] < 50;
}
function getSeriesColor(index, accentColor, bgColor) {
  if (index === 0) return accentColor;
  const safeAccent = isValidHex(accentColor) ? accentColor : CHART_ACCENT_FALLBACK;
  const safeBg = bgColor && isValidHex(bgColor) ? bgColor : void 0;
  const [h, s] = hexToHsl(safeAccent);
  const chartS = Math.max(55, Math.min(85, s));
  const tier = Math.ceil(index / 2);
  const oddIndex = index % 2 === 1;
  const dark = safeBg && isDarkBackground(safeBg) ? !oddIndex : oddIndex;
  const l = dark ? Math.max(25, 48 - tier * 13) : Math.min(78, 55 + tier * 11);
  const hShift = (dark ? -8 : 12) * tier;
  const newH = ((h + hShift) % 360 + 360) % 360;
  return hslToHex(newH, chartS, l);
}

// src/ascii/xychart.ts
var PLOT_WIDTH = 60;
var PLOT_HEIGHT = 20;
var UNI = {
  hLine: "\u2500",
  vLine: "\u2502",
  origin: "\u253C",
  yTick: "\u2524",
  xTick: "\u252C",
  bar: "\u2588",
  grid: "\xB7",
  cornerTL: "\u256D",
  // top-left: down+right
  cornerTR: "\u256E",
  // top-right: down+left
  cornerBL: "\u2570",
  // bottom-left: up+right
  cornerBR: "\u256F"
  // bottom-right: up+left
};
var ASC = {
  hLine: "-",
  vLine: "|",
  origin: "+",
  yTick: "+",
  xTick: "+",
  bar: "#",
  grid: ".",
  cornerTL: "+",
  cornerTR: "+",
  cornerBL: "+",
  cornerBR: "+"
};
function getSeriesColors(total, theme) {
  const accent = theme.accent ?? CHART_ACCENT_FALLBACK;
  if (total <= 1) return [accent];
  return Array.from({ length: total }, (_, i) => getSeriesColor(i, accent, theme.bg));
}
function roleToHex(role, theme) {
  switch (role) {
    case "text":
      return theme.fg;
    case "border":
      return theme.border;
    case "line":
      return theme.line;
    case "arrow":
      return theme.arrow;
    case "corner":
      return theme.corner ?? theme.line;
    case "junction":
      return theme.junction ?? theme.border;
    default:
      return theme.fg;
  }
}
function renderXYChartAscii(text7, config, colorMode, theme) {
  const lines = text7.split("\n").map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%"));
  const chart = parseXYChart(lines);
  const ch = config.useAscii ? ASC : UNI;
  if (chart.horizontal) {
    return renderHorizontal(chart, ch, colorMode, theme);
  }
  return renderVertical(chart, ch, colorMode, theme);
}
function renderVertical(chart, ch, colorMode, theme) {
  const dataCount = getDataCount(chart);
  if (dataCount === 0) return "";
  const yRange = chart.yAxis.range;
  const yTicks = niceTickValues(yRange.min, yRange.max);
  const yLabels = yTicks.map((v) => formatTickValue(v));
  const yGutter = Math.max(...yLabels.map((l) => l.length)) + 1;
  const plotW = Math.max(PLOT_WIDTH, dataCount * 6);
  const plotH = PLOT_HEIGHT;
  const bandW = Math.floor(plotW / dataCount);
  const catLabels = getCategoryLabels(chart, dataCount);
  const hasTitle = !!chart.title;
  const hasXTitle = !!chart.xAxis.title;
  const hasLegend = chart.series.length > 1;
  const titleRow = hasTitle ? 0 : -1;
  const plotTop = (hasTitle ? 2 : 0) + (hasLegend ? 1 : 0);
  const plotLeft = yGutter + 1;
  const totalW = plotLeft + bandW * dataCount + 2;
  const xAxisRow = plotTop + plotH;
  const xLabelRow = xAxisRow + 1;
  const xTitleRow = hasXTitle ? xLabelRow + 1 : -1;
  const totalH = xLabelRow + 1 + (hasXTitle ? 1 : 0) + (hasLegend && !hasTitle ? 0 : 0);
  const canvas = createCanvas(totalW, totalH);
  const roles = createRoleCanvas(totalW, totalH);
  const hexColors = createHexCanvas(totalW, totalH);
  const seriesColors = getSeriesColors(chart.series.length, theme);
  const valueToRow = (v) => {
    const t = (v - yRange.min) / (yRange.max - yRange.min || 1);
    return Math.round(t * (plotH - 1));
  };
  const bandCenter = (i) => plotLeft + Math.floor(bandW * (i + 0.5));
  if (hasTitle && titleRow >= 0) {
    writeText(canvas, roles, titleRow, Math.floor(totalW / 2 - chart.title.length / 2), chart.title, "text");
  }
  if (hasLegend) {
    const legendRow = hasTitle ? 1 : 0;
    drawLegend(canvas, roles, hexColors, chart, legendRow, totalW, ch, seriesColors);
  }
  for (let row = 0; row < plotH; row++) {
    const displayRow = plotTop + (plotH - 1 - row);
    set(canvas, roles, displayRow, plotLeft - 1, ch.vLine, "border");
  }
  set(canvas, roles, xAxisRow, plotLeft - 1, ch.origin, "border");
  for (const tick of yTicks) {
    const row = valueToRow(tick);
    if (row < 0 || row >= plotH) continue;
    const displayRow = plotTop + (plotH - 1 - row);
    const label = formatTickValue(tick);
    set(canvas, roles, displayRow, plotLeft - 1, row === 0 ? ch.origin : ch.yTick, "border");
    const labelStart = yGutter - label.length;
    writeText(canvas, roles, displayRow, Math.max(0, labelStart), label, "text");
  }
  for (let c = plotLeft; c < plotLeft + bandW * dataCount; c++) {
    set(canvas, roles, xAxisRow, c, ch.hLine, "border");
  }
  for (let i = 0; i < dataCount; i++) {
    const cx = bandCenter(i);
    set(canvas, roles, xAxisRow, cx, ch.xTick, "border");
    const label = catLabels[i];
    const labelStart = cx - Math.floor(label.length / 2);
    writeText(canvas, roles, xLabelRow, Math.max(0, labelStart), label, "text");
  }
  if (hasXTitle && xTitleRow >= 0) {
    const title = chart.xAxis.title;
    writeText(canvas, roles, xTitleRow, Math.floor(totalW / 2 - title.length / 2), title, "text");
  }
  for (const tick of yTicks) {
    const row = valueToRow(tick);
    if (row < 0 || row >= plotH) continue;
    const displayRow = plotTop + (plotH - 1 - row);
    for (let c = plotLeft; c < plotLeft + bandW * dataCount; c++) {
      if (get(canvas, displayRow, c) === " ") {
        set(canvas, roles, displayRow, c, ch.grid, "line");
      }
    }
  }
  const barEntries = [];
  for (let si = 0; si < chart.series.length; si++) {
    if (chart.series[si].type === "bar") barEntries.push({ data: chart.series[si].data, globalIdx: si });
  }
  if (barEntries.length > 0) {
    const barCount = barEntries.length;
    const usable = Math.max(1, bandW - 2);
    const singleBarW = Math.max(1, Math.min(Math.floor(usable / barCount), 8));
    const groupW = singleBarW * barCount + (barCount - 1);
    const baseRow = valueToRow(Math.max(0, yRange.min));
    for (let bIdx = 0; bIdx < barEntries.length; bIdx++) {
      const entry = barEntries[bIdx];
      const hexColor = seriesColors[entry.globalIdx];
      for (let i = 0; i < entry.data.length; i++) {
        const cx = bandCenter(i);
        const groupLeft = cx - Math.floor(groupW / 2);
        const bx = groupLeft + bIdx * (singleBarW + 1);
        const valRow = valueToRow(entry.data[i]);
        const fromRow = Math.min(baseRow, valRow);
        const toRow = Math.max(baseRow, valRow);
        for (let row = fromRow; row <= toRow; row++) {
          const displayRow = plotTop + (plotH - 1 - row);
          for (let c = bx; c < bx + singleBarW; c++) {
            set(canvas, roles, displayRow, c, ch.bar, "arrow", hexColors, hexColor);
          }
        }
      }
    }
  }
  const lineEntries = [];
  for (let si = 0; si < chart.series.length; si++) {
    if (chart.series[si].type === "line") lineEntries.push({ data: chart.series[si].data, globalIdx: si });
  }
  for (const entry of lineEntries) {
    if (entry.data.length === 0) continue;
    const hexColor = seriesColors[entry.globalIdx];
    drawStaircaseLine(canvas, roles, entry.data, bandCenter, valueToRow, plotTop, plotH, plotLeft, bandW * dataCount, ch, hexColors, hexColor);
  }
  return canvasToString2(canvas, roles, hexColors, colorMode, theme);
}
function renderHorizontal(chart, ch, colorMode, theme) {
  const dataCount = getDataCount(chart);
  if (dataCount === 0) return "";
  const yRange = chart.yAxis.range;
  const valueTicks = niceTickValues(yRange.min, yRange.max);
  const catLabels = getCategoryLabels(chart, dataCount);
  const catGutter = Math.max(...catLabels.map((l) => l.length)) + 1;
  const plotW = Math.max(PLOT_WIDTH, 40);
  const bandH = Math.max(2, Math.floor(PLOT_HEIGHT / dataCount));
  const plotH = bandH * dataCount;
  const hasTitle = !!chart.title;
  const hasYTitle = !!chart.yAxis.title;
  const hasLegend = chart.series.length > 1;
  const plotTop = (hasTitle ? 2 : 0) + (hasLegend ? 1 : 0);
  const plotLeft = catGutter + 1;
  const totalW = plotLeft + plotW + 2;
  const totalH = plotTop + plotH + 2 + (hasYTitle ? 1 : 0);
  const xAxisRow = plotTop + plotH;
  const canvas = createCanvas(totalW, totalH);
  const roles = createRoleCanvas(totalW, totalH);
  const hexColors = createHexCanvas(totalW, totalH);
  const seriesColors = getSeriesColors(chart.series.length, theme);
  const valueToCol = (v) => {
    const t = (v - yRange.min) / (yRange.max - yRange.min || 1);
    return plotLeft + Math.round(t * (plotW - 1));
  };
  const bandMid = (i) => plotTop + Math.floor(bandH * (i + 0.5));
  if (hasTitle) {
    writeText(canvas, roles, 0, Math.floor(totalW / 2 - chart.title.length / 2), chart.title, "text");
  }
  if (hasLegend) {
    const legendRow = hasTitle ? 1 : 0;
    drawLegend(canvas, roles, hexColors, chart, legendRow, totalW, ch, seriesColors);
  }
  for (let r13 = plotTop; r13 < plotTop + plotH; r13++) {
    set(canvas, roles, r13, plotLeft - 1, ch.vLine, "border");
  }
  set(canvas, roles, xAxisRow, plotLeft - 1, ch.origin, "border");
  for (let i = 0; i < dataCount; i++) {
    const my = bandMid(i);
    const label = catLabels[i];
    const labelStart = catGutter - label.length;
    writeText(canvas, roles, my, Math.max(0, labelStart), label, "text");
  }
  for (let c = plotLeft; c < plotLeft + plotW; c++) {
    set(canvas, roles, xAxisRow, c, ch.hLine, "border");
  }
  for (const tick of valueTicks) {
    const cx = valueToCol(tick);
    if (cx < plotLeft || cx >= plotLeft + plotW) continue;
    set(canvas, roles, xAxisRow, cx, ch.xTick, "border");
    const label = formatTickValue(tick);
    writeText(canvas, roles, xAxisRow + 1, cx - Math.floor(label.length / 2), label, "text");
  }
  if (hasYTitle) {
    const title = chart.yAxis.title;
    writeText(canvas, roles, totalH - 1, Math.floor(totalW / 2 - title.length / 2), title, "text");
  }
  for (const tick of valueTicks) {
    const cx = valueToCol(tick);
    if (cx < plotLeft || cx >= plotLeft + plotW) continue;
    for (let r13 = plotTop; r13 < plotTop + plotH; r13++) {
      if (get(canvas, r13, cx) === " ") {
        set(canvas, roles, r13, cx, ch.grid, "line");
      }
    }
  }
  const barEntries = [];
  for (let si = 0; si < chart.series.length; si++) {
    if (chart.series[si].type === "bar") barEntries.push({ data: chart.series[si].data, globalIdx: si });
  }
  if (barEntries.length > 0) {
    const barCount = barEntries.length;
    const singleBarH = 1;
    const groupH = singleBarH * barCount + (barCount - 1);
    const baseCol = valueToCol(Math.max(0, yRange.min));
    for (let bIdx = 0; bIdx < barEntries.length; bIdx++) {
      const entry = barEntries[bIdx];
      const hexColor = seriesColors[entry.globalIdx];
      for (let i = 0; i < entry.data.length; i++) {
        const my = bandMid(i);
        const groupTop = my - Math.floor(groupH / 2);
        const by = groupTop + bIdx * (singleBarH + 1);
        const valCol = valueToCol(entry.data[i]);
        const fromCol = Math.min(baseCol, valCol);
        const toCol = Math.max(baseCol, valCol);
        for (let r13 = by; r13 < by + singleBarH; r13++) {
          for (let c = fromCol; c <= toCol; c++) {
            set(canvas, roles, r13, c, ch.bar, "arrow", hexColors, hexColor);
          }
        }
      }
    }
  }
  const lineEntries = [];
  for (let si = 0; si < chart.series.length; si++) {
    if (chart.series[si].type === "line") lineEntries.push({ data: chart.series[si].data, globalIdx: si });
  }
  for (const entry of lineEntries) {
    if (entry.data.length === 0) continue;
    const hexColor = seriesColors[entry.globalIdx];
    drawHorizontalStaircaseLine(canvas, roles, entry.data, bandMid, valueToCol, plotTop, plotH, plotLeft, plotW, ch, hexColors, hexColor);
  }
  return canvasToString2(canvas, roles, hexColors, colorMode, theme);
}
function drawStaircaseLine(canvas, roles, data, bandCenter, valueToRow, plotTop, plotH, plotLeft, plotTotalW, ch, hexCanvas, hexColor) {
  if (data.length === 0) return;
  const points = data.map((v, i) => ({
    col: bandCenter(i),
    row: valueToRow(v)
  }));
  const drawAt = (col, row, char) => {
    const displayRow = plotTop + (plotH - 1 - row);
    if (displayRow >= 0 && col >= plotLeft && col < plotLeft + plotTotalW) {
      set(canvas, roles, displayRow, col, char, "arrow", hexCanvas, hexColor);
    }
  };
  if (points.length === 1) {
    drawAt(points[0].col, points[0].row, ch.hLine);
    return;
  }
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    if (p1.row === p2.row) {
      for (let c = p1.col; c <= p2.col; c++) {
        drawAt(c, p1.row, ch.hLine);
      }
      continue;
    }
    const midCol = Math.round((p1.col + p2.col) / 2);
    const goingUp = p2.row > p1.row;
    for (let c = p1.col; c < midCol; c++) {
      drawAt(c, p1.row, ch.hLine);
    }
    if (goingUp) {
      drawAt(midCol, p1.row, ch.cornerBR);
    } else {
      drawAt(midCol, p1.row, ch.cornerTR);
    }
    const minRow = Math.min(p1.row, p2.row);
    const maxRow = Math.max(p1.row, p2.row);
    for (let row = minRow + 1; row < maxRow; row++) {
      drawAt(midCol, row, ch.vLine);
    }
    if (goingUp) {
      drawAt(midCol, p2.row, ch.cornerTL);
    } else {
      drawAt(midCol, p2.row, ch.cornerBL);
    }
    for (let c = midCol + 1; c <= p2.col; c++) {
      drawAt(c, p2.row, ch.hLine);
    }
    if (i === 0) {
      const leadStart = Math.max(plotLeft, p1.col - Math.floor((p2.col - p1.col) / 4));
      for (let c = leadStart; c < p1.col; c++) {
        drawAt(c, p1.row, ch.hLine);
      }
    }
    if (i === points.length - 2) {
      const trailEnd = Math.min(plotLeft + plotTotalW - 1, p2.col + Math.floor((p2.col - p1.col) / 4));
      for (let c = p2.col + 1; c <= trailEnd; c++) {
        drawAt(c, p2.row, ch.hLine);
      }
    }
  }
}
function drawHorizontalStaircaseLine(canvas, roles, data, bandMid, valueToCol, plotTop, plotH, plotLeft, plotW, ch, hexCanvas, hexColor) {
  if (data.length === 0) return;
  const points = data.map((v, i) => ({
    row: bandMid(i),
    col: valueToCol(v)
  }));
  const drawAt = (row, col, char) => {
    if (row >= plotTop && row < plotTop + plotH && col >= plotLeft && col < plotLeft + plotW) {
      set(canvas, roles, row, col, char, "arrow", hexCanvas, hexColor);
    }
  };
  if (points.length === 1) {
    drawAt(points[0].row, points[0].col, ch.vLine);
    return;
  }
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    if (p1.col === p2.col) {
      for (let r13 = p1.row; r13 <= p2.row; r13++) {
        drawAt(r13, p1.col, ch.vLine);
      }
      continue;
    }
    const midRow = Math.round((p1.row + p2.row) / 2);
    const goingRight = p2.col > p1.col;
    for (let r13 = p1.row; r13 < midRow; r13++) {
      drawAt(r13, p1.col, ch.vLine);
    }
    if (goingRight) {
      drawAt(midRow, p1.col, ch.cornerBL);
    } else {
      drawAt(midRow, p1.col, ch.cornerBR);
    }
    const minCol = Math.min(p1.col, p2.col);
    const maxCol = Math.max(p1.col, p2.col);
    for (let c = minCol + 1; c < maxCol; c++) {
      drawAt(midRow, c, ch.hLine);
    }
    if (goingRight) {
      drawAt(midRow, p2.col, ch.cornerTR);
    } else {
      drawAt(midRow, p2.col, ch.cornerTL);
    }
    for (let r13 = midRow + 1; r13 <= p2.row; r13++) {
      drawAt(r13, p2.col, ch.vLine);
    }
  }
}
function drawLegend(canvas, roles, hexCanvas, chart, row, totalW, ch, seriesColors) {
  const items = [];
  let barIdx = 0, lineIdx = 0;
  for (let si = 0; si < chart.series.length; si++) {
    const s = chart.series[si];
    if (s.type === "bar") {
      items.push({ symbol: ch.bar, label: `Bar ${barIdx + 1}`, globalIdx: si });
      barIdx++;
    } else {
      items.push({ symbol: ch.hLine, label: `Line ${lineIdx + 1}`, globalIdx: si });
      lineIdx++;
    }
  }
  let totalLen = 0;
  for (let i = 0; i < items.length; i++) {
    if (i > 0) totalLen += 2;
    totalLen += 1 + 1 + items[i].label.length;
  }
  const startCol = Math.max(0, Math.floor(totalW / 2 - totalLen / 2));
  let col = startCol;
  for (let i = 0; i < items.length; i++) {
    if (i > 0) col += 2;
    const item = items[i];
    set(canvas, roles, row, col, item.symbol, "arrow", hexCanvas, seriesColors[item.globalIdx]);
    col += 1;
    col += 1;
    writeText(canvas, roles, row, col, item.label, "text");
    col += item.label.length;
  }
}
function createCanvas(width, height) {
  return Array.from({ length: width }, () => Array.from({ length: height }, () => " "));
}
function createRoleCanvas(width, height) {
  return Array.from({ length: width }, () => Array.from({ length: height }).fill(null));
}
function createHexCanvas(width, height) {
  return Array.from({ length: width }, () => Array.from({ length: height }).fill(null));
}
function set(canvas, roles, row, col, char, role, hexCanvas, hex) {
  if (col >= 0 && col < canvas.length && row >= 0 && row < canvas[0].length) {
    canvas[col][row] = char;
    roles[col][row] = role;
    if (hexCanvas && hex) hexCanvas[col][row] = hex;
  }
}
function get(canvas, row, col) {
  if (col >= 0 && col < canvas.length && row >= 0 && row < canvas[0].length) {
    return canvas[col][row];
  }
  return " ";
}
function writeText(canvas, roles, row, startCol, text7, role) {
  for (let i = 0; i < text7.length; i++) {
    set(canvas, roles, row, startCol + i, text7[i], role);
  }
}
function canvasToString2(canvas, roles, hexCanvas, colorMode, theme) {
  if (canvas.length === 0) return "";
  const height = canvas[0].length;
  const width = canvas.length;
  const lines = [];
  for (let row = 0; row < height; row++) {
    const chars = [];
    const rowRoles = [];
    const rowHex = [];
    for (let col = 0; col < width; col++) {
      chars.push(canvas[col][row]);
      rowRoles.push(roles[col][row]);
      rowHex.push(hexCanvas[col][row]);
    }
    let end = chars.length - 1;
    while (end >= 0 && chars[end] === " ") end--;
    if (end < 0) {
      lines.push("");
    } else {
      lines.push(colorizeRow(
        chars.slice(0, end + 1),
        rowRoles.slice(0, end + 1),
        rowHex.slice(0, end + 1),
        theme,
        colorMode
      ));
    }
  }
  while (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }
  return lines.join("\n");
}
function colorizeRow(chars, roles, hexOverrides, theme, mode) {
  if (mode === "none") return chars.join("");
  let result = "";
  let currentColor = null;
  let buffer = "";
  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    if (char === " ") {
      if (buffer.length > 0) {
        result += currentColor ? colorizeText(buffer, currentColor, mode) : buffer;
        buffer = "";
        currentColor = null;
      }
      result += " ";
      continue;
    }
    const hexOvr = hexOverrides[i] ?? null;
    const roleVal = roles[i] ?? null;
    const color = hexOvr ?? (roleVal ? roleToHex(roleVal, theme) : null);
    if (color === currentColor) {
      buffer += char;
    } else {
      if (buffer.length > 0) {
        result += currentColor ? colorizeText(buffer, currentColor, mode) : buffer;
      }
      buffer = char;
      currentColor = color;
    }
  }
  if (buffer.length > 0) {
    result += currentColor ? colorizeText(buffer, currentColor, mode) : buffer;
  }
  return result;
}
function getDataCount(chart) {
  if (chart.xAxis.categories) return chart.xAxis.categories.length;
  for (const s of chart.series) {
    if (s.data.length > 0) return s.data.length;
  }
  return 0;
}
function getCategoryLabels(chart, count) {
  if (chart.xAxis.categories) return chart.xAxis.categories;
  if (chart.xAxis.range) {
    const { min, max } = chart.xAxis.range;
    const step = count > 1 ? (max - min) / (count - 1) : 0;
    return Array.from({ length: count }, (_, i) => formatTickValue(min + step * i));
  }
  return Array.from({ length: count }, (_, i) => String(i + 1));
}
function niceTickValues(min, max) {
  const range = max - min;
  if (range <= 0) return [min];
  const rawInterval = range / 6;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawInterval)));
  const residual = rawInterval / magnitude;
  let niceInterval;
  if (residual <= 1.5) niceInterval = magnitude;
  else if (residual <= 3) niceInterval = 2 * magnitude;
  else if (residual <= 7) niceInterval = 5 * magnitude;
  else niceInterval = 10 * magnitude;
  const start = Math.ceil(min / niceInterval) * niceInterval;
  const ticks = [];
  for (let v = start; v <= max + niceInterval * 1e-3; v += niceInterval) {
    ticks.push(Math.round(v * 1e10) / 1e10);
  }
  return ticks;
}
function formatTickValue(v) {
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(Math.abs(v) < 10 ? 1 : 0);
}

// src/pie/parser.ts
function stripQuotes(text7) {
  return text7.length >= 2 && text7.startsWith('"') && text7.endsWith('"') ? text7.slice(1, -1) : text7;
}
function parsePieDiagram(lines) {
  const chart = { showData: false, slices: [] };
  for (const line2 of lines) {
    if (/^pie(?:\s|$)/i.test(line2)) {
      const rest = line2.replace(/^pie\s*/i, "").trim();
      if (rest) {
        if (/\bshowData\b/i.test(rest)) chart.showData = true;
        const titleAt = rest.search(/title\s+/i);
        if (titleAt !== -1) {
          chart.title = stripQuotes(rest.slice(titleAt).replace(/^title\s+/i, "").trim());
        } else if (!/^showData\s*$/i.test(rest)) {
          throw new Error(`Invalid pie diagram line: "${line2}"`);
        }
      }
      continue;
    }
    const titleMatch = line2.match(/^title\s+(.+)$/);
    if (titleMatch) {
      chart.title = stripQuotes(titleMatch[1].trim());
      continue;
    }
    const sliceMatch = line2.match(/^"([^"]+)"\s*:\s*(\d+(?:\.\d+)?)\s*$/);
    if (sliceMatch) {
      const slice = { label: sliceMatch[1], value: parseFloat(sliceMatch[2]) };
      chart.slices.push(slice);
      continue;
    }
    throw new Error(`Invalid pie diagram line: "${line2}"`);
  }
  if (chart.slices.length === 0) {
    throw new Error("Pie diagram requires at least one section");
  }
  return chart;
}

// src/ascii/pie.ts
var BAR_WIDTH = 20;
function renderPieAscii(text7, config, colorMode = "none", theme = { fg: "", border: "", line: "", arrow: "" }) {
  const lines = text7.split("\n").map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%"));
  const chart = parsePieDiagram(lines);
  const total = chart.slices.reduce((sum, s) => sum + s.value, 0);
  if (total <= 0) return "";
  const barChar2 = config.useAscii ? "#" : "\u2588";
  const maxLabel = Math.max(...chart.slices.map((s) => s.label.length));
  const fmtValue2 = (v) => Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100);
  const maxValue = Math.max(...chart.slices.map((s) => fmtValue2(s.value).length));
  const rows = [];
  if (chart.title) rows.push(chart.title, "");
  chart.slices.forEach((slice, i) => {
    const pct = Math.round(slice.value / total * 100);
    const barLen = Math.round(slice.value / total * BAR_WIDTH);
    const bar = barChar2.repeat(barLen).padEnd(BAR_WIDTH, " ");
    const accent = theme.accent ?? CHART_ACCENT_FALLBACK;
    const bg = theme.bg;
    const hex = i === 0 ? accent : getSeriesColor(i, accent, bg);
    const coloredBar = colorMode === "none" ? bar : colorizeText(bar, hex, colorMode);
    const label = slice.label.padEnd(maxLabel);
    const value = chart.showData ? `${fmtValue2(slice.value).padStart(maxValue)}  ` : "";
    rows.push(`${label}  ${coloredBar}  ${value}${pct}%`);
  });
  return rows.join("\n");
}

// src/timeline/parser.ts
function parseTimelineDiagram(lines) {
  const diagram = { direction: "LR", sections: [] };
  let current = null;
  const ensureSection = (name = "default") => {
    const section = { name, periods: [] };
    diagram.sections.push(section);
    current = section;
    return section;
  };
  for (const rawLine of lines) {
    const line2 = rawLine.trimEnd();
    if (/^timeline(?:\s|$)/i.test(line2)) {
      const dir = line2.match(/\bTD\b/i);
      if (dir) diagram.direction = "TD";
      continue;
    }
    const titleMatch = line2.match(/^title\s+(.+)$/);
    if (titleMatch) {
      diagram.title = titleMatch[1].trim();
      continue;
    }
    const sectionMatch = line2.match(/^section\s+(.+)$/);
    if (sectionMatch) {
      ensureSection(sectionMatch[1].trim());
      continue;
    }
    const contMatch = line2.match(/^\s*:\s*(.+)$/);
    if (contMatch) {
      const section = current ?? ensureSection();
      const last = section.periods[section.periods.length - 1];
      if (!last) throw new Error("Timeline event continuation requires a preceding time period");
      last.events.push(contMatch[1].trim());
      continue;
    }
    const periodMatch = line2.match(/^(.+?)\s*:\s*(.+)$/);
    if (periodMatch) {
      const section = current ?? ensureSection();
      const label = periodMatch[1].trim();
      const events = periodMatch[2].split(":").map((e) => e.trim()).filter(Boolean);
      section.periods.push({ label, events });
      continue;
    }
    const trimmed = line2.trim();
    if (trimmed.length > 0) {
      const section = current ?? ensureSection();
      if (/^\d{4}(?:\s*[–-]\s*\d{4})?$/.test(trimmed)) {
        const last = section.periods[section.periods.length - 1];
        if (!last || last.label !== trimmed) section.periods.push({ label: trimmed, events: [] });
      } else {
        const last = section.periods[section.periods.length - 1];
        if (last) last.events.push(trimmed);
        else section.periods.push({ label: trimmed, events: [] });
      }
    }
  }
  if (diagram.sections.length === 0) {
    diagram.sections.push({ name: "default", periods: [] });
  }
  return diagram;
}

// src/ascii/timeline.ts
function renderTimelineAscii(text7, config, colorMode = "none", theme = { fg: "", border: "", line: "", arrow: "" }) {
  const lines = text7.split("\n").map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%"));
  const diagram = parseTimelineDiagram(lines);
  const H = config.useAscii ? "-" : "\u2500";
  const V = config.useAscii ? "|" : "\u2502";
  const TL = config.useAscii ? "+" : "\u250C";
  const TR = config.useAscii ? "+" : "\u2510";
  const BL = config.useAscii ? "+" : "\u2514";
  const BR = config.useAscii ? "+" : "\u2518";
  const boxes = diagram.sections.map((section) => ({
    // The implicit default section has no heading, as in the SVG renderer
    heading: section.name === "default" ? void 0 : `${section.name}:`,
    periods: section.periods.map((period) => {
      if (period.events.length === 0) return [period.label];
      const lead = `${period.label} ${H} `;
      const indent = " ".repeat(lead.length);
      return period.events.map((event, i) => (i === 0 ? lead : indent) + event);
    })
  }));
  const contentW = Math.max(1, ...boxes.flatMap((b) => b.periods.flat().map((r13) => r13.length)));
  const accent = theme.accent ?? CHART_ACCENT_FALLBACK;
  const bg = theme.bg;
  const colored = (s, i) => {
    if (colorMode === "none") return s;
    const hex = i === 0 ? accent : getSeriesColor(i, accent, bg);
    return colorizeText(s, hex, colorMode);
  };
  const out = [];
  if (diagram.title) out.push(diagram.title, "");
  let colorIdx = -1;
  for (const box2 of boxes) {
    if (box2.heading) out.push(box2.heading);
    for (const rows of box2.periods) {
      colorIdx++;
      out.push(`${TL}${H.repeat(contentW + 2)}${TR}`);
      for (const row of rows) out.push(`${V} ${colored(row.padEnd(contentW), colorIdx)} ${V}`);
      out.push(`${BL}${H.repeat(contentW + 2)}${BR}`);
      out.push("");
    }
  }
  while (out.length > 0 && out[out.length - 1] === "") out.pop();
  return out.join("\n");
}

// src/mindmap/parser.ts
var SHAPE_RE = [
  ["circle", /\(\((.+)\)\)/],
  ["bang", /^[^\s()]*\)\)(.+)\(\($/],
  ["hexagon", /\{\{(.+)\}\}/],
  ["square", /\[(.+)\]/],
  ["cloud", /^[^\s()]*\)(.+)\($/],
  ["rounded", /\((.+)\)/]
];
function parseMindmapDiagram(lines) {
  const nodes = [];
  let title;
  let headerDepth = -1;
  for (const line2 of lines) {
    const trimmed = line2.trim();
    if (nodes.length === 0 && headerDepth < 0 && /^mindmap(?:\s|$)/i.test(trimmed)) {
      headerDepth = line2.length - line2.trimStart().length;
      continue;
    }
    const titleMatch = nodes.length === 0 ? trimmed.match(/^title\s+(.+)$/) : null;
    if (titleMatch) {
      title = titleMatch[1].trim();
      continue;
    }
    const depth = line2.length - line2.trimStart().length;
    const shape = detectShape(trimmed);
    nodes.push({ depth, text: trimmed, shape });
  }
  if (nodes.length === 0) throw new Error("Mindmap requires at least one node");
  const rootDepth = nodes[0].depth;
  const unit = Math.max(1, rootDepth - headerDepth);
  const root = buildTree(nodes, unit);
  return { ...title ? { title } : {}, root };
}
function detectShape(text7) {
  if (text7.startsWith("::")) return "default";
  for (const [shape, re] of SHAPE_RE) {
    const m = text7.match(re);
    if (m) return shape;
  }
  return "default";
}
function stripShape(text7, shape) {
  if (text7.startsWith("::")) return text7;
  const re = SHAPE_RE.find(([s]) => s === shape)?.[1];
  return re ? text7.match(re)?.[1] ?? text7 : text7;
}
function buildTree(entries, unit) {
  const rootDepth = entries[0].depth;
  const root = makeNode(entries[0]);
  const stack = [{ depth: rootDepth, node: root }];
  for (const entry of entries.slice(1)) {
    while (stack.length > 0 && stack[stack.length - 1].depth >= entry.depth) {
      stack.pop();
    }
    const parent = stack[stack.length - 1];
    if (!parent || entry.depth <= rootDepth || entry.depth - parent.depth > unit) {
      throw new Error(`Mindmap node "${entry.text}" is more indented than its parent`);
    }
    const node = makeNode(entry);
    parent.node.children.push(node);
    stack.push({ depth: entry.depth, node });
  }
  return root;
}
function makeNode(entry) {
  return { text: stripShape(entry.text, entry.shape), shape: entry.shape, children: [] };
}

// src/ascii/mindmap.ts
function renderMindmapAscii(text7, config, colorMode = "none", theme = { fg: "", border: "", line: "", arrow: "" }) {
  const lines = text7.split("\n").map((l) => l.trimEnd()).filter((l) => l.trim().length > 0 && !l.trim().startsWith("%%"));
  const mindmap = parseMindmapDiagram(lines);
  const branch = config.useAscii ? "+-" : "\u251C\u2500";
  const lastBranch = config.useAscii ? "`-" : "\u2514\u2500";
  const pipe = config.useAscii ? "|  " : "\u2502  ";
  const space = "   ";
  const rows = [];
  if (mindmap.title) rows.push(mindmap.title);
  const accent = theme.accent ?? CHART_ACCENT_FALLBACK;
  const bg = theme.bg;
  const colored = (s, depth) => {
    if (colorMode === "none") return s;
    const hex = depth === 0 ? accent : getSeriesColor(depth, accent, bg);
    return colorizeText(s, hex, colorMode);
  };
  const walk = (node, prefix, isLast, isRoot) => {
    if (isRoot) {
      rows.push(colored(node.text, 0));
    } else {
      const connector = isLast ? lastBranch : branch;
      rows.push(`${prefix}${connector} ${colored(node.text, nodeDepth(node))}`);
    }
    const childPrefix = isRoot ? "" : `${prefix}${isLast ? space : pipe}`;
    node.children.forEach((child, i) => {
      walk(child, childPrefix, i === node.children.length - 1, false);
    });
  };
  const nodeDepth = (() => {
    const depths = /* @__PURE__ */ new Map();
    const compute = (node, d) => {
      depths.set(node, d);
      node.children.forEach((c) => compute(c, d + 1));
      return d;
    };
    compute(mindmap.root, 0);
    return (node) => depths.get(node) ?? 0;
  })();
  walk(mindmap.root, "", true, true);
  return rows.join("\n");
}

// src/quadrant/parser.ts
var COORDINATE = /^(?:1|0(?:\.\d+)?)$/;
function unquote2(text7) {
  const trimmed = text7.trim();
  const md = /^"`([\s\S]*)`"$/.exec(trimmed);
  if (md) return md[1];
  const quoted = /^"([^"]*)"$/.exec(trimmed);
  return quoted ? quoted[1] : trimmed;
}
function parseStyles(text7) {
  const style = {};
  for (const part of text7.split(",")) {
    const [key = "", value = ""] = part.trim().split(/\s*:\s*/);
    const hex = () => {
      if (!/^#?(?:[\dA-Fa-f]{6}|[\dA-Fa-f]{3})$/.test(value)) {
        throw new Error(`Quadrant chart: ${key} "${value}" is not a hex code`);
      }
      return value.startsWith("#") ? value : `#${value}`;
    };
    switch (key) {
      case "radius":
        if (!/^\d+$/.test(value)) throw new Error(`Quadrant chart: radius "${value}" is not a number`);
        style.radius = parseInt(value, 10);
        break;
      case "color":
        style.color = hex();
        break;
      case "stroke-color":
        style.strokeColor = hex();
        break;
      case "stroke-width":
        if (!/^\d+px$/.test(value)) throw new Error(`Quadrant chart: stroke-width "${value}" is not a number of pixels`);
        style.strokeWidth = value;
        break;
      default:
        throw new Error(`Quadrant chart: the style "${key}" is not supported`);
    }
  }
  return style;
}
function pointStyle(chart, point) {
  const fromClass = point.className ? chart.classDefs[point.className] ?? {} : {};
  return { ...fromClass, ...point.style };
}
function readAxis(text7) {
  const match = /^(.*?)\s*-->\s*(.*)$/.exec(text7);
  if (!match) return { low: unquote2(text7) || void 0, min: 0, max: 1 };
  const low = unquote2(match[1]);
  const high = unquote2(match[2]);
  if (!high) return { low: low ? `${low} \u27F6 ` : void 0, min: 0, max: 1 };
  return { low: low || void 0, high, min: 0, max: 1 };
}
function parseQuadrantDiagram(lines) {
  const chart = { quadrantLabels: ["", "", "", ""], points: [], classDefs: {} };
  let xAxis = { min: 0, max: 1 };
  let yAxis = { min: 0, max: 1 };
  let inAccDescr = false;
  let seenHeader = false;
  for (const rawLine of lines) {
    const line2 = rawLine.trim();
    if (line2.length === 0 || line2.startsWith("%%")) continue;
    if (inAccDescr) {
      if (line2.includes("}")) inAccDescr = false;
      continue;
    }
    if (/^accDescr\s*\{/.test(line2)) {
      inAccDescr = !line2.includes("}");
      continue;
    }
    if (/^(?:accTitle|accDescr)\s*:/.test(line2)) continue;
    if (!seenHeader && /^quadrantChart(?:\s|$)/i.test(line2)) {
      seenHeader = true;
      continue;
    }
    seenHeader = true;
    const titleMatch = line2.match(/^title\s+(.+)$/i);
    if (titleMatch) {
      chart.title = titleMatch[1].trim();
      continue;
    }
    const axisMatch = line2.match(/^(x|y)-axis\s+(.*)$/i);
    if (axisMatch) {
      if (axisMatch[1].toLowerCase() === "x") xAxis = readAxis(axisMatch[2]);
      else yAxis = readAxis(axisMatch[2]);
      continue;
    }
    const quadrantMatch = line2.match(/^quadrant-([1-4])\s+(.+)$/i);
    if (quadrantMatch) {
      chart.quadrantLabels[parseInt(quadrantMatch[1], 10) - 1] = unquote2(quadrantMatch[2]);
      continue;
    }
    const classDefMatch = line2.match(/^classDef\s+(\w+)\s+(.+)$/i);
    if (classDefMatch) {
      chart.classDefs[classDefMatch[1]] = parseStyles(classDefMatch[2]);
      continue;
    }
    const pointMatch = line2.match(/^("[^"]*"|.+?)(?::::(\w+))?\s*:\s*\[\s*([^,\]]*?)\s*,\s*([^\]]*?)\s*\]\s*(.*)$/);
    if (pointMatch) {
      const [, name, className, x, y, styles] = pointMatch;
      if (!COORDINATE.test(x) || !COORDINATE.test(y)) {
        throw new Error(`Quadrant chart: the coordinates in "${line2}" must be from 0 to 1`);
      }
      const point = { label: unquote2(name), x: parseFloat(x), y: parseFloat(y) };
      if (className) point.className = className;
      if (styles) point.style = parseStyles(styles);
      chart.points.push(point);
      continue;
    }
    throw new Error(`Invalid quadrant chart line: "${line2}"`);
  }
  chart.xAxis = xAxis;
  chart.yAxis = yAxis;
  return chart;
}

// src/ascii/quadrant.ts
var HALF_W = 24;
var HALF_H = 5;
function wrap(text7, width) {
  const lines = [];
  for (const word of text7.split(/\s+/).filter(Boolean)) {
    const last = lines[lines.length - 1];
    if (last !== void 0 && last.length + 1 + word.length <= width) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}
function renderQuadrantAscii(text7, config, colorMode = "none", theme = { fg: "", border: "", line: "", arrow: "" }) {
  const lines = text7.split("\n").map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%"));
  const chart = parseQuadrantDiagram(lines);
  const ascii = config.useAscii;
  const ch = {
    h: ascii ? "-" : "\u2500",
    v: ascii ? "|" : "\u2502",
    tl: ascii ? "+" : "\u250C",
    tr: ascii ? "+" : "\u2510",
    bl: ascii ? "+" : "\u2514",
    br: ascii ? "+" : "\u2518",
    tDown: ascii ? "+" : "\u252C",
    tUp: ascii ? "+" : "\u2534",
    tRight: ascii ? "+" : "\u251C",
    tLeft: ascii ? "+" : "\u2524",
    cross: ascii ? "+" : "\u253C"
  };
  const hasPoints = chart.points.length > 0;
  const [q1 = "", q2 = "", q3 = "", q4 = ""] = chart.quadrantLabels;
  const xLow = chart.xAxis?.low ?? "";
  const xHigh = chart.xAxis?.high ?? "";
  const yLow = chart.yAxis?.low ?? "";
  const yHigh = chart.yAxis?.high ?? "";
  const halfW = Math.max(
    HALF_W,
    ...[q1, q2, q3, q4].map((name) => name ? name.length + 6 : 0),
    xHigh ? Math.max(xLow.length, xHigh.length) + 2 : 0
  );
  const halfH = HALF_H;
  const wrapToFit = (label) => {
    if (!label) return [];
    let width2 = Math.max(10, ...label.split(/\s+/).map((word) => word.length));
    let wrapped = wrap(label, width2);
    while (wrapped.length > halfH) wrapped = wrap(label, ++width2);
    return wrapped;
  };
  const yTop = wrapToFit(yHigh);
  const yBottom = wrapToFit(yLow);
  const gutter = Math.max(0, ...yTop.map((l) => l.length), ...yBottom.map((l) => l.length));
  const left = gutter > 0 ? gutter + 1 : 0;
  const mid = left + halfW + 1;
  const right = mid + halfW + 1;
  const width = right + 1;
  const out = [];
  const titleRows = chart.title ? 2 : 0;
  const xAbove = !hasPoints && (xLow || xHigh) ? 1 : 0;
  const top = titleRows + xAbove;
  const middle = top + halfH + 1;
  const bottom = middle + halfH + 1;
  const grid = Array.from({ length: bottom + 1 }, () => Array.from({ length: width }, () => " "));
  const taken = /* @__PURE__ */ new Set();
  const at = (row, col) => `${row},${col}`;
  const put = (row, col, s, keep = true) => {
    for (let i = 0; i < s.length; i++) {
      grid[row][col + i] = s[i];
      if (keep) taken.add(at(row, col + i));
    }
  };
  for (let col = left; col <= right; col++) {
    put(top, col, ch.h);
    put(bottom, col, ch.h);
    grid[middle][col] = ch.h;
  }
  for (let row = top; row <= bottom; row++) {
    put(row, left, ch.v);
    put(row, right, ch.v);
    grid[row][mid] = ch.v;
  }
  put(top, left, ch.tl);
  put(top, mid, ch.tDown);
  put(top, right, ch.tr);
  put(middle, left, ch.tRight);
  grid[middle][mid] = ch.cross;
  put(middle, right, ch.tLeft);
  put(bottom, left, ch.bl);
  put(bottom, mid, ch.tUp);
  put(bottom, right, ch.br);
  const nameIn = (row, from, name) => {
    if (!name) return;
    const label = ` ${name} `;
    put(row, from + 1 + Math.floor((halfW - label.length) / 2), label);
  };
  nameIn(top, left, q2);
  nameIn(top, mid, q1);
  nameIn(middle, left, q3);
  nameIn(middle, mid, q4);
  const yLabel = (wrapped, firstRow) => {
    const start = firstRow + Math.floor((halfH - wrapped.length) / 2);
    wrapped.forEach((line2, i) => put(start + i, gutter - line2.length, line2));
  };
  if (yHigh) {
    yLabel(yTop, top + 1);
    yLabel(yBottom, middle + 1);
  } else {
    yLabel(yBottom, middle + 1);
  }
  const inside = [];
  for (let row = top + 1; row < bottom; row++) {
    for (let col = left + 1; col < right; col++) inside.push({ row, col });
  }
  const numberCells = /* @__PURE__ */ new Set();
  const numbers = chart.points.map((p, i) => {
    const label = String(i + 1);
    const want = { row: top + 1 + Math.round((1 - p.y) * (bottom - top - 2)), col: left + 1 + Math.round(p.x * (right - left - 2)) };
    const free = (cell) => {
      for (let k = 0; k < label.length; k++) {
        if (cell.col + k >= right || taken.has(at(cell.row, cell.col + k))) return false;
      }
      return !numberCells.has(at(cell.row, cell.col - 1)) && !numberCells.has(at(cell.row, cell.col + label.length));
    };
    const distance = (cell) => ((cell.row - want.row) * 2) ** 2 + (cell.col - want.col) ** 2;
    const spot = [...inside].sort((a, b) => distance(a) - distance(b)).find(free);
    if (spot) {
      put(spot.row, spot.col, label);
      for (let k = 0; k < label.length; k++) numberCells.add(at(spot.row, spot.col + k));
    }
    return spot ? { ...spot, label } : void 0;
  });
  const xRow = Array.from({ length: width }, () => " ");
  const xPut = (col, s) => {
    for (let i = 0; i < s.length; i++) xRow[Math.max(0, col) + i] = s[i];
  };
  if (xHigh) {
    xPut(left + 1 + Math.floor((halfW - xLow.length) / 2), xLow);
    xPut(mid + 1 + Math.floor((halfW - xHigh.length) / 2), xHigh);
  } else if (xLow) {
    xPut(left, xLow);
  }
  const xLine = xRow.join("").trimEnd();
  if (chart.title) {
    out.push(`${" ".repeat(Math.max(0, left + Math.floor((right - left + 1 - chart.title.length) / 2)))}${chart.title}`, "");
  }
  if (xAbove) out.push(xLine);
  const accent = theme.accent ?? CHART_ACCENT_FALLBACK;
  for (let row = top; row <= bottom; row++) {
    let line2 = grid[row].join("");
    if (colorMode !== "none") {
      for (const n of numbers.filter((n2) => n2 && n2.row === row).sort((a, b) => b.col - a.col)) {
        line2 = line2.slice(0, n.col) + colorizeText(n.label, accent, colorMode) + line2.slice(n.col + n.label.length);
      }
    }
    out.push(line2.trimEnd());
  }
  if (!xAbove && xLine) out.push(xLine);
  if (hasPoints) {
    const numberW = String(chart.points.length).length;
    out.push("");
    chart.points.forEach((p, i) => {
      out.push(`${String(i + 1).padStart(numberW)} ${p.label} (${p.x}, ${p.y})`);
    });
  }
  return out.join("\n");
}

// src/gantt/dates.ts
var DAY_MS = 864e5;
var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function startOfDay(ms) {
  return Math.floor(ms / DAY_MS) * DAY_MS;
}
var DAYJS_TOKEN = /\[[^\]]*\]|YYYY|MMMM|MMM|DDDD|DDD|SSS|SS|Do|YY|MM|DD|HH|hh|mm|ss|ZZ|M|D|H|h|m|s|S|Q|X|x|A|a|Z|./g;
var NUMBER_TOKENS = {
  YYYY: "(\\d{4})",
  YY: "(\\d{2})",
  MM: "(\\d{2})",
  M: "(\\d{1,2})",
  DD: "(\\d{2})",
  D: "(\\d{1,2})",
  HH: "(\\d{2})",
  H: "(\\d{1,2})",
  mm: "(\\d{2})",
  m: "(\\d{1,2})",
  ss: "(\\d{2})",
  s: "(\\d{1,2})",
  X: "(-?\\d+(?:\\.\\d+)?)",
  x: "(-?\\d+)"
};
var UNSUPPORTED = /* @__PURE__ */ new Set(["MMMM", "MMM", "DDDD", "DDD", "SSS", "SS", "S", "Do", "hh", "h", "ZZ", "Z", "Q", "A", "a"]);
var escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function parseDate(text7, format) {
  const tokens = format.trim().match(DAYJS_TOKEN) ?? [];
  const fields = [];
  let pattern = "";
  for (const token of tokens) {
    if (token.startsWith("[")) {
      pattern += escapeRegExp(token.slice(1, -1));
    } else if (token in NUMBER_TOKENS) {
      pattern += NUMBER_TOKENS[token];
      fields.push(token);
    } else if (UNSUPPORTED.has(token)) {
      return void 0;
    } else {
      pattern += escapeRegExp(token);
    }
  }
  const match = new RegExp(`^${pattern}$`).exec(text7.trim());
  if (!match) return void 0;
  let year = 1970;
  let month = 1;
  let day = 1;
  let hour = 0;
  let minute = 0;
  let second = 0;
  for (const [i, token] of fields.entries()) {
    const value = match[i + 1];
    switch (token) {
      case "X":
        return Math.round(Number(value) * 1e3);
      case "x":
        return Number(value);
      case "YYYY":
        year = Number(value);
        break;
      // As dayjs reads a two-digit year
      case "YY":
        year = Number(value) + (Number(value) > 68 ? 1900 : 2e3);
        break;
      case "MM":
      case "M":
        month = Number(value);
        break;
      case "DD":
      case "D":
        day = Number(value);
        break;
      case "HH":
      case "H":
        hour = Number(value);
        break;
      case "mm":
      case "m":
        minute = Number(value);
        break;
      case "ss":
      case "s":
        second = Number(value);
        break;
    }
  }
  if (month < 1 || month > 12 || hour > 23 || minute > 59 || second > 59) return void 0;
  const ms = Date.UTC(year, month - 1, day, hour, minute, second);
  if (new Date(ms).getUTCDate() !== day) return void 0;
  return ms;
}
function parseDuration(text7) {
  const match = /^(\d+(?:\.\d+)?)(ms|[smhdwMy])$/.exec(text7.trim());
  if (!match) return void 0;
  return { value: Number(match[1]), unit: match[2] };
}
var EXACT_MS = { ms: 1, s: 1e3, m: 6e4, h: 36e5 };
function addDuration(ms, { value, unit }) {
  const exact = EXACT_MS[unit];
  if (exact !== void 0) return ms + value * exact;
  if (unit === "d" || unit === "w") return ms + Math.round(value * (unit === "w" ? 7 : 1)) * DAY_MS;
  const months = Math.trunc(value) * (unit === "y" ? 12 : 1);
  const date = new Date(ms);
  const first = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1));
  const lastDay = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  return Date.UTC(
    first.getUTCFullYear(),
    first.getUTCMonth(),
    Math.min(date.getUTCDate(), lastDay),
    date.getUTCHours(),
    date.getUTCMinutes(),
    date.getUTCSeconds(),
    date.getUTCMilliseconds()
  );
}
function parseExcludes(words, dateFormat) {
  const weekdays = /* @__PURE__ */ new Set();
  const dates = /* @__PURE__ */ new Set();
  for (const word of words) {
    const lower = word.toLowerCase();
    if (lower === "weekends") {
      weekdays.add(0);
      weekdays.add(6);
      continue;
    }
    const weekday = WEEKDAYS.findIndex((name) => name.toLowerCase() === lower);
    if (weekday >= 0) {
      weekdays.add(weekday);
      continue;
    }
    const date = parseDate(word, dateFormat);
    if (date !== void 0) dates.add(startOfDay(date));
  }
  return { weekdays: [...weekdays].sort(), dates: [...dates].sort((a, b) => a - b) };
}
function isExcluded(ms, excludes) {
  return excludes.weekdays.includes(new Date(ms).getUTCDay()) || excludes.dates.includes(startOfDay(ms));
}
function skipExcluded(start, end, excludes) {
  if (excludes.weekdays.length === 0 && excludes.dates.length === 0) return { end, renderEnd: end };
  let renderEnd = end;
  let excluded = false;
  for (let day = start + DAY_MS; day <= end; day += DAY_MS) {
    if (!excluded) renderEnd = end;
    excluded = isExcluded(day, excludes);
    if (excluded) end += DAY_MS;
  }
  return { end, renderEnd };
}
var pad = (n, width, fill) => String(n).padStart(width, fill);
function formatAxis(ms, format) {
  const date = new Date(ms);
  const yearDay = (startOfDay(ms) - Date.UTC(date.getUTCFullYear(), 0, 1)) / DAY_MS;
  const weekday = date.getUTCDay();
  return format.replace(/%([-_0]?)(.)/g, (whole, modifier, directive) => {
    const number = (n, width, fill) => {
      if (modifier === "-") return String(n);
      return pad(n, width, modifier === "_" ? " " : modifier === "0" ? "0" : fill);
    };
    switch (directive) {
      case "Y":
        return String(date.getUTCFullYear());
      case "y":
        return number(date.getUTCFullYear() % 100, 2, "0");
      case "m":
        return number(date.getUTCMonth() + 1, 2, "0");
      case "d":
        return number(date.getUTCDate(), 2, "0");
      case "e":
        return number(date.getUTCDate(), 2, " ");
      case "b":
        return MONTHS[date.getUTCMonth()].slice(0, 3);
      case "B":
        return MONTHS[date.getUTCMonth()];
      case "a":
        return WEEKDAYS[weekday].slice(0, 3);
      case "A":
        return WEEKDAYS[weekday];
      case "H":
        return number(date.getUTCHours(), 2, "0");
      case "M":
        return number(date.getUTCMinutes(), 2, "0");
      case "S":
        return number(date.getUTCSeconds(), 2, "0");
      case "L":
        return number(date.getUTCMilliseconds(), 3, "0");
      case "j":
        return number(yearDay + 1, 3, "0");
      case "I":
        return number(date.getUTCHours() % 12 || 12, 2, "0");
      case "p":
        return date.getUTCHours() < 12 ? "AM" : "PM";
      case "w":
        return String(weekday);
      // Week of the year: the weeks begun by a Sunday (%U) or a Monday (%W) so
      // far, as d3 counts them; the days before the first one are week 00
      case "U":
        return number(Math.floor((yearDay + 7 - weekday) / 7), 2, "0");
      case "W":
        return number(Math.floor((yearDay + 7 - (weekday + 6) % 7) / 7), 2, "0");
      case "c":
        return formatAxis(ms, "%a %b %e %H:%M:%S %Y");
      case "x":
        return formatAxis(ms, "%m/%d/%Y");
      case "X":
        return formatAxis(ms, "%H:%M:%S");
      case "Z":
        return "+0000";
      case "%":
        return "%";
      default:
        return whole;
    }
  });
}

// src/gantt/parser.ts
var TAGS = /* @__PURE__ */ new Set(["done", "active", "crit", "milestone"]);
var IGNORED = /^(?:(?:accTitle|accDescr|click|call|todayMarker|includes|inclusiveEndDates|topAxis|displayMode)\b|weekend\s+(?:friday|saturday)$)/i;
var WEEKDAYS2 = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
var WEEKDAY_LINE = /^weekday\s+(sunday|monday|tuesday|wednesday|thursday|friday|saturday)$/i;
var TICK_INTERVAL_LINE = /^tickInterval\s+(\S+)$/i;
var TICK_INTERVAL = /^([1-9][0-9]*)(millisecond|second|minute|hour|day|week|month)$/;
function parseGanttDiagram(lines) {
  let title;
  let dateFormat = "YYYY-MM-DD";
  let axisFormat = "%Y-%m-%d";
  const excludeWords = [];
  let tickInterval;
  let weekStart = 1;
  const sections = [];
  const raw = [];
  let section;
  let inAccDescr = false;
  for (const rawLine of lines) {
    const line2 = rawLine.trim();
    if (line2.length === 0 || line2.startsWith("%%")) continue;
    if (inAccDescr) {
      if (line2.includes("}")) inAccDescr = false;
      continue;
    }
    if (/^accDescr\s*\{/.test(line2)) {
      inAccDescr = !line2.includes("}");
      continue;
    }
    if (/^gantt\b/i.test(line2)) continue;
    if (IGNORED.test(line2)) continue;
    const weekday = WEEKDAY_LINE.exec(line2);
    if (weekday) {
      weekStart = WEEKDAYS2.indexOf(weekday[1].toLowerCase());
      continue;
    }
    const interval = TICK_INTERVAL_LINE.exec(line2);
    if (interval) {
      const match = TICK_INTERVAL.exec(interval[1]);
      if (match) tickInterval = { count: Number(match[1]), unit: match[2] };
      continue;
    }
    const keyword = /^(title|dateFormat|axisFormat|excludes|section)(?:\s+(.*))?$/i.exec(line2);
    if (keyword) {
      const value = (keyword[2] ?? "").trim();
      switch (keyword[1].toLowerCase()) {
        case "title":
          title = value;
          break;
        case "dateformat":
          dateFormat = value;
          break;
        case "axisformat":
          axisFormat = value;
          break;
        case "excludes":
          excludeWords.push(...value.split(/[\s,]+/).filter(Boolean));
          break;
        case "section":
          section = { name: value, tasks: [] };
          sections.push(section);
          break;
      }
      continue;
    }
    const task = /^([^:]+?)\s*:\s*(.*)$/.exec(line2);
    if (!task) throw new Error(`Gantt: cannot read line "${line2}"`);
    const items = task[2].split(",").map((item) => item.trim());
    const tags = [];
    let isVert = false;
    while (items.length > 0 && (TAGS.has(items[0]) || items[0] === "vert")) {
      const tag = items.shift();
      if (tag === "vert") isVert = true;
      else tags.push(tag);
    }
    if (items.length === 0 || items.length > 3 || items.some((item) => item === "")) {
      throw new Error(`Gantt: cannot read the task "${line2}"`);
    }
    if (!section && !isVert) {
      section = { name: "", tasks: [] };
      sections.push(section);
    }
    const [id, start, end] = items.length === 3 ? [items[0], items[1], items[2]] : items.length === 2 ? [void 0, items[0], items[1]] : [void 0, void 0, items[0]];
    raw.push({
      id: id ?? `task${raw.length + 1}`,
      name: task[1].trim(),
      tags,
      start,
      end,
      section: isVert ? void 0 : section,
      index: raw.length
    });
  }
  const excludes = parseExcludes(excludeWords, dateFormat);
  const byId = new Map(raw.map((task) => [task.id, task]));
  const resolved = /* @__PURE__ */ new Map();
  const resolving = /* @__PURE__ */ new Set();
  const readDate = (text7) => {
    const ms = parseDate(text7, dateFormat);
    if (ms === void 0) throw new Error(`Gantt: cannot read the date "${text7}" as ${dateFormat}`);
    return ms;
  };
  const referenced = (ids, from) => ids.split(/\s+/).filter(Boolean).map((id) => {
    const task = byId.get(id);
    if (!task) throw new Error(`Gantt: the task "${from.name}" refers to no task "${id}"`);
    return task;
  });
  const resolve = (task) => {
    const done = resolved.get(task);
    if (done) return done;
    if (resolving.has(task)) throw new Error(`Gantt: the task "${task.name}" depends on itself`);
    resolving.add(task);
    let start;
    if (task.start === void 0) {
      const before = raw[task.index - 1];
      if (!before) throw new Error(`Gantt: the first task "${task.name}" needs a start`);
      start = resolve(before).end;
    } else {
      const after = /^after\s+(.+)$/.exec(task.start);
      start = after ? Math.max(...referenced(after[1], task).map((other) => resolve(other).end)) : readDate(task.start);
    }
    let end;
    let renderEnd;
    const until = /^until\s+(.+)$/.exec(task.end);
    const endDate = until ? void 0 : parseDate(task.end, dateFormat);
    if (until) {
      end = renderEnd = Math.min(...referenced(until[1], task).map((other) => resolve(other).start));
    } else if (endDate !== void 0) {
      end = renderEnd = endDate;
    } else {
      const duration = parseDuration(task.end);
      const plain = duration ? addDuration(start, duration) : start;
      ({ end, renderEnd } = skipExcluded(start, plain, excludes));
    }
    const result = { id: task.id, name: task.name, tags: task.tags, start, end, renderEnd };
    resolving.delete(task);
    resolved.set(task, result);
    return result;
  };
  const markers = [];
  for (const task of raw) {
    const done = resolve(task);
    if (task.section) task.section.tasks.push(done);
    else markers.push({ id: done.id, name: done.name, at: done.start });
  }
  return { title, dateFormat, axisFormat, excludes, tickInterval, weekStart, sections, markers };
}

// src/styles.ts
function estimateTextWidth(text7, fontSize, fontWeight) {
  return measureTextWidth(text7, fontSize, fontWeight);
}
function estimateMonoTextWidth(text7, fontSize) {
  const measured = measureWithActive(text7, { fontSize, fontWeight: 400, mono: true });
  if (measured !== void 0) return measured;
  return text7.length * fontSize * 0.6;
}
var MONO_FONT = "'JetBrains Mono'";
var MONO_FONT_STACK = `${MONO_FONT}, 'SF Mono', 'Fira Code', ui-monospace, monospace`;
var FONT_SIZES = {
  /** Node label text */
  nodeLabel: 13,
  /** Edge label text */
  edgeLabel: 11,
  /** Subgraph header text */
  groupHeader: 12
};
var FONT_WEIGHTS = {
  nodeLabel: 500,
  edgeLabel: 400,
  groupHeader: 600
};
var NODE_PADDING = {
  /** Horizontal padding inside rectangles/rounded/stadium (increased from 16 for better label fit) */
  horizontal: 20,
  /** Vertical padding inside rectangles/rounded/stadium */
  vertical: 10,
  /** Extra padding for diamond shapes (they need more space due to rotation) */
  diamondExtra: 24
};
var STROKE_WIDTHS = {
  outerBox: 1,
  innerBox: 0.75,
  /** Edge connector stroke (increased from 0.75 for better visibility) */
  connector: 1
};
var TEXT_BASELINE_SHIFT = "0.35em";
var ARROW_HEAD = {
  width: 8,
  height: 5
};

// src/gantt/layout.ts
var GANTT = {
  padding: 24,
  titleHeight: 44,
  /** Height of a section's heading row. */
  headingHeight: 26,
  rowHeight: 30,
  barHeight: 18,
  /** Gap between the label column and the chart. */
  labelGap: 20,
  /** Width of the chart, the time axis. */
  chartWidth: 600,
  /** Space inside the chart's ends, so a milestone at either end is drawn whole. */
  chartInset: 12,
  /** Gap below the last row, then the height of the tick labels. */
  axisGap: 8,
  axisLabelHeight: 22,
  /** Space kept around each tick label. */
  tickGap: 24,
  /** Above this many days, excluded days are too thin to draw. */
  maxExcludedDays: 732,
  /** Height of the row above the chart that holds the vertical markers' names. */
  markerLabelHeight: 22
};
var MINUTE = 6e4;
var HOUR = 36e5;
var fixed = (step, offset = 0) => ({
  first: (from) => Math.ceil((from - offset) / step) * step + offset,
  next: (t) => t + step
});
var monthly = (months) => {
  const shift = (t, by) => {
    const d = new Date(t);
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + by, 1);
  };
  return {
    first: (from) => {
      const d = new Date(from);
      let t = Date.UTC(d.getUTCFullYear(), Math.floor(d.getUTCMonth() / months) * months, 1);
      while (t < from) t = shift(t, months);
      return t;
    },
    next: (t) => shift(t, months)
  };
};
var weekOffset = (weekStart) => (weekStart - 4 + 7) % 7 * DAY_MS;
var intervals = (weekStart) => [
  ...[1, 5, 15, 30].map((n) => fixed(n * MINUTE)),
  ...[1, 3, 6, 12].map((n) => fixed(n * HOUR)),
  fixed(DAY_MS),
  fixed(2 * DAY_MS),
  fixed(7 * DAY_MS, weekOffset(weekStart)),
  fixed(14 * DAY_MS, weekOffset(weekStart)),
  ...[1, 3, 6, 12, 24, 60, 120].map(monthly)
];
function namedInterval({ count, unit }, weekStart) {
  switch (unit) {
    case "millisecond":
      return fixed(count);
    case "second":
      return fixed(count * 1e3);
    case "minute":
      return fixed(count * MINUTE);
    case "hour":
      return fixed(count * HOUR);
    case "day":
      return fixed(count * DAY_MS);
    case "week":
      return fixed(count * 7 * DAY_MS, weekOffset(weekStart));
    case "month":
      return monthly(count);
  }
}
var ticksOf = (interval, from, to, limit) => {
  const ticks = [];
  for (let t = interval.first(from); t <= to; t = interval.next(t)) {
    if (ticks.length === limit) return void 0;
    ticks.push(t);
  }
  return ticks;
};
var MAX_NAMED_TICKS = 500;
function chooseTicks(diagram, from, to, room) {
  if (diagram.tickInterval) {
    const named = ticksOf(namedInterval(diagram.tickInterval, diagram.weekStart), from, to, MAX_NAMED_TICKS);
    if (named) return named;
  }
  const all = intervals(diagram.weekStart);
  for (const interval of all) {
    const ticks = ticksOf(interval, from, to, room);
    if (ticks) return ticks;
  }
  return ticksOf(all[all.length - 1], from, to, Infinity);
}
function chartSpan(diagram) {
  const all = diagram.sections.flatMap((section) => section.tasks);
  const starts = [...all.map((task) => task.start), ...diagram.markers.map((marker) => marker.at)];
  const ends = [...all.map((task) => Math.max(task.end, task.renderEnd)), ...diagram.markers.map((marker) => marker.at)];
  const from = starts.length > 0 ? Math.min(...starts) : 0;
  let to = ends.length > 0 ? Math.max(...ends) : DAY_MS;
  if (to <= from) to = from + DAY_MS;
  return { from, to };
}
function layoutGanttDiagram(diagram, _options = {}) {
  const labelW = (text7) => estimateTextWidth(text7, FONT_SIZES.nodeLabel, FONT_WEIGHTS.nodeLabel);
  const headingW = (text7) => estimateTextWidth(text7, FONT_SIZES.groupHeader, FONT_WEIGHTS.groupHeader);
  const tickW = (text7) => estimateTextWidth(text7, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
  const all = diagram.sections.flatMap((section) => section.tasks);
  const labelColumn = Math.max(
    0,
    ...diagram.sections.map((section) => section.name ? headingW(section.name) : 0),
    ...all.map((task) => labelW(task.name))
  );
  const { from, to } = chartSpan(diagram);
  const labelX = GANTT.padding;
  const chartX = labelX + labelColumn + GANTT.labelGap;
  const plotX = chartX + GANTT.chartInset;
  const plotW = GANTT.chartWidth - GANTT.chartInset * 2;
  const xOf = (t) => plotX + (t - from) / (to - from) * plotW;
  let y = GANTT.padding + (diagram.title ? GANTT.titleHeight : 0);
  const markerLabelY = y + GANTT.markerLabelHeight / 2;
  if (diagram.markers.length > 0) y += GANTT.markerLabelHeight;
  const chartY = y;
  const sections = [];
  const tasks = [];
  for (const [index, section] of diagram.sections.entries()) {
    const top = y;
    if (section.name) y += GANTT.headingHeight;
    for (const task of section.tasks) {
      const center = y + GANTT.rowHeight / 2;
      const isMilestone = task.tags.includes("milestone");
      if (isMilestone) {
        tasks.push({
          id: task.id,
          name: task.name,
          tags: task.tags,
          sectionIndex: index,
          y: center,
          x: xOf((task.start + task.renderEnd) / 2),
          width: GANTT.barHeight / 2,
          height: GANTT.barHeight,
          isMilestone
        });
      } else {
        const x = xOf(task.start);
        tasks.push({
          id: task.id,
          name: task.name,
          tags: task.tags,
          sectionIndex: index,
          y: center,
          // A task with no length still shows as a thin bar
          x,
          width: Math.max(2, xOf(task.renderEnd) - x),
          height: GANTT.barHeight,
          isMilestone
        });
      }
      y += GANTT.rowHeight;
    }
    sections.push({ name: section.name, index, y: top, height: y - top });
  }
  const chartH = y - chartY;
  const sample = formatAxis(from, diagram.axisFormat);
  const room = Math.max(2, Math.floor(plotW / (tickW(sample) + GANTT.tickGap)));
  const ticks = chooseTicks(diagram, from, to, room).map((t) => ({ x: xOf(t), label: formatAxis(t, diagram.axisFormat) }));
  let lastRight = -Infinity;
  for (const tick of ticks) {
    const half = tickW(tick.label) / 2;
    if (tick.x - half < lastRight + GANTT.tickGap / 2) tick.label = "";
    else lastRight = tick.x + half;
  }
  const markers = diagram.markers.map((marker) => ({ name: marker.name, x: xOf(marker.at) }));
  const excluded = [];
  const hasExcludes = diagram.excludes.weekdays.length > 0 || diagram.excludes.dates.length > 0;
  if (hasExcludes && (to - from) / DAY_MS <= GANTT.maxExcludedDays) {
    for (let day = startOfDay(from); day < to; day += DAY_MS) {
      if (!isExcluded(day, diagram.excludes)) continue;
      const x1 = xOf(Math.max(day, from));
      const x2 = xOf(Math.min(day + DAY_MS, to));
      const last = excluded[excluded.length - 1];
      if (last && Math.abs(last.x + last.width - x1) < 0.01) last.width = x2 - last.x;
      else excluded.push({ x: x1, width: x2 - x1 });
    }
  }
  const axisLabelY = y + GANTT.axisGap + GANTT.axisLabelHeight / 2;
  const rightmost = Math.max(
    chartX + GANTT.chartWidth,
    ...ticks.filter((tick) => tick.label).map((tick) => tick.x + tickW(tick.label) / 2),
    ...markers.map((marker) => marker.x + tickW(marker.name) / 2)
  );
  const width = rightmost + GANTT.padding;
  const height = y + GANTT.axisGap + GANTT.axisLabelHeight + GANTT.padding;
  return {
    width,
    height,
    ...diagram.title ? { title: { text: diagram.title, x: width / 2, y: GANTT.padding + 16 } } : {},
    labelX,
    chart: { x: chartX, y: chartY, width: GANTT.chartWidth, height: chartH },
    axisLabelY,
    sections,
    tasks,
    ticks,
    excluded,
    markers,
    markerLabelY
  };
}

// src/gantt/renderer.ts
var CRIT_COLOR = "#e5484d";
var r = (n) => String(Math.round(n * 10) / 10);
function barClass(task) {
  const crit = task.tags.includes("crit");
  const state = task.tags.includes("done") ? "done" : task.tags.includes("active") ? "active" : void 0;
  if (crit) return state ? `gantt-bar-crit-${state}` : "gantt-bar-crit";
  return state ? `gantt-bar-${state}` : "gantt-bar";
}
function renderGanttSvg(positioned, colors, font = "Inter", transparent = false) {
  const { width, height, chart } = positioned;
  const parts = [];
  const accent = "var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)))";
  const doneFill = "color-mix(in srgb, var(--fg) 18%, var(--bg))";
  const doneStroke = "color-mix(in srgb, var(--fg) 35%, var(--bg))";
  parts.push(svgOpenTag(width, height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push(`<style>
  .gantt-title { fill: var(--_text); }
  .gantt-section-label { fill: var(--_text-muted); }
  .gantt-task-label { fill: var(--_text); }
  .gantt-task-label-done { fill: var(--_text-muted); }
  .gantt-tick-label { fill: var(--_text-sec); }
  .gantt-band { fill: color-mix(in srgb, var(--fg) 4%, var(--bg)); }
  .gantt-excluded { fill: color-mix(in srgb, var(--fg) 8%, var(--bg)); }
  .gantt-grid { stroke: var(--_line); stroke-width: 1; stroke-dasharray: 2 3; opacity: 0.5; }
  .gantt-axis { stroke: var(--_line); stroke-width: 1; }
  .gantt-marker { stroke: var(--_text-sec); stroke-width: 1.5; }
  .gantt-marker-label { fill: var(--_text-sec); }
  .gantt-bar-active { fill: color-mix(in srgb, ${accent} 30%, var(--bg)); stroke: ${accent}; stroke-width: 1; }
  .gantt-bar-done { fill: ${doneFill}; stroke: ${doneStroke}; stroke-width: 1; }
  .gantt-bar-crit { fill: color-mix(in srgb, ${CRIT_COLOR} 22%, var(--bg)); stroke: ${CRIT_COLOR}; stroke-width: 2; }
  .gantt-bar-crit-active { fill: color-mix(in srgb, ${accent} 30%, var(--bg)); stroke: ${CRIT_COLOR}; stroke-width: 2; }
  .gantt-bar-crit-done { fill: ${doneFill}; stroke: ${CRIT_COLOR}; stroke-width: 2; }
</style>`);
  if (positioned.title) {
    parts.push(
      `<text x="${r(positioned.title.x)}" y="${r(positioned.title.y)}" text-anchor="middle" font-size="18" font-weight="600" dy="${TEXT_BASELINE_SHIFT}" class="gantt-title">${escapeXml(positioned.title.text)}</text>`
    );
  }
  const bandX = positioned.labelX - 8;
  const bandW = chart.x + chart.width - bandX;
  for (const section of positioned.sections) {
    if (section.index % 2 === 1) {
      parts.push(`<rect x="${r(bandX)}" y="${r(section.y)}" width="${r(bandW)}" height="${r(section.height)}" class="gantt-band"/>`);
    }
  }
  for (const run of positioned.excluded) {
    parts.push(`<rect x="${r(run.x)}" y="${r(chart.y)}" width="${r(run.width)}" height="${r(chart.height)}" class="gantt-excluded"/>`);
  }
  const bottom = chart.y + chart.height;
  for (const tick of positioned.ticks) {
    parts.push(`<line x1="${r(tick.x)}" y1="${r(chart.y)}" x2="${r(tick.x)}" y2="${r(bottom)}" class="gantt-grid"/>`);
    if (!tick.label) continue;
    parts.push(
      `<text x="${r(tick.x)}" y="${r(positioned.axisLabelY)}" text-anchor="middle" font-size="${FONT_SIZES.edgeLabel}" font-weight="${FONT_WEIGHTS.edgeLabel}" dy="${TEXT_BASELINE_SHIFT}" class="gantt-tick-label">${escapeXml(tick.label)}</text>`
    );
  }
  parts.push(`<line x1="${r(chart.x)}" y1="${r(bottom)}" x2="${r(chart.x + chart.width)}" y2="${r(bottom)}" class="gantt-axis"/>`);
  const markerParts = [];
  for (const marker of positioned.markers) {
    markerParts.push(`<line x1="${r(marker.x)}" y1="${r(chart.y)}" x2="${r(marker.x)}" y2="${r(bottom)}" class="gantt-marker"/>`);
    markerParts.push(
      `<text x="${r(marker.x)}" y="${r(positioned.markerLabelY)}" text-anchor="middle" font-size="${FONT_SIZES.edgeLabel}" font-weight="${FONT_WEIGHTS.groupHeader}" dy="${TEXT_BASELINE_SHIFT}" class="gantt-marker-label">${escapeXml(marker.name)}</text>`
    );
  }
  for (const section of positioned.sections) {
    if (!section.name) continue;
    parts.push(
      `<text x="${r(positioned.labelX)}" y="${r(section.y + 13)}" text-anchor="start" font-size="${FONT_SIZES.groupHeader}" font-weight="${FONT_WEIGHTS.groupHeader}" dy="${TEXT_BASELINE_SHIFT}" class="gantt-section-label">${escapeXml(section.name)}</text>`
    );
  }
  const plainColors = `fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1"`;
  const look = (task) => {
    const name = barClass(task);
    return name === "gantt-bar" ? `class="${name}" ${plainColors}` : `class="${name}"`;
  };
  for (const task of positioned.tasks) {
    parts.push(`<g class="gantt-task" data-id="section-${task.sectionIndex}" data-task="${escapeXml(task.id)}">`);
    const labelClass = task.tags.includes("done") ? "gantt-task-label-done" : "gantt-task-label";
    parts.push(
      `<text x="${r(positioned.labelX)}" y="${r(task.y)}" text-anchor="start" font-size="${FONT_SIZES.nodeLabel}" font-weight="${FONT_WEIGHTS.nodeLabel}" dy="${TEXT_BASELINE_SHIFT}" class="${labelClass}">${escapeXml(task.name)}</text>`
    );
    if (task.isMilestone) {
      const half = task.width;
      parts.push(
        `<path d="M${r(task.x)},${r(task.y - half)} L${r(task.x + half)},${r(task.y)} L${r(task.x)},${r(task.y + half)} L${r(task.x - half)},${r(task.y)} Z" ${look(task)}/>`
      );
    } else {
      parts.push(
        `<rect x="${r(task.x)}" y="${r(task.y - task.height / 2)}" width="${r(task.width)}" height="${r(task.height)}" rx="3" ${look(task)}/>`
      );
    }
    parts.push("</g>");
  }
  parts.push(...markerParts);
  parts.push("</svg>");
  return parts.join("\n");
}

// src/ascii/gantt.ts
var AXIS_WIDTH = 48;
function barChar(task, useAscii) {
  if (task.tags.includes("done")) return useAscii ? "-" : "\u2591";
  if (task.tags.includes("active")) return useAscii ? "=" : "\u2593";
  return useAscii ? "#" : "\u2588";
}
function renderGanttAscii(text7, config, colorMode = "none", theme = { fg: "", border: "", line: "", arrow: "" }) {
  const lines = text7.split("\n").map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%"));
  const diagram = parseGanttDiagram(lines);
  const { useAscii } = config;
  const V = useAscii ? "|" : "\u2502";
  const H = useAscii ? "-" : "\u2500";
  const corner = useAscii ? "+" : "\u2514";
  const tick = useAscii ? "+" : "\u252C";
  const milestone = useAscii ? "*" : "\u25C6";
  const { from, to } = chartSpan(diagram);
  const col = (t) => Math.round((t - from) / (to - from) * AXIS_WIDTH);
  const indent = diagram.sections.some((section) => section.name) ? "  " : "";
  const nameW2 = Math.max(
    0,
    ...diagram.sections.map((section) => section.name.length),
    ...diagram.sections.flatMap((section) => section.tasks.map((task) => indent.length + task.name.length))
  );
  const accent = theme.accent ?? CHART_ACCENT_FALLBACK;
  const colored = (s, task) => {
    if (colorMode === "none") return s;
    if (task.tags.includes("crit")) return colorizeText(s, CRIT_COLOR, colorMode);
    if (task.tags.includes("active")) return colorizeText(s, accent, colorMode);
    return s;
  };
  const out = [];
  if (diagram.title) out.push(diagram.title, "");
  const markerCols = diagram.markers.map((marker) => ({ name: marker.name, at: Math.min(AXIS_WIDTH - 1, col(marker.at)) }));
  if (markerCols.length > 0) {
    let names = "";
    for (const { name, at } of [...markerCols].sort((a, b) => a.at - b.at)) {
      if (names.length > 0 && names.length + 1 > at) continue;
      names = names.padEnd(at) + name;
    }
    out.push(`${" ".repeat(nameW2)}  ${names}`);
  }
  const blank = Array.from({ length: AXIS_WIDTH }, () => " ");
  for (const { at } of markerCols) blank[at] = useAscii ? ":" : "\u2506";
  for (const section of diagram.sections) {
    if (section.name) out.push(section.name);
    for (const task of section.tasks) {
      let start;
      let mark2;
      if (task.tags.includes("milestone")) {
        start = Math.min(AXIS_WIDTH - 1, col((task.start + task.renderEnd) / 2));
        mark2 = milestone;
      } else {
        start = Math.min(AXIS_WIDTH - 1, col(task.start));
        const end = Math.max(start + 1, col(task.renderEnd));
        mark2 = barChar(task, useAscii).repeat(end - start);
      }
      const tags = task.tags.filter((tag) => tag !== "milestone");
      const tail = tags.length > 0 ? ` ${tags.join(" ")}` : "";
      const before = blank.slice(0, start).join("");
      const after = blank.slice(start + mark2.length + tail.length).join("");
      out.push(`${(indent + task.name).padEnd(nameW2)} ${V}${before}${colored(mark2, task)}${tail}${after}`.trimEnd());
    }
  }
  const sample = formatAxis(from, diagram.axisFormat);
  const room = Math.max(2, Math.floor(AXIS_WIDTH / (sample.length + 2)));
  const ticks = chooseTicks(diagram, from, to, room).map((t) => ({ at: col(t), label: formatAxis(t, diagram.axisFormat) }));
  const axis = Array.from({ length: AXIS_WIDTH + 1 }, () => H);
  for (const { at } of ticks) axis[Math.min(at, AXIS_WIDTH)] = tick;
  let labels = "";
  for (const { at, label } of ticks) {
    if (labels.length > 0 && labels.length + 1 > at) continue;
    labels = labels.padEnd(at) + label;
  }
  out.push(`${" ".repeat(nameW2)} ${corner}${axis.join("")}`);
  out.push(`${" ".repeat(nameW2)}  ${labels}`.trimEnd());
  return out.join("\n");
}

// src/gitgraph/parser.ts
var MAIN = "main";
var COMMIT_TYPES = /* @__PURE__ */ new Set(["NORMAL", "REVERSE", "HIGHLIGHT"]);
function readAttributes(text7, allowed, line2) {
  const attributes = /* @__PURE__ */ new Map();
  const pattern = /([A-Za-z]+)\s*:\s*(?:"([^"]*)"|(\S+))\s*/y;
  let rest = text7.trim();
  while (rest.length > 0) {
    pattern.lastIndex = 0;
    const match = pattern.exec(rest);
    if (!match || !allowed.includes(match[1])) throw new Error(`Git graph: cannot read "${line2}"`);
    const values = attributes.get(match[1]) ?? [];
    values.push(match[2] ?? match[3]);
    attributes.set(match[1], values);
    rest = rest.slice(pattern.lastIndex);
  }
  return attributes;
}
function readName(text7, line2) {
  const match = /^(?:"([^"]+)"|([^\s"]+))(.*)$/.exec(text7.trim());
  if (!match) throw new Error(`Git graph: cannot read "${line2}"`);
  return { name: match[1] ?? match[2], rest: match[3] };
}
function readType(values, line2) {
  const value = values?.[values.length - 1];
  if (value === void 0) return void 0;
  if (!COMMIT_TYPES.has(value)) throw new Error(`Git graph: unknown commit type in "${line2}"`);
  return value;
}
function parseGitGraph(lines) {
  let direction = "LR";
  const commits = /* @__PURE__ */ new Map();
  const ordered = [];
  const heads = /* @__PURE__ */ new Map([[MAIN, void 0]]);
  const branches = [{ name: MAIN, from: void 0, order: 0 }];
  let current = MAIN;
  let head;
  let inAccDescr = false;
  const add = (commit, extraParent) => {
    const full = {
      ...commit,
      seq: ordered.length,
      branch: current,
      parents: head ? [head.id, ...extraParent ? [extraParent] : []] : []
    };
    commits.set(full.id, full);
    ordered.push(full);
    heads.set(current, full.id);
    head = full;
  };
  const madeUpId = () => {
    let id = `${ordered.length}`;
    while (commits.has(id)) id = `${id}'`;
    return id;
  };
  for (const rawLine of lines) {
    const line2 = rawLine.trim();
    if (line2.length === 0 || line2.startsWith("%%")) continue;
    if (inAccDescr) {
      if (line2.includes("}")) inAccDescr = false;
      continue;
    }
    if (/^accDescr\s*\{/.test(line2)) {
      inAccDescr = !line2.includes("}");
      continue;
    }
    if (/^(?:accTitle|accDescr)\s*:/.test(line2)) continue;
    const header = /^gitGraph\s*(?:(LR|TB|BT)\s*)?:?$/i.exec(line2);
    if (header) {
      if (header[1]) direction = header[1].toUpperCase();
      continue;
    }
    const command = /^(commit|branch|checkout|switch|merge|cherry-pick)(?:\s+(.*))?$/.exec(line2);
    if (!command) throw new Error(`Git graph: cannot read "${line2}"`);
    const args = command[2] ?? "";
    switch (command[1]) {
      case "commit": {
        const attributes = readAttributes(args, ["id", "type", "tag", "msg"], line2);
        const id = attributes.get("id")?.at(-1);
        add({
          id: id ?? madeUpId(),
          hasLabel: id !== void 0,
          kind: "COMMIT",
          type: readType(attributes.get("type"), line2) ?? "NORMAL",
          tags: attributes.get("tag") ?? []
        });
        break;
      }
      case "branch": {
        const { name, rest } = readName(args, line2);
        const attributes = readAttributes(rest, ["order"], line2);
        if (heads.has(name)) throw new Error(`Git graph: the branch "${name}" already exists`);
        const order = attributes.get("order")?.at(-1);
        if (order !== void 0 && !/^\d+$/.test(order)) throw new Error(`Git graph: cannot read the order in "${line2}"`);
        heads.set(name, head?.id);
        branches.push({ name, from: head?.id, order: order === void 0 ? void 0 : Number(order) });
        current = name;
        break;
      }
      case "checkout":
      case "switch": {
        const { name, rest } = readName(args, line2);
        if (rest.trim()) throw new Error(`Git graph: cannot read "${line2}"`);
        if (!heads.has(name)) throw new Error(`Git graph: no branch "${name}" to check out`);
        current = name;
        const id = heads.get(name);
        head = id === void 0 ? void 0 : commits.get(id);
        break;
      }
      case "merge": {
        const { name, rest } = readName(args, line2);
        const attributes = readAttributes(rest, ["id", "type", "tag"], line2);
        const otherId = heads.get(name);
        const other = otherId === void 0 ? void 0 : commits.get(otherId);
        if (head && other && head.branch === name) throw new Error(`Git graph: cannot merge "${name}" into itself`);
        if (current === name) throw new Error(`Git graph: cannot merge "${name}" into itself`);
        if (!head) throw new Error(`Git graph: the branch "${current}" has no commits to merge into`);
        if (!heads.has(name)) throw new Error(`Git graph: no branch "${name}" to merge`);
        if (!other) throw new Error(`Git graph: the branch "${name}" has no commits to merge`);
        if (other === head) throw new Error(`Git graph: "${name}" and "${current}" have the same head`);
        const id = attributes.get("id")?.at(-1);
        if (id !== void 0 && commits.has(id)) throw new Error(`Git graph: a commit "${id}" already exists`);
        add(
          {
            id: id ?? madeUpId(),
            hasLabel: id !== void 0,
            kind: "MERGE",
            type: readType(attributes.get("type"), line2) ?? "MERGE",
            tags: attributes.get("tag") ?? []
          },
          other.id
        );
        break;
      }
      case "cherry-pick": {
        const attributes = readAttributes(args, ["id", "parent", "tag"], line2);
        const sourceId = attributes.get("id")?.at(-1);
        const source = sourceId === void 0 ? void 0 : commits.get(sourceId);
        if (!source) throw new Error(`Git graph: no commit "${sourceId ?? ""}" to cherry-pick`);
        const parent = attributes.get("parent")?.at(-1);
        if (parent !== void 0 && !source.parents.includes(parent)) {
          throw new Error(`Git graph: "${parent}" is not a parent of "${source.id}"`);
        }
        if (source.kind === "MERGE" && parent === void 0) {
          throw new Error(`Git graph: cherry-picking the merge "${source.id}" needs a parent`);
        }
        if (source.branch === current) throw new Error(`Git graph: "${source.id}" is already on "${current}"`);
        if (!head) throw new Error(`Git graph: the branch "${current}" has no commits to cherry-pick onto`);
        add(
          {
            id: madeUpId(),
            hasLabel: false,
            kind: "CHERRY_PICK",
            type: "CHERRY_PICK",
            // Tagged with where it came from unless tags are written, as in Mermaid
            tags: attributes.get("tag")?.filter(Boolean) ?? [`cherry-pick:${source.id}${source.kind === "MERGE" ? `|parent:${parent}` : ""}`]
          },
          source.id
        );
        break;
      }
    }
  }
  const key = (branch, i) => branch.order ?? i / branches.length;
  const sorted = branches.map((branch, i) => ({ branch, key: key(branch, i) })).sort((a, b) => a.key - b.key).map(({ branch: { name, from } }) => ({ name, from }));
  return { direction, branches: sorted, commits: ordered };
}

// src/ascii/gitgraph.ts
var UP2 = 1;
var DOWN2 = 2;
var LEFT2 = 4;
var RIGHT2 = 8;
function markChar(type, useAscii) {
  switch (type) {
    case "MERGE":
      return useAscii ? "@" : "\u25CE";
    case "REVERSE":
      return useAscii ? "x" : "\u2297";
    case "HIGHLIGHT":
      return useAscii ? "#" : "\u25A0";
    case "CHERRY_PICK":
      return useAscii ? "o" : "\u25CB";
    default:
      return useAscii ? "*" : "\u25CF";
  }
}
function lineChar(cell, useAscii) {
  const { dirs, solid } = cell;
  const vertical = (dirs & (UP2 | DOWN2)) !== 0;
  const horizontal = (dirs & (LEFT2 | RIGHT2)) !== 0;
  if (useAscii) {
    if (vertical && horizontal) return "+";
    if (vertical) return solid ? "|" : ":";
    if (horizontal) return solid ? "-" : ".";
    return " ";
  }
  switch (dirs) {
    case 0:
      return " ";
    case UP2:
    case DOWN2:
    case UP2 | DOWN2:
      return solid ? "\u2502" : "\u2506";
    case LEFT2:
    case RIGHT2:
    case LEFT2 | RIGHT2:
      return solid ? "\u2500" : "\u2504";
    case DOWN2 | RIGHT2:
      return "\u256D";
    case DOWN2 | LEFT2:
      return "\u256E";
    case UP2 | RIGHT2:
      return "\u2570";
    case UP2 | LEFT2:
      return "\u256F";
    case UP2 | DOWN2 | RIGHT2:
      return "\u251C";
    case UP2 | DOWN2 | LEFT2:
      return "\u2524";
    case DOWN2 | LEFT2 | RIGHT2:
      return "\u252C";
    case UP2 | LEFT2 | RIGHT2:
      return "\u2534";
    default:
      return "\u253C";
  }
}
function renderGitGraphAscii(text7, config, colorMode = "none", theme = { fg: "", border: "", line: "", arrow: "" }) {
  const lines = text7.split("\n");
  const graph = parseGitGraph(lines);
  const { useAscii } = config;
  const { commits } = graph;
  if (commits.length === 0) return "";
  const byId = /* @__PURE__ */ new Map();
  for (const commit of commits) byId.set(commit.id, commit);
  const withCommits = new Set(commits.map((commit) => commit.branch));
  const laneOf = new Map(
    graph.branches.filter((branch) => withCommits.has(branch.name)).map((branch, i) => [branch.name, i])
  );
  const laneCount = laneOf.size;
  const width = laneCount * 2 - 1;
  const rowOf = (commit) => commits.length - 1 - commit.seq;
  const colOf = (branch) => laneOf.get(branch) * 2;
  const grid = commits.map(() => Array.from({ length: width }, () => ({ dirs: 0, solid: false })));
  const touch = (row, col, dirs, solid) => {
    const cell = grid[row][col];
    cell.dirs |= dirs;
    cell.solid ||= solid;
  };
  const vertical = (col, top, bottom, solid) => {
    if (top === bottom) return;
    touch(top, col, DOWN2, solid);
    for (let row = top + 1; row < bottom; row++) touch(row, col, UP2 | DOWN2, solid);
    touch(bottom, col, UP2, solid);
  };
  const horizontal = (row, from, to, solid) => {
    if (from === to) return;
    const [left, right] = from < to ? [from, to] : [to, from];
    touch(row, left, RIGHT2, solid);
    for (let col = left + 1; col < right; col++) touch(row, col, LEFT2 | RIGHT2, solid);
    touch(row, right, LEFT2, solid);
  };
  for (const branch of laneOf.keys()) {
    const own = commits.filter((commit) => commit.branch === branch);
    const first = own[0];
    const last = own[own.length - 1];
    const col = colOf(branch);
    const parent = first.parents[0] === void 0 ? void 0 : byId.get(first.parents[0]);
    if (parent && parent.branch !== branch) {
      vertical(col, rowOf(last), rowOf(parent), true);
      horizontal(rowOf(parent), colOf(parent.branch), col, true);
    } else {
      vertical(col, rowOf(last), rowOf(first), true);
    }
  }
  for (const commit of commits) {
    const second = commit.parents[1] === void 0 ? void 0 : byId.get(commit.parents[1]);
    if (!second) continue;
    const solid = commit.kind !== "CHERRY_PICK";
    const col = colOf(second.branch);
    vertical(col, rowOf(commit), rowOf(second), solid);
    horizontal(rowOf(commit), col, colOf(commit.branch), solid);
  }
  for (const commit of commits) grid[rowOf(commit)][colOf(commit.branch)].mark = markChar(commit.type, useAscii);
  const heads = /* @__PURE__ */ new Map();
  for (const branch of graph.branches) {
    const own = commits.filter((commit) => commit.branch === branch.name);
    const at = own.length > 0 ? own[own.length - 1].id : branch.from;
    if (at === void 0) continue;
    heads.set(at, [...heads.get(at) ?? [], branch.name]);
  }
  const lastWithId = /* @__PURE__ */ new Map();
  for (const commit of commits) lastWithId.set(commit.id, commit);
  const accent = theme.accent ?? CHART_ACCENT_FALLBACK;
  const out = [];
  for (const commit of [...commits].reverse()) {
    const row = grid[rowOf(commit)];
    const art = row.map((cell) => {
      if (cell.mark === void 0) return lineChar(cell, useAscii);
      return colorMode === "none" ? cell.mark : colorizeText(cell.mark, accent, colorMode);
    }).join("");
    const names = lastWithId.get(commit.id) === commit ? heads.get(commit.id) ?? [] : [];
    const text8 = [
      ...commit.hasLabel ? [commit.id] : [],
      ...names.length > 0 ? [`(${names.join(", ")})`] : [],
      ...commit.tags.map((tag) => `[${tag}]`)
    ].join(" ");
    out.push(`${art}  ${text8}`.trimEnd());
  }
  return out.join("\n");
}

// src/treemap/parser.ts
var NAME2 = String.raw`"[^"]*"|'[^']*'`;
var CLASS = String.raw`[A-Za-z_]\w*`;
var LINE_END = String.raw`[\t ]*(?:%%.*)?$`;
var SECTION = new RegExp(String.raw`^(${NAME2})(?::::(${CLASS}))?${LINE_END}`);
var LEAF = new RegExp(String.raw`^(${NAME2})[\t ]*[:,][\t ]*([0-9.][0-9_.,]*)(?::::(${CLASS}))?${LINE_END}`);
var CLASS_DEF = new RegExp(String.raw`^classDef[\t ]+([A-Za-z_]\w+)(?:[\t ]+((?:(?!%%)[^;])*?))?[\t ]*;?${LINE_END}`);
var TITLE = new RegExp(String.raw`^title(?:[\t ]+(.*?))?${LINE_END}`);
var HEADER = new RegExp(String.raw`^treemap(?:-beta)?${LINE_END}`);
function nodeValue(node) {
  if (!node.children) return node.value ?? 0;
  return node.children.reduce((sum, child) => sum + nodeValue(child), 0);
}
function splitStyles(text7) {
  return text7.replace(/\\,/g, "\0").split(",").map((style) => style.replace(/\u0000/g, ",").trim()).filter((style) => style.length > 0);
}
function parseTreemapDiagram(lines) {
  const chart = { roots: [], classDefs: {} };
  const stack = [];
  let seenHeader = false;
  let inAccDescr = false;
  for (const rawLine of lines) {
    const line2 = rawLine.trim();
    if (line2.length === 0 || line2.startsWith("%%")) continue;
    if (inAccDescr) {
      if (line2.includes("}")) inAccDescr = false;
      continue;
    }
    if (!seenHeader) {
      if (!HEADER.test(line2)) throw new Error(`Treemap: expected "treemap-beta" but found "${line2}"`);
      seenHeader = true;
      continue;
    }
    if (/^accDescr[\t ]*\{/.test(line2)) {
      inAccDescr = !line2.includes("}");
      continue;
    }
    if (/^(?:accTitle|accDescr)[\t ]*:/.test(line2)) continue;
    const titleMatch = TITLE.exec(line2);
    if (titleMatch) {
      chart.title = titleMatch[1] ?? "";
      continue;
    }
    const classDefMatch = CLASS_DEF.exec(line2);
    if (classDefMatch) {
      const [, className, styles] = classDefMatch;
      chart.classDefs[className] = [...chart.classDefs[className] ?? [], ...splitStyles(styles ?? "")];
      continue;
    }
    let node;
    const leafMatch = LEAF.exec(line2);
    const sectionMatch = leafMatch ? null : SECTION.exec(line2);
    if (leafMatch) {
      const [, name, valueText, className] = leafMatch;
      const value = parseFloat(valueText.replace(/,/g, ""));
      if (Number.isNaN(value)) throw new Error(`Treemap: "${valueText}" is not a number, in "${line2}"`);
      node = { name: name.slice(1, -1), value };
      if (className) node.className = className;
    } else if (sectionMatch) {
      const [, name, className] = sectionMatch;
      node = { name: name.slice(1, -1), children: [] };
      if (className) node.className = className;
    } else {
      throw new Error(`Invalid treemap line: "${line2}"`);
    }
    const indent = rawLine.length - rawLine.trimStart().length;
    while (stack.length > 0 && stack[stack.length - 1].indent >= indent) stack.pop();
    const parent = stack[stack.length - 1];
    if (parent) parent.node.children.push(node);
    else chart.roots.push(node);
    if (node.children) stack.push({ node, indent });
  }
  if (!seenHeader) throw new Error("Treemap: the chart is empty");
  return chart;
}

// src/treemap/layout.ts
var TREEMAP = {
  padding: 16,
  /** The area the nodes are tiled into. */
  width: 720,
  height: 440,
  titleSize: 18,
  titleWeight: 600,
  titlePad: 10,
  /** A section's header band, and its margins on the other sides. */
  headerHeight: 24,
  sectionPad: 6,
  /** The gap between the children of one section. */
  gap: 6,
  headerSize: 12,
  /** The smallest size a name is shrunk to before it is shortened. */
  minTextSize: 10,
  /** The smallest size of a value under a shrunk name. */
  minValueSize: 9,
  headerWeight: 600,
  headerValueSize: 11,
  headerValueWeight: 400,
  /** Space between a header's text and the section's sides. */
  headerInset: 6,
  labelSize: 13,
  labelWeight: 500,
  valueSize: 11,
  valueWeight: 400,
  /** Space kept between a leaf's text and its sides. */
  leafInset: 4,
  /** Space between a leaf's name and its value. */
  labelGap: 2
};
var PHI = (1 + Math.sqrt(5)) / 2;
function size(node) {
  if (!node.children) return { node, value: node.value ?? 0 };
  const children = node.children.map(size).sort((a, b) => b.value - a.value);
  return { node, value: nodeValue(node), children };
}
function squarify(items, total, area) {
  const out = [];
  let { x0, y0, x1, y1 } = area;
  let value = total;
  let i0 = 0;
  let i1 = 0;
  const n = items.length;
  while (i0 < n) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    let sumValue = 0;
    do
      sumValue = items[i1++].value;
    while (!sumValue && i1 < n);
    let minValue = sumValue;
    let maxValue = sumValue;
    const alpha = Math.max(dy / dx, dx / dy) / (value * PHI);
    let beta = sumValue * sumValue * alpha;
    let minRatio = Math.max(maxValue / beta, beta / minValue);
    for (; i1 < n; ++i1) {
      const itemValue = items[i1].value;
      sumValue += itemValue;
      if (itemValue < minValue) minValue = itemValue;
      if (itemValue > maxValue) maxValue = itemValue;
      beta = sumValue * sumValue * alpha;
      const newRatio = Math.max(maxValue / beta, beta / minValue);
      if (newRatio > minRatio) {
        sumValue -= itemValue;
        break;
      }
      minRatio = newRatio;
    }
    const row = items.slice(i0, i1);
    if (dx < dy) {
      const rowY1 = value ? y0 + dy * sumValue / value : y1;
      let x = x0;
      for (const item of row) {
        const w = sumValue ? (x1 - x0) * item.value / sumValue : 0;
        out.push({ x0: x, y0, x1: x + w, y1: rowY1 });
        x += w;
      }
      y0 = rowY1;
    } else {
      const rowX1 = value ? x0 + dx * sumValue / value : x1;
      let y = y0;
      for (const item of row) {
        const h = sumValue ? (y1 - y0) * item.value / sumValue : 0;
        out.push({ x0, y0: y, x1: rowX1, y1: y + h });
        y += h;
      }
      x0 = rowX1;
    }
    value -= sumValue;
    i0 = i1;
  }
  return out;
}
function fit(text7, width, fontSize, fontWeight) {
  if (measureTextWidth(text7, fontSize, fontWeight) <= width) return text7;
  const letters = [...text7];
  for (let n = letters.length - 1; n > 0; n--) {
    const shortened = letters.slice(0, n).join("").trimEnd() + "\u2026";
    if (measureTextWidth(shortened, fontSize, fontWeight) <= width) return shortened;
  }
  return "";
}
function fitSized(text7, width, size2, fontWeight) {
  for (let s = size2; s >= TREEMAP.minTextSize; s--) {
    if (measureTextWidth(text7, s, fontWeight) <= width) return { text: text7, size: s };
  }
  const shortened = fit(text7, width, TREEMAP.minTextSize, fontWeight);
  return shortened ? { text: shortened, size: TREEMAP.minTextSize } : void 0;
}
function formatValue(value) {
  return value.toLocaleString("en-US", { maximumSignificantDigits: 12 });
}
function styleOf(chart, node) {
  const styles = node.className ? chart.classDefs[node.className] : void 0;
  if (!styles) return void 0;
  const style = {};
  for (const entry of styles) {
    const at = entry.indexOf(":");
    if (at < 0) continue;
    const key = entry.slice(0, at).trim();
    const value = entry.slice(at + 1).trim();
    if (key === "fill") style.fill = value;
    else if (key === "stroke") style.stroke = value;
    else if (key === "stroke-width") style.strokeWidth = value;
    else if (key === "color") style.color = value;
  }
  return Object.keys(style).length > 0 ? style : void 0;
}
function layoutTreemapDiagram(chart, _options = {}) {
  const T = TREEMAP;
  const titleSpace = chart.title ? T.titleSize + T.titlePad * 2 : 0;
  const area = {
    x0: T.padding,
    y0: T.padding + titleSpace,
    x1: T.padding + T.width,
    y1: T.padding + titleSpace + T.height
  };
  const roots = chart.roots.map(size).sort((a, b) => b.value - a.value);
  const total = roots.reduce((sum, root) => sum + root.value, 0);
  const nodes = [];
  const place = (item, tile, depth, group) => {
    const x0 = Math.round(tile.x0);
    const y0 = Math.round(tile.y0);
    const x1 = Math.round(tile.x1);
    const y1 = Math.round(tile.y1);
    const width2 = x1 - x0;
    const height2 = y1 - y0;
    if (width2 <= 0 || height2 <= 0) return;
    const isSection = item.children !== void 0;
    const positioned = {
      name: item.node.name,
      value: item.value,
      depth,
      group,
      isSection,
      x: x0,
      y: y0,
      width: width2,
      height: height2
    };
    const style = styleOf(chart, item.node);
    if (style) positioned.style = style;
    const valueText = formatValue(item.value);
    const valueSizeFor = (nameSize, usual) => Math.max(T.minValueSize, Math.min(usual, nameSize - 2));
    if (isSection) {
      const inner2 = width2 - T.headerInset * 2;
      const headerY = y0 + T.headerHeight / 2;
      const valueW = measureTextWidth(valueText, T.headerValueSize, T.headerValueWeight);
      if (T.headerHeight <= height2) {
        const withValue = fitSized(item.node.name, inner2 - valueW - T.headerInset, T.headerSize, T.headerWeight);
        if (withValue && withValue.text === item.node.name) {
          const size2 = withValue.size < T.headerSize ? { size: withValue.size } : {};
          positioned.label = { text: withValue.text, x: x0 + T.headerInset, y: headerY, anchor: "start", ...size2 };
          const valueSize = valueSizeFor(withValue.size, T.headerValueSize);
          positioned.valueLabel = {
            text: valueText,
            x: x1 - T.headerInset,
            y: headerY,
            anchor: "end",
            ...valueSize < T.headerValueSize ? { size: valueSize } : {}
          };
        } else {
          const alone = fitSized(item.node.name, inner2, T.headerSize, T.headerWeight);
          if (alone) {
            positioned.label = {
              text: alone.text,
              x: x0 + T.headerInset,
              y: headerY,
              anchor: "start",
              ...alone.size < T.headerSize ? { size: alone.size } : {}
            };
          }
        }
      }
      nodes.push(positioned);
      const half = T.gap / 2;
      const childArea = {
        x0: x0 + T.sectionPad - half,
        y0: y0 + T.headerHeight - half,
        x1: x1 - T.sectionPad + half,
        y1: y1 - T.sectionPad + half
      };
      if (childArea.x1 <= childArea.x0 || childArea.y1 <= childArea.y0 || item.value <= 0) return;
      const tiles = squarify(item.children, item.value, childArea);
      const groupOf = (i) => group >= 0 ? group : item.children.length > 1 ? i : -1;
      item.children.forEach((child, i) => {
        const t = tiles[i];
        place(child, { x0: t.x0 + half, y0: t.y0 + half, x1: t.x1 - half, y1: t.y1 - half }, depth + 1, groupOf(i));
      });
      return;
    }
    const inner = width2 - T.leafInset * 2;
    const cx = x0 + width2 / 2;
    const cy = y0 + height2 / 2;
    const label = height2 >= T.minTextSize + T.leafInset * 2 ? fitSized(item.node.name, inner, T.labelSize, T.labelWeight) : void 0;
    if (label && height2 >= label.size + T.leafInset * 2) {
      const labelSize = label.size < T.labelSize ? { size: label.size } : {};
      const valueSize = valueSizeFor(label.size, T.valueSize);
      const bothH = label.size + T.labelGap + valueSize;
      const valueFits = height2 >= bothH + T.leafInset * 2 && measureTextWidth(valueText, valueSize, T.valueWeight) <= inner;
      if (valueFits) {
        const top = cy - bothH / 2;
        positioned.label = { text: label.text, x: cx, y: top + label.size / 2, anchor: "middle", ...labelSize };
        positioned.valueLabel = {
          text: valueText,
          x: cx,
          y: top + label.size + T.labelGap + valueSize / 2,
          anchor: "middle",
          ...valueSize < T.valueSize ? { size: valueSize } : {}
        };
      } else {
        positioned.label = { text: label.text, x: cx, y: cy, anchor: "middle", ...labelSize };
      }
    }
    nodes.push(positioned);
  };
  if (total > 0) {
    const half = T.gap / 2;
    const tiles = squarify(roots, total, { x0: area.x0 - half, y0: area.y0 - half, x1: area.x1 + half, y1: area.y1 + half });
    roots.forEach((root, i) => {
      const t = tiles[i];
      place(root, { x0: t.x0 + half, y0: t.y0 + half, x1: t.x1 - half, y1: t.y1 - half }, 1, roots.length > 1 ? i : -1);
    });
  }
  const width = T.padding * 2 + T.width;
  const height = total > 0 ? area.y1 + T.padding : T.padding * 2 + titleSpace;
  const title = chart.title ? { text: chart.title, x: width / 2, y: T.padding + T.titlePad + T.titleSize / 2, anchor: "middle" } : void 0;
  return { width, height, ...title ? { title } : {}, nodes };
}

// src/ascii/treemap.ts
var BAR_WIDTH2 = 20;
var MIN_BAR_WIDTH = 10;
var MAX_LINE_WIDTH = 80;
function shown(nodes) {
  return nodes.filter((node) => nodeValue(node) > 0).sort((a, b) => nodeValue(b) - nodeValue(a));
}
function percent(share) {
  const rounded = Math.round(share * 100);
  return rounded === 0 ? "<1%" : `${rounded}%`;
}
function renderTreemapAscii(text7, config, colorMode = "none", theme = { fg: "", border: "", line: "", arrow: "" }) {
  const lines = text7.split("\n").filter((l) => l.trim().length > 0 && !l.trim().startsWith("%%"));
  const chart = parseTreemapDiagram(lines);
  const branch = config.useAscii ? "+-" : "\u251C\u2500";
  const lastBranch = config.useAscii ? "`-" : "\u2514\u2500";
  const pipe = config.useAscii ? "|  " : "\u2502  ";
  const space = "   ";
  const filled = config.useAscii ? "#" : "\u2588";
  const empty = config.useAscii ? "." : "\u2591";
  const rows = [];
  const walk = (node, prefix, connector, childPrefix) => {
    rows.push({ tree: `${prefix}${connector}${node.name}`, value: nodeValue(node) });
    const children = shown(node.children ?? []);
    children.forEach((child, i) => {
      const isLast = i === children.length - 1;
      walk(child, childPrefix, `${isLast ? lastBranch : branch} `, `${childPrefix}${isLast ? space : pipe}`);
    });
  };
  const roots = shown(chart.roots);
  for (const root of roots) walk(root, "", "", "");
  const out = [];
  if (chart.title) out.push(chart.title);
  if (rows.length === 0) return out.join("\n");
  if (chart.title) out.push("");
  const total = roots.reduce((sum, root) => sum + nodeValue(root), 0);
  const treeWidth = Math.max(...rows.map((row) => row.tree.length));
  const valueWidth = Math.max(...rows.map((row) => formatValue(row.value).length));
  const percentWidth = 4;
  const fixedWidth = treeWidth + 2 + valueWidth + 2 + 1 + percentWidth;
  const roomForBar = MAX_LINE_WIDTH - fixedWidth;
  const barWidth = roomForBar < MIN_BAR_WIDTH ? 0 : Math.min(BAR_WIDTH2, roomForBar);
  const accent = theme.accent ?? CHART_ACCENT_FALLBACK;
  for (const row of rows) {
    const share = row.value / total;
    const value = formatValue(row.value).padStart(valueWidth);
    const shareText = percent(share).padStart(percentWidth);
    if (barWidth === 0) {
      out.push(`${row.tree.padEnd(treeWidth)}  ${value}  ${shareText}`);
      continue;
    }
    const cells = Math.max(1, Math.round(share * barWidth));
    const done = filled.repeat(cells);
    const bar = (colorMode === "none" ? done : colorizeText(done, accent, colorMode)) + empty.repeat(barWidth - cells);
    out.push(`${row.tree.padEnd(treeWidth)}  ${value}  ${bar} ${shareText}`);
  }
  return out.join("\n");
}

// src/kanban/parser.ts
var OPENERS = ["-)", "(-", "))", ")", "((", "{{", "(", "["];
var CLOSERS = ["))", ")", "]", "}}", "(-", "-)", "((", "("];
var TRAILING_COMMENT = /\s*(?:%%.*)?$/;
function fail(message, line2) {
  throw new Error(`Kanban: ${message}, in "${line2.trim()}"`);
}
function unquote3(text7) {
  if (text7.startsWith("'")) return text7.slice(1, -1).replace(/''/g, "'");
  return text7.slice(1, -1).replace(/\\(["\\/])/g, "$1").replace(/\\n/g, "\n").replace(/\\t/g, "	");
}
function splitOutsideQuotes(text7, separator, line2) {
  const parts = [];
  let current = "";
  let quote;
  for (let i = 0; i < text7.length; i++) {
    const ch = text7[i];
    if (quote) {
      current += ch;
      if (ch === "\\" && quote === '"') {
        current += text7[++i] ?? "";
      } else if (ch === quote) {
        if (quote === "'" && text7[i + 1] === "'") current += text7[++i];
        else quote = void 0;
      }
      continue;
    }
    if ((ch === '"' || ch === "'") && /(?:^|:)$/.test(current.trimEnd())) quote = ch;
    if (ch === separator) {
      parts.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  if (quote) fail("a quote in @{ \u2026 } is not closed", line2);
  parts.push(current);
  return parts;
}
function scalar(raw) {
  const text7 = raw.trim();
  if (text7.startsWith('"') || text7.startsWith("'")) return unquote3(text7) || void 0;
  if (text7 === "" || text7 === "null" || text7 === "false") return void 0;
  if (/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/.test(text7)) {
    const n = Number(text7);
    return n === 0 ? void 0 : String(n);
  }
  return text7;
}
function readMetadata(raw, line2) {
  const entries = raw.includes("\n") ? raw.split("\n").map((entry) => splitOutsideQuotes(entry, "#", line2)[0]) : splitOutsideQuotes(raw, ",", line2);
  const data = {};
  for (const entry of entries) {
    if (entry.trim() === "") continue;
    const [keyText, ...rest] = splitOutsideQuotes(entry, ":", line2);
    let key = keyText.trim();
    if (key.startsWith('"') || key.startsWith("'")) key = unquote3(key);
    if (key in data) fail(`"${key}" is given twice in @{ \u2026 }`, line2);
    data[key] = rest.length > 0 ? scalar(rest.join(":")) : void 0;
  }
  return data;
}
function readBrackets(text7, line2) {
  const opener = OPENERS.find((o) => text7.startsWith(o));
  if (!opener) return void 0;
  let rest = text7.slice(opener.length);
  let body;
  if (rest.startsWith('"`')) {
    const end = rest.indexOf('`"', 2);
    if (end < 0) fail('a "` \u2026 `" text is not closed', line2);
    body = rest.slice(2, end);
    rest = rest.slice(end + 2);
  } else if (rest.startsWith('"')) {
    const end = rest.indexOf('"', 1);
    if (end < 0) fail('a "\u2026" text is not closed', line2);
    body = rest.slice(1, end);
    rest = rest.slice(end + 1);
  } else {
    body = /^[^)\](}]*/.exec(rest)[0];
    rest = rest.slice(body.length);
  }
  if (body === "") fail("a node has no text in its brackets", line2);
  const closer = CLOSERS.find((c) => rest.startsWith(c));
  if (!closer) fail("a node's brackets are not closed", line2);
  return { text: body, rest: rest.slice(closer.length) };
}
function parseKanbanDiagram(lines) {
  const chart = { columns: [] };
  let seenHeader = false;
  let columnIndent;
  let lastNode;
  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i].trimEnd();
    const trimmed = rawLine.trim();
    if (trimmed === "" || trimmed.startsWith("%%")) continue;
    if (!seenHeader) {
      if (!/^kanban(?:\s*%%.*)?$/i.test(trimmed)) fail('expected "kanban"', rawLine);
      seenHeader = true;
      continue;
    }
    const indent = rawLine.length - rawLine.trimStart().length;
    if (trimmed.startsWith(":::") || trimmed.startsWith("::icon(")) {
      if (!lastNode) fail("a decoration comes before any node", rawLine);
      continue;
    }
    const idText = /^[^([){}@]*/.exec(trimmed)[0];
    if (/^kanban/i.test(idText)) fail('an id may not start with "kanban"', rawLine);
    let rest = trimmed.slice(idText.length);
    let id = idText.replace(TRAILING_COMMENT, "").trim();
    let text7 = id;
    const brackets = readBrackets(rest, rawLine);
    if (brackets) {
      text7 = brackets.text;
      if (id === "") id = text7;
      rest = brackets.rest;
    } else if (id === "") {
      fail("a line is not a node", rawLine);
    }
    let metadata = {};
    if (rest.startsWith("@{")) {
      let raw = rest.slice(2);
      let end = -1;
      for (; ; ) {
        let inQuote = false;
        for (let j = 0; j < raw.length; j++) {
          const ch = raw[j];
          if (ch === '"') inQuote = !inQuote;
          else if (!inQuote && ch === "^") fail('a "^" in @{ \u2026 } is outside quotes', rawLine);
          else if (!inQuote && ch === "}") {
            end = j;
            break;
          }
        }
        if (end >= 0 || i + 1 >= lines.length) break;
        raw += "\n" + lines[++i];
      }
      if (end < 0) fail("@{ \u2026 } is not closed", rawLine);
      rest = raw.slice(end + 1);
      metadata = readMetadata(raw.slice(0, end), rawLine);
      if (metadata.shape && (metadata.shape !== metadata.shape.toLowerCase() || metadata.shape.includes("_"))) {
        fail(`no such shape: ${metadata.shape}`, rawLine);
      }
    }
    if (rest.replace(TRAILING_COMMENT, "") !== "") fail("text follows a node", rawLine);
    if (metadata.label) text7 = metadata.label;
    columnIndent ??= indent;
    if (indent < columnIndent) fail("a node is indented less than the columns", rawLine);
    if (indent === columnIndent) {
      const column = { id, text: text7, cards: [] };
      chart.columns.push(column);
      lastNode = column;
    } else {
      const card = { id, text: text7 };
      if (metadata.assigned) card.assigned = metadata.assigned;
      if (metadata.ticket) card.ticket = metadata.ticket;
      if (metadata.priority) card.priority = metadata.priority;
      chart.columns[chart.columns.length - 1].cards.push(card);
      lastNode = card;
    }
  }
  if (!seenHeader) throw new Error("Kanban: the chart is empty");
  return chart;
}

// src/kanban/wrap.ts
var NO_LINE_START = /* @__PURE__ */ new Set([..."\u3001\u3002\uFF0C\uFF0E,.\uFF09)\uFF3D]\uFF5D}\u3015\u3009\u300B\u300D\u300F\u3011\u3019\u3017\u301F\u2019\u201D\uFF01!\uFF1F?\u203C\u2047\u2048\u2049\u30FC\u2010\u30A0\u2013\u301C\uFF5E\u30FB\uFF1A:\uFF1B;\u2026\u2025\u3083\u3085\u3087\u3063\u3041\u3043\u3045\u3047\u3049\u308E\u3095\u3096\u30E3\u30E5\u30E7\u30C3\u30A1\u30A3\u30A5\u30A7\u30A9\u30EE\u30F5\u30F6\u31F0\u31F1\u31F2\u31F3\u31F4\u31F5\u31F6\u31F7\u31F8\u31F9\u31FA\u31FB\u31FC\u31FD\u31FE\u31FF\u3005\u303B\u309D\u309E\u30FD\u30FE"]);
var NO_LINE_END = /* @__PURE__ */ new Set([..."\uFF08(\uFF3B[\uFF5B{\u3014\u3008\u300A\u300C\u300E\u3010\u3018\u3016\u301D\u2018\u201C"]);
var SPACELESS = String.raw`⺀-鿿가-힯豈-﫿＀-￯`;
var TOKENS = new RegExp(String.raw`[${SPACELESS}]|[^\s${SPACELESS}]+|\s+`, "gu");
var COMBINING = /[̀-ͯ᪰-᫿᷀-᷿⃐-⃿︠-︯]/;
function cellWidth(text7) {
  let width = 0;
  for (const ch of text7) {
    const c = ch.codePointAt(0) ?? 0;
    if (COMBINING.test(ch) || c >= 8203 && c <= 8207) continue;
    const wide = c >= 4352 && c <= 4447 || c >= 11904 && c <= 42191 || c >= 44032 && c <= 55203 || c >= 63744 && c <= 64255 || c >= 65072 && c <= 65103 || c >= 65280 && c <= 65376 || c >= 65504 && c <= 65510 || c >= 127744 && c <= 129791 || c >= 131072 && c <= 262141;
    width += wide ? 2 : 1;
  }
  return width;
}
function lineWidth(tokens, space) {
  return tokens.reduce((sum, t, i) => sum + t.width + (i > 0 && t.spaced ? space : 0), 0);
}
function lineText(tokens) {
  return tokens.map((t, i) => (i > 0 && t.spaced ? " " : "") + t.text).join("");
}
function wrapLines(text7, width, measure) {
  const space = measure(" ");
  const lines = [];
  for (const paragraph of text7.split("\n")) {
    const tokens = [];
    let spaced = false;
    for (const piece of paragraph.match(TOKENS) ?? []) {
      if (/^\s+$/.test(piece)) {
        spaced = true;
        continue;
      }
      const pieceWidth = measure(piece);
      if (pieceWidth <= width) {
        tokens.push({ text: piece, width: pieceWidth, spaced });
      } else {
        ;
        [...piece].forEach((letter, i) => tokens.push({ text: letter, width: measure(letter), spaced: i === 0 && spaced }));
      }
      spaced = false;
    }
    let line2 = [];
    for (const token of tokens) {
      if (line2.length === 0 || lineWidth([...line2, token], space) <= width) {
        line2.push(token);
        continue;
      }
      const next = [token];
      while (line2.length > 1) {
        const last = line2[line2.length - 1];
        const startsBadly = !next[0].spaced && NO_LINE_START.has([...next[0].text][0]);
        const endsBadly = NO_LINE_END.has([...last.text].at(-1));
        if (!startsBadly && !endsBadly) break;
        next.unshift(line2.pop());
      }
      lines.push(lineText(line2));
      line2 = next;
    }
    lines.push(lineText(line2));
  }
  return lines;
}

// src/kanban/layout.ts
var KANBAN = {
  padding: 16,
  columnWidth: 200,
  columnGap: 10,
  /** The band at a column's top for its name. */
  headerHeight: 32,
  headerSize: 13,
  headerWeight: 600,
  /** Space between a column's sides and its cards, and below its last card. */
  columnInset: 8,
  /** The least height of a column, as in Mermaid. */
  minColumnHeight: 50,
  cardGap: 6,
  cardPadX: 10,
  cardPadY: 8,
  textSize: 13,
  textWeight: 400,
  metaSize: 11,
  metaWeight: 400,
  /** Space between a card's text and its ticket and person assigned. */
  metaGap: 4,
  /** The width of a priority's bar. */
  priorityWidth: 4
};
var PRIORITY_COLORS = {
  "Very High": "#e5484d",
  High: "#f76b15",
  Low: "#3e63dd",
  "Very Low": "#8da4ef"
};
function plainText(text7) {
  return text7.replace(/<br\s*\/?>/gi, "\n").replace(/\*\*(.+?)\*\*/g, "$1").replace(/__(.+?)__/g, "$1").replace(/(?<!\*)\*([^\s*](?:[^*]*[^\s*])?)\*(?!\*)/g, "$1").replace(/~~(.+?)~~/g, "$1");
}
function fit2(text7, width, fontSize, fontWeight) {
  if (measureTextWidth(text7, fontSize, fontWeight) <= width) return text7;
  const letters = [...text7];
  for (let n = letters.length - 1; n > 0; n--) {
    const shortened = letters.slice(0, n).join("").trimEnd() + "\u2026";
    if (measureTextWidth(shortened, fontSize, fontWeight) <= width) return shortened;
  }
  return "";
}
function wrapText(text7, width, fontSize, fontWeight) {
  const measure = (s) => measureTextWidth(s, fontSize, fontWeight);
  const advance = (s) => /^\s+$/.test(s) ? measure(`x${s}x`) - measure("xx") : measure(s + s) - measure(s);
  return wrapLines(text7, width, advance);
}
function layoutCard(card, x, y, width) {
  const K = KANBAN;
  const inner = width - K.cardPadX * 2;
  const lineHeight = K.textSize * LINE_HEIGHT_RATIO;
  const lines = wrapText(plainText(card.text), inner, K.textSize, K.textWeight);
  const textTop = y + K.cardPadY;
  let height = K.cardPadY * 2 + lines.length * lineHeight;
  const positioned = {
    x,
    y,
    width,
    height: 0,
    lines,
    textX: x + K.cardPadX,
    // The middle of the first line
    textY: textTop + lineHeight / 2,
    lineHeight
  };
  if (card.ticket || card.assigned) {
    const metaY = textTop + lines.length * lineHeight + K.metaGap + K.metaSize * LINE_HEIGHT_RATIO / 2;
    height += K.metaGap + K.metaSize * LINE_HEIGHT_RATIO;
    const gap = 8;
    const assignedW = card.assigned ? measureTextWidth(card.assigned, K.metaSize, K.metaWeight) : 0;
    const ticketW = card.ticket ? measureTextWidth(card.ticket, K.metaSize, K.metaWeight) : 0;
    const bothFit = assignedW + ticketW + (card.ticket && card.assigned ? gap : 0) <= inner;
    const assignedRoom = bothFit || !card.ticket ? inner : Math.max(inner / 2, inner - ticketW - gap);
    const assigned = card.assigned ? fit2(card.assigned, assignedRoom, K.metaSize, K.metaWeight) : "";
    if (assigned) positioned.assigned = { text: assigned, x: x + width - K.cardPadX, y: metaY, anchor: "end" };
    const ticketRoom = assigned ? inner - measureTextWidth(assigned, K.metaSize, K.metaWeight) - gap : inner;
    const ticket = card.ticket ? fit2(card.ticket, ticketRoom, K.metaSize, K.metaWeight) : "";
    if (ticket) positioned.ticket = { text: ticket, x: x + K.cardPadX, y: metaY, anchor: "start" };
  }
  positioned.height = height;
  const color = card.priority ? PRIORITY_COLORS[card.priority] : void 0;
  if (color) positioned.priorityColor = color;
  return positioned;
}
function layoutKanbanDiagram(chart, _options = {}) {
  const K = KANBAN;
  const top = K.padding;
  const cardWidth = K.columnWidth - K.columnInset * 2;
  const columns = chart.columns.map((column, index) => {
    const x = K.padding + index * (K.columnWidth + K.columnGap);
    const name = fit2(plainText(column.text).replace(/\n/g, " "), K.columnWidth - K.columnInset * 2, K.headerSize, K.headerWeight);
    const title = name ? { text: name, x: x + K.columnWidth / 2, y: top + K.headerHeight / 2, anchor: "middle" } : void 0;
    const cards = [];
    let y = top + K.headerHeight;
    for (const card of column.cards) {
      const positioned = layoutCard(card, x + K.columnInset, y, cardWidth);
      cards.push(positioned);
      y += positioned.height + K.cardGap;
    }
    const bottom = cards.length > 0 ? y - K.cardGap + K.columnInset : y;
    const height2 = Math.max(K.minColumnHeight, bottom - top);
    return { index, x, y: top, width: K.columnWidth, height: height2, ...title ? { title } : {}, cards };
  });
  const n = columns.length;
  const width = K.padding * 2 + (n > 0 ? n * K.columnWidth + (n - 1) * K.columnGap : 0);
  const height = K.padding * 2 + Math.max(0, ...columns.map((c) => c.height));
  return { width, height, columns };
}

// src/ascii/kanban.ts
var MAX_LINE_WIDTH2 = 80;
function details(card) {
  const parts = [];
  if (card.priority) parts.push(`[${card.priority}]`);
  if (card.ticket) parts.push(card.ticket);
  if (card.assigned) parts.push(`@${card.assigned}`);
  return parts.join(" ");
}
function renderKanbanAscii(text7, config, colorMode = "none", theme = { fg: "", border: "", line: "", arrow: "" }) {
  const chart = parseKanbanDiagram(text7.split("\n"));
  const branch = config.useAscii ? "+- " : "\u251C\u2500 ";
  const lastBranch = config.useAscii ? "`- " : "\u2514\u2500 ";
  const pipe = config.useAscii ? "|  " : "\u2502  ";
  const space = "   ";
  const accent = theme.accent ?? CHART_ACCENT_FALLBACK;
  const heading = (s) => colorMode === "none" ? s : colorizeText(s, accent, colorMode);
  const rows = [];
  for (const column of chart.columns) {
    rows.push(heading(`${plainText(column.text).replace(/\n/g, " ")} (${column.cards.length})`));
    column.cards.forEach((card, i) => {
      const isLast = i === column.cards.length - 1;
      const first = isLast ? lastBranch : branch;
      const next = isLast ? space : pipe;
      const width = MAX_LINE_WIDTH2 - first.length;
      const lines = wrapLines(plainText(card.text), width, cellWidth);
      const extra = details(card);
      if (extra) {
        const last = lines[lines.length - 1];
        const joined = last === "" ? extra : `${last}  ${extra}`;
        if (cellWidth(joined) <= width) lines[lines.length - 1] = joined;
        else lines.push(extra);
      }
      lines.forEach((line2, j) => rows.push(`${j === 0 ? first : next}${line2}`.trimEnd()));
    });
  }
  return rows.join("\n");
}

// src/radar/parser.ts
var KEYWORDS = ["radar-beta:", "radar-beta", "showLegend", "graticule", "curve", "ticks", "axis", "max", "min", ":", ",", "[", "]", "{", "}"];
var ID = /[\w](?:[-\w]*\w)?/y;
var TERMINALS = [
  ["graticule", /circle|polygon/y],
  ["boolean", /true|false/y],
  ["accDescr", /[\t ]*accDescr(?:[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)|\s*\{[^}]*\})/y],
  ["accTitle", /[\t ]*accTitle[\t ]*:(?:[^\n\r]*?(?=%%)|[^\n\r]*)/y],
  ["title", /[\t ]*title(?:[\t ][^\n\r]*?(?=%%)|[\t ][^\n\r]*|)/y],
  ["number", /[0-9]+\.[0-9]+(?!\.)|0|[1-9][0-9]*(?!\.)/y],
  ["string", /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/y],
  ["id", ID],
  ["newline", /\r?\n/y]
];
var HIDDEN = [/[\t ]+/y, /[\t ]*%%\{[\S\s]*?\}%%(?:\r?\n|(?!\S))/y, /[\t ]*%%[^\n\r]*/y];
function stickyMatch(re, text7, at) {
  re.lastIndex = at;
  return re.exec(text7)?.[0];
}
function tokenize(text7) {
  const tokens = [];
  let at = 0;
  let line2 = 1;
  while (at < text7.length) {
    let hidden;
    for (const re of HIDDEN) {
      hidden = stickyMatch(re, text7, at);
      if (hidden) break;
    }
    if (hidden) {
      line2 += hidden.split("\n").length - 1;
      at += hidden.length;
      continue;
    }
    let token;
    const keyword = KEYWORDS.filter((k) => text7.startsWith(k, at)).sort((a, b) => b.length - a.length)[0];
    if (keyword) {
      const asId = stickyMatch(ID, text7, at);
      token = asId && asId.length > keyword.length ? { type: "id", text: asId, line: line2 } : { type: "keyword", text: keyword, line: line2 };
    } else {
      for (const [type, re] of TERMINALS) {
        const matched = stickyMatch(re, text7, at);
        if (matched) {
          token = { type, text: matched, line: line2 };
          break;
        }
      }
    }
    if (!token) throw new Error(`Radar: unexpected character "${text7[at]}" on line ${line2}`);
    tokens.push(token);
    line2 += token.text.split("\n").length - 1;
    at += token.text.length;
  }
  tokens.push({ type: "eof", text: "", line: line2 });
  return tokens;
}
function unquote4(text7) {
  const escapes = { b: "\b", f: "\f", n: "\n", r: "\r", t: "	", v: "\v", 0: "\0" };
  return text7.slice(1, -1).replace(/\\(.)/g, (_, ch) => escapes[ch] ?? ch);
}
function parseRadarDiagram(text7) {
  const tokens = tokenize(text7);
  let pos = 0;
  const peek = () => tokens[pos];
  const fail2 = (expected) => {
    const t = peek();
    throw new Error(`Radar: expected ${expected} but found "${t.text.trim() || t.type}" on line ${t.line}`);
  };
  const isKeyword = (k) => peek().type === "keyword" && peek().text === k;
  const take = (type, what) => peek().type === type ? tokens[pos++] : fail2(what);
  const takeKeyword = (k) => {
    if (!isKeyword(k)) fail2(`"${k}"`);
    pos++;
  };
  const skipNewlines = () => {
    while (peek().type === "newline") pos++;
  };
  const takeComma = () => {
    if (!isKeyword(",")) return false;
    pos++;
    return true;
  };
  skipNewlines();
  if (isKeyword("radar-beta:")) pos++;
  else {
    takeKeyword("radar-beta");
    if (isKeyword(":")) pos++;
  }
  let title;
  const axes = [];
  const curves = [];
  const options = /* @__PURE__ */ new Map();
  const label = () => {
    if (!isKeyword("[")) return void 0;
    pos++;
    const value = unquote4(take("string", "a quoted label").text);
    takeKeyword("]");
    return value;
  };
  const number = () => parseFloat(take("number", "a number").text);
  const readCurve = () => {
    const id = take("id", "a curve id").text;
    const curveLabel = label();
    takeKeyword("{");
    skipNewlines();
    const byAxis = peek().type === "id";
    const entries = [];
    for (; ; ) {
      if (byAxis) {
        const axis = take("id", "an axis id").text;
        if (isKeyword(":")) pos++;
        entries.push({ axis, value: number() });
      } else {
        entries.push({ value: number() });
      }
      if (!takeComma()) break;
      skipNewlines();
    }
    skipNewlines();
    takeKeyword("}");
    return { id, ...curveLabel !== void 0 ? { label: curveLabel } : {}, entries };
  };
  const OPTION_NAMES = ["showLegend", "ticks", "max", "min", "graticule"];
  const readOption = () => {
    if (!OPTION_NAMES.some(isKeyword)) fail2("an option");
    const name = peek().text;
    pos++;
    if (name === "showLegend") options.set(name, take("boolean", '"true" or "false"').text);
    else if (name === "graticule") options.set(name, take("graticule", '"circle" or "polygon"').text);
    else options.set(name, take("number", "a number").text);
  };
  for (; ; ) {
    const t = peek();
    if (t.type === "eof") break;
    if (t.type === "newline") {
      pos++;
      continue;
    }
    if (t.type === "title" || t.type === "accTitle" || t.type === "accDescr") {
      pos++;
      if (t.type === "title") title = t.text.trim().replace(/^title/, "").trim();
      if (peek().type !== "eof") take("newline", "the end of the line");
      continue;
    }
    if (isKeyword("axis")) {
      pos++;
      do {
        const id = take("id", "an axis id").text;
        const axisLabel = label();
        axes.push({ id, label: axisLabel ?? id });
      } while (takeComma());
      continue;
    }
    if (isKeyword("curve")) {
      pos++;
      do
        curves.push(readCurve());
      while (takeComma());
      continue;
    }
    if (OPTION_NAMES.some(isKeyword)) {
      do
        readOption();
      while (takeComma());
      continue;
    }
    fail2('"axis", "curve", "title" or an option');
  }
  const radarCurves = curves.map((curve) => {
    let values;
    if (curve.entries[0].axis === void 0) {
      values = curve.entries.map((e) => e.value);
    } else {
      if (axes.length === 0) throw new Error("Radar: axes must be given for values given by axis");
      values = axes.map((axis) => {
        const entry = curve.entries.find((e) => e.axis === axis.id);
        if (!entry) throw new Error(`Radar: curve "${curve.id}" has no value for axis "${axis.label}"`);
        return entry.value;
      });
    }
    return { id: curve.id, label: curve.label ?? curve.id, values };
  });
  const radarOptions = {
    showLegend: (options.get("showLegend") ?? "true") === "true",
    ticks: Math.min(32, parseFloat(options.get("ticks") ?? "5")),
    min: parseFloat(options.get("min") ?? "0"),
    graticule: options.get("graticule") === "polygon" ? "polygon" : "circle"
  };
  const max = options.get("max");
  if (max !== void 0) radarOptions.max = parseFloat(max);
  return { ...title !== void 0 ? { title } : {}, axes, curves: radarCurves, options: radarOptions };
}

// src/ascii/radar.ts
var BAR_WIDTH3 = 20;
var MIN_BAR_WIDTH2 = 10;
var MAX_LINE_WIDTH3 = 80;
var INDENT = "  ";
function renderRadarAscii(text7, config, colorMode = "none", theme = { fg: "", border: "", line: "", arrow: "" }) {
  const chart = parseRadarDiagram(text7);
  const { axes, options } = chart;
  const curves = chart.curves.filter((curve) => curve.values.length === axes.length);
  const out = [];
  if (chart.title) out.push(chart.title);
  if (curves.length === 0) {
    if (chart.title) out.push("");
    out.push(...axes.map((axis) => axis.label));
    return out.join("\n");
  }
  const allValues = chart.curves.flatMap((curve) => curve.values);
  const max = options.max ?? Math.max(...allValues);
  const min = options.min;
  const maxText = formatValue(max);
  const filled = config.useAscii ? "#" : "\u2588";
  const empty = config.useAscii ? "." : "\u2591";
  const accent = theme.accent ?? CHART_ACCENT_FALLBACK;
  const colors = curves.map((_, i) => curves.length === 1 ? accent : getSeriesColor(i, accent, theme.bg));
  const labelWidth = Math.max(...curves.map((curve) => curve.label.length));
  const valueWidth = Math.max(...curves.flatMap((curve) => curve.values.map((value) => formatValue(value).length)));
  const fixedWidth = INDENT.length + labelWidth + 2 + 2 + valueWidth + ` / ${maxText}`.length;
  const roomForBar = MAX_LINE_WIDTH3 - fixedWidth;
  const barWidth = roomForBar < MIN_BAR_WIDTH2 ? 0 : Math.min(BAR_WIDTH3, roomForBar);
  const cellsOf = (value) => {
    if (max <= min) return 0;
    const clipped = Math.min(Math.max(value, min), max);
    const cells = Math.round((clipped - min) / (max - min) * barWidth);
    return clipped > min ? Math.max(1, cells) : cells;
  };
  axes.forEach((axis, a) => {
    if (out.length > 0) out.push("");
    out.push(axis.label);
    curves.forEach((curve, c) => {
      const value = curve.values[a];
      const label = curve.label.padEnd(labelWidth);
      const valueText = `${formatValue(value).padStart(valueWidth)} / ${maxText}`;
      if (barWidth === 0) {
        out.push(`${INDENT}${label}  ${valueText}`);
        return;
      }
      const cells = cellsOf(value);
      const done = filled.repeat(cells);
      const bar = (colorMode === "none" || cells === 0 ? done : colorizeText(done, colors[c], colorMode)) + empty.repeat(barWidth - cells);
      out.push(`${INDENT}${label}  ${bar}  ${valueText}`);
    });
  });
  return out.join("\n");
}

// src/swimlane/types.ts
var DEFAULT_LANE_ID = "__swimlane_default__";

// src/swimlane/parser.ts
var HEADER2 = /^swimlane-beta(?:\s+(TB|TD|BT|LR|RL))?\s*$/i;
function parseSwimlaneDiagram(text7) {
  const lines = text7.split("\n");
  const headerIndex = lines.findIndex((line2) => {
    const trimmed = line2.trim();
    return trimmed.length > 0 && !trimmed.startsWith("%%");
  });
  const header = headerIndex >= 0 ? lines[headerIndex].trim() : "";
  const headerMatch = header.match(HEADER2);
  if (!headerMatch || !header.startsWith("swimlane-beta")) {
    throw new Error(`Invalid swimlane header: "${header}". Expected "swimlane-beta", optionally followed by TB, BT, LR or RL.`);
  }
  const written = (headerMatch[1] ?? "TB").toUpperCase();
  const direction = written === "TD" ? "TB" : written;
  const flowchartLines = [...lines];
  flowchartLines[headerIndex] = `flowchart ${direction}`;
  const graph = parseMermaid(flowchartLines.join("\n"));
  const laneIds = new Set(graph.subgraphs.map((sg) => sg.id));
  const laneOfNested = /* @__PURE__ */ new Map();
  for (const subgraph of graph.subgraphs) {
    for (const id of collectNestedIds(subgraph)) {
      if (!laneOfNested.has(id) && !laneIds.has(id)) laneOfNested.set(id, subgraph.id);
    }
  }
  for (const id of [...laneIds, ...laneOfNested.keys()]) graph.nodes.delete(id);
  for (const edge of graph.edges) {
    edge.source = laneOfNested.get(edge.source) ?? edge.source;
    edge.target = laneOfNested.get(edge.target) ?? edge.target;
  }
  const edgeEnds = new Set(graph.edges.flatMap((edge) => [edge.source, edge.target]));
  const assigned = /* @__PURE__ */ new Set();
  const lanes = [];
  for (const subgraph of graph.subgraphs) {
    const listed = collectNodeIds(subgraph).filter((id) => !laneIds.has(id) && graph.nodes.has(id));
    const nodeIds = listed.filter((id) => !assigned.has(id));
    for (const id of nodeIds) assigned.add(id);
    if (listed.length > 0 && nodeIds.length === 0 && !edgeEnds.has(subgraph.id)) continue;
    lanes.push({ id: subgraph.id, label: subgraph.label, nodeIds });
  }
  const loose = [...graph.nodes.keys()].filter((id) => !assigned.has(id));
  if (loose.length > 0) {
    lanes.unshift({ id: DEFAULT_LANE_ID, label: "", nodeIds: loose });
  }
  graph.subgraphs = [];
  return { direction, graph, lanes };
}
function collectNestedIds(subgraph) {
  return subgraph.children.flatMap((child) => [child.id, ...collectNestedIds(child)]);
}
function collectNodeIds(subgraph) {
  const ids = [];
  const add = (id) => {
    if (!ids.includes(id)) ids.push(id);
  };
  subgraph.nodeIds.forEach(add);
  for (const child of subgraph.children) collectNodeIds(child).forEach(add);
  return ids;
}

// src/ascii/swimlane.ts
var MAX_LINE_WIDTH4 = 80;
var NO_LANE = "(no lane)";
var NO_LANE_TAG = "no lane";
function arrow(edge, label, useAscii) {
  const line2 = {
    solid: useAscii ? "-" : "\u2500",
    dotted: useAscii ? "." : "\u2504",
    thick: useAscii ? "=" : "\u2501"
  }[edge.style];
  const head = (kind, start2) => {
    if (kind === "circle") return useAscii ? "o" : "\u25CF";
    if (kind === "cross") return useAscii ? "x" : "\xD7";
    if (start2) return useAscii ? "<" : "\u25C4";
    return useAscii ? ">" : "\u25BA";
  };
  const start = edge.hasArrowStart ? head(edge.startKind, true) : "";
  const end = edge.hasArrowEnd ? head(edge.endKind, false) : "";
  return label ? `${start}${line2}${label}${line2}${end}` : `${start || line2}${line2}${end || line2}`;
}
function renderSwimlaneAscii(text7, config, colorMode = "none", theme = { fg: "", border: "", line: "", arrow: "" }) {
  const chart = parseSwimlaneDiagram(text7);
  const graph = chart.graph;
  const useAscii = config.useAscii;
  const branch = useAscii ? "+- " : "\u251C\u2500 ";
  const lastBranch = useAscii ? "`- " : "\u2514\u2500 ";
  const pipe = useAscii ? "|  " : "\u2502  ";
  const space = "   ";
  const edgeIndent = "  ";
  const accent = theme.accent ?? CHART_ACCENT_FALLBACK;
  const heading = (s) => colorMode === "none" ? s : colorizeText(s, accent, colorMode);
  const oneLine = (s) => plainText(s).replace(/\n/g, " ");
  const laneOf = /* @__PURE__ */ new Map();
  for (const lane of chart.lanes) for (const id of lane.nodeIds) laneOf.set(id, lane.id);
  const laneTitle = new Map(chart.lanes.map((lane) => [lane.id, lane.label ? oneLine(lane.label) : NO_LANE]));
  const laneTag = (id) => `[${chart.lanes.find((lane) => lane.id === id)?.label ? laneTitle.get(id) : NO_LANE_TAG}]`;
  const rows = [];
  const push = (first, next, body) => {
    const lines = wrapLines(body, Math.max(1, MAX_LINE_WIDTH4 - cellWidth(first)), cellWidth);
    lines.forEach((line2, j) => rows.push(`${j === 0 ? first : next}${line2}`.trimEnd()));
  };
  for (const lane of chart.lanes) {
    rows.push(heading(laneTitle.get(lane.id)));
    lane.nodeIds.forEach((id, i) => {
      const isLast = i === lane.nodeIds.length - 1;
      const next = isLast ? space : pipe;
      push(isLast ? lastBranch : branch, next, oneLine(graph.nodes.get(id)?.label ?? id));
      for (const edge of graph.edges) {
        if (edge.source !== id) continue;
        let target;
        if (laneTitle.has(edge.target)) {
          target = laneTag(edge.target);
        } else {
          target = oneLine(graph.nodes.get(edge.target)?.label ?? edge.target);
          const targetLane = laneOf.get(edge.target);
          if (targetLane !== void 0 && targetLane !== lane.id) target += ` ${laneTag(targetLane)}`;
        }
        const line2 = arrow(edge, edge.label ? oneLine(edge.label) : "", useAscii);
        push(`${next}${edgeIndent}${line2} `, `${next}${edgeIndent}${" ".repeat(cellWidth(line2) + 1)}`, target);
      }
    });
  }
  return rows.join("\n");
}

// src/treeview/parser.ts
var HEADER3 = "treeView-beta";
var BRANCH = /[├└┣┗]/;
var BOX_GLYPH = /[─━│┃└┗├┣]/;
var ANNOTATION_START = /[\t ]+(?=:::[\t ]*[A-Za-z_]|icon\(|##)/;
function parseTreeViewDiagram(text7) {
  const lines = text7.replace(/\r\n?/g, "\n").split("\n");
  const headerIndex = lines.findIndex((line2) => line2.trim() !== "" && !line2.trim().startsWith("%%"));
  if (headerIndex < 0 || lines[headerIndex].trim() !== HEADER3) {
    throw new Error(`Invalid treeView header: "${lines[headerIndex]?.trim() ?? ""}". Expected "treeView-beta".`);
  }
  const entries = [];
  const body = lines.slice(headerIndex + 1);
  let inDescrBlock = false;
  const content = [];
  body.forEach((line2, i) => {
    const trimmed = line2.trim();
    if (inDescrBlock) {
      if (trimmed.includes("}")) inDescrBlock = false;
      return;
    }
    if (trimmed === "" || trimmed.startsWith("%%")) return;
    if (content.length === 0) {
      if (/^accDescr\s*\{/.test(trimmed)) {
        inDescrBlock = !trimmed.includes("}");
        return;
      }
      if (/^(?:title(?:[\t ]|$)|accTitle[\t ]*:|accDescr[\t ]*:)/.test(trimmed)) return;
    }
    content.push({ text: line2, line: headerIndex + 2 + i });
  });
  if (content.some((c) => BOX_GLYPH.test(c.text))) {
    for (const c of drawnTree(content)) entries.push(c);
  } else {
    for (const c of content) {
      const indent = /^[\t ]*/.exec(c.text)[0].length;
      entries.push({ indent, rest: c.text.slice(indent), line: c.line });
    }
  }
  const roots = [];
  const stack = [];
  for (const entry of entries) {
    const node = parseNode(entry.rest, entry.line);
    while (stack.length > 0 && stack[stack.length - 1].indent >= entry.indent) stack.pop();
    const parent = stack[stack.length - 1];
    if (parent) parent.node.children.push(node);
    else roots.push(node);
    stack.push({ node, indent: entry.indent });
  }
  return { roots };
}
function drawnTree(content) {
  const columns = (line2, upTo) => {
    let col = 0;
    for (const ch of line2.slice(0, upTo)) col += ch === "	" ? 4 : 1;
    return col;
  };
  let level = 4;
  for (const c of content) {
    const at = c.text.search(BRANCH);
    if (at > 0 && columns(c.text, at) > 0) {
      level = columns(c.text, at);
      break;
    }
  }
  const out = [];
  for (const c of content) {
    const at = c.text.search(BRANCH);
    if (at < 0) {
      if (/^[\s│┃]+$/.test(c.text)) continue;
      if (/^[\t ]/.test(c.text)) throw new Error(`Line ${c.line}: an indented line in a drawn tree has no branch (\u251C\u2500\u2500 or \u2514\u2500\u2500)`);
      out.push({ indent: 0, rest: c.text.trimEnd(), line: c.line });
      continue;
    }
    const rest = c.text.slice(at + 1).replace(/^[─━]*[\t ]*/, "").replace(/\t/g, "    ").trimEnd();
    if (rest === "") throw new Error(`Line ${c.line}: a branch has no name after it`);
    out.push({ indent: 4 * (Math.round(columns(c.text, at) / level) + 1), rest, line: c.line });
  }
  return out;
}
function parseNode(text7, line2) {
  let name;
  let rest;
  const quoted = /^(["'])([^]*?)\1/.exec(text7);
  if (quoted) {
    name = quoted[2];
    rest = text7.slice(quoted[0].length);
    if (/^`[^`]*`\/?$/.test(name)) name = name.replace(/`/g, "");
  } else {
    const end = text7.search(ANNOTATION_START);
    name = (end < 0 ? text7 : text7.slice(0, end)).trimEnd();
    rest = end < 0 ? "" : text7.slice(end);
  }
  let cssClass;
  let description;
  while (rest.trim() !== "") {
    const annotation = /^[\t ]+(?::::[\t ]*([A-Za-z_][\w-]*)|icon\([\w-]*(?::[\w-]+)?\)|##(.*))/.exec(rest);
    if (!annotation) throw new Error(`Line ${line2}: unexpected "${rest.trim()}" after the name`);
    if (annotation[1] !== void 0) cssClass = annotation[1];
    if (annotation[2] !== void 0) description = annotation[2].trim();
    rest = rest.slice(annotation[0].length);
  }
  const directory = name.endsWith("/");
  return {
    name: directory ? name.slice(0, -1) : name,
    directory,
    ...description ? { description } : {},
    highlight: cssClass === "highlight",
    children: []
  };
}

// src/ascii/treeview.ts
var MAX_LINE_WIDTH5 = 80;
var DESCRIPTION_GAP = 2;
var MIN_DESCRIPTION_WIDTH = 20;
var GLYPHS = {
  unicode: { tee: "\u251C\u2500\u2500 ", last: "\u2514\u2500\u2500 ", bar: "\u2502   ", blank: "    ", mark: "\u25B6" },
  ascii: { tee: "|-- ", last: "`-- ", bar: "|   ", blank: "    ", mark: ">" }
};
function treeRows(roots, glyphs) {
  const out = [];
  const stem = glyphs.bar.trimEnd();
  const todo = [];
  for (let i = roots.length - 1; i >= 0; i--) todo.push([roots[i], "", "", ""]);
  while (todo.length > 0) {
    const [node, own, under, above] = todo.pop();
    out.push({ node, text: own + (node.directory ? `${node.name}/` : node.name), above });
    for (let i = node.children.length - 1; i >= 0; i--) {
      const lastChild = i === node.children.length - 1;
      todo.push([
        node.children[i],
        under + (lastChild ? glyphs.last : glyphs.tee),
        under + (lastChild ? glyphs.blank : glyphs.bar),
        under + stem
      ]);
    }
  }
  return out;
}
function renderTreeViewAscii(text7, config, _colorMode = "none", _theme = { fg: "", border: "", line: "", arrow: "" }) {
  const chart = parseTreeViewDiagram(text7);
  const glyphs = GLYPHS[config.useAscii ? "ascii" : "unicode"];
  const rows = treeRows(chart.roots, glyphs);
  const marked = rows.some((row) => row.node.highlight);
  const gutter = (row) => !marked ? "" : row?.node.highlight ? glyphs.mark : " ";
  const gutterWidth = marked ? 1 : 0;
  const column = Math.max(0, ...rows.map((row) => cellWidth(row.text))) + gutterWidth + DESCRIPTION_GAP;
  const out = [];
  rows.forEach((row, i) => {
    const line2 = gutter(row) + row.text;
    const description = row.node.description;
    if (description === void 0) {
      out.push(line2.trimEnd());
      return;
    }
    const below = gutter() + (rows[i + 1]?.above ?? "");
    const pad2 = (s, width2) => s + " ".repeat(Math.max(0, width2 - cellWidth(s)));
    if (MAX_LINE_WIDTH5 - column >= MIN_DESCRIPTION_WIDTH || column + cellWidth(description) <= MAX_LINE_WIDTH5) {
      const lines = wrapLines(description, MAX_LINE_WIDTH5 - column, cellWidth);
      lines.forEach((part, j) => out.push(`${pad2(j === 0 ? line2 : below, column)}${part}`.trimEnd()));
      return;
    }
    out.push(line2.trimEnd());
    const name = row.node.directory ? `${row.node.name}/` : row.node.name;
    const nameStart = gutterWidth + cellWidth(row.text) - cellWidth(name);
    const start = Math.max(nameStart, cellWidth(below)) + DESCRIPTION_GAP;
    const width = Math.max(MIN_DESCRIPTION_WIDTH, MAX_LINE_WIDTH5 - start);
    for (const part of wrapLines(description, width, cellWidth)) out.push(`${pad2(below, start)}${part}`.trimEnd());
  });
  return out.join("\n");
}

// src/ishikawa/parser.ts
var HEADER4 = /^ishikawa(?:-beta)?/i;
var KEYWORD_START = /^ishikawa/i;
function parseIshikawaDiagram(text7) {
  const lines = text7.replace(/\r\n?/g, "\n").split("\n");
  const isSkipped = (line2) => line2.trim() === "" || line2.trim().startsWith("%%");
  const headerIndex = lines.findIndex((line2) => !isSkipped(line2));
  const headerLine = headerIndex < 0 ? "" : lines[headerIndex].trimStart();
  const header = HEADER4.exec(headerLine);
  if (!header) {
    throw new Error(`Invalid ishikawa header: "${headerLine.trim()}". Expected "ishikawa-beta" or "ishikawa".`);
  }
  const entries = [];
  const headerRest = headerLine.slice(header[0].length);
  if (!isSkipped(headerRest)) {
    entries.push({ indent: 0, text: headerRest.trim(), line: headerIndex + 1 });
  }
  lines.slice(headerIndex + 1).forEach((line2, i) => {
    if (isSkipped(line2)) return;
    const indent = /^\s*/.exec(line2)[0].length;
    entries.push({ indent, text: line2.trim(), line: headerIndex + 2 + i });
  });
  if (entries.length === 0) throw new Error("An ishikawa diagram needs at least the effect after the header");
  for (const entry of entries) {
    if (KEYWORD_START.test(entry.text)) {
      throw new Error(`Line ${entry.line}: a text cannot start with "ishikawa", which Mermaid reads as the keyword`);
    }
  }
  const [effect, ...causes] = entries;
  const root = { text: effect.text, children: [] };
  const stack = [{ node: root, level: 0 }];
  const base = causes[0]?.indent ?? 0;
  for (const cause of causes) {
    const level = Math.max(1, cause.indent - base + 1);
    while (stack.length > 1 && stack[stack.length - 1].level >= level) stack.pop();
    const node = { text: cause.text, children: [] };
    stack[stack.length - 1].node.children.push(node);
    stack.push({ node, level });
  }
  return { root };
}

// src/ascii/ishikawa.ts
var MAX_LINE_WIDTH6 = 80;
var MIN_NAME_WIDTH = 20;
var GLYPHS2 = {
  unicode: { tee: "\u251C\u2500 ", last: "\u2514\u2500 ", bar: "\u2502  ", blank: "   " },
  ascii: { tee: "+- ", last: "`- ", bar: "|  ", blank: "   " }
};
function renderIshikawaAscii(text7, config, _colorMode = "none", _theme = { fg: "", border: "", line: "", arrow: "" }) {
  const chart = parseIshikawaDiagram(text7);
  const glyphs = GLYPHS2[config.useAscii ? "ascii" : "unicode"];
  const out = [];
  const todo = [[chart.root, "", ""]];
  while (todo.length > 0) {
    const [node, own, under] = todo.pop();
    const width = Math.max(MIN_NAME_WIDTH, MAX_LINE_WIDTH6 - cellWidth(own));
    const name = node.text.replace(/<br\s*\/?>/gi, "\n");
    wrapLines(name, width, cellWidth).forEach((line2, i) => out.push(`${i === 0 ? own : under}${line2}`.trimEnd()));
    for (let i = node.children.length - 1; i >= 0; i--) {
      const lastChild = i === node.children.length - 1;
      todo.push([
        node.children[i],
        under + (lastChild ? glyphs.last : glyphs.tee),
        under + (lastChild ? glyphs.blank : glyphs.bar)
      ]);
    }
  }
  return out.join("\n");
}

// src/ascii/sections.ts
function splitSections(graph, isSplit) {
  const parentOf = /* @__PURE__ */ new Map();
  const byId = /* @__PURE__ */ new Map();
  const inOrder = [];
  const walk = (sg, parent) => {
    parentOf.set(sg, parent);
    byId.set(sg.id, sg);
    inOrder.push(sg);
    for (const child of sg.children) walk(child, sg);
  };
  for (const sg of graph.subgraphs) walk(sg, null);
  const split = inOrder.filter(isSplit);
  if (split.length === 0) return [graph];
  const splitSet = new Set(split);
  const owner = /* @__PURE__ */ new Map();
  const claim = (sg) => {
    for (const child of sg.children) claim(child);
    for (const id of sg.nodeIds) if (!owner.has(id)) owner.set(id, sg);
  };
  for (const sg of graph.subgraphs) claim(sg);
  const chainOf = (id) => {
    const chain = [];
    let sg = byId.get(id) ?? owner.get(id);
    while (sg) {
      chain.push(sg);
      sg = parentOf.get(sg) ?? null;
    }
    return chain;
  };
  const standIn = (id, scope) => {
    if (scope && id === scope.id) return void 0;
    const chain = chainOf(id);
    const at = scope ? chain.indexOf(scope) : chain.length;
    if (at < 0) return void 0;
    const inside = chain.slice(0, at);
    for (let i = inside.length - 1; i >= 0; i--) {
      if (splitSet.has(inside[i])) return inside[i].id;
    }
    return byId.has(id) ? void 0 : id;
  };
  const section = (scope) => {
    const nodes = /* @__PURE__ */ new Map();
    const add = (id) => {
      if (id === void 0 || nodes.has(id)) return;
      const sg = byId.get(id);
      nodes.set(id, sg ? { id, label: sg.label, shape: "rounded" } : graph.nodes.get(id));
    };
    for (const edge of graph.edges) {
      const source = standIn(edge.source, scope);
      const target = standIn(edge.target, scope);
      if (source === void 0 || target === void 0 || source === target && byId.has(source)) continue;
      add(source);
      add(target);
    }
    for (const id of graph.nodes.keys()) add(standIn(id, scope));
    for (const sg of inOrder) if (splitSet.has(sg)) add(standIn(sg.id, scope));
    const edges = [];
    const seen = /* @__PURE__ */ new Set();
    for (const edge of graph.edges) {
      const source = standIn(edge.source, scope);
      const target = standIn(edge.target, scope);
      if (source === void 0 || target === void 0) continue;
      if (source === target && byId.has(source)) continue;
      add(source);
      add(target);
      const key = JSON.stringify([source, target, edge.label ?? "", edge.style, edge.hasArrowStart, edge.hasArrowEnd]);
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push({ ...edge, source, target });
    }
    const frame = (sg) => ({
      ...sg,
      nodeIds: [...nodes.keys()].filter((id) => {
        const chain = chainOf(id);
        return (byId.has(id) ? chain[1] : chain[0]) === sg;
      }),
      children: sg.children.filter((child) => !splitSet.has(child)).map(frame)
    });
    const tops = (scope ? scope.children : graph.subgraphs).filter((sg) => !splitSet.has(sg)).map(frame);
    const subgraphs = scope ? [{ id: scope.id, label: scope.label, nodeIds: [...nodes.keys()], children: tops }] : tops;
    return {
      ...graph,
      direction: scope?.direction ?? graph.direction,
      nodes,
      edges,
      subgraphs,
      // linkStyle counts the edges as written, which no longer line up with a section's
      linkStyles: /* @__PURE__ */ new Map()
    };
  };
  return [section(null), ...split.map((sg) => section(sg))];
}
function splitStateComposites(graph) {
  return splitSections(graph, () => true);
}
function splitLinkedSubgraphs(graph) {
  const linked = new Set(graph.edges.flatMap((edge) => [edge.source, edge.target]));
  return splitSections(graph, (sg) => linked.has(sg.id));
}

// src/ascii/index.ts
function detectDiagramType(text7) {
  const firstLine = text7.trim().split("\n")[0]?.trim().toLowerCase() ?? "";
  if (/^xychart(-beta)?\b/.test(firstLine)) return "xychart";
  if (/^sequencediagram\s*$/.test(firstLine)) return "sequence";
  if (/^classdiagram\s*$/.test(firstLine)) return "class";
  if (/^erdiagram\s*$/.test(firstLine)) return "er";
  if (/^pie(?:\s|$)/i.test(firstLine)) return "pie";
  if (/^timeline(?:\s|$)/i.test(firstLine)) return "timeline";
  if (/^mindmap(?:\s|$)/i.test(firstLine)) return "mindmap";
  if (/^quadrantChart(?:\s|$)/i.test(firstLine)) return "quadrant";
  if (/^gantt(?:\s|$)/i.test(firstLine)) return "gantt";
  if (/^gitgraph(?:[\s:]|$)/.test(firstLine)) return "gitgraph";
  if (/^treemap(?:-beta)?(?:\s|$)/.test(firstLine)) return "treemap";
  if (/^kanban(?:\s|$)/.test(firstLine)) return "kanban";
  if (/^radar-beta(?:[\s:]|$)/.test(firstLine)) return "radar";
  if (/^swimlane-beta(?:\s|$)/.test(firstLine)) return "swimlane";
  if (/^treeview-beta(?:\s|$)/.test(firstLine)) return "treeview";
  if (/^ishikawa(?:-beta)?\b/.test(firstLine)) return "ishikawa";
  return "flowchart";
}
function renderMermaidASCII(text7, options = {}) {
  const config = {
    useAscii: options.useAscii ?? false,
    paddingX: options.paddingX ?? 5,
    paddingY: options.paddingY ?? 5,
    boxBorderPadding: options.boxBorderPadding ?? 1,
    graphDirection: "TD"
    // default, overridden for flowcharts below
  };
  const colorMode = options.colorMode === "auto" || options.colorMode === void 0 ? detectColorMode() : options.colorMode;
  const theme = { ...DEFAULT_ASCII_THEME, ...options.theme };
  const diagramType = detectDiagramType(text7);
  switch (diagramType) {
    case "xychart":
      return renderXYChartAscii(text7, config, colorMode, theme);
    case "pie":
      return renderPieAscii(text7, config, colorMode, theme);
    case "sequence":
      return renderSequenceAscii(text7, config, colorMode, theme);
    case "class":
      return renderClassAscii(text7, config, colorMode, theme);
    case "er":
      return renderErAscii(text7, config, colorMode, theme);
    case "timeline":
      return renderTimelineAscii(text7, config, colorMode, theme);
    case "mindmap":
      return renderMindmapAscii(text7, config, colorMode, theme);
    case "quadrant":
      return renderQuadrantAscii(text7, config, colorMode, theme);
    case "gantt":
      return renderGanttAscii(text7, config, colorMode, theme);
    case "gitgraph":
      return renderGitGraphAscii(text7, config, colorMode, theme);
    case "treemap":
      return renderTreemapAscii(text7, config, colorMode, theme);
    case "kanban":
      return renderKanbanAscii(text7, config, colorMode, theme);
    case "radar":
      return renderRadarAscii(text7, config, colorMode, theme);
    case "swimlane":
      return renderSwimlaneAscii(text7, config, colorMode, theme);
    case "treeview":
      return renderTreeViewAscii(text7, config, colorMode, theme);
    case "ishikawa":
      return renderIshikawaAscii(text7, config, colorMode, theme);
    case "flowchart":
    default: {
      const parsed = parseMermaid(text7);
      const isState = /^statediagram(-v2)?\s*$/.test(text7.trim().split("\n")[0]?.trim().toLowerCase() ?? "");
      const sections = isState ? splitStateComposites(parsed) : splitLinkedSubgraphs(parsed);
      return sections.filter((section) => section.nodes.size > 0 || sections.length === 1).map((section) => renderGraphAscii(section, { ...config }, colorMode, theme)).join("\n\n");
    }
  }
}
function renderGraphAscii(parsed, config, colorMode, theme) {
  if (parsed.direction === "LR" || parsed.direction === "RL") {
    config.graphDirection = "LR";
  } else {
    config.graphDirection = "TD";
  }
  const graph = convertToAsciiGraph(parsed, config);
  createMapping(graph);
  drawGraph(graph);
  if (parsed.direction === "BT") {
    flipCanvasVertically(graph.canvas);
    flipRoleCanvasVertically(graph.roleCanvas);
  }
  return canvasToString(graph.canvas, {
    roleCanvas: graph.roleCanvas,
    colorMode,
    theme
  });
}
var renderMermaidAscii = renderMermaidASCII;

// src/index.ts
import { decodeXML } from "entities";

// src/elk-instance.ts
import ELKBundled from "elkjs/lib/elk.bundled.js";
var elk = null;
var rawWorker = null;
function ensureElk() {
  if (elk) return;
  const pending = [];
  const origSetTimeout = globalThis.setTimeout;
  globalThis.setTimeout = (fn, delay) => {
    if (delay === 0) {
      pending.push(fn);
      return 0;
    }
    return origSetTimeout(fn, delay);
  };
  const g = globalThis;
  const hadSelf = "self" in g;
  const origSelf = g.self;
  if (hadSelf && typeof g.document === "undefined") {
    delete g.self;
  }
  elk = new ELKBundled();
  if (hadSelf) g.self = origSelf;
  globalThis.setTimeout = origSetTimeout;
  pending.forEach((fn) => fn());
  rawWorker = elk.worker.worker;
}
function elkLayoutSync(graph) {
  ensureElk();
  let result;
  let error;
  const origOnmessage = rawWorker.onmessage;
  rawWorker.onmessage = (answer) => {
    if (answer.data.error) {
      error = answer.data.error;
    } else {
      result = answer.data.data;
    }
  };
  rawWorker.dispatcher.saveDispatch({ data: { id: 0, cmd: "layout", graph } });
  rawWorker.onmessage = origOnmessage;
  if (error) throw error;
  if (!result) throw new Error("ELK layout did not return synchronously");
  return result;
}

// src/shape-clipping.ts
function clipEdgeToShape(points, node, isStart) {
  if (points.length < 2) return points;
  if (node.shape === "rectangle" || node.shape === "rounded" || node.shape === "stadium") {
    return points;
  }
  const result = [...points];
  if (node.shape === "diamond" || node.shape === "state-choice") {
    if (isStart) {
      result[0] = clipToDiamond(points[0], points[1], node);
    } else {
      const lastIdx = points.length - 1;
      result[lastIdx] = clipToDiamond(points[lastIdx], points[lastIdx - 1], node);
    }
  }
  return result;
}
function clipToDiamond(endpoint, adjacent, node) {
  const cx = node.x + node.width / 2;
  const cy = node.y + node.height / 2;
  const halfW = node.width / 2;
  const halfH = node.height / 2;
  const top = { x: cx, y: node.y };
  const right = { x: node.x + node.width, y: cy };
  const bottom = { x: cx, y: node.y + node.height };
  const left = { x: node.x, y: cy };
  const dx = endpoint.x - adjacent.x;
  const dy = endpoint.y - adjacent.y;
  const isVertical = Math.abs(dx) < Math.abs(dy);
  if (isVertical) {
    const rayX = endpoint.x;
    if (dy > 0) {
      if (rayX <= cx) {
        return intersectVerticalRayWithEdge(rayX, left, top) ?? top;
      } else {
        return intersectVerticalRayWithEdge(rayX, top, right) ?? top;
      }
    } else {
      if (rayX <= cx) {
        return intersectVerticalRayWithEdge(rayX, bottom, left) ?? bottom;
      } else {
        return intersectVerticalRayWithEdge(rayX, right, bottom) ?? bottom;
      }
    }
  } else {
    const rayY = endpoint.y;
    if (dx > 0) {
      if (rayY <= cy) {
        return intersectHorizontalRayWithEdge(rayY, top, left) ?? left;
      } else {
        return intersectHorizontalRayWithEdge(rayY, left, bottom) ?? left;
      }
    } else {
      if (rayY <= cy) {
        return intersectHorizontalRayWithEdge(rayY, top, right) ?? right;
      } else {
        return intersectHorizontalRayWithEdge(rayY, right, bottom) ?? right;
      }
    }
  }
}
function intersectHorizontalRayWithEdge(rayY, p1, p2) {
  const dy = p2.y - p1.y;
  if (Math.abs(dy) < 1e-3) {
    return null;
  }
  const t = (rayY - p1.y) / dy;
  if (t < 0 || t > 1) {
    return null;
  }
  const x = p1.x + t * (p2.x - p1.x);
  return { x, y: rayY };
}
function intersectVerticalRayWithEdge(rayX, p1, p2) {
  const dx = p2.x - p1.x;
  if (Math.abs(dx) < 1e-3) {
    return null;
  }
  const t = (rayX - p1.x) / dx;
  if (t < 0 || t > 1) {
    return null;
  }
  const y = p1.y + t * (p2.y - p1.y);
  return { x: rayX, y };
}

// src/note-placement.ts
var NOTE_GAP = 32;
function flowsAcross(graph) {
  return graph.direction === "LR" || graph.direction === "RL";
}
function splitNotes(graph, sizeOf) {
  const noteIds = new Set([...graph.nodes.values()].filter((n) => n.shape === "note").map((n) => n.id));
  if (noteIds.size === 0) return { graph, notes: [] };
  const notes = [];
  for (const edge of graph.edges) {
    const noteIsSource = noteIds.has(edge.source);
    if (!noteIsSource && !noteIds.has(edge.target)) continue;
    const id = noteIsSource ? edge.source : edge.target;
    notes.push({
      id,
      label: graph.nodes.get(id).label,
      stateId: noteIsSource ? edge.target : edge.source,
      side: noteIsSource ? "left" : "right"
    });
  }
  const across = flowsAcross(graph);
  const nodeRoom = /* @__PURE__ */ new Map();
  for (const [stateId, side] of stackKeys(notes)) {
    if (!graph.nodes.has(stateId)) continue;
    const sizes = notesOn(notes, stateId, side).map((n) => sizeOf(n.label, "note"));
    const room = nodeRoom.get(stateId) ?? { left: 0, right: 0, top: 0, bottom: 0, minWidth: 0, minHeight: 0 };
    if (across) {
      const depth = Math.max(room.top, Math.max(...sizes.map((s) => s.height)) + NOTE_GAP);
      room.top = depth;
      room.bottom = depth;
      room.minWidth = Math.max(room.minWidth, stackLength(sizes.map((s) => s.width)));
    } else {
      const depth = Math.max(room.left, Math.max(...sizes.map((s) => s.width)) + NOTE_GAP);
      room.left = depth;
      room.right = depth;
      room.minHeight = Math.max(room.minHeight, stackLength(sizes.map((s) => s.height)));
    }
    nodeRoom.set(stateId, room);
  }
  const nodes = new Map([...graph.nodes].filter(([id]) => !noteIds.has(id)));
  const edges = graph.edges.filter((e) => !noteIds.has(e.source) && !noteIds.has(e.target));
  const withoutNotes = (sg) => ({
    ...sg,
    nodeIds: sg.nodeIds.filter((id) => !noteIds.has(id)),
    children: sg.children.map(withoutNotes)
  });
  return { graph: { ...graph, nodes, edges, subgraphs: graph.subgraphs.map(withoutNotes), nodeRoom }, notes };
}
function stackKeys(notes) {
  const keys = /* @__PURE__ */ new Map();
  for (const n of notes) keys.set(`${n.side}:${n.stateId}`, [n.stateId, n.side]);
  return [...keys.values()];
}
function notesOn(notes, stateId, side) {
  return notes.filter((n) => n.stateId === stateId && n.side === side);
}
function stackLength(lengths) {
  return lengths.reduce((sum, l) => sum + l, 0) + NOTE_GAP * (lengths.length - 1);
}
function findGroup(groups, id) {
  for (const g of groups) {
    if (g.id === id) return g;
    const inner = findGroup(g.children, id);
    if (inner) return inner;
  }
  return void 0;
}
function allGroups(groups) {
  return groups.flatMap((g) => [g, ...allGroups(g.children)]);
}
function edgePoints(g) {
  const points = /* @__PURE__ */ new Set();
  for (const e of g.edges) {
    for (const p of e.points) points.add(p);
    if (e.labelPosition) points.add(e.labelPosition);
  }
  return [...points];
}
var near = (a, b) => Math.abs(a - b) < 1;
function clamp(value, low, high) {
  return Math.min(Math.max(value, low), Math.max(low, high));
}
function shrinkToState(positioned, node, own) {
  const box2 = { x: node.x, y: node.y, width: node.width, height: node.height };
  node.width = own.width;
  node.height = own.height;
  node.x = box2.x + (box2.width - own.width) / 2;
  node.y = box2.y + (box2.height - own.height) / 2;
  for (const edge of positioned.edges) {
    const ends = [...edge.source === node.id ? [false] : [], ...edge.target === node.id ? [true] : []];
    for (const reversed of ends) {
      const path = reversed ? [...edge.points].reverse() : [...edge.points];
      const end = path[0];
      const next = path[1];
      if (end === void 0 || next === void 0) continue;
      const onTop = near(end.y, box2.y);
      const onBottom = near(end.y, box2.y + box2.height);
      const onLeft = near(end.x, box2.x);
      const onRight = near(end.x, box2.x + box2.width);
      if (!onTop && !onBottom && !onLeft && !onRight) continue;
      const target = onLeft || onRight ? { x: onLeft ? node.x : node.x + node.width, y: clamp(end.y, node.y + 6, node.y + node.height - 6) } : { x: clamp(end.x, node.x + 8, node.x + node.width - 8), y: onTop ? node.y : node.y + node.height };
      const vertical = near(next.x, end.x);
      const shift = vertical ? !near(target.x, end.x) : !near(target.y, end.y);
      if (shift && path.length === 2) {
        const bend = vertical ? [{ x: target.x, y: (end.y + next.y) / 2 }, { x: next.x, y: (end.y + next.y) / 2 }] : [{ x: (end.x + next.x) / 2, y: target.y }, { x: (end.x + next.x) / 2, y: next.y }];
        path.splice(1, 0, ...bend);
      } else if (shift) {
        if (vertical) next.x = target.x;
        else next.y = target.y;
      }
      end.x = target.x;
      end.y = target.y;
      edge.points = reversed ? path.reverse() : path;
      if (shift && edge.labelPosition) edge.labelPosition = pathMiddle(edge.points);
    }
  }
}
function pathMiddle(points) {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y));
  let rest = lengths.reduce((a, b) => a + b, 0) / 2;
  for (let i = 0; i < lengths.length; i++) {
    if (rest <= lengths[i]) {
      const a = points[i];
      const b = points[i + 1];
      const t = lengths[i] === 0 ? 0 : rest / lengths[i];
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
    rest -= lengths[i];
  }
  return { ...points[points.length - 1] };
}
function placeNotes2(positioned, graph, notes, sizeOf, padding) {
  if (notes.length === 0) return positioned;
  for (const stateId of graph.nodeRoom?.keys() ?? []) {
    const node = positioned.nodes.find((n) => n.id === stateId);
    const mNode = graph.nodes.get(stateId);
    if (node && mNode) shrinkToState(positioned, node, sizeOf(mNode.label, mNode.shape));
  }
  const across = flowsAcross(graph);
  for (const [stateId, side] of stackKeys(notes)) {
    const anchor = positioned.nodes.find((n) => n.id === stateId) ?? findGroup(positioned.groups, stateId);
    if (anchor === void 0) continue;
    const stack = notesOn(notes, stateId, side);
    const sizes = stack.map((n) => sizeOf(n.label, "note"));
    const after = side === "right";
    let along = across ? anchor.x + anchor.width / 2 - stackLength(sizes.map((s) => s.width)) / 2 : anchor.y + anchor.height / 2 - stackLength(sizes.map((s) => s.height)) / 2;
    stack.forEach((note, i) => {
      const { width, height } = sizes[i];
      const x = across ? along : after ? anchor.x + anchor.width + NOTE_GAP : anchor.x - NOTE_GAP - width;
      const y = across ? after ? anchor.y + anchor.height + NOTE_GAP : anchor.y - NOTE_GAP - height : along;
      positioned.nodes.push({ id: note.id, label: note.label, shape: "note", x, y, width, height });
      along += (across ? width : height) + NOTE_GAP;
      const path = across ? [
        { x: clamp(x + width / 2, anchor.x + 8, anchor.x + anchor.width - 8), y: after ? anchor.y + anchor.height : anchor.y },
        { x: x + width / 2, y: after ? y : y + height }
      ] : [
        { x: after ? anchor.x + anchor.width : anchor.x, y: clamp(y + height / 2, anchor.y + 6, anchor.y + anchor.height - 6) },
        { x: after ? x : x + width, y: y + height / 2 }
      ];
      const [from, to] = path;
      const straight = across ? near(from.x, to.x) : near(from.y, to.y);
      const points = straight ? [from, to] : across ? [from, { x: from.x, y: (from.y + to.y) / 2 }, { x: to.x, y: (from.y + to.y) / 2 }, to] : [from, { x: (from.x + to.x) / 2, y: from.y }, { x: (from.x + to.x) / 2, y: to.y }, to];
      positioned.edges.push({
        source: after ? stateId : note.id,
        target: after ? note.id : stateId,
        style: "dotted",
        hasArrowStart: false,
        hasArrowEnd: false,
        points: after ? points : points.reverse()
      });
    });
  }
  return fitDrawing(positioned, padding);
}
function fitDrawing(g, padding) {
  const rects = [...g.nodes, ...allGroups(g.groups)];
  const points = edgePoints(g);
  const minX = Math.min(...rects.map((r13) => r13.x), ...points.map((p) => p.x));
  const minY2 = Math.min(...rects.map((r13) => r13.y), ...points.map((p) => p.y));
  const dx = padding - minX;
  const dy = padding - minY2;
  for (const n of g.nodes) {
    n.x += dx;
    n.y += dy;
  }
  for (const p of points) {
    p.x += dx;
    p.y += dy;
  }
  for (const group of allGroups(g.groups)) {
    group.x += dx;
    group.y += dy;
  }
  g.width = Math.max(...rects.map((r13) => r13.x + r13.width), ...points.map((p) => p.x)) + padding;
  g.height = Math.max(...rects.map((r13) => r13.y + r13.height), ...points.map((p) => p.y)) + padding;
  return g;
}

// src/layout-engine.ts
var DEFAULTS2 = {
  font: "Inter",
  padding: 40,
  nodeSpacing: 28,
  layerSpacing: 48,
  mergeEdges: true,
  thoroughness: 3
};
function directionToElk(dir) {
  switch (dir) {
    case "LR":
      return "RIGHT";
    case "RL":
      return "LEFT";
    case "BT":
      return "UP";
    case "TD":
    case "TB":
    default:
      return "DOWN";
  }
}
function withRoom(size2, room) {
  if (room === void 0) return size2;
  return {
    width: Math.max(size2.width, room.minWidth) + room.left + room.right,
    height: Math.max(size2.height, room.minHeight) + room.top + room.bottom
  };
}
function estimateNodeSize(id, label, shape, direction = "TD") {
  if (shape === "state-fork") {
    return direction === "LR" || direction === "RL" ? { width: 10, height: 70 } : { width: 70, height: 10 };
  }
  if (shape === "state-choice") {
    return { width: 28, height: 28 };
  }
  const metrics = measureMultilineText(label, FONT_SIZES.nodeLabel, FONT_WEIGHTS.nodeLabel);
  let width = metrics.width + NODE_PADDING.horizontal * 2;
  let height = metrics.height + NODE_PADDING.vertical * 2;
  if (shape === "diamond") {
    const side = Math.max(width, height) + NODE_PADDING.diamondExtra;
    width = side;
    height = side;
  }
  if (shape === "circle" || shape === "doublecircle") {
    const diameter = Math.ceil(Math.sqrt(width * width + height * height)) + 8;
    width = shape === "doublecircle" ? diameter + 12 : diameter;
    height = width;
  }
  if (shape === "hexagon") {
    width += NODE_PADDING.horizontal;
  }
  if (shape === "trapezoid" || shape === "trapezoid-alt") {
    width += NODE_PADDING.horizontal;
  }
  if (shape === "asymmetric") {
    width += 12;
  }
  if (shape === "cylinder") {
    height += 14;
  }
  if (shape === "state-start" || shape === "state-end") {
    return { width: 28, height: 28 };
  }
  width = Math.max(width, 60);
  height = Math.max(height, 36);
  return { width, height };
}
function mermaidToElk(graph, opts) {
  const subgraphNodeIds = /* @__PURE__ */ new Set();
  const subgraphIds = /* @__PURE__ */ new Set();
  for (const sg of graph.subgraphs) {
    subgraphIds.add(sg.id);
    collectSubgraphNodeIds(sg, subgraphNodeIds, subgraphIds);
  }
  const nodeToSubgraph = buildNodeToSubgraphMap(graph.subgraphs);
  const edgesBySubgraph = /* @__PURE__ */ new Map();
  edgesBySubgraph.set(null, []);
  const crossHierarchyEdges = [];
  for (let i = 0; i < graph.edges.length; i++) {
    const edge = graph.edges[i];
    const sourceSubgraph = nodeToSubgraph.get(edge.source);
    const targetSubgraph = nodeToSubgraph.get(edge.target);
    if (sourceSubgraph && sourceSubgraph === targetSubgraph) {
      if (!edgesBySubgraph.has(sourceSubgraph)) {
        edgesBySubgraph.set(sourceSubgraph, []);
      }
      edgesBySubgraph.get(sourceSubgraph).push({ index: i, edge });
    } else if (!sourceSubgraph && !targetSubgraph) {
      edgesBySubgraph.get(null).push({ index: i, edge });
    } else {
      crossHierarchyEdges.push({ index: i, edge, sourceSubgraph, targetSubgraph });
    }
  }
  const hasDirectionOverride = graph.subgraphs.some((sg) => sg.direction !== void 0);
  const elkGraph = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": directionToElk(graph.direction),
      "elk.spacing.nodeNode": String(opts.nodeSpacing),
      "elk.layered.spacing.nodeNodeBetweenLayers": String(opts.layerSpacing),
      "elk.spacing.edgeEdge": "12",
      "elk.layered.spacing.edgeEdgeBetweenLayers": "12",
      "elk.layered.spacing.edgeNodeBetweenLayers": "12",
      "elk.padding": `[top=${opts.padding},left=${opts.padding},bottom=${opts.padding},right=${opts.padding}]`,
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.layered.nodePlacement.bk.fixedAlignment": "BALANCED",
      "elk.contentAlignment": "H_CENTER V_CENTER",
      "elk.layered.thoroughness": String(DEFAULTS2.thoroughness),
      "elk.layered.highDegreeNodes.treatment": "true",
      "elk.layered.highDegreeNodes.threshold": "8",
      "elk.layered.compaction.postCompaction.strategy": "LEFT_RIGHT_CONSTRAINT_LOCKING",
      "elk.layered.considerModelOrder.strategy": "NODES_AND_EDGES",
      "elk.layered.wrapping.strategy": "OFF",
      // Use SEPARATE when subgraphs have direction overrides (enables proper direction handling)
      // Use INCLUDE_CHILDREN otherwise (simpler cross-hierarchy edge routing)
      "elk.hierarchyHandling": hasDirectionOverride ? "SEPARATE" : "INCLUDE_CHILDREN"
    },
    children: [],
    edges: []
  };
  const subgraphPorts = /* @__PURE__ */ new Map();
  if (hasDirectionOverride) {
    for (const { index, edge, sourceSubgraph, targetSubgraph } of crossHierarchyEdges) {
      if (sourceSubgraph) {
        const portId = `${sourceSubgraph}_out_${index}`;
        if (!subgraphPorts.has(sourceSubgraph)) {
          subgraphPorts.set(sourceSubgraph, []);
        }
        subgraphPorts.get(sourceSubgraph).push({
          portId,
          edgeIndex: index,
          direction: "outgoing",
          internalNodeId: edge.source
        });
      }
      if (targetSubgraph) {
        const portId = `${targetSubgraph}_in_${index}`;
        if (!subgraphPorts.has(targetSubgraph)) {
          subgraphPorts.set(targetSubgraph, []);
        }
        subgraphPorts.get(targetSubgraph).push({
          portId,
          edgeIndex: index,
          direction: "incoming",
          internalNodeId: edge.target
        });
      }
    }
  }
  for (const [id, node] of graph.nodes) {
    if (!subgraphNodeIds.has(id) && !subgraphIds.has(id)) {
      const size2 = withRoom(estimateNodeSize(id, node.label, node.shape, graph.direction), graph.nodeRoom?.get(id));
      elkGraph.children.push({
        id,
        width: size2.width,
        height: size2.height,
        labels: [{ text: node.label }]
      });
    }
  }
  for (const sg of graph.subgraphs) {
    elkGraph.children.push(subgraphToElk(sg, graph, opts, edgesBySubgraph, subgraphPorts));
  }
  for (const { index, edge } of edgesBySubgraph.get(null)) {
    const elkEdge = {
      id: `e${index}`,
      sources: [edge.source],
      targets: [edge.target]
    };
    if (edge.label) {
      const metrics = measureMultilineText(edge.label, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
      elkEdge.labels = [{
        text: edge.label,
        width: metrics.width + 8,
        height: metrics.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    elkGraph.edges.push(elkEdge);
  }
  for (const { index, edge, sourceSubgraph, targetSubgraph } of crossHierarchyEdges) {
    const elkEdge = {
      id: `e${index}`,
      sources: hasDirectionOverride && sourceSubgraph ? [`${sourceSubgraph}_out_${index}`] : [edge.source],
      targets: hasDirectionOverride && targetSubgraph ? [`${targetSubgraph}_in_${index}`] : [edge.target]
    };
    if (edge.label) {
      const metrics = measureMultilineText(edge.label, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
      elkEdge.labels = [{
        text: edge.label,
        width: metrics.width + 8,
        height: metrics.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    elkGraph.edges.push(elkEdge);
  }
  return elkGraph;
}
function subgraphToElk(sg, graph, opts, edgesBySubgraph, subgraphPorts) {
  const layoutOptions = {
    "elk.algorithm": "layered",
    "elk.padding": "[top=44,left=16,bottom=16,right=16]",
    // Top = headerHeight(28) + gap(16) to match bottom padding
    "elk.edgeRouting": "ORTHOGONAL",
    "elk.contentAlignment": "H_CENTER V_CENTER",
    "elk.spacing.edgeEdge": "12",
    "elk.layered.spacing.edgeEdgeBetweenLayers": "12",
    "elk.layered.spacing.edgeNodeBetweenLayers": "12",
    "elk.layered.nodePlacement.bk.fixedAlignment": "BALANCED",
    "elk.layered.spacing.nodeNodeBetweenLayers": String(opts.layerSpacing),
    "elk.spacing.nodeNode": String(opts.nodeSpacing)
  };
  if (sg.direction) {
    layoutOptions["elk.direction"] = directionToElk(sg.direction);
  }
  const elkNode = {
    id: sg.id,
    layoutOptions,
    labels: sg.label ? [{ text: sg.label }] : void 0,
    children: [],
    edges: []
  };
  const ports = subgraphPorts.get(sg.id) ?? [];
  if (ports.length > 0) {
    elkNode.ports = ports.map((p) => ({
      id: p.portId
      // Port side is determined by ELK based on edge direction
    }));
  }
  for (const nodeId of sg.nodeIds) {
    const node = graph.nodes.get(nodeId);
    if (node) {
      const size2 = withRoom(estimateNodeSize(nodeId, node.label, node.shape, sg.direction ?? graph.direction), graph.nodeRoom?.get(nodeId));
      elkNode.children.push({
        id: nodeId,
        width: size2.width,
        height: size2.height,
        labels: [{ text: node.label }]
      });
    }
  }
  for (const child of sg.children) {
    elkNode.children.push(subgraphToElk(child, graph, opts, edgesBySubgraph, subgraphPorts));
  }
  const internalEdges = edgesBySubgraph.get(sg.id) ?? [];
  for (const { index, edge } of internalEdges) {
    const elkEdge = {
      id: `e${index}`,
      sources: [edge.source],
      targets: [edge.target]
    };
    if (edge.label) {
      const metrics = measureMultilineText(edge.label, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
      elkEdge.labels = [{
        text: edge.label,
        width: metrics.width + 8,
        height: metrics.height + 6,
        layoutOptions: {
          "elk.edgeLabels.inline": "true",
          "elk.edgeLabels.placement": "CENTER"
        }
      }];
    }
    elkNode.edges.push(elkEdge);
  }
  for (const port of ports) {
    const internalEdgeId = `e${port.edgeIndex}_internal`;
    const elkEdge = port.direction === "incoming" ? { id: internalEdgeId, sources: [port.portId], targets: [port.internalNodeId] } : { id: internalEdgeId, sources: [port.internalNodeId], targets: [port.portId] };
    elkNode.edges.push(elkEdge);
  }
  return elkNode;
}
function collectSubgraphNodeIds(sg, nodeIds, subgraphIds) {
  for (const id of sg.nodeIds) {
    nodeIds.add(id);
  }
  for (const child of sg.children) {
    subgraphIds.add(child.id);
    collectSubgraphNodeIds(child, nodeIds, subgraphIds);
  }
}
function buildNodeToSubgraphMap(subgraphs) {
  const map = /* @__PURE__ */ new Map();
  function traverse(sg) {
    for (const nodeId of sg.nodeIds) {
      map.set(nodeId, sg.id);
    }
    for (const child of sg.children) {
      traverse(child);
    }
  }
  for (const sg of subgraphs) {
    traverse(sg);
  }
  return map;
}
function flattenGroupBounds(groups) {
  const bounds = [];
  for (const g of groups) {
    bounds.push({ x: g.x, y: g.y, right: g.x + g.width, bottom: g.y + g.height });
    bounds.push(...flattenGroupBounds(g.children));
  }
  return bounds;
}
function elkToPositioned(elkResult, graph, mergeEdges = false) {
  const nodes = [];
  const edges = [];
  const groups = [];
  const subgraphIds = /* @__PURE__ */ new Set();
  for (const sg of graph.subgraphs) {
    collectAllSubgraphIds(sg, subgraphIds);
  }
  extractNodesAndGroups(elkResult, graph, subgraphIds, nodes, groups, 0, 0);
  const allBounds = flattenGroupBounds(groups);
  const margins = allBounds.length > 0 ? {
    leftX: Math.min(...allBounds.map((b) => b.x)) - 20,
    rightX: Math.max(...allBounds.map((b) => b.right)) + 20
  } : void 0;
  extractEdgesRecursively(elkResult, graph, edges, 0, 0, margins);
  alignLayerNodes(nodes, edges, graph.direction);
  if (mergeEdges) {
    bundleEdgePaths(edges, nodes, groups, graph.direction);
  }
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  for (const edge of edges) {
    const sourceNode = nodeMap.get(edge.source);
    const targetNode = nodeMap.get(edge.target);
    if (sourceNode) {
      edge.points = clipEdgeToShape(edge.points, sourceNode, true);
    }
    if (targetNode) {
      edge.points = clipEdgeToShape(edge.points, targetNode, false);
    }
  }
  let width = elkResult.width ?? 800;
  let height = elkResult.height ?? 600;
  const arrowMargin = ARROW_HEAD.width;
  const padding = DEFAULTS2.padding;
  for (const edge of edges) {
    for (const p of edge.points) {
      width = Math.max(width, p.x + arrowMargin + padding);
      height = Math.max(height, p.y + arrowMargin + padding);
    }
    if (edge.labelPosition) {
      width = Math.max(width, edge.labelPosition.x + 60 + padding);
      height = Math.max(height, edge.labelPosition.y + 20 + padding);
    }
  }
  return {
    width,
    height,
    nodes,
    edges,
    groups
  };
}
function extractNodesAndGroups(elkNode, graph, subgraphIds, nodes, groups, offsetX, offsetY) {
  if (!elkNode.children) return;
  for (const child of elkNode.children) {
    const x = (child.x ?? 0) + offsetX;
    const y = (child.y ?? 0) + offsetY;
    const width = child.width ?? 0;
    const height = child.height ?? 0;
    if (subgraphIds.has(child.id)) {
      const childGroups = [];
      extractNodesAndGroups(child, graph, subgraphIds, nodes, childGroups, x, y);
      const mermaidSg = findSubgraph(graph.subgraphs, child.id);
      groups.push({
        id: child.id,
        label: mermaidSg?.label ?? "",
        x,
        y,
        width,
        height,
        children: childGroups
      });
    } else {
      const mNode = graph.nodes.get(child.id);
      if (mNode) {
        const inlineStyle = resolveNodeStyle(child.id, graph);
        nodes.push({
          id: child.id,
          label: mNode.label,
          shape: mNode.shape,
          x,
          y,
          width,
          height,
          inlineStyle
        });
      }
      if (child.children && child.children.length > 0) {
        extractNodesAndGroups(child, graph, subgraphIds, nodes, groups, x, y);
      }
    }
  }
}
function calculatePathMidpoint(points) {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1) return points[0];
  let totalLength = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    totalLength += Math.sqrt(dx * dx + dy * dy);
  }
  let remaining = totalLength / 2;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    const segLen = Math.sqrt(dx * dx + dy * dy);
    if (remaining <= segLen) {
      const t = remaining / segLen;
      return {
        x: points[i - 1].x + t * dx,
        y: points[i - 1].y + t * dy
      };
    }
    remaining -= segLen;
  }
  return points[points.length - 1];
}
function extractEdgesRecursively(elkNode, graph, edges, offsetX, offsetY, margins) {
  const segments = /* @__PURE__ */ new Map();
  collectEdgeSegments(elkNode, segments, 0, 0);
  let marginEdgeIndex = 0;
  for (const [edgeIndex, seg] of segments) {
    const originalEdge = graph.edges[edgeIndex];
    if (!originalEdge) continue;
    const allPoints = [];
    if (seg.outgoing && seg.outgoing.points.length > 0) {
      allPoints.push(...seg.outgoing.points);
    }
    if (seg.external && seg.external.points.length > 0) {
      if (allPoints.length > 0) {
        allPoints.push(...seg.external.points.slice(1));
      } else {
        allPoints.push(...seg.external.points);
      }
    }
    if (seg.incoming && seg.incoming.points.length > 0) {
      if (allPoints.length > 0) {
        allPoints.push(...seg.incoming.points.slice(1));
      } else {
        allPoints.push(...seg.incoming.points);
      }
    }
    let labelPosition;
    if (originalEdge.label && allPoints.length >= 2) {
      const elkLabelPos = seg.external?.labelPosition;
      labelPosition = elkLabelPos ?? calculatePathMidpoint(allPoints);
    }
    const orthogonalPoints = orthogonalizeEdgePoints(allPoints, margins, marginEdgeIndex);
    if (orthogonalPoints !== allPoints) {
      marginEdgeIndex++;
    }
    if (originalEdge.label && orthogonalPoints !== allPoints && orthogonalPoints.length >= 2) {
      labelPosition = calculatePathMidpoint(orthogonalPoints);
    }
    edges.push({
      source: originalEdge.source,
      target: originalEdge.target,
      label: originalEdge.label,
      style: originalEdge.style,
      hasArrowStart: originalEdge.hasArrowStart,
      hasArrowEnd: originalEdge.hasArrowEnd,
      startKind: originalEdge.startKind,
      endKind: originalEdge.endKind,
      points: orthogonalPoints,
      labelPosition,
      inlineStyle: resolveEdgeStyle(edgeIndex, graph)
    });
  }
}
function orthogonalizeEdgePoints(points, margins, edgeIndex = 0) {
  if (points.length < 2) return points;
  let needsWork = false;
  for (let i = 1; i < points.length; i++) {
    const dx = Math.abs(points[i].x - points[i - 1].x);
    const dy = Math.abs(points[i].y - points[i - 1].y);
    if (dx > 1 && dy > 1) {
      needsWork = true;
      break;
    }
  }
  if (!needsWork) return points;
  const EDGE_SPACING = 12;
  const result = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const prev = result[result.length - 1];
    const curr = points[i];
    const dx = Math.abs(curr.x - prev.x);
    const dy = Math.abs(curr.y - prev.y);
    if (dx > 1 && dy > 1) {
      if (margins) {
        const useRight = edgeIndex % 2 === 0;
        const offset = Math.floor(edgeIndex / 2) * EDGE_SPACING;
        const marginX = useRight ? margins.rightX + offset : margins.leftX - offset;
        result.push({ x: marginX, y: prev.y });
        result.push({ x: marginX, y: curr.y });
      } else {
        const midY = (prev.y + curr.y) / 2;
        result.push({ x: prev.x, y: midY });
        result.push({ x: curr.x, y: midY });
      }
    }
    result.push(curr);
  }
  return result;
}
function collectEdgeSegments(elkNode, segments, offsetX, offsetY) {
  if (elkNode.edges) {
    for (const elkEdge of elkNode.edges) {
      const isInternal = elkEdge.id.endsWith("_internal");
      const edgeIndex = parseInt(elkEdge.id.substring(1), 10);
      if (isNaN(edgeIndex)) continue;
      const points = [];
      if (elkEdge.sections && elkEdge.sections.length > 0) {
        const section = elkEdge.sections[0];
        points.push({
          x: section.startPoint.x + offsetX,
          y: section.startPoint.y + offsetY
        });
        if (section.bendPoints) {
          for (const bp of section.bendPoints) {
            points.push({ x: bp.x + offsetX, y: bp.y + offsetY });
          }
        }
        points.push({
          x: section.endPoint.x + offsetX,
          y: section.endPoint.y + offsetY
        });
      }
      let labelPosition;
      if (elkEdge.labels && elkEdge.labels.length > 0) {
        const label = elkEdge.labels[0];
        if (label.x != null && label.y != null) {
          labelPosition = {
            x: label.x + (label.width ?? 0) / 2 + offsetX,
            y: label.y + (label.height ?? 0) / 2 + offsetY
          };
        }
      }
      if (!segments.has(edgeIndex)) {
        segments.set(edgeIndex, {});
      }
      const seg = segments.get(edgeIndex);
      if (isInternal) {
        const source = elkEdge.sources?.[0] ?? "";
        const target = elkEdge.targets?.[0] ?? "";
        const sourceIsPort = source.includes("_in_") || source.includes("_out_");
        const targetIsPort = target.includes("_in_") || target.includes("_out_");
        if (sourceIsPort) {
          seg.incoming = { edgeIndex, isInternal, points, labelPosition };
        } else if (targetIsPort) {
          seg.outgoing = { edgeIndex, isInternal, points, labelPosition };
        }
      } else {
        seg.external = { edgeIndex, isInternal, points, labelPosition };
      }
    }
  }
  if (elkNode.children) {
    for (const child of elkNode.children) {
      collectEdgeSegments(child, segments, offsetX + (child.x ?? 0), offsetY + (child.y ?? 0));
    }
  }
}
function findSubgraph(subgraphs, id) {
  for (const sg of subgraphs) {
    if (sg.id === id) return sg;
    const found = findSubgraph(sg.children, id);
    if (found) return found;
  }
  return void 0;
}
function collectAllSubgraphIds(sg, out) {
  out.add(sg.id);
  for (const child of sg.children) {
    collectAllSubgraphIds(child, out);
  }
}
function resolveNodeStyle(nodeId, graph) {
  let result;
  const className = graph.classAssignments.get(nodeId);
  if (className) {
    const classDef = graph.classDefs.get(className);
    if (classDef) {
      result = { ...classDef };
    }
  }
  const nodeStyle = graph.nodeStyles.get(nodeId);
  if (nodeStyle) {
    result = result ? { ...result, ...nodeStyle } : { ...nodeStyle };
  }
  return result;
}
function resolveEdgeStyle(edgeIndex, graph) {
  let result;
  const defaultStyle = graph.linkStyles.get("default");
  if (defaultStyle) {
    result = { ...defaultStyle };
  }
  const indexStyle = graph.linkStyles.get(edgeIndex);
  if (indexStyle) {
    result = result ? { ...result, ...indexStyle } : { ...indexStyle };
  }
  return result;
}
function alignLayerNodes(nodes, edges, direction) {
  if (nodes.length === 0) return;
  const isHorizontal = direction === "LR" || direction === "RL";
  const connectedPairs = /* @__PURE__ */ new Set();
  for (const edge of edges) {
    connectedPairs.add(`${edge.source}:${edge.target}`);
    connectedPairs.add(`${edge.target}:${edge.source}`);
  }
  const THRESHOLD = DEFAULTS2.layerSpacing * 0.6;
  const sorted = [...nodes].sort(
    (a, b) => isHorizontal ? a.x - b.x : a.y - b.y
  );
  const layers = [];
  let currentLayer = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const pos = isHorizontal ? sorted[i].x : sorted[i].y;
    const prevPos = isHorizontal ? sorted[i - 1].x : sorted[i - 1].y;
    const gap = pos - prevPos;
    const hasEdgeToLayer = currentLayer.some(
      (n) => connectedPairs.has(`${n.id}:${sorted[i].id}`)
    );
    if (gap <= THRESHOLD && !hasEdgeToLayer) {
      currentLayer.push(sorted[i]);
    } else {
      layers.push(currentLayer);
      currentLayer = [sorted[i]];
    }
  }
  layers.push(currentLayer);
  const deltas = /* @__PURE__ */ new Map();
  for (const layer of layers) {
    if (layer.length <= 1) continue;
    const positions = layer.map((n) => isHorizontal ? n.x : n.y);
    const min = Math.min(...positions);
    const max = Math.max(...positions);
    if (max - min <= 1) continue;
    const target = (min + max) / 2;
    for (const node of layer) {
      const oldPos = isHorizontal ? node.x : node.y;
      const delta = target - oldPos;
      if (Math.abs(delta) > 0.5) {
        if (isHorizontal) {
          node.x = target;
        } else {
          node.y = target;
        }
        deltas.set(node.id, delta);
      }
    }
  }
  if (deltas.size === 0) return;
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  for (const edge of edges) {
    if (edge.points.length < 2) continue;
    const srcDelta = deltas.get(edge.source);
    const tgtDelta = deltas.get(edge.target);
    if (srcDelta != null) {
      const first = edge.points[0];
      if (isHorizontal) {
        first.x += srcDelta;
        if (edge.points.length > 1 && edge.points[1].x === first.x - srcDelta) {
          edge.points[1].x += srcDelta;
        }
      } else {
        first.y += srcDelta;
        if (edge.points.length > 1 && edge.points[1].y === first.y - srcDelta) {
          edge.points[1].y += srcDelta;
        }
      }
    }
    if (tgtDelta != null) {
      const last = edge.points[edge.points.length - 1];
      if (isHorizontal) {
        last.x += tgtDelta;
        if (edge.points.length > 1) {
          const prev = edge.points[edge.points.length - 2];
          if (prev.x === last.x - tgtDelta) prev.x += tgtDelta;
        }
      } else {
        last.y += tgtDelta;
        if (edge.points.length > 1) {
          const prev = edge.points[edge.points.length - 2];
          if (prev.y === last.y - tgtDelta) prev.y += tgtDelta;
        }
      }
    }
  }
}
function findGroupsContainingPoint(x, y, groups) {
  const result = [];
  for (const g of groups) {
    if (x >= g.x && x <= g.x + g.width && y >= g.y && y <= g.y + g.height) {
      result.push(g);
      result.push(...findGroupsContainingPoint(x, y, g.children));
    }
  }
  return result;
}
function adjustJunctionForGroups(junctionMain, refX, refY, groups, direction) {
  const GAP = 12;
  const isLR = direction === "LR";
  const isRL = direction === "RL";
  const isBT = direction === "BT";
  const isHorizontal = isLR || isRL;
  const refGroupIds = new Set(findGroupsContainingPoint(refX, refY, groups).map((g) => g.id));
  const probeX = isHorizontal ? junctionMain : refX;
  const probeY = isHorizontal ? refY : junctionMain;
  const junctionGroups = findGroupsContainingPoint(probeX, probeY, groups);
  const crossingGroup = junctionGroups.find((g) => !refGroupIds.has(g.id));
  if (!crossingGroup) return junctionMain;
  if (isLR) return crossingGroup.x - GAP;
  if (isRL) return crossingGroup.x + crossingGroup.width + GAP;
  if (isBT) return crossingGroup.y + crossingGroup.height + GAP;
  return crossingGroup.y - GAP;
}
function sameEnd(a, b, end) {
  if (end === "start") {
    return a.hasArrowStart === b.hasArrowStart && (!a.hasArrowStart || (a.startKind ?? "arrow") === (b.startKind ?? "arrow"));
  }
  return a.hasArrowEnd === b.hasArrowEnd && (!a.hasArrowEnd || (a.endKind ?? "arrow") === (b.endKind ?? "arrow"));
}
function bundleEdgePaths(edges, nodes, groups, direction) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const processed = /* @__PURE__ */ new Set();
  const isLR = direction === "LR";
  const isRL = direction === "RL";
  const isBT = direction === "BT";
  const isHorizontal = isLR || isRL;
  const fanOutGroups = /* @__PURE__ */ new Map();
  for (const edge of edges) {
    if (edge.source === edge.target) continue;
    if (!fanOutGroups.has(edge.source)) fanOutGroups.set(edge.source, []);
    fanOutGroups.get(edge.source).push(edge);
  }
  for (const [sourceId, group] of fanOutGroups) {
    if (group.length < 2) continue;
    const style = group[0].style;
    if (group.some((e) => e.label || e.style !== style)) continue;
    if (group.some((e) => !sameEnd(e, group[0], "start"))) continue;
    const source = nodeMap.get(sourceId);
    if (!source) continue;
    const forward = group.filter((e) => {
      const t = nodeMap.get(e.target);
      if (!t) return false;
      if (isLR) return t.x > source.x + source.width;
      if (isRL) return t.x + t.width < source.x;
      if (isBT) return t.y + t.height < source.y;
      return t.y > source.y + source.height;
    });
    if (forward.length < 2) continue;
    const targets = forward.map((e) => ({ edge: e, node: nodeMap.get(e.target) }));
    const srcCX = source.x + source.width / 2;
    const srcCY = source.y + source.height / 2;
    if (isHorizontal) {
      const exitX = isLR ? source.x + source.width : source.x;
      const exitY = srcCY;
      const nearestX = isLR ? Math.min(...targets.map((t) => t.node.x)) : Math.max(...targets.map((t) => t.node.x + t.node.width));
      let junctionX = exitX + (nearestX - exitX) / 2;
      junctionX = adjustJunctionForGroups(junctionX, srcCX, srcCY, groups, direction);
      for (const { edge, node: target } of targets) {
        const entryX = isLR ? target.x : target.x + target.width;
        const entryY = target.y + target.height / 2;
        edge.points = [
          { x: exitX, y: exitY },
          { x: junctionX, y: exitY },
          { x: junctionX, y: entryY },
          { x: entryX, y: entryY }
        ];
        processed.add(edge);
      }
    } else {
      const exitX = srcCX;
      const exitY = isBT ? source.y : source.y + source.height;
      const nearestY = isBT ? Math.max(...targets.map((t) => t.node.y + t.node.height)) : Math.min(...targets.map((t) => t.node.y));
      let junctionY = exitY + (nearestY - exitY) / 2;
      junctionY = adjustJunctionForGroups(junctionY, srcCX, srcCY, groups, direction);
      for (const { edge, node: target } of targets) {
        const entryX = target.x + target.width / 2;
        const entryY = isBT ? target.y + target.height : target.y;
        edge.points = [
          { x: exitX, y: exitY },
          { x: exitX, y: junctionY },
          { x: entryX, y: junctionY },
          { x: entryX, y: entryY }
        ];
        processed.add(edge);
      }
    }
  }
  const fanInGroups = /* @__PURE__ */ new Map();
  for (const edge of edges) {
    if (processed.has(edge) || edge.source === edge.target) continue;
    if (!fanInGroups.has(edge.target)) fanInGroups.set(edge.target, []);
    fanInGroups.get(edge.target).push(edge);
  }
  for (const [targetId, group] of fanInGroups) {
    if (group.length < 2) continue;
    const style = group[0].style;
    if (group.some((e) => e.label || e.style !== style)) continue;
    if (group.some((e) => !sameEnd(e, group[0], "end"))) continue;
    const target = nodeMap.get(targetId);
    if (!target) continue;
    const forward = group.filter((e) => {
      const s = nodeMap.get(e.source);
      if (!s) return false;
      if (isLR) return s.x + s.width < target.x;
      if (isRL) return s.x > target.x + target.width;
      if (isBT) return s.y > target.y + target.height;
      return s.y + s.height < target.y;
    });
    if (forward.length < 2) continue;
    const sources = forward.map((e) => ({ edge: e, node: nodeMap.get(e.source) }));
    const tgtCX = target.x + target.width / 2;
    const tgtCY = target.y + target.height / 2;
    if (isHorizontal) {
      const entryX = isLR ? target.x : target.x + target.width;
      const entryY = tgtCY;
      const farthestX = isLR ? Math.max(...sources.map((s) => s.node.x + s.node.width)) : Math.min(...sources.map((s) => s.node.x));
      let junctionX = farthestX + (entryX - farthestX) / 2;
      junctionX = adjustJunctionForGroups(junctionX, tgtCX, tgtCY, groups, direction);
      for (const { edge, node: src } of sources) {
        const exitX = isLR ? src.x + src.width : src.x;
        const exitY = src.y + src.height / 2;
        edge.points = [
          { x: exitX, y: exitY },
          { x: junctionX, y: exitY },
          { x: junctionX, y: entryY },
          { x: entryX, y: entryY }
        ];
      }
    } else {
      const entryX = tgtCX;
      const entryY = isBT ? target.y + target.height : target.y;
      const farthestY = isBT ? Math.min(...sources.map((s) => s.node.y)) : Math.max(...sources.map((s) => s.node.y + s.node.height));
      let junctionY = farthestY + (entryY - farthestY) / 2;
      junctionY = adjustJunctionForGroups(junctionY, tgtCX, tgtCY, groups, direction);
      for (const { edge, node: src } of sources) {
        const exitX = src.x + src.width / 2;
        const exitY = isBT ? src.y : src.y + src.height;
        edge.points = [
          { x: exitX, y: exitY },
          { x: exitX, y: junctionY },
          { x: entryX, y: junctionY },
          { x: entryX, y: entryY }
        ];
      }
    }
  }
}
function layoutGraphSync(graph, options = {}, elkOptions = {}) {
  const opts = { ...DEFAULTS2, ...options };
  const sizeOf = (label, shape) => estimateNodeSize("", label, shape, graph.direction);
  const { graph: laidOut, notes } = splitNotes(graph, sizeOf);
  const elkGraph = mermaidToElk(laidOut, opts);
  elkGraph.layoutOptions = { ...elkGraph.layoutOptions, ...elkOptions };
  const result = elkLayoutSync(elkGraph);
  const positioned = elkToPositioned(result, laidOut, DEFAULTS2.mergeEdges);
  return placeNotes2(positioned, laidOut, notes, sizeOf, opts.padding);
}

// src/renderer.ts
function renderSvg(graph, colors, font = "Inter", transparent = false, layers = {}) {
  const parts = [];
  parts.push(svgOpenTag(graph.width, graph.height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push("<defs>");
  parts.push(arrowMarkerDefs());
  const customStrokeColors = /* @__PURE__ */ new Set();
  for (const edge of graph.edges) {
    if (edge.inlineStyle?.stroke) {
      customStrokeColors.add(edge.inlineStyle.stroke);
    }
  }
  for (const color of customStrokeColors) {
    parts.push(arrowMarkerDefsForColor(color));
  }
  const hasEndShape = (edge) => [edge.startKind, edge.endKind].some((kind) => kind === "circle" || kind === "cross");
  if (graph.edges.some((edge) => hasEndShape(edge) && !edge.inlineStyle?.stroke)) {
    parts.push(endMarkerDefs("var(--_arrow)", ""));
  }
  for (const color of customStrokeColors) {
    if (graph.edges.some((edge) => hasEndShape(edge) && edge.inlineStyle?.stroke === color)) {
      parts.push(endMarkerDefs(escapeAttr(color), `-${markerSuffix(color)}`));
    }
  }
  parts.push("</defs>");
  for (const group of graph.groups) {
    parts.push(renderGroup(group, font));
  }
  parts.push(...layers.under ?? []);
  for (const edge of graph.edges) {
    parts.push(renderEdge(edge));
  }
  for (const edge of graph.edges) {
    if (edge.label) {
      parts.push(renderEdgeLabel(edge, font));
    }
  }
  for (const node of graph.nodes) {
    parts.push(renderNode(node, font));
  }
  parts.push(...layers.over ?? []);
  parts.push("</svg>");
  return parts.join("\n");
}
function arrowMarkerDefs() {
  const w = ARROW_HEAD.width;
  const h = ARROW_HEAD.height;
  const arrowStyle = 'fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round"';
  const refX = w - 1;
  return (
    // Forward arrow (marker-end) — orient="auto" ensures arrow points along line direction
    `  <marker id="arrowhead" markerWidth="${w}" markerHeight="${h}" refX="${refX}" refY="${h / 2}" orient="auto">
    <polygon points="0 0, ${w} ${h / 2}, 0 ${h}" ${arrowStyle} />
  </marker>
  <marker id="arrowhead-start" markerWidth="${w}" markerHeight="${h}" refX="1" refY="${h / 2}" orient="auto-start-reverse">
    <polygon points="${w} 0, 0 ${h / 2}, ${w} ${h}" ${arrowStyle} />
  </marker>`
  );
}
function arrowMarkerDefsForColor(color) {
  const w = ARROW_HEAD.width;
  const h = ARROW_HEAD.height;
  const escaped = escapeAttr(color);
  const arrowStyle = `fill="${escaped}" stroke="${escaped}" stroke-width="0.75" stroke-linejoin="round"`;
  const refX = w - 1;
  const suffix = markerSuffix(color);
  return `  <marker id="arrowhead-${suffix}" markerWidth="${w}" markerHeight="${h}" refX="${refX}" refY="${h / 2}" orient="auto">
    <polygon points="0 0, ${w} ${h / 2}, 0 ${h}" ${arrowStyle} />
  </marker>
  <marker id="arrowhead-start-${suffix}" markerWidth="${w}" markerHeight="${h}" refX="1" refY="${h / 2}" orient="auto-start-reverse">
    <polygon points="${w} 0, 0 ${h / 2}, ${w} ${h}" ${arrowStyle} />
  </marker>`;
}
function endMarkerDefs(fill, suffix) {
  const s = ARROW_HEAD.height + 1;
  const r13 = s / 2;
  const circle = `<circle cx="${r13}" cy="${r13}" r="${r13 - 0.5}" fill="${fill}" stroke="${fill}" stroke-width="0.75" />`;
  const cross = `<path d="M1 1 L${s - 1} ${s - 1} M1 ${s - 1} L${s - 1} 1" fill="none" stroke="${fill}" stroke-width="1.5" stroke-linecap="round" />`;
  const marker = (id, refX, body) => `
  <marker id="${id}${suffix}" markerWidth="${s}" markerHeight="${s}" refX="${refX}" refY="${r13}" orient="auto">
    ${body}
  </marker>`;
  return marker("circle-end", s, circle) + marker("circle-start", 0, circle) + marker("cross-end", s, cross) + marker("cross-start", 0, cross);
}
function markerId(kind, end) {
  if (kind === "circle") return `circle-${end}`;
  if (kind === "cross") return `cross-${end}`;
  return end === "end" ? "arrowhead" : "arrowhead-start";
}
function markerSuffix(color) {
  return color.replace(/[^a-zA-Z0-9]/g, (ch) => ch.charCodeAt(0).toString(16));
}
function renderGroup(group, font) {
  const headerHeight = FONT_SIZES.groupHeader + 16;
  const parts = [];
  parts.push(
    `<g class="subgraph" data-id="${escapeAttr(group.id)}" data-label="${escapeAttr(group.label)}">`
  );
  parts.push(
    `  <rect x="${group.x}" y="${group.y}" width="${group.width}" height="${group.height}" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`
  );
  parts.push(
    `  <rect x="${group.x}" y="${group.y}" width="${group.width}" height="${headerHeight}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`
  );
  parts.push(
    "  " + renderMultilineText(
      group.label,
      group.x + 12,
      group.y + headerHeight / 2,
      FONT_SIZES.groupHeader,
      `font-size="${FONT_SIZES.groupHeader}" font-weight="${FONT_WEIGHTS.groupHeader}" fill="var(--_text-sec)"`
    )
  );
  for (const child of group.children) {
    parts.push(renderGroup(child, font));
  }
  parts.push("</g>");
  return parts.join("\n");
}
function renderEdge(edge) {
  if (edge.points.length < 2) return "";
  const pathData = pointsToPolylinePath(edge.points);
  const dashArray = edge.style === "dotted" ? ' stroke-dasharray="4 4"' : "";
  const baseStrokeWidth = edge.style === "thick" ? STROKE_WIDTHS.connector * 2 : STROKE_WIDTHS.connector;
  const strokeColor = escapeAttr(edge.inlineStyle?.stroke ?? "var(--_line)");
  const strokeWidth = escapeAttr(edge.inlineStyle?.["stroke-width"] ?? String(baseStrokeWidth));
  const suffix = edge.inlineStyle?.stroke ? `-${markerSuffix(edge.inlineStyle.stroke)}` : "";
  let markers = "";
  if (edge.hasArrowEnd) markers += ` marker-end="url(#${markerId(edge.endKind, "end")}${suffix})"`;
  if (edge.hasArrowStart) markers += ` marker-start="url(#${markerId(edge.startKind, "start")}${suffix})"`;
  const dataAttrs = [
    'class="edge"',
    `data-from="${escapeAttr(edge.source)}"`,
    `data-to="${escapeAttr(edge.target)}"`,
    `data-style="${edge.style}"`,
    `data-arrow-start="${edge.hasArrowStart}"`,
    `data-arrow-end="${edge.hasArrowEnd}"`
  ];
  if (edge.label) {
    dataAttrs.push(`data-label="${escapeAttr(edge.label)}"`);
  }
  return `<polyline ${dataAttrs.join(" ")} points="${pathData}" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}"${dashArray}${markers} />`;
}
function pointsToPolylinePath(points) {
  return points.map((p) => `${p.x},${p.y}`).join(" ");
}
function renderEdgeLabel(edge, font) {
  const mid = edge.labelPosition ?? edgeMidpoint(edge.points);
  const label = edge.label;
  const padding = 8;
  const metrics = measureMultilineText(label, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
  const content = renderMultilineTextWithBackground(
    label,
    mid.x,
    mid.y,
    metrics.width,
    metrics.height,
    FONT_SIZES.edgeLabel,
    padding,
    // Use --_text-sec for better contrast (was --_text-muted)
    `text-anchor="middle" font-size="${FONT_SIZES.edgeLabel}" font-weight="${FONT_WEIGHTS.edgeLabel}" fill="var(--_text-sec)"`,
    // Increased stroke width from 0.5 to 1 for better label separation from edges
    `rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1"`
  );
  return `<g class="edge-label" data-from="${escapeAttr(edge.source)}" data-to="${escapeAttr(edge.target)}" data-label="${escapeAttr(label)}">
  ${content.replace(/\n/g, "\n  ")}
</g>`;
}
function edgeMidpoint(points) {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1) return points[0];
  let totalLength = 0;
  for (let i = 1; i < points.length; i++) {
    totalLength += dist(points[i - 1], points[i]);
  }
  let remaining = totalLength / 2;
  for (let i = 1; i < points.length; i++) {
    const segLen = dist(points[i - 1], points[i]);
    if (remaining <= segLen) {
      const t = remaining / segLen;
      return {
        x: points[i - 1].x + t * (points[i].x - points[i - 1].x),
        y: points[i - 1].y + t * (points[i].y - points[i - 1].y)
      };
    }
    remaining -= segLen;
  }
  return points[points.length - 1];
}
function dist(a, b) {
  return Math.sqrt((b.x - a.x) ** 2 + (b.y - a.y) ** 2);
}
function renderNode(node, font) {
  const shape = renderNodeShape(node);
  const label = renderNodeLabel(node, font);
  const parts = [];
  parts.push(
    `<g class="node" data-id="${escapeAttr(node.id)}" data-label="${escapeAttr(node.label)}" data-shape="${node.shape}">`
  );
  parts.push(`  ${shape.replace(/\n/g, "\n  ")}`);
  if (label) {
    parts.push(`  ${label.replace(/\n/g, "\n  ")}`);
  }
  parts.push("</g>");
  return parts.join("\n");
}
function renderNodeShape(node) {
  const { x, y, width, height, shape, inlineStyle } = node;
  const fill = escapeAttr(inlineStyle?.fill ?? "var(--_node-fill)");
  const stroke = escapeAttr(inlineStyle?.stroke ?? "var(--_node-stroke)");
  const sw = escapeAttr(inlineStyle?.["stroke-width"] ?? String(STROKE_WIDTHS.innerBox));
  switch (shape) {
    case "diamond":
      return renderDiamond(x, y, width, height, fill, stroke, sw);
    case "rounded":
      return renderRoundedRect(x, y, width, height, fill, stroke, sw);
    case "stadium":
      return renderStadium(x, y, width, height, fill, stroke, sw);
    case "circle":
      return renderCircle(x, y, width, height, fill, stroke, sw);
    case "subroutine":
      return renderSubroutine(x, y, width, height, fill, stroke, sw);
    case "doublecircle":
      return renderDoubleCircle(x, y, width, height, fill, stroke, sw);
    case "hexagon":
      return renderHexagon(x, y, width, height, fill, stroke, sw);
    case "cylinder":
      return renderCylinder(x, y, width, height, fill, stroke, sw);
    case "asymmetric":
      return renderAsymmetric(x, y, width, height, fill, stroke, sw);
    case "trapezoid":
      return renderTrapezoid(x, y, width, height, fill, stroke, sw);
    case "trapezoid-alt":
      return renderTrapezoidAlt(x, y, width, height, fill, stroke, sw);
    case "state-start":
      return renderStateStart(x, y, width, height);
    case "state-end":
      return renderStateEnd(x, y, width, height);
    case "state-fork":
      return renderStateFork(x, y, width, height);
    case "state-choice":
      return renderDiamond(x, y, width, height, fill, stroke, sw);
    case "note":
      return renderNote(x, y, width, height, fill, stroke, sw);
    case "rectangle":
    default:
      return renderRect(x, y, width, height, fill, stroke, sw);
  }
}
function renderRect(x, y, w, h, fill, stroke, sw) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="0" ry="0" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderNote(x, y, w, h, fill, stroke, sw) {
  const fold = 10;
  const outline = [
    `${x},${y}`,
    `${x + w - fold},${y}`,
    `${x + w},${y + fold}`,
    `${x + w},${y + h}`,
    `${x},${y + h}`
  ].join(" ");
  const flap = [`${x + w - fold},${y}`, `${x + w - fold},${y + fold}`, `${x + w},${y + fold}`].join(" ");
  return `<polygon points="${outline}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />
<polyline points="${flap}" fill="none" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderRoundedRect(x, y, w, h, fill, stroke, sw) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" ry="6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderStadium(x, y, w, h, fill, stroke, sw) {
  const r13 = h / 2;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r13}" ry="${r13}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderCircle(x, y, w, h, fill, stroke, sw) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const r13 = Math.min(w, h) / 2;
  return `<circle cx="${cx}" cy="${cy}" r="${r13}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderDiamond(x, y, w, h, fill, stroke, sw) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const hw = w / 2;
  const hh = h / 2;
  const points = [
    `${cx},${cy - hh}`,
    // top
    `${cx + hw},${cy}`,
    // right
    `${cx},${cy + hh}`,
    // bottom
    `${cx - hw},${cy}`
    // left
  ].join(" ");
  return `<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderSubroutine(x, y, w, h, fill, stroke, sw) {
  const inset = 8;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="0" ry="0" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />
<line x1="${x + inset}" y1="${y}" x2="${x + inset}" y2="${y + h}" stroke="${stroke}" stroke-width="${sw}" />
<line x1="${x + w - inset}" y1="${y}" x2="${x + w - inset}" y2="${y + h}" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderDoubleCircle(x, y, w, h, fill, stroke, sw) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const outerR = Math.min(w, h) / 2;
  const innerR = outerR - 5;
  return `<circle cx="${cx}" cy="${cy}" r="${outerR}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />
<circle cx="${cx}" cy="${cy}" r="${innerR}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderHexagon(x, y, w, h, fill, stroke, sw) {
  const inset = h / 4;
  const points = [
    `${x + inset},${y}`,
    // top-left
    `${x + w - inset},${y}`,
    // top-right
    `${x + w},${y + h / 2}`,
    // mid-right
    `${x + w - inset},${y + h}`,
    // bottom-right
    `${x + inset},${y + h}`,
    // bottom-left
    `${x},${y + h / 2}`
    // mid-left
  ].join(" ");
  return `<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderCylinder(x, y, w, h, fill, stroke, sw) {
  const ry = 7;
  const cx = x + w / 2;
  const bodyTop = y + ry;
  const bodyH = h - 2 * ry;
  return (
    // Body rectangle (no top border — covered by top ellipse)
    `<rect x="${x}" y="${bodyTop}" width="${w}" height="${bodyH}" fill="${fill}" stroke="none" />
<line x1="${x}" y1="${bodyTop}" x2="${x}" y2="${bodyTop + bodyH}" stroke="${stroke}" stroke-width="${sw}" />
<line x1="${x + w}" y1="${bodyTop}" x2="${x + w}" y2="${bodyTop + bodyH}" stroke="${stroke}" stroke-width="${sw}" />
<ellipse cx="${cx}" cy="${y + h - ry}" rx="${w / 2}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />
<ellipse cx="${cx}" cy="${bodyTop}" rx="${w / 2}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`
  );
}
function renderAsymmetric(x, y, w, h, fill, stroke, sw) {
  const indent = 12;
  const points = [
    `${x + indent},${y}`,
    // top-left (indented)
    `${x + w},${y}`,
    // top-right
    `${x + w},${y + h}`,
    // bottom-right
    `${x + indent},${y + h}`,
    // bottom-left (indented)
    `${x},${y + h / 2}`
    // left point
  ].join(" ");
  return `<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderTrapezoid(x, y, w, h, fill, stroke, sw) {
  const inset = w * 0.15;
  const points = [
    `${x + inset},${y}`,
    // top-left (indented)
    `${x + w - inset},${y}`,
    // top-right (indented)
    `${x + w},${y + h}`,
    // bottom-right (full width)
    `${x},${y + h}`
    // bottom-left (full width)
  ].join(" ");
  return `<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderTrapezoidAlt(x, y, w, h, fill, stroke, sw) {
  const inset = w * 0.15;
  const points = [
    `${x},${y}`,
    // top-left (full width)
    `${x + w},${y}`,
    // top-right (full width)
    `${x + w - inset},${y + h}`,
    // bottom-right (indented)
    `${x + inset},${y + h}`
    // bottom-left (indented)
  ].join(" ");
  return `<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
}
function renderStateStart(x, y, w, h) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const r13 = Math.min(w, h) / 2 - 2;
  return `<circle cx="${cx}" cy="${cy}" r="${r13}" fill="var(--_text)" stroke="none" />`;
}
function renderStateFork(x, y, w, h) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" ry="2" fill="var(--_text)" stroke="none" />`;
}
function renderStateEnd(x, y, w, h) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const outerR = Math.min(w, h) / 2 - 2;
  const innerR = outerR - 4;
  return `<circle cx="${cx}" cy="${cy}" r="${outerR}" fill="none" stroke="var(--_text)" stroke-width="${STROKE_WIDTHS.innerBox * 2}" />
<circle cx="${cx}" cy="${cy}" r="${innerR}" fill="var(--_text)" stroke="none" />`;
}
function renderNodeLabel(node, font) {
  if (node.shape === "state-start" || node.shape === "state-end" || node.shape === "state-fork" || node.shape === "state-choice") {
    if (!node.label) return "";
  }
  const cx = node.x + node.width / 2;
  const cy = node.y + node.height / 2;
  const textColor = escapeAttr(node.inlineStyle?.color ?? "var(--_text)");
  return renderMultilineText(
    node.label,
    cx,
    cy,
    FONT_SIZES.nodeLabel,
    `text-anchor="middle" font-size="${FONT_SIZES.nodeLabel}" font-weight="${FONT_WEIGHTS.nodeLabel}" fill="${textColor}"`
  );
}
function escapeAttr(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// src/sequence/layout.ts
var SEQ = {
  /** Padding around the entire diagram */
  padding: 30,
  /** Minimum gap between actor centers */
  actorGap: 140,
  /** Actor box height */
  actorHeight: 40,
  /** Horizontal padding inside actor boxes */
  actorPadX: 16,
  /** Vertical space between actor boxes and first message */
  headerGap: 20,
  /** Vertical space per message row */
  messageRowHeight: 40,
  /** Extra vertical space for self-messages (they loop back) */
  selfMessageHeight: 30,
  /** Activation box width (narrow rectangle on lifeline) */
  activationWidth: 10,
  /** Block padding (loop/alt borders) */
  blockPadX: 10,
  blockPadTop: 40,
  blockPadBottom: 8,
  /** Extra vertical space before the first message in a block (room for the header label) */
  blockHeaderExtra: 28,
  /** Extra vertical space before a message at a divider boundary (room for else/and label) */
  dividerExtra: 24,
  /** Note dimensions */
  noteWidth: 60,
  notePadX: 12,
  notePadY: 6,
  noteGap: 10
};
function layoutSequenceDiagram(diagram, _options = {}) {
  if (diagram.actors.length === 0) {
    return { width: 0, height: 0, actors: [], lifelines: [], messages: [], activations: [], blocks: [], notes: [] };
  }
  const actorWidths = diagram.actors.map((a) => {
    const textW3 = estimateTextWidth(a.label, FONT_SIZES.nodeLabel, FONT_WEIGHTS.nodeLabel);
    return Math.max(textW3 + SEQ.actorPadX * 2, 80);
  });
  const actorCenterX = [];
  let currentX = SEQ.padding + actorWidths[0] / 2;
  for (let i = 0; i < diagram.actors.length; i++) {
    if (i > 0) {
      let minGap = Math.max(SEQ.actorGap, (actorWidths[i - 1] + actorWidths[i]) / 2 + 40);
      if (diagram.actors[i].createdAt !== void 0) minGap += actorWidths[i] / 2;
      currentX += minGap;
    }
    actorCenterX.push(currentX);
  }
  const actorIndex = /* @__PURE__ */ new Map();
  for (let i = 0; i < diagram.actors.length; i++) {
    actorIndex.set(diagram.actors[i].id, i);
  }
  const actorY = SEQ.padding + (diagram.boxes?.length ? BOX_LABEL_ROW : 0);
  const actors = diagram.actors.map((a, i) => ({
    id: a.id,
    label: a.label,
    type: a.type,
    x: actorCenterX[i],
    y: actorY,
    width: actorWidths[i],
    height: SEQ.actorHeight
  }));
  let messageY = actorY + SEQ.actorHeight + SEQ.headerGap;
  const messages = [];
  const extraSpaceBefore = /* @__PURE__ */ new Map();
  for (const block of diagram.blocks) {
    const prev = extraSpaceBefore.get(block.startIndex) ?? 0;
    extraSpaceBefore.set(block.startIndex, Math.max(prev, SEQ.blockHeaderExtra));
    for (const div of block.dividers) {
      const prevDiv = extraSpaceBefore.get(div.index) ?? 0;
      extraSpaceBefore.set(div.index, Math.max(prevDiv, SEQ.dividerExtra));
    }
  }
  const notesByAfterIndex = /* @__PURE__ */ new Map();
  for (const note of diagram.notes) {
    const list = notesByAfterIndex.get(note.afterIndex) ?? [];
    list.push(note);
    notesByAfterIndex.set(note.afterIndex, list);
  }
  const positionedNotes = [];
  const activationStacks = /* @__PURE__ */ new Map();
  const activations = [];
  const nestingOffset = 4;
  const activate = (actorId, y) => {
    if (!activationStacks.has(actorId)) activationStacks.set(actorId, []);
    const stack = activationStacks.get(actorId);
    const depth = stack.length;
    stack.push({ startY: y, depth });
  };
  const deactivate = (actorId, y) => {
    const stack = activationStacks.get(actorId);
    if (!stack || stack.length === 0) return;
    const { startY, depth } = stack.pop();
    const idx = actorIndex.get(actorId) ?? 0;
    const xOffset = depth * nestingOffset;
    activations.push({
      actorId,
      x: actorCenterX[idx] - SEQ.activationWidth / 2 + xOffset,
      topY: startY,
      bottomY: y,
      width: SEQ.activationWidth
    });
  };
  for (const event of diagram.activationEvents ?? []) {
    if (event.afterIndex === -1 && event.activate) activate(event.actorId, messageY);
  }
  const destroyedY = /* @__PURE__ */ new Map();
  for (let msgIdx = 0; msgIdx < diagram.messages.length; msgIdx++) {
    const msg = diagram.messages[msgIdx];
    const fromIdx = actorIndex.get(msg.from) ?? 0;
    const toIdx = actorIndex.get(msg.to) ?? 0;
    const isSelf = msg.from === msg.to;
    const extra = extraSpaceBefore.get(msgIdx) ?? 0;
    if (extra > 0) messageY += extra;
    const x1 = actorCenterX[fromIdx];
    let x2 = actorCenterX[toIdx];
    const creates = !isSelf && diagram.actors[toIdx].createdAt === msgIdx;
    if (creates) {
      x2 += (x2 > x1 ? -1 : 1) * actorWidths[toIdx] / 2;
      actors[toIdx].y = messageY - SEQ.actorHeight / 2;
    }
    messages.push({
      from: msg.from,
      to: msg.to,
      label: msg.label,
      lineStyle: msg.lineStyle,
      arrowHead: msg.arrowHead,
      ...msg.bidirectional ? { bidirectional: true } : {},
      ...msg.number !== void 0 ? { number: msg.number } : {},
      x1,
      x2,
      y: messageY,
      isSelf
    });
    if (msg.activate) activate(msg.to, messageY);
    if (msg.deactivate) deactivate(msg.from, messageY);
    for (const event of diagram.activationEvents ?? []) {
      if (event.afterIndex !== msgIdx) continue;
      if (event.activate) activate(event.actorId, messageY);
      else deactivate(event.actorId, messageY);
    }
    for (const id of [msg.to, msg.from]) {
      const i = actorIndex.get(id);
      if (i !== void 0 && diagram.actors[i].destroyedAt === msgIdx && !destroyedY.has(i)) {
        destroyedY.set(i, messageY + (isSelf ? SEQ.selfMessageHeight - 10 : 0) + DESTROY_GAP);
      }
    }
    messageY += isSelf ? SEQ.selfMessageHeight + SEQ.messageRowHeight : SEQ.messageRowHeight;
    if (creates) messageY += SEQ.actorHeight / 2;
    const notesForMsg = notesByAfterIndex.get(msgIdx);
    if (notesForMsg && notesForMsg.length > 0) {
      const selfLoopExtra = isSelf ? SEQ.selfMessageHeight : 0;
      let noteY = messages[msgIdx].y + selfLoopExtra + 8;
      for (const note of notesForMsg) {
        const noteW = Math.max(
          SEQ.noteWidth,
          estimateTextWidth(note.text, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel) + SEQ.notePadX * 2
        );
        const noteH = FONT_SIZES.edgeLabel + SEQ.notePadY * 2;
        const firstActorIdx = actorIndex.get(note.actorIds[0] ?? "") ?? 0;
        let noteX;
        if (note.position === "left") {
          noteX = actorCenterX[firstActorIdx] - actorWidths[firstActorIdx] / 2 - noteW - SEQ.noteGap;
        } else if (note.position === "right") {
          noteX = actorCenterX[firstActorIdx] + actorWidths[firstActorIdx] / 2 + SEQ.noteGap;
        } else {
          if (note.actorIds.length > 1) {
            const lastActorIdx = actorIndex.get(note.actorIds[note.actorIds.length - 1] ?? "") ?? firstActorIdx;
            noteX = (actorCenterX[firstActorIdx] + actorCenterX[lastActorIdx]) / 2 - noteW / 2;
          } else {
            noteX = actorCenterX[firstActorIdx] - noteW / 2;
          }
        }
        positionedNotes.push({
          text: note.text,
          x: noteX,
          y: noteY,
          width: noteW,
          height: noteH,
          position: note.position,
          actors: note.actorIds
        });
        noteY += noteH + 4;
      }
      messageY = Math.max(messageY, noteY + SEQ.messageRowHeight / 2);
    }
  }
  for (const [actorId, stack] of activationStacks) {
    for (const { startY, depth } of stack) {
      const idx = actorIndex.get(actorId) ?? 0;
      const xOffset = depth * nestingOffset;
      activations.push({
        actorId,
        x: actorCenterX[idx] - SEQ.activationWidth / 2 + xOffset,
        topY: startY,
        // A destroyed actor's activation ends where its cross begins, so the cross stays visible
        bottomY: Math.min(messageY - SEQ.messageRowHeight / 2, (destroyedY.get(idx) ?? Infinity) - DESTROY_GAP / 2),
        width: SEQ.activationWidth
      });
    }
  }
  const blocks = diagram.blocks.map((block) => {
    const startMsg = messages[block.startIndex];
    const endMsg = messages[block.endIndex];
    const blockTop = (startMsg?.y ?? messageY) - SEQ.blockPadTop;
    const blockBottom = (endMsg?.y ?? messageY) + SEQ.blockPadBottom + 12;
    const involvedActors = /* @__PURE__ */ new Set();
    for (let mi = block.startIndex; mi <= block.endIndex; mi++) {
      const m = diagram.messages[mi];
      if (m) {
        involvedActors.add(actorIndex.get(m.from) ?? 0);
        involvedActors.add(actorIndex.get(m.to) ?? 0);
      }
    }
    if (involvedActors.size === 0) {
      for (let ai = 0; ai < diagram.actors.length; ai++) involvedActors.add(ai);
    }
    const minIdx = Math.min(...involvedActors);
    const maxIdx = Math.max(...involvedActors);
    const blockLeft = actorCenterX[minIdx] - actorWidths[minIdx] / 2 - SEQ.blockPadX;
    const blockRight = actorCenterX[maxIdx] + actorWidths[maxIdx] / 2 + SEQ.blockPadX;
    const dividers = block.dividers.map((d) => {
      const msg = messages[d.index];
      const msgY = msg?.y ?? messageY;
      let offset = 28;
      if (d.label && msg?.label) {
        const divLabelText = `[${d.label}]`;
        const divLabelW = estimateTextWidth(divLabelText, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
        const divLabelLeft = blockLeft + 8;
        const divLabelRight = divLabelLeft + divLabelW;
        const msgLabelW = estimateTextWidth(msg.label, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
        const msgLabelLeft = msg.isSelf ? msg.x1 + 36 : (msg.x1 + msg.x2) / 2 - msgLabelW / 2;
        const msgLabelRight = msgLabelLeft + msgLabelW;
        if (divLabelRight > msgLabelLeft && divLabelLeft < msgLabelRight) {
          offset = 36;
        }
      }
      return { y: msgY - offset, label: d.label };
    });
    return {
      type: block.type,
      label: block.label,
      x: blockLeft,
      y: blockTop,
      width: blockRight - blockLeft,
      height: blockBottom - blockTop,
      dividers
    };
  });
  const notes = positionedNotes;
  const diagramBottom = messageY + SEQ.padding;
  let globalMinX = SEQ.padding;
  let globalMaxX = 0;
  for (const a of actors) {
    globalMinX = Math.min(globalMinX, a.x - a.width / 2);
    globalMaxX = Math.max(globalMaxX, a.x + a.width / 2);
  }
  for (const b of blocks) {
    globalMinX = Math.min(globalMinX, b.x);
    globalMaxX = Math.max(globalMaxX, b.x + b.width);
  }
  for (const n of notes) {
    globalMinX = Math.min(globalMinX, n.x);
    globalMaxX = Math.max(globalMaxX, n.x + n.width);
  }
  for (const m of messages) {
    if (m.isSelf && m.label) {
      const loopW = 30;
      const labelPadding = 8;
      const labelLeft = m.x1 + loopW + labelPadding;
      const labelWidth = estimateTextWidth(m.label, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
      globalMaxX = Math.max(globalMaxX, labelLeft + labelWidth + 8);
    }
  }
  const shiftX = globalMinX < SEQ.padding ? SEQ.padding - globalMinX : 0;
  if (shiftX > 0) {
    for (const a of actors) a.x += shiftX;
    for (const m of messages) {
      m.x1 += shiftX;
      m.x2 += shiftX;
    }
    for (const act of activations) act.x += shiftX;
    for (const b of blocks) {
      b.x += shiftX;
    }
    for (const n of notes) n.x += shiftX;
    for (let i = 0; i < actorCenterX.length; i++) actorCenterX[i] += shiftX;
  }
  const lifelines = diagram.actors.map((a, i) => ({
    actorId: a.id,
    x: actorCenterX[i],
    topY: actors[i].y + SEQ.actorHeight,
    bottomY: destroyedY.get(i) ?? diagramBottom - SEQ.padding,
    ...destroyedY.has(i) ? { destroyed: true } : {}
  }));
  const diagramWidth = globalMaxX + shiftX + SEQ.padding;
  const diagramHeight = diagramBottom;
  const boxes = (diagram.boxes ?? []).filter((b) => b.actorIds.length > 0).map((box2) => {
    const members = actors.filter((a) => box2.actorIds.includes(a.id));
    const left = Math.min(...members.map((a) => a.x - a.width / 2)) - BOX_MARGIN;
    const right = Math.max(...members.map((a) => a.x + a.width / 2)) + BOX_MARGIN;
    const top = actorY - BOX_LABEL_ROW;
    return { label: box2.label, x: left, y: top, width: right - left, height: diagramBottom - SEQ.padding + BOX_MARGIN - top };
  });
  return {
    width: Math.max(diagramWidth, 200),
    height: Math.max(diagramHeight, 100),
    actors,
    lifelines,
    messages,
    activations,
    blocks,
    notes,
    ...boxes.length > 0 ? { boxes } : {}
  };
}
var BOX_LABEL_ROW = 24;
var BOX_MARGIN = 10;
var DESTROY_GAP = 14;

// src/sequence/renderer.ts
function renderSequenceSvg(diagram, colors, font = "Inter", transparent = false) {
  const parts = [];
  parts.push(svgOpenTag(diagram.width, diagram.height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push("<defs>");
  parts.push(arrowMarkerDefs2());
  parts.push("</defs>");
  for (const box2 of diagram.boxes ?? []) {
    parts.push(
      `<g class="box" data-label="${escapeXml(box2.label)}">
  <rect x="${box2.x}" y="${box2.y}" width="${box2.width}" height="${box2.height}" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />
  ` + renderMultilineText(
        box2.label,
        box2.x + box2.width / 2,
        box2.y + 13,
        FONT_SIZES.groupHeader,
        `text-anchor="middle" font-size="${FONT_SIZES.groupHeader}" font-weight="${FONT_WEIGHTS.groupHeader}" fill="var(--_text-sec)"`
      ) + "\n</g>"
    );
  }
  for (const block of diagram.blocks) {
    parts.push(renderBlock(block));
  }
  for (const lifeline of diagram.lifelines) {
    parts.push(renderLifeline(lifeline));
  }
  for (const activation of diagram.activations) {
    parts.push(renderActivation(activation));
  }
  for (const lifeline of diagram.lifelines) {
    if (lifeline.destroyed) parts.push(renderDestroyMark(lifeline));
  }
  for (const message of diagram.messages) {
    parts.push(renderMessage(message));
  }
  for (const note of diagram.notes) {
    parts.push(renderNote2(note));
  }
  for (const actor of diagram.actors) {
    parts.push(renderActor(actor));
  }
  parts.push("</svg>");
  return parts.join("\n");
}
function arrowMarkerDefs2() {
  const w = ARROW_HEAD.width;
  const h = ARROW_HEAD.height;
  return `  <marker id="seq-arrow" markerWidth="${w}" markerHeight="${h}" refX="${w}" refY="${h / 2}" orient="auto-start-reverse">
    <polygon points="0 0, ${w} ${h / 2}, 0 ${h}" fill="var(--_arrow)" />
  </marker>
  <marker id="seq-arrow-open" markerWidth="${w}" markerHeight="${h}" refX="${w}" refY="${h / 2}" orient="auto-start-reverse">
    <polyline points="0 0, ${w} ${h / 2}, 0 ${h}" fill="none" stroke="var(--_arrow)" stroke-width="1" />
  </marker>
  <marker id="seq-cross" markerWidth="${h}" markerHeight="${h}" refX="${h / 2}" refY="${h / 2}" orient="auto">
    <path d="M 0 0 L ${h} ${h} M ${h} 0 L 0 ${h}" stroke="var(--_arrow)" stroke-width="1.5" />
  </marker>`;
}
function headMarkerId(head) {
  switch (head) {
    case "filled":
      return "seq-arrow";
    case "open":
      return "seq-arrow-open";
    case "cross":
      return "seq-cross";
    default:
      return null;
  }
}
function renderActor(actor) {
  const { id, x, y, width, height, label, type } = actor;
  const parts = [];
  parts.push(
    `<g class="actor" data-id="${escapeAttr2(id)}" data-label="${escapeAttr2(label)}" data-type="${type}">`
  );
  if (type === "actor") {
    const s = height / 24 * 0.9;
    const tx = x - 12 * s;
    const ty = y + (height - 24 * s) / 2;
    const sw = STROKE_WIDTHS.outerBox / s;
    const iconStroke = "var(--_line)";
    parts.push(
      `  <g transform="translate(${tx},${ty}) scale(${s})">
    <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" fill="none" stroke="${iconStroke}" stroke-width="${sw}" />
    <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" fill="none" stroke="${iconStroke}" stroke-width="${sw}" />
    <path d="M5.62842 18.3563C7.08963 17.0398 9.39997 16 12 16C14.6 16 16.9104 17.0398 18.3716 18.3563" fill="none" stroke="${iconStroke}" stroke-width="${sw}" />
  </g>`
    );
    parts.push(
      "  " + renderMultilineText(
        label,
        x,
        y + height + 14,
        FONT_SIZES.nodeLabel,
        `font-size="${FONT_SIZES.nodeLabel}" text-anchor="middle" font-weight="${FONT_WEIGHTS.nodeLabel}" fill="var(--_text)"`
      )
    );
  } else {
    const boxX = x - width / 2;
    parts.push(
      `  <rect x="${boxX}" y="${y}" width="${width}" height="${height}" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`
    );
    parts.push(
      "  " + renderMultilineText(
        label,
        x,
        y + height / 2,
        FONT_SIZES.nodeLabel,
        `font-size="${FONT_SIZES.nodeLabel}" text-anchor="middle" font-weight="${FONT_WEIGHTS.nodeLabel}" fill="var(--_text)"`
      )
    );
  }
  parts.push("</g>");
  return parts.join("\n");
}
function renderLifeline(lifeline) {
  return `<line class="lifeline" data-actor="${escapeAttr2(lifeline.actorId)}" x1="${lifeline.x}" y1="${lifeline.topY}" x2="${lifeline.x}" y2="${lifeline.bottomY}" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />`;
}
function renderDestroyMark(lifeline) {
  const { x, bottomY: y } = lifeline;
  return `<path class="destroy" data-actor="${escapeAttr2(lifeline.actorId)}" d="M${x - DESTROY_MARK},${y - DESTROY_MARK} L${x + DESTROY_MARK},${y + DESTROY_MARK} M${x + DESTROY_MARK},${y - DESTROY_MARK} L${x - DESTROY_MARK},${y + DESTROY_MARK}" stroke="var(--_text-sec)" stroke-width="1.5" fill="none" />`;
}
var DESTROY_MARK = 7;
function renderActivation(activation) {
  return `<rect class="activation" data-actor="${escapeAttr2(activation.actorId)}" x="${activation.x}" y="${activation.topY}" width="${activation.width}" height="${activation.bottomY - activation.topY}" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.innerBox}" />`;
}
function renderMessage(msg) {
  const parts = [];
  const dashArray = msg.lineStyle === "dashed" ? ' stroke-dasharray="6 4"' : "";
  const markerId2 = headMarkerId(msg.arrowHead);
  const markerAttrs = (markerId2 ? ` marker-end="url(#${markerId2})"` : "") + (markerId2 && msg.bidirectional ? ` marker-start="url(#${markerId2})"` : "");
  parts.push(
    `<g class="message" data-from="${escapeAttr2(msg.from)}" data-to="${escapeAttr2(msg.to)}" data-label="${escapeAttr2(msg.label)}" data-line-style="${msg.lineStyle}" data-arrow-head="${msg.arrowHead}" data-self="${msg.isSelf}">`
  );
  if (msg.isSelf) {
    const loopW = 30;
    const loopH = 20;
    const labelPadding = 8;
    parts.push(
      `  <polyline points="${msg.x1},${msg.y} ${msg.x1 + loopW},${msg.y} ${msg.x1 + loopW},${msg.y + loopH} ${msg.x2},${msg.y + loopH}" fill="none" stroke="var(--_line)" stroke-width="${STROKE_WIDTHS.connector}"${dashArray}${markerAttrs} />`
    );
    parts.push(
      "  " + renderMultilineText(
        msg.label,
        msg.x1 + loopW + labelPadding,
        msg.y + loopH / 2,
        FONT_SIZES.edgeLabel,
        `font-size="${FONT_SIZES.edgeLabel}" text-anchor="start" font-weight="${FONT_WEIGHTS.edgeLabel}" fill="var(--_text-muted)"`
      )
    );
  } else {
    parts.push(
      `  <line x1="${msg.x1}" y1="${msg.y}" x2="${msg.x2}" y2="${msg.y}" stroke="var(--_line)" stroke-width="${STROKE_WIDTHS.connector}"${dashArray}${markerAttrs} />`
    );
    const midX = (msg.x1 + msg.x2) / 2;
    parts.push(
      "  " + renderMultilineText(
        msg.label,
        midX,
        msg.y - 10,
        FONT_SIZES.edgeLabel,
        `font-size="${FONT_SIZES.edgeLabel}" text-anchor="middle" font-weight="${FONT_WEIGHTS.edgeLabel}" fill="var(--_text-muted)"`
      )
    );
  }
  if (msg.number !== void 0) {
    const r13 = 8;
    const away = msg.x2 >= msg.x1 ? -1 : 1;
    const cx = msg.bidirectional ? msg.x1 + away * (r13 + 3) : msg.x1;
    parts.push(
      `  <circle class="sequence-number" cx="${cx}" cy="${msg.y}" r="${r13}" fill="var(--_arrow)" />
  <text x="${cx}" y="${msg.y}" font-size="${FONT_SIZES.edgeLabel - 2}" text-anchor="middle" dy="${TEXT_BASELINE_SHIFT}" font-weight="600" fill="var(--bg)">${msg.number}</text>`
    );
  }
  parts.push("</g>");
  return parts.join("\n");
}
function renderBlock(block) {
  const parts = [];
  const labelAttr = block.label ? ` data-label="${escapeAttr2(block.label)}"` : "";
  parts.push(
    `<g class="block" data-type="${escapeAttr2(block.type)}"${labelAttr}>`
  );
  parts.push(
    `  <rect x="${block.x}" y="${block.y}" width="${block.width}" height="${block.height}" rx="0" ry="0" fill="none" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`
  );
  const labelText = `${block.type}${block.label ? ` [${block.label}]` : ""}`;
  const firstLine = labelText.split("\n")[0];
  const tabWidth = estimateTextWidth(firstLine, FONT_SIZES.edgeLabel, FONT_WEIGHTS.groupHeader) + 16;
  const tabHeight = 18;
  parts.push(
    `  <rect x="${block.x}" y="${block.y}" width="${tabWidth}" height="${tabHeight}" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`
  );
  parts.push(
    "  " + renderMultilineText(
      labelText,
      block.x + 6,
      block.y + tabHeight / 2,
      FONT_SIZES.edgeLabel,
      `font-size="${FONT_SIZES.edgeLabel}" font-weight="${FONT_WEIGHTS.groupHeader}" fill="var(--_text-sec)"`
    )
  );
  for (const divider of block.dividers) {
    parts.push(
      `  <line x1="${block.x}" y1="${divider.y}" x2="${block.x + block.width}" y2="${divider.y}" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />`
    );
    if (divider.label) {
      parts.push(
        "  " + renderMultilineText(
          `[${divider.label}]`,
          block.x + 8,
          divider.y + 14,
          FONT_SIZES.edgeLabel,
          `font-size="${FONT_SIZES.edgeLabel}" text-anchor="start" font-weight="${FONT_WEIGHTS.edgeLabel}" fill="var(--_text-muted)"`
        )
      );
    }
  }
  parts.push("</g>");
  return parts.join("\n");
}
function renderNote2(note) {
  const foldSize = 6;
  const { x, y, width: w, height: h } = note;
  const actorsAttr = note.actors && note.actors.length > 0 ? ` data-actors="${note.actors.map(escapeAttr2).join(",")}"` : "";
  const positionAttr = note.position ? ` data-position="${escapeAttr2(note.position)}"` : "";
  const bodyPoints = [
    `${x},${y}`,
    `${x + w - foldSize},${y}`,
    `${x + w},${y + foldSize}`,
    `${x + w},${y + h}`,
    `${x},${y + h}`
  ].join(" ");
  return `<g class="note"${positionAttr}${actorsAttr}>
  <polygon points="${bodyPoints}" fill="var(--bg)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.innerBox}" />
  <polygon points="${x + w - foldSize},${y} ${x + w},${y + foldSize} ${x + w - foldSize},${y + foldSize}" fill="var(--_inner-stroke)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.innerBox}" />
  ${renderMultilineText(
    note.text,
    x + w / 2,
    y + h / 2,
    FONT_SIZES.edgeLabel,
    `font-size="${FONT_SIZES.edgeLabel}" text-anchor="middle" font-weight="${FONT_WEIGHTS.edgeLabel}" fill="var(--_text-muted)"`
  )}
</g>`;
}
function escapeAttr2(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// src/class/layout.ts
var CLS = {
  padding: 40,
  boxPadX: 8,
  headerBaseHeight: 32,
  annotationHeight: 16,
  memberRowHeight: 20,
  sectionPadY: 8,
  emptySectionHeight: 8,
  minWidth: 120,
  memberFontSize: 11,
  memberFontWeight: 400,
  nodeSpacing: 40,
  layerSpacing: 60
};
var NAMESPACE_PREFIX = "__namespace_";
function buildClassElkGraph(diagram, _options) {
  const classSizes = /* @__PURE__ */ new Map();
  for (const cls of diagram.classes) {
    const headerHeight = cls.annotation ? CLS.headerBaseHeight + CLS.annotationHeight : CLS.headerBaseHeight;
    const attrHeight = cls.attributes.length > 0 ? cls.attributes.length * CLS.memberRowHeight + CLS.sectionPadY : CLS.emptySectionHeight;
    const methodHeight = cls.methods.length > 0 ? cls.methods.length * CLS.memberRowHeight + CLS.sectionPadY : CLS.emptySectionHeight;
    const headerTextW = estimateTextWidth(cls.label, FONT_SIZES.nodeLabel, FONT_WEIGHTS.nodeLabel);
    const maxAttrW = maxMemberWidth(cls.attributes);
    const maxMethodW = maxMemberWidth(cls.methods);
    const width = Math.max(CLS.minWidth, headerTextW + CLS.boxPadX * 2, maxAttrW + CLS.boxPadX * 2, maxMethodW + CLS.boxPadX * 2);
    const height = headerHeight + attrHeight + methodHeight;
    classSizes.set(cls.id, { width, height, headerHeight, attrHeight, methodHeight });
  }
  const elkGraph = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "DOWN",
      "elk.spacing.nodeNode": String(CLS.nodeSpacing),
      "elk.layered.spacing.nodeNodeBetweenLayers": String(CLS.layerSpacing),
      "elk.padding": `[top=${CLS.padding},left=${CLS.padding},bottom=${CLS.padding},right=${CLS.padding}]`,
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.edgeLabels.placement": "CENTER"
    },
    children: [],
    edges: []
  };
  const namespaceOf = /* @__PURE__ */ new Map();
  diagram.namespaces.forEach((ns, i) => ns.classIds.forEach((id) => namespaceOf.set(id, i)));
  const namespaceNodes = diagram.namespaces.map((_, i) => ({
    id: `${NAMESPACE_PREFIX}${i}`,
    layoutOptions: { "elk.padding": "[top=44,left=16,bottom=16,right=16]" },
    children: []
  }));
  if (namespaceNodes.length > 0) elkGraph.layoutOptions["elk.hierarchyHandling"] = "INCLUDE_CHILDREN";
  for (const cls of diagram.classes) {
    const size2 = classSizes.get(cls.id);
    const ns = namespaceOf.get(cls.id);
    const parent = ns === void 0 ? elkGraph : namespaceNodes[ns];
    parent.children.push({ id: cls.id, width: size2.width, height: size2.height });
  }
  elkGraph.children.push(...namespaceNodes.filter((n) => n.children.length > 0));
  for (let i = 0; i < diagram.relationships.length; i++) {
    const rel = diagram.relationships[i];
    const edge = { id: `e${i}`, sources: [rel.from], targets: [rel.to] };
    if (rel.label) {
      const metrics = measureMultilineText(rel.label, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
      edge.labels = [{ text: rel.label, width: metrics.width + 8, height: metrics.height + 6 }];
    }
    elkGraph.edges.push(edge);
  }
  return { elkGraph, classSizes };
}
function extractClassLayout(result, diagram, classSizes) {
  const classLookup = /* @__PURE__ */ new Map();
  for (const cls of diagram.classes) classLookup.set(cls.id, cls);
  const positionedClasses = [];
  const namespaces = [];
  const placed = [];
  for (const child of result.children ?? []) {
    if (child.id.startsWith(NAMESPACE_PREFIX)) {
      const ns = diagram.namespaces[Number(child.id.slice(NAMESPACE_PREFIX.length))];
      namespaces.push({ name: ns.name, x: child.x ?? 0, y: child.y ?? 0, width: child.width ?? 0, height: child.height ?? 0 });
      for (const inner of child.children ?? []) placed.push({ child: inner, dx: child.x ?? 0, dy: child.y ?? 0 });
    } else {
      placed.push({ child, dx: 0, dy: 0 });
    }
  }
  for (const { child, dx, dy } of placed) {
    const cls = classLookup.get(child.id);
    if (cls) {
      const size2 = classSizes.get(cls.id);
      positionedClasses.push({
        id: cls.id,
        label: cls.label,
        annotation: cls.annotation,
        attributes: cls.attributes,
        methods: cls.methods,
        x: (child.x ?? 0) + dx,
        y: (child.y ?? 0) + dy,
        width: child.width ?? size2.width,
        height: child.height ?? size2.height,
        headerHeight: size2.headerHeight,
        attrHeight: size2.attrHeight,
        methodHeight: size2.methodHeight
      });
    }
  }
  const sameNamespace = (from, to) => {
    const ns = diagram.namespaces.find((n) => n.classIds.includes(from) && n.classIds.includes(to));
    return ns === void 0 ? void 0 : namespaces.find((f) => f.name === ns.name);
  };
  const relationships = [];
  for (const elkEdge of result.edges ?? []) {
    const rel = diagram.relationships[Number(elkEdge.id.slice(1))];
    const home = sameNamespace(rel.from, rel.to);
    const dx = home?.x ?? 0;
    const dy = home?.y ?? 0;
    const points = [];
    if (elkEdge.sections && elkEdge.sections.length > 0) {
      const section = elkEdge.sections[0];
      points.push({ x: section.startPoint.x + dx, y: section.startPoint.y + dy });
      if (section.bendPoints) {
        for (const bp of section.bendPoints) {
          points.push({ x: bp.x + dx, y: bp.y + dy });
        }
      }
      points.push({ x: section.endPoint.x + dx, y: section.endPoint.y + dy });
    }
    let labelPosition;
    if (elkEdge.labels && elkEdge.labels.length > 0) {
      const label = elkEdge.labels[0];
      if (label.x != null && label.y != null) {
        labelPosition = {
          x: label.x + (label.width ?? 0) / 2 + dx,
          y: label.y + (label.height ?? 0) / 2 + dy
        };
      }
    }
    relationships.push({
      from: rel.from,
      to: rel.to,
      type: rel.type,
      markerAt: rel.markerAt,
      label: rel.label,
      fromCardinality: rel.fromCardinality,
      toCardinality: rel.toCardinality,
      ...relationshipEnds(rel),
      points,
      labelPosition
    });
  }
  return {
    width: result.width ?? 600,
    height: result.height ?? 400,
    classes: positionedClasses,
    relationships,
    ...namespaces.length > 0 ? { namespaces } : {}
  };
}
function layoutClassDiagramSync(diagram, options = {}) {
  if (diagram.classes.length === 0) {
    return { width: 0, height: 0, classes: [], relationships: [] };
  }
  const { elkGraph, classSizes } = buildClassElkGraph(diagram, options);
  const result = elkLayoutSync(elkGraph);
  return extractClassLayout(result, diagram, classSizes);
}
function maxMemberWidth(members) {
  if (members.length === 0) return 0;
  let maxW = 0;
  for (const m of members) {
    const text7 = memberToString(m);
    const w = estimateMonoTextWidth(text7, CLS.memberFontSize);
    if (w > maxW) maxW = w;
  }
  return maxW;
}
function memberToString(m) {
  const vis = m.visibility ? `${m.visibility} ` : "";
  const name = m.isMethod ? `${m.name}(${m.params || ""})` : m.name;
  const type = m.type ? `: ${m.type}` : "";
  return `${vis}${name}${type}`;
}

// src/class/renderer.ts
var CLS_FONT = {
  memberSize: 11,
  memberWeight: 400,
  annotationSize: 10,
  annotationWeight: 500
};
function renderClassSvg(diagram, colors, font = "Inter", transparent = false) {
  const parts = [];
  parts.push(svgOpenTag(diagram.width, diagram.height, colors, transparent));
  parts.push(buildStyleBlock(font, true));
  parts.push("<defs>");
  parts.push(relationshipMarkerDefs());
  parts.push("</defs>");
  for (const ns of diagram.namespaces ?? []) {
    parts.push(renderNamespace(ns));
  }
  for (const rel of diagram.relationships) {
    parts.push(renderRelationship(rel));
  }
  for (const cls of diagram.classes) {
    parts.push(renderClassBox(cls));
  }
  for (const rel of diagram.relationships) {
    parts.push(renderRelationshipLabels(rel));
  }
  parts.push("</svg>");
  return parts.join("\n");
}
function renderNamespace(ns) {
  const headerHeight = FONT_SIZES.groupHeader + 16;
  return [
    `<g class="namespace" data-id="${escapeXml(ns.name)}">`,
    `  <rect x="${ns.x}" y="${ns.y}" width="${ns.width}" height="${ns.height}" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`,
    `  <rect x="${ns.x}" y="${ns.y}" width="${ns.width}" height="${headerHeight}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`,
    "  " + renderMultilineText(
      ns.name,
      ns.x + 12,
      ns.y + headerHeight / 2,
      FONT_SIZES.groupHeader,
      `font-size="${FONT_SIZES.groupHeader}" font-weight="${FONT_WEIGHTS.groupHeader}" fill="var(--_text-sec)"`
    ),
    "</g>"
  ].join("\n");
}
function relationshipMarkerDefs() {
  return (
    // Hollow triangle (inheritance, realization) — points at target
    `  <marker id="cls-inherit" markerWidth="12" markerHeight="10" refX="12" refY="5" orient="auto-start-reverse">
    <polygon points="0 0, 12 5, 0 10" fill="var(--bg)" stroke="var(--_arrow)" stroke-width="1.5" />
  </marker>
  <marker id="cls-composition" markerWidth="12" markerHeight="10" refX="0" refY="5" orient="auto-start-reverse">
    <polygon points="6 0, 12 5, 6 10, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="1" />
  </marker>
  <marker id="cls-aggregation" markerWidth="12" markerHeight="10" refX="0" refY="5" orient="auto-start-reverse">
    <polygon points="6 0, 12 5, 6 10, 0 5" fill="var(--bg)" stroke="var(--_arrow)" stroke-width="1.5" />
  </marker>
  <marker id="cls-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto-start-reverse">
    <polyline points="0 0, 8 3, 0 6" fill="none" stroke="var(--_arrow)" stroke-width="1.5" />
  </marker>
  <marker id="cls-lollipop" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto-start-reverse">
    <circle cx="6" cy="6" r="5" fill="var(--bg)" stroke="var(--_arrow)" stroke-width="1.5" />
  </marker>`
  );
}
function renderClassBox(cls) {
  const { x, y, width, height, headerHeight, attrHeight, methodHeight } = cls;
  const parts = [];
  const annotationAttr = cls.annotation ? ` data-annotation="${escapeAttr3(cls.annotation)}"` : "";
  parts.push(
    `<g class="class-node" data-id="${escapeAttr3(cls.id)}" data-label="${escapeAttr3(cls.label)}"${annotationAttr}>`
  );
  parts.push(
    `  <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`
  );
  parts.push(
    `  <rect x="${x}" y="${y}" width="${width}" height="${headerHeight}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`
  );
  let nameY = y + headerHeight / 2;
  if (cls.annotation) {
    const annotY = y + 12;
    parts.push(
      `  <text x="${x + width / 2}" y="${annotY}" text-anchor="middle" dy="${TEXT_BASELINE_SHIFT}" font-size="${CLS_FONT.annotationSize}" font-weight="${CLS_FONT.annotationWeight}" font-style="italic" fill="var(--_text-muted)">&lt;&lt;${escapeXml3(cls.annotation)}&gt;&gt;</text>`
    );
    nameY = y + headerHeight / 2 + 6;
  }
  parts.push(
    "  " + renderMultilineText(
      cls.label,
      x + width / 2,
      nameY,
      FONT_SIZES.nodeLabel,
      `text-anchor="middle" font-size="${FONT_SIZES.nodeLabel}" font-weight="700" fill="var(--_text)"`
    )
  );
  const attrTop = y + headerHeight;
  parts.push(
    `  <line x1="${x}" y1="${attrTop}" x2="${x + width}" y2="${attrTop}" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.innerBox}" />`
  );
  const memberRowH = 20;
  for (let i = 0; i < cls.attributes.length; i++) {
    const member = cls.attributes[i];
    const memberY = attrTop + 4 + i * memberRowH + memberRowH / 2;
    parts.push("  " + renderMember(member, x + CLS.boxPadX, memberY));
  }
  const methodTop = attrTop + attrHeight;
  parts.push(
    `  <line x1="${x}" y1="${methodTop}" x2="${x + width}" y2="${methodTop}" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.innerBox}" />`
  );
  for (let i = 0; i < cls.methods.length; i++) {
    const member = cls.methods[i];
    const memberY = methodTop + 4 + i * memberRowH + memberRowH / 2;
    parts.push("  " + renderMember(member, x + CLS.boxPadX, memberY));
  }
  parts.push("</g>");
  return parts.join("\n");
}
function renderMember(member, x, y) {
  const fontStyle = member.isAbstract ? ' font-style="italic"' : "";
  const decoration = member.isStatic ? ' text-decoration="underline"' : "";
  const spans = [];
  if (member.visibility) {
    spans.push(`<tspan fill="var(--_text-faint)">${escapeXml3(member.visibility)} </tspan>`);
  }
  const displayName = member.isMethod ? `${member.name}(${member.params || ""})` : member.name;
  spans.push(`<tspan fill="var(--_text-sec)">${escapeXml3(displayName)}</tspan>`);
  if (member.type) {
    spans.push(`<tspan fill="var(--_text-faint)">: </tspan>`);
    spans.push(`<tspan fill="var(--_text-muted)">${escapeXml3(member.type)}</tspan>`);
  }
  return `<text x="${x}" y="${y}" class="mono" dy="${TEXT_BASELINE_SHIFT}" font-size="${CLS_FONT.memberSize}" font-weight="${CLS_FONT.memberWeight}"${fontStyle}${decoration}>${spans.join("")}</text>`;
}
function renderRelationship(rel) {
  if (rel.points.length < 2) return "";
  const pathData = rel.points.map((p) => `${p.x},${p.y}`).join(" ");
  const ends = relationshipEnds(rel);
  const dashArray = ends.dashed ? ' stroke-dasharray="6 4"' : "";
  const markers = getRelationshipMarkers(ends.fromEnd, ends.toEnd);
  const dataAttrs = [
    'class="class-relationship"',
    `data-from="${escapeAttr3(rel.from)}"`,
    `data-to="${escapeAttr3(rel.to)}"`,
    `data-type="${rel.type}"`,
    `data-marker-at="${rel.markerAt}"`
  ];
  if (rel.label) {
    dataAttrs.push(`data-label="${escapeAttr3(rel.label)}"`);
  }
  if (rel.fromCardinality) {
    dataAttrs.push(`data-from-cardinality="${escapeAttr3(rel.fromCardinality)}"`);
  }
  if (rel.toCardinality) {
    dataAttrs.push(`data-to-cardinality="${escapeAttr3(rel.toCardinality)}"`);
  }
  return `<polyline ${dataAttrs.join(" ")} points="${pathData}" fill="none" stroke="var(--_line)" stroke-width="${STROKE_WIDTHS.connector}"${dashArray}${markers} />`;
}
function getRelationshipMarkers(fromEnd, toEnd) {
  const start = getMarkerDefId(fromEnd);
  const end = getMarkerDefId(toEnd);
  return (start ? ` marker-start="url(#${start})"` : "") + (end ? ` marker-end="url(#${end})"` : "");
}
function getMarkerDefId(marker) {
  switch (marker) {
    case "triangle":
      return "cls-inherit";
    case "filled-diamond":
      return "cls-composition";
    case "diamond":
      return "cls-aggregation";
    case "arrow":
      return "cls-arrow";
    case "lollipop":
      return "cls-lollipop";
    default:
      return null;
  }
}
function renderRelationshipLabels(rel) {
  if (!rel.label && !rel.fromCardinality && !rel.toCardinality) return "";
  if (rel.points.length < 2) return "";
  const parts = [];
  if (rel.label) {
    const pos = rel.labelPosition ?? midpoint(rel.points);
    parts.push(
      renderMultilineText(
        rel.label,
        pos.x,
        pos.y - 8,
        FONT_SIZES.edgeLabel,
        `font-size="${FONT_SIZES.edgeLabel}" text-anchor="middle" font-weight="${FONT_WEIGHTS.edgeLabel}" fill="var(--_text-muted)"`
      )
    );
  }
  if (rel.fromCardinality) {
    const p = rel.points[0];
    const next = rel.points[1];
    const offset = cardinalityOffset(p, next);
    parts.push(
      renderMultilineText(
        rel.fromCardinality,
        p.x + offset.x,
        p.y + offset.y,
        FONT_SIZES.edgeLabel,
        `font-size="${FONT_SIZES.edgeLabel}" text-anchor="middle" font-weight="${FONT_WEIGHTS.edgeLabel}" fill="var(--_text-muted)"`
      )
    );
  }
  if (rel.toCardinality) {
    const p = rel.points[rel.points.length - 1];
    const prev = rel.points[rel.points.length - 2];
    const offset = cardinalityOffset(p, prev);
    parts.push(
      renderMultilineText(
        rel.toCardinality,
        p.x + offset.x,
        p.y + offset.y,
        FONT_SIZES.edgeLabel,
        `font-size="${FONT_SIZES.edgeLabel}" text-anchor="middle" font-weight="${FONT_WEIGHTS.edgeLabel}" fill="var(--_text-muted)"`
      )
    );
  }
  return parts.join("\n");
}
function midpoint(points) {
  if (points.length === 0) return { x: 0, y: 0 };
  const mid = Math.floor(points.length / 2);
  return points[mid];
}
function cardinalityOffset(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (Math.abs(dx) > Math.abs(dy)) {
    return { x: dx > 0 ? 14 : -14, y: -10 };
  }
  return { x: -14, y: dy > 0 ? 14 : -14 };
}
var escapeXml3 = escapeXml;
function escapeAttr3(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// src/er/layout.ts
var ER = {
  padding: 40,
  boxPadX: 14,
  headerHeight: 34,
  rowHeight: 22,
  minWidth: 140,
  attrFontSize: 11,
  attrFontWeight: 400,
  nodeSpacing: 70,
  layerSpacing: 90
};
function buildErElkGraph(diagram, _options) {
  const entitySizes = /* @__PURE__ */ new Map();
  for (const entity of diagram.entities) {
    const headerTextW = estimateTextWidth(entity.label, FONT_SIZES.nodeLabel, FONT_WEIGHTS.nodeLabel);
    let maxAttrW = 0;
    for (const attr of entity.attributes) {
      const attrText = `${attr.type}  ${attr.name}${attr.keys.length > 0 ? "  " + attr.keys.join(",") : ""}`;
      const w = estimateMonoTextWidth(attrText, ER.attrFontSize);
      if (w > maxAttrW) maxAttrW = w;
    }
    const width = Math.max(ER.minWidth, headerTextW + ER.boxPadX * 2, maxAttrW + ER.boxPadX * 2);
    const height = ER.headerHeight + Math.max(entity.attributes.length, 1) * ER.rowHeight;
    entitySizes.set(entity.id, { width, height });
  }
  const elkGraph = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "RIGHT",
      "elk.spacing.nodeNode": String(ER.nodeSpacing),
      "elk.layered.spacing.nodeNodeBetweenLayers": String(ER.layerSpacing),
      "elk.padding": `[top=${ER.padding},left=${ER.padding},bottom=${ER.padding},right=${ER.padding}]`,
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.edgeLabels.placement": "CENTER"
    },
    children: [],
    edges: []
  };
  for (const entity of diagram.entities) {
    const size2 = entitySizes.get(entity.id);
    elkGraph.children.push({ id: entity.id, width: size2.width, height: size2.height });
  }
  for (let i = 0; i < diagram.relationships.length; i++) {
    const rel = diagram.relationships[i];
    const metrics = measureMultilineText(rel.label, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
    const edge = { id: `e${i}`, sources: [rel.entity1], targets: [rel.entity2] };
    if (rel.label) {
      edge.labels = [{ text: rel.label, width: metrics.width + 8, height: metrics.height + 6 }];
    }
    elkGraph.edges.push(edge);
  }
  return { elkGraph, entitySizes };
}
function extractErLayout(result, diagram, entitySizes) {
  const entityLookup = /* @__PURE__ */ new Map();
  for (const entity of diagram.entities) entityLookup.set(entity.id, entity);
  const positionedEntities = [];
  for (const child of result.children ?? []) {
    const entity = entityLookup.get(child.id);
    if (entity) {
      positionedEntities.push({
        id: entity.id,
        label: entity.label,
        attributes: entity.attributes,
        x: child.x ?? 0,
        y: child.y ?? 0,
        width: child.width ?? entitySizes.get(entity.id).width,
        height: child.height ?? entitySizes.get(entity.id).height,
        headerHeight: ER.headerHeight,
        rowHeight: ER.rowHeight
      });
    }
  }
  const relationships = [];
  for (let i = 0; i < (result.edges?.length ?? 0); i++) {
    const elkEdge = result.edges[i];
    const rel = diagram.relationships[i];
    const points = [];
    if (elkEdge.sections && elkEdge.sections.length > 0) {
      const section = elkEdge.sections[0];
      points.push({ x: section.startPoint.x, y: section.startPoint.y });
      if (section.bendPoints) {
        for (const bp of section.bendPoints) {
          points.push({ x: bp.x, y: bp.y });
        }
      }
      points.push({ x: section.endPoint.x, y: section.endPoint.y });
    }
    relationships.push({
      entity1: rel.entity1,
      entity2: rel.entity2,
      cardinality1: rel.cardinality1,
      cardinality2: rel.cardinality2,
      label: rel.label,
      identifying: rel.identifying,
      points
    });
  }
  return {
    width: result.width ?? 600,
    height: result.height ?? 400,
    entities: positionedEntities,
    relationships
  };
}
function layoutErDiagramSync(diagram, options = {}) {
  if (diagram.entities.length === 0) {
    return { width: 0, height: 0, entities: [], relationships: [] };
  }
  const { elkGraph, entitySizes } = buildErElkGraph(diagram, options);
  const result = elkLayoutSync(elkGraph);
  return extractErLayout(result, diagram, entitySizes);
}

// src/er/renderer.ts
var ER_FONT = {
  attrSize: 11,
  attrWeight: 400,
  keySize: 9,
  keyWeight: 600
};
function renderErSvg(diagram, colors, font = "Inter", transparent = false) {
  const parts = [];
  parts.push(svgOpenTag(diagram.width, diagram.height, colors, transparent));
  parts.push(buildStyleBlock(font, true));
  parts.push("<defs>");
  parts.push("</defs>");
  for (const rel of diagram.relationships) {
    parts.push(renderRelationshipLine(rel));
  }
  for (const entity of diagram.entities) {
    parts.push(renderEntityBox(entity));
  }
  for (const rel of diagram.relationships) {
    parts.push(renderCardinality(rel));
  }
  for (const rel of diagram.relationships) {
    parts.push(renderRelationshipLabel(rel));
  }
  parts.push("</svg>");
  return parts.join("\n");
}
function renderEntityBox(entity) {
  const { id, x, y, width, height, headerHeight, rowHeight, label, attributes } = entity;
  const parts = [];
  parts.push(
    `<g class="entity" data-id="${escapeAttr4(id)}" data-label="${escapeAttr4(label)}">`
  );
  parts.push(
    `  <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`
  );
  parts.push(
    `  <rect x="${x}" y="${y}" width="${width}" height="${headerHeight}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`
  );
  parts.push(
    "  " + renderMultilineText(
      label,
      x + width / 2,
      y + headerHeight / 2,
      FONT_SIZES.nodeLabel,
      `text-anchor="middle" font-size="${FONT_SIZES.nodeLabel}" font-weight="700" fill="var(--_text)"`
    )
  );
  const attrTop = y + headerHeight;
  parts.push(
    `  <line x1="${x}" y1="${attrTop}" x2="${x + width}" y2="${attrTop}" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.innerBox}" />`
  );
  for (let i = 0; i < attributes.length; i++) {
    const attr = attributes[i];
    const rowY = attrTop + i * rowHeight + rowHeight / 2;
    parts.push("  " + renderAttribute(attr, x, rowY, width).replace(/\n/g, "\n  "));
  }
  if (attributes.length === 0) {
    parts.push(
      `  <text x="${x + width / 2}" y="${attrTop + rowHeight / 2}" text-anchor="middle" dy="${TEXT_BASELINE_SHIFT}" font-size="${ER_FONT.attrSize}" fill="var(--_text-faint)" font-style="italic">(no attributes)</text>`
    );
  }
  parts.push("</g>");
  return parts.join("\n");
}
function renderAttribute(attr, boxX, y, boxWidth) {
  const parts = [];
  const hasComment = attr.comment && attr.comment.length > 0;
  if (hasComment) {
    const tooltipText = attr.comment.replace(/<br\s*\/?>/gi, "\n");
    parts.push(`<g><title>${escapeXml4(tooltipText)}</title>`);
  }
  let keyWidth = 0;
  if (attr.keys.length > 0) {
    const keyText = attr.keys.join(",");
    keyWidth = estimateTextWidth(keyText, ER_FONT.keySize, ER_FONT.keyWeight) + 8;
    parts.push(
      `<rect x="${boxX + 6}" y="${y - 7}" width="${keyWidth}" height="14" rx="2" ry="2" fill="var(--_key-badge)" />`
    );
    parts.push(
      `<text x="${boxX + 6 + keyWidth / 2}" y="${y}" text-anchor="middle" dy="${TEXT_BASELINE_SHIFT}" font-size="${ER_FONT.keySize}" font-weight="${ER_FONT.keyWeight}" fill="var(--_text-sec)">${attr.keys.join(",")}</text>`
    );
  }
  const typeX = boxX + 8 + (keyWidth > 0 ? keyWidth + 6 : 0);
  parts.push(
    `<text x="${typeX}" y="${y}" class="mono" dy="${TEXT_BASELINE_SHIFT}" font-size="${ER_FONT.attrSize}" font-weight="${ER_FONT.attrWeight}"><tspan fill="var(--_text-muted)">${escapeXml4(attr.type)}</tspan></text>`
  );
  const nameX = boxX + boxWidth - 8;
  parts.push(
    `<text x="${nameX}" y="${y}" class="mono" text-anchor="end" dy="${TEXT_BASELINE_SHIFT}" font-size="${ER_FONT.attrSize}" font-weight="${ER_FONT.attrWeight}"><tspan fill="var(--_text-sec)">${escapeXml4(attr.name)}</tspan></text>`
  );
  if (hasComment) {
    parts.push("</g>");
  }
  return parts.join("\n");
}
function renderRelationshipLine(rel) {
  if (rel.points.length < 2) return "";
  const pathData = rel.points.map((p) => `${p.x},${p.y}`).join(" ");
  const dashArray = !rel.identifying ? ' stroke-dasharray="6 4"' : "";
  const labelAttr = rel.label ? ` data-label="${escapeAttr4(rel.label)}"` : "";
  const dataAttrs = [
    'class="er-relationship"',
    `data-entity1="${escapeAttr4(rel.entity1)}"`,
    `data-entity2="${escapeAttr4(rel.entity2)}"`,
    `data-cardinality1="${rel.cardinality1}"`,
    `data-cardinality2="${rel.cardinality2}"`,
    `data-identifying="${rel.identifying}"`
  ];
  return `<polyline ${dataAttrs.join(" ")}${labelAttr} points="${pathData}" fill="none" stroke="var(--_line)" stroke-width="${STROKE_WIDTHS.connector}"${dashArray} />`;
}
function renderRelationshipLabel(rel) {
  if (!rel.label || rel.points.length < 2) return "";
  const mid = midpoint2(rel.points);
  const metrics = measureMultilineText(rel.label, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
  const bgW = metrics.width + 8;
  const bgH = metrics.height + 6;
  return `<rect x="${mid.x - bgW / 2}" y="${mid.y - bgH / 2}" width="${bgW}" height="${bgH}" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="0.5" />
${renderMultilineText(
    rel.label,
    mid.x,
    mid.y,
    FONT_SIZES.edgeLabel,
    `text-anchor="middle" font-size="${FONT_SIZES.edgeLabel}" font-weight="${FONT_WEIGHTS.edgeLabel}" fill="var(--_text-muted)"`
  )}`;
}
function renderCardinality(rel) {
  if (rel.points.length < 2) return "";
  const parts = [];
  const p1 = rel.points[0];
  const p2 = rel.points[1];
  parts.push(renderCrowsFoot(p1, p2, rel.cardinality1));
  const pN = rel.points[rel.points.length - 1];
  const pN1 = rel.points[rel.points.length - 2];
  parts.push(renderCrowsFoot(pN, pN1, rel.cardinality2));
  return parts.join("\n");
}
function renderCrowsFoot(point, toward, cardinality) {
  const parts = [];
  const sw = STROKE_WIDTHS.connector + 0.25;
  const dx = point.x - toward.x;
  const dy = point.y - toward.y;
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len === 0) return "";
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const tipX = point.x - ux * 4;
  const tipY = point.y - uy * 4;
  const backX = point.x - ux * 16;
  const backY = point.y - uy * 16;
  const hasCrowsFoot = cardinality === "many" || cardinality === "zero-many";
  const hasCircle = cardinality === "zero-one" || cardinality === "zero-many";
  const halfW = 6;
  const bar = (offset) => {
    const x = point.x - ux * offset;
    const y = point.y - uy * offset;
    return `<line x1="${x + px * halfW}" y1="${y + py * halfW}" x2="${x - px * halfW}" y2="${y - py * halfW}" stroke="var(--_line)" stroke-width="${sw}" />`;
  };
  if (cardinality === "one") parts.push(bar(4), bar(8));
  if (cardinality === "zero-one") parts.push(bar(4));
  if (cardinality === "many") parts.push(bar(20));
  if (hasCrowsFoot) {
    const fanW = 7;
    const cfTipX = tipX;
    const cfTipY = tipY;
    parts.push(
      // Top fan line
      `<line x1="${cfTipX + px * fanW}" y1="${cfTipY + py * fanW}" x2="${backX}" y2="${backY}" stroke="var(--_line)" stroke-width="${sw}" />`
    );
    parts.push(
      // Center line
      `<line x1="${cfTipX}" y1="${cfTipY}" x2="${backX}" y2="${backY}" stroke="var(--_line)" stroke-width="${sw}" />`
    );
    parts.push(
      // Bottom fan line
      `<line x1="${cfTipX - px * fanW}" y1="${cfTipY - py * fanW}" x2="${backX}" y2="${backY}" stroke="var(--_line)" stroke-width="${sw}" />`
    );
  }
  if (hasCircle) {
    const circleOffset = hasCrowsFoot ? 20 : 12;
    const circleX = point.x - ux * circleOffset;
    const circleY = point.y - uy * circleOffset;
    parts.push(
      `<circle cx="${circleX}" cy="${circleY}" r="4" fill="var(--bg)" stroke="var(--_line)" stroke-width="${sw}" />`
    );
  }
  return parts.join("\n");
}
function midpoint2(points) {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1) return points[0];
  let totalLen = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    totalLen += Math.sqrt(dx * dx + dy * dy);
  }
  if (totalLen === 0) return points[0];
  const halfLen = totalLen / 2;
  let walked = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    const segLen = Math.sqrt(dx * dx + dy * dy);
    if (walked + segLen >= halfLen) {
      const t = segLen > 0 ? (halfLen - walked) / segLen : 0;
      return {
        x: points[i - 1].x + dx * t,
        y: points[i - 1].y + dy * t
      };
    }
    walked += segLen;
  }
  return points[points.length - 1];
}
var escapeXml4 = escapeXml;
function escapeAttr4(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// src/xychart/layout.ts
var XY = {
  plotWidth: 600,
  plotHeight: 340,
  padding: 22,
  titleFontSize: 18,
  titleFontWeight: 600,
  titleHeight: 42,
  axisLabelFontSize: 14,
  axisLabelFontWeight: 400,
  axisTitleFontSize: 15,
  axisTitleFontWeight: 500,
  xLabelHeight: 38,
  yLabelWidth: 58,
  yLabelGap: 18,
  axisTitlePad: 30,
  tickLength: 4,
  barPadRatio: 0.2,
  barGroupGap: 0,
  maxBarWidth: 40,
  legendFontSize: 14,
  legendFontWeight: 400,
  legendHeight: 28,
  legendSwatchW: 14,
  legendSwatchH: 14,
  legendGap: 6,
  legendItemGap: 16
};
function layoutXYChart(chart, _options = {}) {
  if (chart.horizontal) return layoutHorizontal(chart);
  return layoutVertical(chart);
}
function layoutVertical(chart) {
  const hasTitle = !!chart.title;
  const hasXTitle = !!chart.xAxis.title;
  const hasYTitle = !!chart.yAxis.title;
  const hasLegend = chart.series.length > 1;
  const yRange = chart.yAxis.range;
  const yTicks = niceTickValues2(yRange.min, yRange.max);
  const maxYLabelWidth = Math.max(
    ...yTicks.map((v) => estimateTextWidth(formatTickValue2(v), XY.axisLabelFontSize, XY.axisLabelFontWeight)),
    XY.yLabelWidth
  );
  const top = XY.padding + (hasTitle ? XY.titleHeight : 0) + (hasLegend ? XY.legendHeight : 0);
  const bottom = XY.padding + XY.xLabelHeight + (hasXTitle ? XY.axisTitlePad : 0);
  const left = XY.padding + maxYLabelWidth + XY.yLabelGap + (hasYTitle ? XY.axisTitlePad : 0);
  const right = XY.padding;
  const plotW = XY.plotWidth;
  const plotH = XY.plotHeight;
  const totalW = left + plotW + right;
  const totalH = top + plotH + bottom;
  const plotArea = { x: left, y: top, width: plotW, height: plotH };
  const dataCount = getDataCount2(chart);
  const xScale = (i) => left + (i + 0.5) * (plotW / dataCount);
  const bandWidth = plotW / dataCount;
  const yScale = (v) => {
    const t = (v - yRange.min) / (yRange.max - yRange.min || 1);
    return top + plotH - t * plotH;
  };
  const xTicks = buildXTicks(chart, xScale, top + plotH, bandWidth);
  const yAxisTicks = yTicks.map((v) => ({
    label: formatTickValue2(v),
    x: left,
    y: yScale(v),
    tx: left - XY.tickLength,
    ty: yScale(v),
    labelX: left - XY.yLabelGap,
    labelY: yScale(v),
    textAnchor: "end"
  }));
  const gridLines = yTicks.map((v) => ({
    x1: left,
    y1: yScale(v),
    x2: left + plotW,
    y2: yScale(v)
  }));
  const catLabels = getCategoryLabels2(chart, dataCount);
  const colorMap = chart.series.map((_, i) => i);
  const bars = layoutBars(chart, xScale, yScale, bandWidth, yRange.min, catLabels, colorMap);
  const lines = layoutLines(chart, xScale, yScale, catLabels, colorMap);
  const legendY = XY.padding + (hasTitle ? XY.titleHeight : 0) + XY.legendHeight / 2;
  const legend = hasLegend ? buildLegendItems(chart, totalW / 2, legendY, colorMap) : [];
  const xAxisLine = { x1: left, y1: top + plotH, x2: left + plotW, y2: top + plotH };
  const yAxisLine = { x1: left, y1: top, x2: left, y2: top + plotH };
  const xAxisObj = {
    ticks: xTicks,
    line: xAxisLine,
    ...hasXTitle ? { title: { text: chart.xAxis.title, x: left + plotW / 2, y: totalH - XY.padding } } : {}
  };
  const yAxisObj = {
    ticks: yAxisTicks,
    line: yAxisLine,
    ...hasYTitle ? { title: { text: chart.yAxis.title, x: XY.padding + 4, y: top + plotH / 2, rotate: -90 } } : {}
  };
  const titleObj = hasTitle ? { text: chart.title, x: totalW / 2, y: XY.padding + XY.titleFontSize } : void 0;
  return { width: totalW, height: totalH, title: titleObj, xAxis: xAxisObj, yAxis: yAxisObj, plotArea, bars, lines, gridLines, legend };
}
function layoutHorizontal(chart) {
  const hasTitle = !!chart.title;
  const hasXTitle = !!chart.xAxis.title;
  const hasYTitle = !!chart.yAxis.title;
  const hasLegend = chart.series.length > 1;
  const yRange = chart.yAxis.range;
  const valueTicks = niceTickValues2(yRange.min, yRange.max);
  const dataCount = getDataCount2(chart);
  const catLabels = getCategoryLabels2(chart, dataCount);
  const maxCatLabelWidth = Math.max(
    ...catLabels.map((l) => estimateTextWidth(l, XY.axisLabelFontSize, XY.axisLabelFontWeight)),
    40
  );
  const top = XY.padding + (hasTitle ? XY.titleHeight : 0) + (hasLegend ? XY.legendHeight : 0);
  const bottom = XY.padding + XY.xLabelHeight + (hasYTitle ? XY.axisTitlePad : 0);
  const left = XY.padding + maxCatLabelWidth + XY.yLabelGap + (hasXTitle ? XY.axisTitlePad : 0);
  const right = XY.padding;
  const plotW = XY.plotWidth;
  const plotH = XY.plotHeight;
  const totalW = left + plotW + right;
  const totalH = top + plotH + bottom;
  const plotArea = { x: left, y: top, width: plotW, height: plotH };
  const valueScale = (v) => {
    const t = (v - yRange.min) / (yRange.max - yRange.min || 1);
    return left + t * plotW;
  };
  const bandHeight = plotH / dataCount;
  const catScale = (i) => top + (i + 0.5) * bandHeight;
  const xTicks = valueTicks.map((v) => ({
    label: formatTickValue2(v),
    x: valueScale(v),
    y: top + plotH,
    tx: valueScale(v),
    ty: top + plotH + XY.tickLength,
    labelX: valueScale(v),
    labelY: top + plotH + 18,
    textAnchor: "middle"
  }));
  const yTicks = catLabels.map((label, i) => ({
    label,
    x: left,
    y: catScale(i),
    tx: left - XY.tickLength,
    ty: catScale(i),
    labelX: left - XY.yLabelGap,
    labelY: catScale(i),
    textAnchor: "end"
  }));
  const gridLines = valueTicks.map((v) => ({
    x1: valueScale(v),
    y1: top,
    x2: valueScale(v),
    y2: top + plotH
  }));
  const colorMap = chart.series.map((_, i) => i);
  const barSeries = chart.series.filter((s) => s.type === "bar");
  const barCount = barSeries.length;
  const bars = [];
  if (barCount > 0) {
    const usable = bandHeight * (1 - XY.barPadRatio);
    const rawBarH = barCount > 1 ? (usable - (barCount - 1) * XY.barGroupGap) / barCount : usable;
    const singleBarH = Math.min(rawBarH, XY.maxBarWidth);
    const groupH = barCount > 1 ? singleBarH * barCount + XY.barGroupGap * (barCount - 1) : singleBarH;
    let bIdx = 0;
    let seriesArrayIdx = 0;
    for (const s of chart.series) {
      if (s.type !== "bar") {
        seriesArrayIdx++;
        continue;
      }
      for (let i = 0; i < s.data.length; i++) {
        const cy = catScale(i);
        const groupTop = cy - groupH / 2;
        const by = groupTop + bIdx * (singleBarH + XY.barGroupGap);
        const valX = valueScale(Math.max(s.data[i], yRange.min));
        const baseX = valueScale(Math.max(0, yRange.min));
        bars.push({
          x: Math.min(baseX, valX),
          y: by,
          width: Math.abs(valX - baseX),
          height: singleBarH,
          value: s.data[i],
          label: catLabels[i],
          seriesIndex: bIdx,
          colorIndex: colorMap[seriesArrayIdx]
        });
      }
      bIdx++;
      seriesArrayIdx++;
    }
  }
  const lines = [];
  let lineIdx = 0;
  let lineSeriesIdx = 0;
  for (const s of chart.series) {
    if (s.type !== "line") {
      lineSeriesIdx++;
      continue;
    }
    const points = s.data.map((v, i) => ({ x: valueScale(v), y: catScale(i), value: v, label: catLabels[i] }));
    lines.push({ points, seriesIndex: lineIdx, colorIndex: colorMap[lineSeriesIdx] });
    lineIdx++;
    lineSeriesIdx++;
  }
  const xAxisLine = { x1: left, y1: top + plotH, x2: left + plotW, y2: top + plotH };
  const yAxisLine = { x1: left, y1: top, x2: left, y2: top + plotH };
  const xAxisObj = {
    ticks: xTicks,
    line: xAxisLine,
    ...hasYTitle ? { title: { text: chart.yAxis.title, x: left + plotW / 2, y: totalH - XY.padding } } : {}
  };
  const yAxisObj = {
    ticks: yTicks,
    line: yAxisLine,
    ...hasXTitle ? { title: { text: chart.xAxis.title, x: XY.padding + 4, y: top + plotH / 2, rotate: -90 } } : {}
  };
  const titleObj = hasTitle ? { text: chart.title, x: totalW / 2, y: XY.padding + XY.titleFontSize } : void 0;
  const legendY = XY.padding + (hasTitle ? XY.titleHeight : 0) + XY.legendHeight / 2;
  const legend = hasLegend ? buildLegendItems(chart, totalW / 2, legendY, colorMap) : [];
  return { width: totalW, height: totalH, horizontal: true, title: titleObj, xAxis: xAxisObj, yAxis: yAxisObj, plotArea, bars, lines, gridLines, legend };
}
function getDataCount2(chart) {
  if (chart.xAxis.categories) return chart.xAxis.categories.length;
  for (const s of chart.series) {
    if (s.data.length > 0) return s.data.length;
  }
  return 1;
}
function getCategoryLabels2(chart, count) {
  if (chart.xAxis.categories) return chart.xAxis.categories;
  if (chart.xAxis.range) {
    const { min, max } = chart.xAxis.range;
    const step = count > 1 ? (max - min) / (count - 1) : 0;
    return Array.from({ length: count }, (_, i) => formatTickValue2(min + step * i));
  }
  return Array.from({ length: count }, (_, i) => String(i + 1));
}
function buildXTicks(chart, xScale, axisY, _bandWidth) {
  const count = getDataCount2(chart);
  const labels = getCategoryLabels2(chart, count);
  return labels.map((label, i) => ({
    label,
    x: xScale(i),
    y: axisY,
    tx: xScale(i),
    ty: axisY + XY.tickLength,
    labelX: xScale(i),
    labelY: axisY + 18,
    textAnchor: "middle"
  }));
}
function layoutBars(chart, xScale, yScale, bandWidth, yMin, catLabels, colorMap) {
  const barSeries = chart.series.filter((s) => s.type === "bar");
  const barCount = barSeries.length;
  if (barCount === 0) return [];
  const usable = bandWidth * (1 - XY.barPadRatio);
  const rawBarW = barCount > 1 ? (usable - (barCount - 1) * XY.barGroupGap) / barCount : usable;
  const singleBarW = Math.min(rawBarW, XY.maxBarWidth);
  const groupW = barCount > 1 ? singleBarW * barCount + XY.barGroupGap * (barCount - 1) : singleBarW;
  const bars = [];
  let bIdx = 0;
  let seriesArrayIdx = 0;
  for (const s of chart.series) {
    if (s.type !== "bar") {
      seriesArrayIdx++;
      continue;
    }
    for (let i = 0; i < s.data.length; i++) {
      const cx = xScale(i);
      const groupLeft = cx - groupW / 2;
      const bx = groupLeft + bIdx * (singleBarW + XY.barGroupGap);
      const valY = yScale(s.data[i]);
      const baseY = yScale(Math.max(0, yMin));
      bars.push({
        x: bx,
        y: Math.min(valY, baseY),
        width: singleBarW,
        height: Math.abs(baseY - valY),
        value: s.data[i],
        label: catLabels[i],
        seriesIndex: bIdx,
        colorIndex: colorMap[seriesArrayIdx]
      });
    }
    bIdx++;
    seriesArrayIdx++;
  }
  return bars;
}
function layoutLines(chart, xScale, yScale, catLabels, colorMap) {
  const lines = [];
  let lineIdx = 0;
  let seriesArrayIdx = 0;
  for (const s of chart.series) {
    if (s.type !== "line") {
      seriesArrayIdx++;
      continue;
    }
    const points = s.data.map((v, i) => ({ x: xScale(i), y: yScale(v), value: v, label: catLabels[i] }));
    lines.push({ points, seriesIndex: lineIdx, colorIndex: colorMap[seriesArrayIdx] });
    lineIdx++;
    seriesArrayIdx++;
  }
  return lines;
}
function niceTickValues2(min, max) {
  const range = max - min;
  if (range <= 0) return [min];
  const rawInterval = range / 6;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawInterval)));
  const residual = rawInterval / magnitude;
  let niceInterval;
  if (residual <= 1.5) niceInterval = magnitude;
  else if (residual <= 3) niceInterval = 2 * magnitude;
  else if (residual <= 7) niceInterval = 5 * magnitude;
  else niceInterval = 10 * magnitude;
  const start = Math.ceil(min / niceInterval) * niceInterval;
  const ticks = [];
  for (let v = start; v <= max + niceInterval * 1e-3; v += niceInterval) {
    ticks.push(Math.round(v * 1e10) / 1e10);
  }
  return ticks;
}
function formatTickValue2(v) {
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(Math.abs(v) < 10 ? 1 : 0);
}
function buildLegendItems(chart, centerX, y, colorMap) {
  const items = [];
  let barIdx = 0, lineIdx = 0;
  for (let si = 0; si < chart.series.length; si++) {
    const s = chart.series[si];
    const label = s.type === "bar" ? `Bar ${barIdx + 1}` : `Line ${lineIdx + 1}`;
    items.push({ label, x: 0, y, type: s.type, seriesIndex: s.type === "bar" ? barIdx : lineIdx, colorIndex: colorMap[si] });
    if (s.type === "bar") barIdx++;
    else lineIdx++;
  }
  const itemWidths = items.map((item) => {
    const textW3 = estimateTextWidth(item.label, XY.legendFontSize, XY.legendFontWeight);
    return XY.legendSwatchW + XY.legendGap + textW3;
  });
  const totalWidth = itemWidths.reduce((a, b) => a + b, 0) + (items.length - 1) * XY.legendItemGap;
  let x = centerX - totalWidth / 2;
  for (let i = 0; i < items.length; i++) {
    items[i].x = x;
    x += itemWidths[i] + XY.legendItemGap;
  }
  return items;
}

// src/xychart/renderer.ts
var CHART_FONT = {
  titleSize: 18,
  titleWeight: 600,
  axisTitleSize: 15,
  axisTitleWeight: 500,
  labelSize: 14,
  labelWeight: 400,
  legendSize: 14,
  legendWeight: 400,
  dotRadius: 5,
  lineWidth: 2.5,
  barRadius: 8
};
var TIP = {
  fontSize: 15,
  fontWeight: 500,
  height: 32,
  padX: 14,
  offsetY: 12,
  rx: 8,
  minY: 4,
  pointerSize: 6
};
function renderXYChartSvg(chart, colors, font = "Inter", transparent = false, interactive = false) {
  const parts = [];
  const maxColorIdx = Math.max(0, ...chart.bars.map((b) => b.colorIndex), ...chart.lines.map((l) => l.colorIndex));
  const svgTag = svgOpenTag(chart.width, chart.height, colors, transparent).replace("<svg ", `<svg data-xychart-colors="${maxColorIdx}" `);
  parts.push(svgTag);
  parts.push(buildStyleBlock(font, false));
  const maxLinePoints = Math.max(...chart.lines.map((l) => l.points.length), 0);
  const sparse = maxLinePoints > 0 && maxLinePoints <= 12;
  const { style: chartCss, defs: chartDefs } = chartStyles(chart, interactive, sparse, colors.accent, colors.bg);
  parts.push(chartCss);
  if (chartDefs) parts.push(chartDefs);
  const { plotArea } = chart;
  const xTicks = chart.xAxis.ticks.map((t) => t.x);
  const yVals = chart.horizontal ? chart.yAxis.ticks.map((t) => t.y) : chart.gridLines.map((g) => g.y1);
  const xBase = xTicks.length > 1 ? Math.abs(xTicks[1] - xTicks[0]) : plotArea.width / 6;
  const yBase = yVals.length > 1 ? Math.abs(yVals[1] - yVals[0]) : plotArea.height / 6;
  const xGap = xBase / Math.max(1, Math.round(xBase / 20));
  const yGap = yBase / Math.max(1, Math.round(yBase / 20));
  const xAnchor = xTicks[0] ?? plotArea.x;
  const yAnchor = yVals[0] ?? plotArea.y;
  const xStart = xAnchor - Math.ceil((xAnchor - plotArea.x) / xGap) * xGap;
  const yStart = yAnchor - Math.ceil((yAnchor - plotArea.y) / yGap) * yGap;
  for (let y = yStart; y <= plotArea.y + plotArea.height + 0.5; y += yGap) {
    for (let x = xStart; x <= plotArea.x + plotArea.width + 0.5; x += xGap) {
      parts.push(`<circle cx="${r2(x)}" cy="${r2(y)}" r="1.5" class="xychart-grid"/>`);
    }
  }
  const barOverlay = [];
  for (const bar of chart.bars) {
    const dataAttrs = ` data-value="${bar.value}"${bar.label ? ` data-label="${escapeXml5(bar.label)}"` : ""}`;
    const barPath = chart.horizontal ? roundedRightBarPath(bar.x, bar.y, bar.width, bar.height, CHART_FONT.barRadius) : roundedTopBarPath(bar.x, bar.y, bar.width, bar.height, CHART_FONT.barRadius);
    parts.push(
      `<path d="${barPath}" class="xychart-bar xychart-color-${bar.colorIndex}"${dataAttrs}/>`
    );
    if (interactive) {
      const tipText = formatTipValue(bar.value);
      const tipTitle = bar.label ? `${bar.label}: ${tipText}` : tipText;
      const tip = tooltipAbove(bar.x + bar.width / 2, bar.y, tipText);
      barOverlay.push(
        `<g class="xychart-bar-group"><rect x="${r2(bar.x)}" y="${r2(bar.y)}" width="${r2(bar.width)}" height="${r2(bar.height)}" fill="transparent"/><title>${escapeXml5(tipTitle)}</title>` + tip + `</g>`
      );
    }
  }
  for (const line2 of chart.lines) {
    if (line2.points.length === 0) continue;
    const d = smoothCurvePath(line2.points);
    parts.push(`<path d="${d}" class="xychart-line-shadow xychart-color-${line2.colorIndex}" transform="translate(0,2)"/>`);
    parts.push(`<path d="${d}" class="xychart-line xychart-color-${line2.colorIndex}"/>`);
  }
  const dotOverlay = [];
  if (interactive || sparse) {
    const lineLegendLabels = /* @__PURE__ */ new Map();
    for (const item of chart.legend) {
      if (item.type === "line") lineLegendLabels.set(item.seriesIndex, item.label);
    }
    const columns = /* @__PURE__ */ new Map();
    for (const line2 of chart.lines) {
      for (const p of line2.points) {
        const key = r2(p.x);
        if (!columns.has(key)) columns.set(key, []);
        columns.get(key).push({ x: p.x, y: p.y, value: p.value, label: p.label, seriesIndex: line2.seriesIndex, colorIndex: line2.colorIndex });
      }
    }
    for (const entries of columns.values()) {
      const cx = entries[0].x;
      const label = entries[0].label || "";
      if (interactive && entries.length > 1) {
        const topY = Math.min(...entries.map((e) => e.y));
        const botY = Math.max(...entries.map((e) => e.y));
        const hitPad = CHART_FONT.dotRadius * 3;
        const hitArea = `<rect x="${r2(cx - hitPad)}" y="${r2(topY - hitPad)}" width="${r2(hitPad * 2)}" height="${r2(botY - topY + hitPad * 2)}" fill="transparent" class="xychart-hit"/>`;
        const tipEntries = entries.map((e) => ({
          text: formatTipValue(e.value),
          legendLabel: lineLegendLabels.get(e.seriesIndex) || `Line ${e.seriesIndex + 1}`
        }));
        const tip = multiTooltipAbove(cx, topY - CHART_FONT.dotRadius, label, tipEntries);
        const valStrs = tipEntries.map((e) => e.text);
        const titleText = label ? `${label}: ${valStrs.join(" \xB7 ")}` : valStrs.join(" \xB7 ");
        let group = `<g class="xychart-dot-group">${hitArea}`;
        for (const e of entries) {
          const dataAttrs = ` data-value="${e.value}"${e.label ? ` data-label="${escapeXml5(e.label)}"` : ""}`;
          group += `<circle cx="${r2(e.x)}" cy="${r2(e.y)}" r="${CHART_FONT.dotRadius}" class="xychart-dot xychart-color-${e.colorIndex}"${dataAttrs}/>`;
        }
        group += `<title>${escapeXml5(titleText)}</title>${tip}</g>`;
        dotOverlay.push(group);
      } else if (interactive) {
        const e = entries[0];
        const dataAttrs = ` data-value="${e.value}"${e.label ? ` data-label="${escapeXml5(e.label)}"` : ""}`;
        const tipText = formatTipValue(e.value);
        const tipTitle = e.label ? `${e.label}: ${tipText}` : tipText;
        const tip = tooltipAbove(cx, e.y - CHART_FONT.dotRadius, tipText);
        const hitArea = sparse ? `<circle cx="${r2(cx)}" cy="${r2(e.y)}" r="${CHART_FONT.dotRadius * 3}" fill="transparent" class="xychart-hit"/>` : "";
        dotOverlay.push(
          `<g class="xychart-dot-group">${hitArea}<circle cx="${r2(e.x)}" cy="${r2(e.y)}" r="${CHART_FONT.dotRadius}" class="xychart-dot xychart-color-${e.colorIndex}"${dataAttrs}/><title>${escapeXml5(tipTitle)}</title>${tip}</g>`
        );
      } else {
        for (const e of entries) {
          const dataAttrs = ` data-value="${e.value}"${e.label ? ` data-label="${escapeXml5(e.label)}"` : ""}`;
          parts.push(
            `<circle cx="${r2(e.x)}" cy="${r2(e.y)}" r="${CHART_FONT.dotRadius}" class="xychart-dot xychart-color-${e.colorIndex}"${dataAttrs}/>`
          );
        }
      }
    }
  }
  for (const tick of chart.xAxis.ticks) {
    parts.push(
      `<text x="${tick.labelX}" y="${tick.labelY}" text-anchor="${tick.textAnchor}" font-size="${CHART_FONT.labelSize}" font-weight="${CHART_FONT.labelWeight}" dy="${TEXT_BASELINE_SHIFT}" class="xychart-label">${escapeXml5(tick.label)}</text>`
    );
  }
  for (const tick of chart.yAxis.ticks) {
    parts.push(
      `<text x="${tick.labelX}" y="${tick.labelY}" text-anchor="${tick.textAnchor}" font-size="${CHART_FONT.labelSize}" font-weight="${CHART_FONT.labelWeight}" dy="${TEXT_BASELINE_SHIFT}" class="xychart-label">${escapeXml5(tick.label)}</text>`
    );
  }
  if (chart.xAxis.title) {
    const t = chart.xAxis.title;
    const transform = t.rotate ? ` transform="rotate(${t.rotate},${t.x},${t.y})"` : "";
    parts.push(
      `<text x="${t.x}" y="${t.y}" text-anchor="middle"${transform} font-size="${CHART_FONT.axisTitleSize}" font-weight="${CHART_FONT.axisTitleWeight}" dy="${TEXT_BASELINE_SHIFT}" class="xychart-axis-title">${escapeXml5(t.text)}</text>`
    );
  }
  if (chart.yAxis.title) {
    const t = chart.yAxis.title;
    const transform = t.rotate ? ` transform="rotate(${t.rotate},${t.x},${t.y})"` : "";
    parts.push(
      `<text x="${t.x}" y="${t.y}" text-anchor="middle"${transform} font-size="${CHART_FONT.axisTitleSize}" font-weight="${CHART_FONT.axisTitleWeight}" dy="${TEXT_BASELINE_SHIFT}" class="xychart-axis-title">${escapeXml5(t.text)}</text>`
    );
  }
  if (chart.title) {
    parts.push(
      `<text x="${chart.title.x}" y="${chart.title.y}" text-anchor="middle" font-size="${CHART_FONT.titleSize}" font-weight="${CHART_FONT.titleWeight}" dy="${TEXT_BASELINE_SHIFT}" class="xychart-title">${escapeXml5(chart.title.text)}</text>`
    );
  }
  for (const item of chart.legend) {
    const swatchW = 14, swatchH = 14;
    const gap = 6;
    if (item.type === "bar") {
      parts.push(
        `<rect x="${item.x}" y="${item.y - swatchH / 2}" width="${swatchW}" height="${swatchH}" rx="3" class="xychart-bar xychart-color-${item.colorIndex}"/>`
      );
    } else {
      const ly = item.y;
      parts.push(
        `<line x1="${item.x}" y1="${ly}" x2="${item.x + swatchW}" y2="${ly}" stroke-width="${CHART_FONT.lineWidth}" stroke-linecap="round" class="xychart-legend-line xychart-color-${item.colorIndex}"/>`
      );
    }
    parts.push(
      `<text x="${item.x + swatchW + gap}" y="${item.y}" text-anchor="start" font-size="${CHART_FONT.legendSize}" font-weight="${CHART_FONT.legendWeight}" dy="${TEXT_BASELINE_SHIFT}" class="xychart-label">${escapeXml5(item.label)}</text>`
    );
  }
  for (const g of barOverlay) parts.push(g);
  for (const g of dotOverlay) parts.push(g);
  parts.push("</svg>");
  return parts.join("\n");
}
function chartStyles(chart, interactive, sparse, themeAccent, bgColor) {
  const accentHex = themeAccent ?? CHART_ACCENT_FALLBACK;
  const colorIndices = /* @__PURE__ */ new Set();
  for (const b of chart.bars) colorIndices.add(b.colorIndex);
  for (const l of chart.lines) colorIndices.add(l.colorIndex);
  const colorVarDefs = [];
  for (const idx of [...colorIndices].sort((a, b) => a - b)) {
    const value = idx === 0 ? `var(--accent, ${CHART_ACCENT_FALLBACK})` : getSeriesColor(idx, accentHex, bgColor);
    colorVarDefs.push(`    --xychart-color-${idx}: ${value};`);
    colorVarDefs.push(`    --xychart-bar-fill-${idx}: color-mix(in srgb, var(--bg) 75%, var(--xychart-color-${idx}) 25%);`);
  }
  const seriesRules = [];
  for (const idx of [...colorIndices].sort((a, b) => a - b)) {
    const color = `var(--xychart-color-${idx})`;
    seriesRules.push(`  .xychart-bar.xychart-color-${idx} { stroke: ${color}; fill: var(--xychart-bar-fill-${idx}); }`);
    seriesRules.push(`  path.xychart-color-${idx}, line.xychart-color-${idx} { stroke: ${color}; }`);
    seriesRules.push(`  circle.xychart-color-${idx} { fill: ${color}; }`);
  }
  const tipRules = interactive ? `
  .xychart-tip { opacity: 0; pointer-events: none; }
  .xychart-tip-bg { fill: var(--_text); filter: drop-shadow(0 1px 3px color-mix(in srgb, var(--fg) 20%, transparent)); }
  .xychart-tip-text { fill: var(--bg); font-size: ${TIP.fontSize}px; font-weight: ${TIP.fontWeight}; }
  .xychart-tip-ptr { fill: var(--_text); }
  .xychart-bar-group:hover .xychart-tip,
  .xychart-dot-group:hover .xychart-tip { opacity: 1; }` : "";
  const colorVarsBlock = colorVarDefs.length > 0 ? `
  svg {
${colorVarDefs.join("\n")}
  }` : "";
  const style = `<style>
  .xychart-grid { fill: var(--_inner-stroke); stroke: none; opacity: 0.65; }
  .xychart-bar { stroke-width: 1.5; }
  .xychart-line { fill: none; stroke-width: ${CHART_FONT.lineWidth}; stroke-linecap: round; stroke-linejoin: round; }
  .xychart-line-shadow { fill: none; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; opacity: 0.12; }
  .xychart-dot { stroke: var(--bg); stroke-width: 2; }
  .xychart-label { fill: var(--_text-muted); }
  .xychart-axis-title { fill: var(--_text-sec); }
  .xychart-title { fill: var(--_text); }${colorVarsBlock}
${seriesRules.join("\n")}${tipRules}
</style>`;
  return { style, defs: "" };
}
function roundedTopBarPath(x, y, w, h, radius) {
  const rr = Math.min(radius, w / 2, h / 2);
  if (rr <= 0) {
    return `M${r2(x)},${r2(y)} h${r2(w)} v${r2(h)} h${r2(-w)} Z`;
  }
  return [
    `M${r2(x)},${r2(y + rr)}`,
    // start below top-left
    `Q${r2(x)},${r2(y)} ${r2(x + rr)},${r2(y)}`,
    // top-left
    `L${r2(x + w - rr)},${r2(y)}`,
    // top edge
    `Q${r2(x + w)},${r2(y)} ${r2(x + w)},${r2(y + rr)}`,
    // top-right
    `L${r2(x + w)},${r2(y + h - rr)}`,
    // right edge
    `Q${r2(x + w)},${r2(y + h)} ${r2(x + w - rr)},${r2(y + h)}`,
    // bottom-right
    `L${r2(x + rr)},${r2(y + h)}`,
    // bottom edge
    `Q${r2(x)},${r2(y + h)} ${r2(x)},${r2(y + h - rr)}`,
    // bottom-left
    "Z"
  ].join(" ");
}
function roundedRightBarPath(x, y, w, h, radius) {
  const rr = Math.min(radius, w / 2, h / 2);
  if (rr <= 0) {
    return `M${r2(x)},${r2(y)} h${r2(w)} v${r2(h)} h${r2(-w)} Z`;
  }
  return [
    `M${r2(x + rr)},${r2(y)}`,
    // start after top-left
    `L${r2(x + w - rr)},${r2(y)}`,
    // top edge
    `Q${r2(x + w)},${r2(y)} ${r2(x + w)},${r2(y + rr)}`,
    // top-right
    `L${r2(x + w)},${r2(y + h - rr)}`,
    // right edge
    `Q${r2(x + w)},${r2(y + h)} ${r2(x + w - rr)},${r2(y + h)}`,
    // bottom-right
    `L${r2(x + rr)},${r2(y + h)}`,
    // bottom edge
    `Q${r2(x)},${r2(y + h)} ${r2(x)},${r2(y + h - rr)}`,
    // bottom-left
    `L${r2(x)},${r2(y + rr)}`,
    // left edge
    `Q${r2(x)},${r2(y)} ${r2(x + rr)},${r2(y)}`,
    // top-left
    "Z"
  ].join(" ");
}
function smoothCurvePath(points) {
  if (points.length === 0) return "";
  if (points.length === 1) return `M${r2(points[0].x)},${r2(points[0].y)}`;
  if (points.length === 2) {
    return `M${r2(points[0].x)},${r2(points[0].y)} L${r2(points[1].x)},${r2(points[1].y)}`;
  }
  const n = points.length;
  const h = [];
  const delta = [];
  for (let i = 0; i < n - 1; i++) {
    h.push(points[i + 1].x - points[i].x);
    delta.push(h[i] === 0 ? 0 : (points[i + 1].y - points[i].y) / h[i]);
  }
  const c = new Array(n).fill(0);
  if (n > 2) {
    const cp = new Array(n).fill(0);
    const dp = new Array(n).fill(0);
    for (let i = 1; i < n - 1; i++) {
      const diag = 2 * (h[i - 1] + h[i]);
      const rhs = 3 * (delta[i] - delta[i - 1]);
      if (i === 1) {
        cp[i] = h[i] / diag;
        dp[i] = rhs / diag;
      } else {
        const w = diag - h[i - 1] * cp[i - 1];
        cp[i] = h[i] / w;
        dp[i] = (rhs - h[i - 1] * dp[i - 1]) / w;
      }
    }
    for (let i = n - 2; i >= 1; i--) {
      c[i] = dp[i] - cp[i] * c[i + 1];
    }
  }
  const slopes = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) {
    slopes[i] = delta[i] - h[i] * (2 * c[i] + c[i + 1]) / 3;
  }
  slopes[n - 1] = delta[n - 2] + h[n - 2] * c[n - 2] / 3;
  let path = `M${r2(points[0].x)},${r2(points[0].y)}`;
  for (let i = 0; i < n - 1; i++) {
    const seg = h[i] / 3;
    const cp1x = points[i].x + seg;
    const cp1y = points[i].y + slopes[i] * seg;
    const cp2x = points[i + 1].x - seg;
    const cp2y = points[i + 1].y - slopes[i + 1] * seg;
    path += ` C${r2(cp1x)},${r2(cp1y)} ${r2(cp2x)},${r2(cp2y)} ${r2(points[i + 1].x)},${r2(points[i + 1].y)}`;
  }
  return path;
}
function multiTooltipAbove(cx, topY, label, entries) {
  const lineH = 20;
  const padY = 6;
  const labelGap = 10;
  const headingW = estimateTextWidth(label, TIP.fontSize, 600);
  const maxRowW = Math.max(...entries.map((e) => {
    const legendW = estimateTextWidth(e.legendLabel, TIP.fontSize, TIP.fontWeight);
    const valW = estimateTextWidth(e.text, TIP.fontSize, TIP.fontWeight);
    return legendW + labelGap + valW;
  }));
  const bgW = Math.max(headingW, maxRowW) + TIP.padX * 2;
  const bgH = padY + lineH + entries.length * lineH + padY;
  const tipY = Math.max(TIP.minY, topY - TIP.offsetY - bgH - TIP.pointerSize);
  const bgX = cx - bgW / 2;
  const ptrX = cx;
  const ptrY = tipY + bgH;
  const ps = TIP.pointerSize;
  const pointer = `<polygon points="${r2(ptrX - ps)},${r2(ptrY)} ${r2(ptrX + ps)},${r2(ptrY)} ${r2(ptrX)},${r2(ptrY + ps)}" class="xychart-tip xychart-tip-ptr"/>`;
  let svg = `<rect x="${r2(bgX)}" y="${r2(tipY)}" width="${r2(bgW)}" height="${bgH}" rx="${TIP.rx}" class="xychart-tip xychart-tip-bg"/>`;
  svg += pointer;
  let textY = tipY + padY + lineH / 2;
  svg += `<text x="${r2(cx)}" y="${r2(textY)}" text-anchor="middle" font-weight="600" font-size="${TIP.fontSize}" dy="${TEXT_BASELINE_SHIFT}" class="xychart-tip xychart-tip-text">${escapeXml5(label)}</text>`;
  const rowLeft = bgX + TIP.padX;
  const rowRight = bgX + bgW - TIP.padX;
  for (const entry of entries) {
    textY += lineH;
    svg += `<text x="${r2(rowLeft)}" y="${r2(textY)}" text-anchor="start" font-size="${TIP.fontSize}" font-weight="${TIP.fontWeight}" dy="${TEXT_BASELINE_SHIFT}" class="xychart-tip xychart-tip-text">${escapeXml5(entry.legendLabel)}</text>`;
    svg += `<text x="${r2(rowRight)}" y="${r2(textY)}" text-anchor="end" font-size="${TIP.fontSize}" font-weight="${TIP.fontWeight}" dy="${TEXT_BASELINE_SHIFT}" class="xychart-tip xychart-tip-text">${escapeXml5(entry.text)}</text>`;
  }
  return svg;
}
function tooltipAbove(cx, topY, text7) {
  const textW3 = estimateTextWidth(text7, TIP.fontSize, TIP.fontWeight);
  const bgW = textW3 + TIP.padX * 2;
  const bgH = TIP.height;
  const tipY = Math.max(TIP.minY, topY - TIP.offsetY - bgH - TIP.pointerSize);
  const bgX = cx - bgW / 2;
  const textX = cx;
  const textY = tipY + bgH / 2;
  const ptrX = cx;
  const ptrY = tipY + bgH;
  const ps = TIP.pointerSize;
  const pointer = `<polygon points="${r2(ptrX - ps)},${r2(ptrY)} ${r2(ptrX + ps)},${r2(ptrY)} ${r2(ptrX)},${r2(ptrY + ps)}" class="xychart-tip xychart-tip-ptr"/>`;
  return `<rect x="${r2(bgX)}" y="${r2(tipY)}" width="${r2(bgW)}" height="${bgH}" rx="${TIP.rx}" class="xychart-tip xychart-tip-bg"/>` + pointer + `<text x="${r2(textX)}" y="${r2(textY)}" text-anchor="middle" dy="${TEXT_BASELINE_SHIFT}" class="xychart-tip xychart-tip-text">${escapeXml5(text7)}</text>`;
}
function formatTipValue(v) {
  if (Number.isInteger(v)) return v.toLocaleString("en-US");
  return v.toFixed(Math.abs(v) < 10 ? 1 : 0);
}
function r2(n) {
  return String(Math.round(n * 10) / 10);
}
function escapeXml5(text7) {
  return text7.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// src/pie/layout.ts
var PIE = {
  padding: 40,
  outerRadius: 140,
  innerRadius: 85,
  titleGap: 44,
  legendGap: 40,
  legendSwatch: 14,
  legendRowH: 24,
  /** The label column's least width; a longer label widens it. */
  labelColW: 150,
  /** Space between the swatch and its label. */
  swatchGap: 10,
  /** Space kept between the longest label and the value column. */
  labelValueGap: 16,
  valueColW: 70,
  pctColW: 46
};
function layoutPieDiagram(diagram, _options = {}) {
  const total = diagram.slices.reduce((sum, s) => sum + s.value, 0);
  if (total <= 0) throw new Error("Pie diagram values must sum to more than zero");
  const hasTitle = !!diagram.title;
  const titleH = hasTitle ? PIE.titleGap : 0;
  const diameter = PIE.outerRadius * 2;
  const longestLabel = Math.max(0, ...diagram.slices.map((s) => estimateTextWidth(s.label, FONT_SIZES.nodeLabel, FONT_WEIGHTS.nodeLabel)));
  const labelColW = Math.max(PIE.labelColW, PIE.legendSwatch + PIE.swatchGap + longestLabel + PIE.labelValueGap);
  const legendLeft = PIE.padding + diameter + PIE.legendGap;
  const labelEndX = legendLeft + labelColW;
  const valueEndX = labelEndX + PIE.valueColW;
  const pctEndX = valueEndX + PIE.pctColW;
  const legendWidth = PIE.legendGap + labelColW + PIE.valueColW + PIE.pctColW + PIE.padding;
  const width = PIE.padding + diameter + legendWidth;
  const height = PIE.padding + titleH + diameter + PIE.padding;
  const cx = PIE.padding + PIE.outerRadius;
  const cy = PIE.padding + titleH + PIE.outerRadius;
  const slices = [];
  let angle = -Math.PI / 2;
  diagram.slices.forEach((slice, i) => {
    const sweep = slice.value / total * Math.PI * 2;
    const startAngle = angle;
    const endAngle = angle + sweep;
    slices.push({
      label: slice.label,
      value: slice.value,
      percent: slice.value / total,
      startAngle,
      endAngle,
      midAngle: (startAngle + endAngle) / 2,
      colorIndex: i
    });
    angle = endAngle;
  });
  const legend = slices.map((s, i) => ({
    label: s.label,
    value: s.value,
    percent: s.percent,
    swatchX: legendLeft,
    labelX: legendLeft + PIE.legendSwatch + PIE.swatchGap,
    valueX: valueEndX,
    pctX: pctEndX,
    y: cy + (i - slices.length / 2) * PIE.legendRowH,
    colorIndex: i
  }));
  return {
    width,
    height,
    cx,
    cy,
    outerRadius: PIE.outerRadius,
    innerRadius: PIE.innerRadius,
    ...diagram.title ? { title: { text: diagram.title, x: cx, y: PIE.padding + 20 } } : {},
    slices,
    legend
  };
}

// src/pie/renderer.ts
var r3 = (n) => String(Math.round(n * 10) / 10);
var fmtPct = (p) => `${Math.round(p * 100)}%`;
var fmtValue = (v) => {
  if (Number.isInteger(v)) return String(v);
  return String(Math.round(v * 100) / 100);
};
function polar(cx, cy, radius, angle) {
  return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
}
function donutSlicePath(cx, cy, outerR, innerR, a0, a1) {
  if (a1 - a0 >= Math.PI * 2 - 1e-6) {
    return [
      `M${r3(cx - outerR)},${r3(cy)}`,
      `a${r3(outerR)},${r3(outerR)} 0 1 1 ${r3(outerR * 2)},0`,
      `a${r3(outerR)},${r3(outerR)} 0 1 1 ${r3(-outerR * 2)},0`,
      `M${r3(cx - innerR)},${r3(cy)}`,
      `a${r3(innerR)},${r3(innerR)} 0 1 1 ${r3(innerR * 2)},0`,
      `a${r3(innerR)},${r3(innerR)} 0 1 1 ${r3(-innerR * 2)},0`,
      "Z"
    ].join(" ");
  }
  const o0 = polar(cx, cy, outerR, a0);
  const o1 = polar(cx, cy, outerR, a1);
  const i0 = polar(cx, cy, innerR, a0);
  const i1 = polar(cx, cy, innerR, a1);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return [
    `M${r3(o0.x)},${r3(o0.y)}`,
    `A${r3(outerR)},${r3(outerR)} 0 ${large} 1 ${r3(o1.x)},${r3(o1.y)}`,
    `L${r3(i1.x)},${r3(i1.y)}`,
    `A${r3(innerR)},${r3(innerR)} 0 ${large} 0 ${r3(i0.x)},${r3(i0.y)}`,
    "Z"
  ].join(" ");
}
function renderPieSvg(positioned, colors, font = "Inter", transparent = false) {
  const { width, height, cx, cy, outerRadius, innerRadius } = positioned;
  const parts = [];
  const maxColorIdx = Math.max(0, ...positioned.slices.map((s) => s.colorIndex));
  const svgTag = svgOpenTag(width, height, colors, transparent).replace("<svg ", `<svg data-pie-colors="${maxColorIdx}" `);
  parts.push(svgTag);
  parts.push(buildStyleBlock(font, false));
  const accentHex = colors.accent ?? CHART_ACCENT_FALLBACK;
  const bgHex = colors.bg;
  const colorVarDefs = [];
  const seriesRules = [];
  for (let idx = 0; idx <= maxColorIdx; idx++) {
    const value = idx === 0 ? `var(--accent, ${CHART_ACCENT_FALLBACK})` : getSeriesColor(idx, accentHex, bgHex);
    colorVarDefs.push(`    --pie-color-${idx}: ${value};`);
    seriesRules.push(`  path.pie-slice.pie-color-${idx} { fill: var(--pie-color-${idx}); }`);
    seriesRules.push(`  rect.pie-swatch.pie-color-${idx} { fill: var(--pie-color-${idx}); }`);
  }
  parts.push(`<style>
  .pie-slice { stroke: var(--bg); stroke-width: 2; }
  .pie-label { fill: var(--bg); }
  .pie-legend-label { fill: var(--_text); }
  .pie-legend-value { fill: var(--_text); }
  .pie-legend-pct { fill: var(--_text-muted); }
  .pie-title { fill: var(--_text); }
  svg {
${colorVarDefs.join("\n")}
  }
${seriesRules.join("\n")}
</style>`);
  if (positioned.title) {
    parts.push(
      `<text x="${r3(positioned.title.x)}" y="${r3(positioned.title.y)}" text-anchor="middle" font-size="18" font-weight="600" dy="${TEXT_BASELINE_SHIFT}" class="pie-title">${escapeXml(positioned.title.text)}</text>`
    );
  }
  for (const s of positioned.slices) {
    const d = donutSlicePath(cx, cy, outerRadius, innerRadius, s.startAngle, s.endAngle);
    parts.push(`<path d="${d}" fill-rule="evenodd" class="pie-slice pie-color-${s.colorIndex}" data-value="${s.value}"/>`);
    const midR = (outerRadius + innerRadius) / 2;
    const lp = polar(cx, cy, midR, s.midAngle);
    parts.push(
      `<text x="${r3(lp.x)}" y="${r3(lp.y)}" text-anchor="middle" font-size="${FONT_SIZES.nodeLabel}" font-weight="${FONT_WEIGHTS.nodeLabel}" dy="${TEXT_BASELINE_SHIFT}" class="pie-label">${escapeXml(fmtPct(s.percent))}</text>`
    );
  }
  for (const item of positioned.legend) {
    parts.push(
      `<rect x="${r3(item.swatchX)}" y="${r3(item.y - 7)}" width="14" height="14" rx="3" class="pie-swatch pie-color-${item.colorIndex}"/>`
    );
    parts.push(
      `<text x="${r3(item.labelX)}" y="${r3(item.y)}" text-anchor="start" font-size="${FONT_SIZES.nodeLabel}" font-weight="${FONT_WEIGHTS.nodeLabel}" dy="${TEXT_BASELINE_SHIFT}" class="pie-legend-label">${escapeXml(item.label)}</text>`
    );
    parts.push(
      `<text x="${r3(item.valueX)}" y="${r3(item.y)}" text-anchor="end" font-size="${FONT_SIZES.nodeLabel}" font-weight="600" dy="${TEXT_BASELINE_SHIFT}" class="pie-legend-value">${escapeXml(fmtValue(item.value))}</text>`
    );
    parts.push(
      `<text x="${r3(item.pctX)}" y="${r3(item.y)}" text-anchor="end" font-size="${FONT_SIZES.edgeLabel}" font-weight="400" dy="${TEXT_BASELINE_SHIFT}" class="pie-legend-pct">${escapeXml(fmtPct(item.percent))}</text>`
    );
  }
  parts.push("</svg>");
  return parts.join("\n");
}

// src/timeline/renderer.ts
var r4 = (n) => String(Math.round(n * 10) / 10);
var PERIOD_DOT_R = 4.5;
var EVENT_DOT_R = 3;
function renderTimelineSvg(positioned, colors, font = "Inter", transparent = false) {
  const { width, height } = positioned;
  const parts = [];
  parts.push(svgOpenTag(width, height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push(
    `<defs><marker id="timeline-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--_line)"/></marker></defs>`
  );
  parts.push(`<style>
  .timeline-axis-line { stroke: var(--_line); stroke-width: 1.5; stroke-linecap: round; }
  .timeline-connector { stroke: var(--_line); stroke-width: 1; stroke-dasharray: 3 3; fill: none; }
  .timeline-box-label { fill: var(--_text); font-weight: 600; }
  .timeline-event-label { fill: var(--_text); font-weight: 500; }
  .timeline-period-dot { fill: var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg))); stroke: var(--bg); stroke-width: 2; }
  .timeline-event-dot { fill: var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg))); stroke: var(--bg); stroke-width: 1.5; }
  .timeline-period-label { fill: var(--_text); }
  .timeline-event-label-side { fill: var(--_text-sec); }
  .timeline-spine { stroke: var(--_line); stroke-width: 1; stroke-dasharray: 3 3; }
  .timeline-section-label { fill: var(--_text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
  .timeline-title { fill: var(--_text); }
</style>`);
  if (positioned.title) {
    parts.push(
      `<text x="${r4(positioned.title.x)}" y="${r4(positioned.title.y)}" text-anchor="middle" font-size="18" font-weight="600" dy="${TEXT_BASELINE_SHIFT}" class="timeline-title">${escapeXml(positioned.title.text)}</text>`
    );
  }
  const boxColors = `fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.innerBox}"`;
  let periodIndex = 0;
  for (const section of positioned.sections) {
    if (section.name !== "default") {
      parts.push(
        `<text x="${r4(section.x)}" y="${r4(section.y + 16)}" text-anchor="start" font-size="${FONT_SIZES.groupHeader}" font-weight="${FONT_WEIGHTS.groupHeader}" dy="${TEXT_BASELINE_SHIFT}" class="timeline-section-label">${escapeXml(section.name)}</text>`
      );
    }
    if (positioned.direction === "LR") {
      const { axisX1, axisX2, axisY } = section;
      if (axisX1 === void 0 || axisX2 === void 0 || axisY === void 0) continue;
      parts.push(
        `<line x1="${r4(axisX1)}" y1="${r4(axisY)}" x2="${r4(axisX2)}" y2="${r4(axisY)}" class="timeline-axis-line" marker-end="url(#timeline-arrow)"/>`
      );
      for (const period of section.periods) {
        const lastEvent = period.events[period.events.length - 1];
        const throughY = lastEvent ? lastEvent.y + lastEvent.height : axisY;
        const connectorBottom = throughY + 22;
        parts.push(
          `<line x1="${r4(period.centerX)}" y1="${r4(period.y)}" x2="${r4(period.centerX)}" y2="${r4(connectorBottom)}" class="timeline-connector" marker-end="url(#timeline-arrow)"/>`
        );
        parts.push(`<g class="timeline-period" data-id="period-${periodIndex++}">`);
        parts.push(`<rect x="${r4(period.x)}" y="${r4(period.y)}" width="${r4(period.width)}" height="${r4(period.height)}" rx="0" class="timeline-box" ${boxColors}/>`);
        parts.push(
          `<text x="${r4(period.centerX)}" y="${r4(period.y + period.height / 2)}" text-anchor="middle" font-size="${FONT_SIZES.nodeLabel}" dy="${TEXT_BASELINE_SHIFT}" class="timeline-box-label">${escapeXml(period.label)}</text>`
        );
        for (const ev of period.events) {
          parts.push(`<rect x="${r4(ev.x)}" y="${r4(ev.y)}" width="${r4(ev.width)}" height="${r4(ev.height)}" rx="0" class="timeline-box" ${boxColors}/>`);
          parts.push(
            `<text x="${r4(period.centerX)}" y="${r4(ev.y + ev.height / 2)}" text-anchor="middle" font-size="${FONT_SIZES.nodeLabel}" dy="${TEXT_BASELINE_SHIFT}" class="timeline-event-label">${escapeXml(ev.text)}</text>`
          );
        }
        parts.push("</g>");
      }
      continue;
    }
    const { axisX, axisY1, axisY2 } = section;
    if (axisX === void 0 || axisY1 === void 0 || axisY2 === void 0) continue;
    parts.push(
      `<line x1="${r4(axisX)}" y1="${r4(axisY1)}" x2="${r4(axisX)}" y2="${r4(axisY2)}" class="timeline-axis-line"/>`
    );
    for (const period of section.periods) {
      parts.push(
        `<circle cx="${r4(axisX)}" cy="${r4(period.y)}" r="${PERIOD_DOT_R}" class="timeline-period-dot"/>`
      );
      parts.push(
        `<text x="${r4(axisX + PERIOD_DOT_R + 8)}" y="${r4(period.y)}" text-anchor="start" font-size="${FONT_SIZES.nodeLabel}" font-weight="${FONT_WEIGHTS.nodeLabel}" dy="${TEXT_BASELINE_SHIFT}" class="timeline-period-label">${escapeXml(period.label)}</text>`
      );
      if (period.events.length > 0) {
        parts.push(
          `<line x1="${r4(axisX + PERIOD_DOT_R)}" y1="${r4(period.y)}" x2="${r4(axisX + PERIOD_DOT_R + 12)}" y2="${r4(period.y)}" class="timeline-spine"/>`
        );
        for (const ev of period.events) {
          parts.push(
            `<circle cx="${r4(axisX + PERIOD_DOT_R + 12)}" cy="${r4(ev.y)}" r="${EVENT_DOT_R}" class="timeline-event-dot"/>`
          );
          parts.push(
            `<text x="${r4(ev.x)}" y="${r4(ev.y)}" text-anchor="start" font-size="${FONT_SIZES.edgeLabel}" font-weight="${FONT_WEIGHTS.edgeLabel}" dy="${TEXT_BASELINE_SHIFT}" class="timeline-event-label-side">${escapeXml(ev.text)}</text>`
          );
        }
      }
    }
  }
  parts.push("</svg>");
  return parts.join("\n");
}

// src/timeline/layout.ts
var TIMELINE = {
  padding: 40,
  titleGap: 44,
  sectionGap: 56,
  sectionLabelH: 24,
  /** Period box height. */
  periodBoxH: 40,
  /** Event box height (stacked with no gap for multiple events of one period). */
  eventBoxH: 38,
  /**
   * Horizontal padding inside a box around its text: the same as a flowchart
   * node's, so a label drawn in a font a little wider than the estimate
   * still fits.
   */
  boxPadX: NODE_PADDING.horizontal,
  /** Horizontal gap between adjacent period columns. */
  colGapX: 22,
  /** Vertical gap from the period box's bottom edge down to the axis line. */
  axisGapAbove: 32,
  /** Vertical gap from the axis line down to the first event box's top edge. */
  axisGapBelow: 32,
  /** Dashed connector tail past the last box in a column. */
  tailLen: 22,
  /** Extra axis length past the last column for the arrowhead. */
  axisArrowExtra: 26,
  /** Minimum column width, even for very short labels like "2024". */
  minColW: 72,
  /** TD: horizontal offset of the axis from the left padding. */
  tdAxisOffsetX: 80,
  /** TD: gap between rows, event dot radius, label gap, row metrics. */
  tdRowGapY: 20,
  tdEventTopPad: 16,
  tdEventRowH: 22,
  tdEventDotR: EVENT_DOT_R,
  tdLabelGap: 8,
  tdMinRowH: 27
};
var textW = (t) => estimateTextWidth(t, FONT_SIZES.nodeLabel, FONT_WEIGHTS.nodeLabel);
function layoutTimelineDiagram(diagram, _options = {}) {
  const hasTitle = !!diagram.title;
  const titleH = hasTitle ? TIMELINE.titleGap : 0;
  if (diagram.direction === "TD") {
    let y2 = TIMELINE.padding + titleH;
    let maxWidth2 = 0;
    const sections2 = diagram.sections.map((section) => {
      const y0 = y2;
      if (section.periods.length === 0) {
        const sectionH2 = TIMELINE.sectionLabelH + 12;
        const width3 = textW(section.name) + TIMELINE.padding * 2;
        maxWidth2 = Math.max(maxWidth2, width3);
        y2 = y0 + sectionH2 + TIMELINE.sectionGap;
        return { name: section.name, x: TIMELINE.padding, y: y0, width: width3, height: sectionH2, periods: [] };
      }
      const centerX = TIMELINE.padding + TIMELINE.tdAxisOffsetX;
      let rowY = y0 + TIMELINE.sectionLabelH;
      let sectionWidth = textW(section.name) + TIMELINE.padding;
      const periods = section.periods.map((period) => {
        const py = rowY;
        const rowH = Math.max(
          TIMELINE.tdEventTopPad + period.events.length * TIMELINE.tdEventRowH,
          TIMELINE.tdMinRowH
        );
        rowY += rowH + TIMELINE.tdRowGapY;
        for (const ev of period.events) {
          sectionWidth = Math.max(sectionWidth, centerX + TIMELINE.tdLabelGap + TIMELINE.tdEventDotR + textW(ev));
        }
        sectionWidth = Math.max(sectionWidth, centerX + TIMELINE.tdLabelGap + textW(period.label));
        return {
          label: period.label,
          x: centerX,
          y: py,
          width: PERIOD_DOT_R * 2,
          height: PERIOD_DOT_R * 2,
          centerX,
          events: period.events.map((ev, ei) => ({
            text: ev,
            x: centerX + TIMELINE.tdEventDotR + TIMELINE.tdLabelGap,
            y: py + TIMELINE.tdEventTopPad + ei * TIMELINE.tdEventRowH,
            width: textW(ev),
            height: 14
          }))
        };
      });
      const sectionH = rowY - TIMELINE.tdRowGapY - y0;
      const axisY1 = y0 + TIMELINE.sectionLabelH;
      const axisY2 = y0 + sectionH;
      const width2 = sectionWidth + TIMELINE.padding;
      maxWidth2 = Math.max(maxWidth2, width2);
      y2 = y0 + sectionH + TIMELINE.sectionGap;
      return { name: section.name, x: TIMELINE.padding, y: y0, width: width2, height: sectionH, axisX: centerX, axisY1, axisY2, periods };
    });
    return { width: maxWidth2, height: y2 - TIMELINE.sectionGap, direction: "TD", ...diagram.title ? { title: { text: diagram.title, x: maxWidth2 / 2, y: TIMELINE.padding + 16 } } : {}, sections: sections2 };
  }
  let maxContentW = 0;
  for (const section of diagram.sections) {
    for (const period of section.periods) {
      maxContentW = Math.max(maxContentW, textW(period.label));
      for (const ev of period.events) maxContentW = Math.max(maxContentW, textW(ev));
    }
  }
  const colW = Math.max(TIMELINE.minColW, maxContentW + TIMELINE.boxPadX * 2);
  let y = TIMELINE.padding + titleH;
  let maxWidth = 0;
  const sections = diagram.sections.map((section) => {
    const y0 = y;
    if (section.periods.length === 0) {
      const sectionH2 = TIMELINE.sectionLabelH + 12;
      const width3 = textW(section.name) + TIMELINE.padding * 2;
      maxWidth = Math.max(maxWidth, width3);
      y += sectionH2 + TIMELINE.sectionGap;
      return { name: section.name, x: TIMELINE.padding, y: y0, width: width3, height: sectionH2, periods: [] };
    }
    const hasLabel = section.name !== "default";
    const periodBoxY = y0 + (hasLabel ? TIMELINE.sectionLabelH : 0);
    const axisY = periodBoxY + TIMELINE.periodBoxH + TIMELINE.axisGapAbove;
    const firstEventY = axisY + TIMELINE.axisGapBelow;
    let x = TIMELINE.padding;
    let sectionBottom = axisY + TIMELINE.tailLen;
    const periods = section.periods.map((period) => {
      const boxX = x;
      x += colW + TIMELINE.colGapX;
      const events = period.events.map((ev, ei) => ({
        text: ev,
        x: boxX,
        y: firstEventY + ei * TIMELINE.eventBoxH,
        width: colW,
        height: TIMELINE.eventBoxH
      }));
      const lastBottom = events.length > 0 ? events[events.length - 1].y + events[events.length - 1].height : axisY;
      sectionBottom = Math.max(sectionBottom, lastBottom + TIMELINE.tailLen);
      return {
        label: period.label,
        x: boxX,
        y: periodBoxY,
        width: colW,
        height: TIMELINE.periodBoxH,
        centerX: boxX + colW / 2,
        events
      };
    });
    const axisX1 = TIMELINE.padding;
    const axisX2 = x - TIMELINE.colGapX + TIMELINE.axisArrowExtra;
    const width2 = axisX2 + TIMELINE.padding;
    maxWidth = Math.max(maxWidth, width2);
    const sectionH = sectionBottom - y0;
    y = y0 + sectionH + TIMELINE.sectionGap;
    return { name: section.name, x: TIMELINE.padding, y: y0, width: width2, height: sectionH, axisX1, axisX2, axisY, periods };
  });
  const width = maxWidth;
  const height = y - TIMELINE.sectionGap + TIMELINE.padding;
  return { width, height, direction: "LR", ...diagram.title ? { title: { text: diagram.title, x: width / 2, y: TIMELINE.padding + 16 } } : {}, sections };
}

// src/mindmap/layout.ts
var MM = {
  padding: 40,
  titleGap: 44,
  nodeGapX: 60,
  nodeGapY: 24,
  nodePadX: 14,
  nodePadY: 8,
  nodeMinW: 40,
  nodeMinH: 32,
  shapeExtra: 20
};
function sizeNode(node) {
  const metrics = measureMultilineText(node.text, FONT_SIZES.nodeLabel, FONT_WEIGHTS.nodeLabel);
  const roomy = node.shape === "circle" || node.shape === "bang" || node.shape === "cloud";
  const width = Math.max(metrics.width + MM.nodePadX * 2, MM.nodeMinW) + (roomy ? MM.shapeExtra : 0);
  const height = Math.max(metrics.height + MM.nodePadY * 2, MM.nodeMinH);
  return { width, height };
}
function layoutMindmapDiagram(diagram, _options = {}) {
  const hasTitle = !!diagram.title;
  const titleH = hasTitle ? MM.titleGap : 0;
  const keyOf = (n, path) => path.join("/");
  const flat = [];
  const edges = [];
  const index = (node, path) => {
    const key = keyOf(node, path);
    flat.push({ node, path, key });
    node.children.forEach((child, i) => {
      edges.push({ from: key, to: keyOf(child, [...path, i]) });
      index(child, [...path, i]);
    });
  };
  index(diagram.root, [0]);
  const children = flat.map((f) => {
    const { width: width2, height: height2 } = sizeNode(f.node);
    return { id: f.key, width: width2, height: height2 };
  });
  const elkEdges = edges.map((e, i) => ({
    id: `e${i}`,
    sources: [e.from],
    targets: [e.to]
  }));
  const elkGraph = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "org.eclipse.elk.mrtree",
      "elk.direction": "RIGHT",
      "elk.padding": `[top=${MM.padding},left=${MM.padding},bottom=${MM.padding},right=${MM.padding}]`,
      "elk.spacing.nodeNode": String(MM.nodeGapY),
      "elk.tree.spacing.nodeNode": String(MM.nodeGapY),
      "elk.tree.spacing.nodeNodeBetweenLayers": String(MM.nodeGapX),
      "elk.edgeRouting": "SPLINES"
    },
    children,
    edges: elkEdges
  };
  const result = elkLayoutSync(elkGraph);
  const posByKey = /* @__PURE__ */ new Map();
  for (const n of result.children ?? []) {
    posByKey.set(n.id, { x: n.x ?? 0, y: n.y ?? 0 });
  }
  const rootX = posByKey.get(keyOf(diagram.root, [0]))?.x ?? MM.padding;
  const minElkY = Math.min(...[...posByKey.values()].map((p) => p.y));
  const place = (node, path, depth) => {
    const key = keyOf(node, path);
    const pos = posByKey.get(key) ?? { x: 0, y: 0 };
    const { width: width2, height: height2 } = sizeNode(node);
    const px = pos.x - rootX + MM.padding;
    const py = pos.y - minElkY + MM.padding + titleH + height2 / 2;
    return {
      text: node.text,
      shape: node.shape,
      depth,
      x: px,
      y: py,
      width: width2,
      height: height2,
      children: node.children.map((c, i) => place(c, [...path, i], depth + 1))
    };
  };
  const root = place(diagram.root, [0], 0);
  const width = maxX(root) + MM.padding;
  const height = maxY(root) - minY(root) + MM.padding * 2;
  return {
    width,
    height,
    ...diagram.title ? { title: { text: diagram.title, x: width / 2, y: MM.padding + 16 } } : {},
    root
  };
}
function maxX(n) {
  return Math.max(n.x + n.width, ...n.children.map(maxX), MM.padding);
}
function minY(n) {
  return Math.min(n.y - n.height / 2, ...n.children.map(minY), 0);
}
function maxY(n) {
  return Math.max(n.y + n.height / 2, ...n.children.map(maxY), 0);
}

// src/mindmap/renderer.ts
var r5 = (n) => String(Math.round(n * 10) / 10);
function shapePath(node, attrs) {
  const { x, y, width, height } = node;
  const cx = x + width / 2;
  const cy = y;
  const rx = width / 2;
  const ry = height / 2;
  switch (node.shape) {
    case "circle":
      return `<ellipse cx="${r5(cx)}" cy="${r5(cy)}" rx="${r5(rx)}" ry="${r5(ry)}" class="mindmap-shape"${attrs}/>`;
    case "hexagon": {
      const hx = rx / 2;
      const pts = [
        `${r5(cx + rx)},${r5(cy)}`,
        `${r5(cx + hx)},${r5(cy + ry)}`,
        `${r5(cx - hx)},${r5(cy + ry)}`,
        `${r5(cx - rx)},${r5(cy)}`,
        `${r5(cx - hx)},${r5(cy - ry)}`,
        `${r5(cx + hx)},${r5(cy - ry)}`
      ];
      return `<polygon points="${pts.join(" ")}" class="mindmap-shape"${attrs}/>`;
    }
    case "bang": {
      const spikes = 16;
      const pts = [];
      for (let i = 0; i < spikes * 2; i++) {
        const a = Math.PI * i / spikes;
        const k = i % 2 === 0 ? 1 : 0.72;
        pts.push(`${r5(cx + rx * k * Math.cos(a))},${r5(cy + ry * k * Math.sin(a))}`);
      }
      return `<polygon points="${pts.join(" ")}" class="mindmap-shape"${attrs}/>`;
    }
    case "cloud": {
      const n = Math.max(3, Math.round(width / 28));
      const pw = width / n;
      const ph = height / 2;
      const puff = (x0, y0, x1, y1, rr) => `L${r5(x0)},${r5(y0)} A${r5(rr)},${r5(rr)} 0 0 1 ${r5(x1)},${r5(y1)}`;
      const top = y - ry;
      const bottom = y + ry;
      const segs = [`M${r5(x)},${r5(cy)}`];
      segs.push(`A${r5(ph / 2)},${r5(ph / 2)} 0 0 1 ${r5(x)},${r5(top)}`);
      for (let i = 0; i < n; i++) segs.push(puff(x + pw * i, top, x + pw * (i + 1), top, pw / 2));
      segs.push(`A${r5(ph / 2)},${r5(ph / 2)} 0 0 1 ${r5(x + width)},${r5(cy)}`);
      segs.push(`A${r5(ph / 2)},${r5(ph / 2)} 0 0 1 ${r5(x + width)},${r5(bottom)}`);
      for (let i = n; i > 0; i--) segs.push(puff(x + pw * i, bottom, x + pw * (i - 1), bottom, pw / 2));
      segs.push(`A${r5(ph / 2)},${r5(ph / 2)} 0 0 1 ${r5(x)},${r5(cy)} Z`);
      return `<path d="${segs.join(" ")}" class="mindmap-shape"${attrs}/>`;
    }
    case "rounded":
      return `<rect x="${r5(x)}" y="${r5(y - ry)}" width="${r5(width)}" height="${r5(height)}" rx="10" class="mindmap-shape"${attrs}/>`;
    case "square":
      return `<rect x="${r5(x)}" y="${r5(y - ry)}" width="${r5(width)}" height="${r5(height)}" class="mindmap-shape"${attrs}/>`;
    case "default":
    default:
      return `<rect x="${r5(x)}" y="${r5(y - ry)}" width="${r5(width)}" height="${r5(height)}" rx="6" class="mindmap-shape"${attrs}/>`;
  }
}
function renderEdges(node) {
  const parts = [];
  for (const child of node.children) {
    const x1 = node.x + node.width;
    const y1 = node.y;
    const x2 = child.x;
    const y2 = child.y;
    const ctrlX = (x1 + x2) / 2;
    parts.push(
      `<path d="M${r5(x1)},${r5(y1)} C${r5(ctrlX)},${r5(y1)} ${r5(ctrlX)},${r5(y2)} ${r5(x2)},${r5(y2)}" class="mindmap-edge" fill="none"/>`
    );
    parts.push(renderEdges(child));
  }
  return parts.join("\n");
}
var NODE_COLORS = ' fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1.5"';
function renderNodes(node, isRoot, branch = 0) {
  const parts = [];
  const open = isRoot ? `<g class="mindmap-root" data-depth="${node.depth}">` : `<g class="mindmap-node" data-id="branch-${branch}" data-depth="${node.depth}">`;
  parts.push(
    open + shapePath(node, isRoot ? "" : NODE_COLORS) + `<text x="${r5(node.x + node.width / 2)}" y="${r5(node.y)}" text-anchor="middle" font-size="${FONT_SIZES.nodeLabel}" font-weight="${isRoot ? 600 : FONT_WEIGHTS.nodeLabel}" dy="${TEXT_BASELINE_SHIFT}" class="mindmap-text">${escapeXml(node.text)}</text></g>`
  );
  node.children.forEach((child, i) => {
    parts.push(renderNodes(child, false, isRoot ? i : branch));
  });
  return parts.join("\n");
}
function renderMindmapSvg(positioned, colors, font = "Inter", transparent = false) {
  const { width, height } = positioned;
  const parts = [];
  parts.push(svgOpenTag(width, height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push(`<style>
  .mindmap-edge { stroke: var(--_line); stroke-width: 1.5; }
  .mindmap-root rect, .mindmap-root ellipse, .mindmap-root polygon { fill: var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg))); stroke: var(--bg); stroke-width: 2; }
  .mindmap-root .mindmap-text { fill: var(--bg); }
  .mindmap-node .mindmap-text { fill: var(--_text); }
  .mindmap-title { fill: var(--_text); }
</style>`);
  if (positioned.title) {
    parts.push(
      `<text x="${r5(positioned.title.x)}" y="${r5(positioned.title.y)}" text-anchor="middle" font-size="18" font-weight="600" dy="${TEXT_BASELINE_SHIFT}" class="mindmap-title">${escapeXml(positioned.title.text)}</text>`
    );
  }
  parts.push(renderEdges(positioned.root));
  parts.push(renderNodes(positioned.root, true));
  parts.push("</svg>");
  return parts.join("\n");
}

// src/quadrant/layout.ts
var QUADRANT = {
  padding: 20,
  /** The plot's least width and height. */
  plot: 420,
  titleSize: 18,
  titleWeight: 600,
  titlePad: 10,
  axisSize: 13,
  axisWeight: 400,
  axisPad: 6,
  quadrantSize: 14,
  quadrantWeight: 500,
  /** Gap above a quadrant's name when it sits at the top. */
  quadrantTopPad: 8,
  pointSize: 12,
  pointWeight: 400,
  /** Gap between a point's edge and its name. */
  pointTextPad: 3,
  pointRadius: 5,
  /** Least gap kept between text and the plot's edges. */
  inset: 8
};
function centered(x, y, w, h) {
  return { x1: x - w / 2, y1: y - h / 2, x2: x + w / 2, y2: y + h / 2 };
}
function overlap(a, b) {
  return Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1)) * Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
}
function layoutQuadrantDiagram(chart, _options = {}) {
  const Q = QUADRANT;
  const hasPoints = chart.points.length > 0;
  const xLow = chart.xAxis?.low;
  const xHigh = chart.xAxis?.high;
  const yLow = chart.yAxis?.low;
  const yHigh = chart.yAxis?.high;
  const width = (text7, size2, weight) => text7 ? measureTextWidth(text7, size2, weight) : 0;
  const axisW = (text7) => width(text7, Q.axisSize, Q.axisWeight);
  const titleSpace = chart.title ? Q.titleSize + Q.titlePad * 2 : 0;
  const xAxisSpace = xLow || xHigh ? Q.axisSize + Q.axisPad * 2 : 0;
  const yAxisSpace = yLow || yHigh ? Q.axisSize + Q.axisPad * 2 : 0;
  const xAxisOnTop = !hasPoints;
  const halfFor = (w) => w > 0 ? (w + Q.inset * 2) * 2 : 0;
  const quadrantW = chart.quadrantLabels.map((text7) => width(text7, Q.quadrantSize, Q.quadrantWeight));
  const pointW = chart.points.map((p) => width(p.label, Q.pointSize, Q.pointWeight));
  const plotW = Math.max(
    Q.plot,
    ...quadrantW.map(halfFor),
    xHigh ? Math.max(halfFor(axisW(xLow)), halfFor(axisW(xHigh))) : axisW(xLow) + Q.inset,
    ...pointW.map((w) => w + Q.inset * 2)
  );
  const plotH = Math.max(
    Q.plot,
    yHigh ? Math.max(halfFor(axisW(yLow)), halfFor(axisW(yHigh))) : axisW(yLow) + Q.inset
  );
  const titleW = width(chart.title, Q.titleSize, Q.titleWeight);
  const bodyW = yAxisSpace + plotW;
  const innerW = Math.max(bodyW, titleW);
  const chartW = Q.padding * 2 + innerW;
  const chartH = Q.padding * 2 + titleSpace + xAxisSpace + plotH;
  const plot = {
    x: Q.padding + (innerW - bodyW) / 2 + yAxisSpace,
    y: Q.padding + titleSpace + (xAxisOnTop ? xAxisSpace : 0),
    width: plotW,
    height: plotH
  };
  const halfW = plotW / 2;
  const halfH = plotH / 2;
  const quadrants = [
    [plot.x + halfW, plot.y],
    [plot.x, plot.y],
    [plot.x, plot.y + halfH],
    [plot.x + halfW, plot.y + halfH]
  ].map(([x, y], i) => ({
    x,
    y,
    width: halfW,
    height: halfH,
    label: {
      text: chart.quadrantLabels[i],
      x: x + halfW / 2,
      // The text's middle: at the top of the quadrant when there are points, else in its middle
      y: hasPoints ? y + Q.quadrantTopPad + Q.quadrantSize / 2 : y + halfH / 2,
      anchor: "middle"
    }
  }));
  const axisLabels = [];
  const xRow = xAxisOnTop ? Q.padding + titleSpace + Q.axisPad + Q.axisSize / 2 : plot.y + plotH + Q.axisPad + Q.axisSize / 2;
  if (xLow) {
    axisLabels.push(xHigh ? { text: xLow, x: plot.x + halfW / 2, y: xRow, anchor: "middle" } : { text: xLow, x: plot.x, y: xRow, anchor: "start" });
  }
  if (xHigh) axisLabels.push({ text: xHigh, x: plot.x + halfW * 1.5, y: xRow, anchor: "middle" });
  const yColumn = plot.x - yAxisSpace + Q.axisPad + Q.axisSize / 2;
  if (yLow) {
    axisLabels.push(yHigh ? { text: yLow, x: yColumn, y: plot.y + halfH * 1.5, anchor: "middle", rotate: true } : { text: yLow, x: yColumn, y: plot.y + plotH, anchor: "start", rotate: true });
  }
  if (yHigh) axisLabels.push({ text: yHigh, x: yColumn, y: plot.y + halfH / 2, anchor: "middle", rotate: true });
  const marks = chart.points.map((p) => {
    const style = pointStyle(chart, p);
    return { p, style, radius: style.radius ?? Q.pointRadius, x: plot.x + p.x * plotW, y: plot.y + (1 - p.y) * plotH };
  });
  const nameBoxes = quadrants.map((q, i) => q.label.text ? centered(q.label.x, q.label.y, quadrantW[i], Q.quadrantSize) : void 0).filter((box2) => box2 !== void 0);
  const markBoxes = marks.map((m) => centered(m.x, m.y, m.radius * 2, m.radius * 2));
  const taken = [...nameBoxes, ...markBoxes];
  const inPlot = (x, y, w) => ({
    x: Math.min(Math.max(x, plot.x + Q.inset + w / 2), plot.x + plotW - Q.inset - w / 2),
    y: Math.min(Math.max(y, plot.y + Q.inset / 2 + Q.pointSize / 2), plot.y + plotH - Q.inset / 2 - Q.pointSize / 2)
  });
  const placed = marks.map(({ x, y, radius }, i) => {
    const w = pointW[i];
    const gap = radius + Q.pointTextPad;
    const candidates = [
      inPlot(x, y + gap + Q.pointSize / 2, w),
      inPlot(x, y - gap - Q.pointSize / 2, w),
      inPlot(x + gap + w / 2, y, w),
      inPlot(x - gap - w / 2, y, w)
    ];
    const own = markBoxes[i];
    const others = taken.filter((box2) => box2 !== own);
    const cover = (c) => others.reduce((sum, box2) => sum + overlap(centered(c.x, c.y, w, Q.pointSize), box2), 0);
    const best = candidates.find((c) => cover(c) === 0) ?? candidates.reduce((a, b) => cover(b) < cover(a) ? b : a);
    taken.push(centered(best.x, best.y, w, Q.pointSize));
    return best;
  });
  const points = marks.map(({ p, style, radius, x, y }, i) => ({
    label: p.label,
    x,
    y,
    radius,
    ...style.color ? { color: style.color } : {},
    ...style.strokeColor ? { strokeColor: style.strokeColor } : {},
    ...style.strokeWidth ? { strokeWidth: style.strokeWidth } : {},
    labelX: placed[i].x,
    labelY: placed[i].y
  })).reverse();
  return {
    width: chartW,
    height: chartH,
    ...chart.title ? { title: { text: chart.title, x: chartW / 2, y: Q.padding + Q.titlePad + Q.titleSize / 2, anchor: "middle" } } : {},
    plot,
    quadrants,
    axisLabels,
    points
  };
}

// src/quadrant/renderer.ts
var QUADRANT_FILL = [22, 16, 11, 7];
var r6 = (n) => String(Math.round(n * 10) / 10);
function text(t, size2, weight, cls) {
  const turn = t.rotate ? ` transform="rotate(-90 ${r6(t.x)} ${r6(t.y)})"` : "";
  return `<text x="${r6(t.x)}" y="${r6(t.y)}" text-anchor="${t.anchor}" font-size="${size2}" font-weight="${weight}" dy="${TEXT_BASELINE_SHIFT}"${turn} class="${cls}">${escapeXml(t.text)}</text>`;
}
function renderQuadrantSvg(positioned, colors, font = "Inter", transparent = false) {
  const Q = QUADRANT;
  const { width, height, plot } = positioned;
  const parts = [];
  parts.push(svgOpenTag(width, height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push(`<style>
  .quadrant-border { fill: none; stroke: var(--_node-stroke); stroke-width: 2; }
  .quadrant-divider { stroke: var(--_node-stroke); stroke-width: 1; }
  .quadrant-label { fill: var(--_text-sec); }
  .quadrant-axis { fill: var(--_text-sec); }
  .quadrant-point-label { fill: var(--_text); }
  .quadrant-title { fill: var(--_text); }
</style>`);
  positioned.quadrants.forEach((q, i) => {
    parts.push(
      `<rect x="${r6(q.x)}" y="${r6(q.y)}" width="${r6(q.width)}" height="${r6(q.height)}" fill="color-mix(in srgb, var(--accent, var(--fg)) ${QUADRANT_FILL[i]}%, var(--bg))" class="quadrant-fill"/>`
    );
  });
  const midX = plot.x + plot.width / 2;
  const midY = plot.y + plot.height / 2;
  parts.push(`<line x1="${r6(midX)}" y1="${r6(plot.y)}" x2="${r6(midX)}" y2="${r6(plot.y + plot.height)}" class="quadrant-divider"/>`);
  parts.push(`<line x1="${r6(plot.x)}" y1="${r6(midY)}" x2="${r6(plot.x + plot.width)}" y2="${r6(midY)}" class="quadrant-divider"/>`);
  parts.push(`<rect x="${r6(plot.x)}" y="${r6(plot.y)}" width="${r6(plot.width)}" height="${r6(plot.height)}" class="quadrant-border"/>`);
  for (const q of positioned.quadrants) {
    if (q.label.text) parts.push(text(q.label, Q.quadrantSize, Q.quadrantWeight, "quadrant-label"));
  }
  for (const label of positioned.axisLabels) parts.push(text(label, Q.axisSize, Q.axisWeight, "quadrant-axis"));
  if (positioned.title) parts.push(text(positioned.title, Q.titleSize, Q.titleWeight, "quadrant-title"));
  for (const p of positioned.points) {
    const fill = p.color ?? "var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)))";
    const stroke = p.strokeColor ?? fill;
    const strokeWidth = p.strokeWidth ? parseFloat(p.strokeWidth) : 0;
    parts.push(
      `<circle cx="${r6(p.x)}" cy="${r6(p.y)}" r="${r6(p.radius)}" fill="${fill}" stroke="${stroke}" stroke-width="${r6(strokeWidth)}" class="quadrant-point"/>`
    );
    parts.push(text({ text: p.label, x: p.labelX, y: p.labelY, anchor: "middle" }, Q.pointSize, Q.pointWeight, "quadrant-point-label"));
  }
  parts.push("</svg>");
  return parts.join("\n");
}

// src/gitgraph/layout.ts
var GIT = {
  padding: 24,
  /** Radius of a commit's mark. */
  commitRadius: 9,
  /** Least distance between two commits along the main axis. */
  commitGap: 44,
  /** Gap kept between the texts (label and tags) of neighboring commits in LR. */
  textGap: 12,
  /** Distance between lanes in LR; in TB and BT it also takes the widest text. */
  laneGap: 64,
  /** Radius of a line's turns. */
  turnRadius: 10,
  /** The branch name boxes. */
  labelPadX: 10,
  labelHeight: 22,
  /** Gap between a branch's name box and its first position. */
  labelGap: 18,
  /** Tag boxes. */
  tagHeight: 16,
  tagPadX: 6,
  tagGap: 3,
  /** Distance from a commit's center to its label. */
  labelOffset: 20
};
var textW2 = (text7) => estimateTextWidth(text7, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
var nameW = (text7) => estimateTextWidth(text7, FONT_SIZES.groupHeader, FONT_WEIGHTS.groupHeader);
var tagW = (text7) => textW2(text7) + GIT.tagPadX * 2;
function roundedPath(points, r13) {
  const f = (n) => String(Math.round(n * 10) / 10);
  const [first, ...rest] = points;
  if (!first) return "";
  let d = `M${f(first.x)},${f(first.y)}`;
  for (let i = 0; i < rest.length; i++) {
    const at = rest[i];
    const next = rest[i + 1];
    const prev = points[i];
    if (!next) {
      d += ` L${f(at.x)},${f(at.y)}`;
      break;
    }
    const inLen = Math.hypot(at.x - prev.x, at.y - prev.y);
    const outLen = Math.hypot(next.x - at.x, next.y - at.y);
    const t = Math.min(r13, inLen / 2, outLen / 2);
    if (t === 0) continue;
    const before = { x: at.x - (at.x - prev.x) / inLen * t, y: at.y - (at.y - prev.y) / inLen * t };
    const after = { x: at.x + (next.x - at.x) / outLen * t, y: at.y + (next.y - at.y) / outLen * t };
    d += ` L${f(before.x)},${f(before.y)} Q${f(at.x)},${f(at.y)} ${f(after.x)},${f(after.y)}`;
  }
  return d;
}
function layoutGitGraph(graph, _options = {}) {
  const { direction, commits } = graph;
  const isLR = direction === "LR";
  const laneOf = new Map(graph.branches.map((branch, i) => [branch.name, i]));
  const byId = /* @__PURE__ */ new Map();
  for (const commit of commits) byId.set(commit.id, commit);
  const placeOf = /* @__PURE__ */ new Map();
  const label = (commit) => commit.hasLabel ? commit.id : void 0;
  const textExtent = (commit) => {
    const labelWidth = label(commit) ? textW2(label(commit)) : 0;
    const tagWidths = commit.tags.map(tagW);
    return isLR ? Math.max(labelWidth, ...tagWidths, 0) : labelWidth + tagWidths.reduce((sum, w) => sum + w + GIT.tagGap * 2, 0);
  };
  const names = graph.branches.map((branch) => branch.name);
  const nameBox = Math.max(...names.map((name) => nameW(name) + GIT.labelPadX * 2));
  const start = isLR ? GIT.padding + nameBox + GIT.labelGap : GIT.padding + GIT.labelHeight + GIT.labelGap;
  let p = start;
  for (const [i, commit] of commits.entries()) {
    if (i > 0) {
      const gap = isLR ? (textExtent(commits[i - 1]) + textExtent(commit)) / 2 + GIT.textGap : 0;
      p += Math.max(GIT.commitGap, gap);
    }
    placeOf.set(commit, p);
  }
  const end = (commits.length > 0 ? p : start) + GIT.commitGap / 2;
  const maxTags = Math.max(0, ...commits.map((commit) => commit.tags.length));
  const tagRoom = maxTags * (GIT.tagHeight + GIT.tagGap);
  const widest = Math.max(0, ...commits.map(textExtent));
  const laneGap = isLR ? GIT.laneGap + tagRoom : Math.max(GIT.laneGap, GIT.labelOffset + widest + GIT.textGap, nameBox + GIT.textGap);
  const firstLane = isLR ? GIT.padding + GIT.labelHeight / 2 + tagRoom + GIT.commitRadius : GIT.padding + nameBox / 2;
  const laneAt = (index) => firstLane + index * laneGap;
  const lastLane = laneAt(graph.branches.length - 1);
  const mainLength = end + GIT.padding;
  const at = (pos, lane) => direction === "LR" ? { x: pos, y: lane } : direction === "TB" ? { x: lane, y: pos } : { x: lane, y: mainLength - pos };
  const positioned = commits.map((commit) => {
    const point = at(placeOf.get(commit), laneAt(laneOf.get(commit.branch)));
    return {
      id: commit.id,
      ...label(commit) ? { label: label(commit) } : {},
      tags: commit.tags,
      type: commit.type,
      branchIndex: laneOf.get(commit.branch),
      ...point
    };
  });
  const edges = [];
  for (const commit of commits) {
    const cp = placeOf.get(commit);
    const cl = laneAt(laneOf.get(commit.branch));
    const [first, second] = commit.parents.map((id) => byId.get(id));
    if (first && first.branch !== commit.branch) {
      const pp = placeOf.get(first);
      const pl = laneAt(laneOf.get(first.branch));
      edges.push({
        branchIndex: laneOf.get(commit.branch),
        d: roundedPath([at(pp, pl), at(pp, cl), at(cp, cl)], GIT.turnRadius),
        isCherryPick: false
      });
    } else if (first) {
      edges.push({
        branchIndex: laneOf.get(commit.branch),
        d: roundedPath([at(placeOf.get(first), cl), at(cp, cl)], GIT.turnRadius),
        isCherryPick: false
      });
    }
    if (second) {
      const op = placeOf.get(second);
      const ol = laneAt(laneOf.get(second.branch));
      if (commit.kind === "CHERRY_PICK") {
        const mid = (ol + cl) / 2;
        const [a, c1, c2, b] = [at(op, ol), at(op, mid), at(cp, mid), at(cp, cl)];
        const f = (n) => String(Math.round(n * 10) / 10);
        edges.push({
          branchIndex: laneOf.get(second.branch),
          d: `M${f(a.x)},${f(a.y)} C${f(c1.x)},${f(c1.y)} ${f(c2.x)},${f(c2.y)} ${f(b.x)},${f(b.y)}`,
          isCherryPick: true
        });
      } else {
        edges.push({
          branchIndex: laneOf.get(second.branch),
          d: roundedPath([at(op, ol), at(cp, ol), at(cp, cl)], GIT.turnRadius),
          isCherryPick: false
        });
      }
    }
  }
  const branches = graph.branches.map((branch, index) => {
    const lane = laneAt(index);
    const from = branch.from === void 0 ? start : placeOf.get(byId.get(branch.from));
    const a = at(from, lane);
    const b = at(end, lane);
    const width2 = nameW(branch.name) + GIT.labelPadX * 2;
    const box2 = isLR ? { x: start - GIT.labelGap - width2, y: lane - GIT.labelHeight / 2 } : direction === "TB" ? { x: lane - width2 / 2, y: GIT.padding } : { x: lane - width2 / 2, y: mainLength - GIT.padding - GIT.labelHeight };
    return {
      name: branch.name,
      index,
      lane: { x1: a.x, y1: a.y, x2: b.x, y2: b.y },
      label: { ...box2, width: width2, height: GIT.labelHeight }
    };
  });
  const width = isLR ? end + GIT.padding : lastLane + Math.max(nameBox / 2, GIT.labelOffset + widest) + GIT.padding;
  const height = isLR ? lastLane + GIT.labelOffset + FONT_SIZES.edgeLabel + GIT.padding : mainLength;
  return { width, height, direction, branches, edges, commits: positioned };
}

// src/gitgraph/renderer.ts
var r7 = (n) => String(Math.round(n * 10) / 10);
var STROKE = 'stroke="var(--_node-stroke)"';
var FILL = 'fill="var(--_node-fill)"';
function mark(commit) {
  const { x, y } = commit;
  const radius = GIT.commitRadius;
  const circle = (extra = "") => `<circle cx="${r7(x)}" cy="${r7(y)}" r="${radius}" ${FILL} ${STROKE} stroke-width="2.5"${extra}/>`;
  switch (commit.type) {
    case "MERGE":
      return circle() + `<circle cx="${r7(x)}" cy="${r7(y)}" r="${r7(radius * 0.45)}" fill="none" ${STROKE} stroke-width="2"/>`;
    case "REVERSE": {
      const d = radius * 0.5;
      return circle() + `<path d="M${r7(x - d)},${r7(y - d)} L${r7(x + d)},${r7(y + d)} M${r7(x + d)},${r7(y - d)} L${r7(x - d)},${r7(y + d)}" fill="none" ${STROKE} stroke-width="2"/>`;
    }
    case "HIGHLIGHT": {
      const side = radius * 1.8;
      return `<rect x="${r7(x - side / 2)}" y="${r7(y - side / 2)}" width="${r7(side)}" height="${r7(side)}" rx="2" ${FILL} ${STROKE} stroke-width="2.5"/>`;
    }
    case "CHERRY_PICK":
      return circle(' stroke-dasharray="3 2"');
    default:
      return circle();
  }
}
function renderGitGraphSvg(positioned, colors, font = "Inter", transparent = false) {
  const { width, height, direction } = positioned;
  const parts = [];
  const isLR = direction === "LR";
  parts.push(svgOpenTag(width, height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push(`<style>
  .git-branch-name { fill: var(--_text); }
  .git-commit-label { fill: var(--_text-sec); }
  .git-label-patch { fill: var(--bg); }
  .git-tag { fill: color-mix(in srgb, var(--fg) 6%, var(--bg)); stroke: var(--_line); stroke-width: 1; }
  .git-tag-label { fill: var(--_text); }
</style>`);
  for (const branch of positioned.branches) {
    parts.push(`<g class="git-branch-lines" data-id="branch-${branch.index}">`);
    const { x1, y1, x2, y2 } = branch.lane;
    parts.push(`<line x1="${r7(x1)}" y1="${r7(y1)}" x2="${r7(x2)}" y2="${r7(y2)}" ${STROKE} stroke-width="1.5" stroke-dasharray="1 4" stroke-linecap="round"/>`);
    for (const edge of positioned.edges.filter((e) => e.branchIndex === branch.index)) {
      const dash = edge.isCherryPick ? ' stroke-dasharray="5 4"' : "";
      parts.push(`<path d="${edge.d}" fill="none" ${STROKE} stroke-width="2.5"${dash}/>`);
    }
    parts.push("</g>");
  }
  for (const branch of positioned.branches) {
    parts.push(`<g class="git-branch" data-id="branch-${branch.index}">`);
    const box2 = branch.label;
    parts.push(`<rect x="${r7(box2.x)}" y="${r7(box2.y)}" width="${r7(box2.width)}" height="${r7(box2.height)}" rx="4" ${FILL} ${STROKE} stroke-width="1.5"/>`);
    parts.push(
      `<text x="${r7(box2.x + box2.width / 2)}" y="${r7(box2.y + box2.height / 2)}" text-anchor="middle" font-size="${FONT_SIZES.groupHeader}" font-weight="${FONT_WEIGHTS.groupHeader}" dy="${TEXT_BASELINE_SHIFT}" class="git-branch-name">${escapeXml(branch.name)}</text>`
    );
    for (const commit of positioned.commits.filter((c) => c.branchIndex === branch.index)) {
      parts.push(`<g class="git-commit" data-commit="${escapeXml(commit.id)}">${mark(commit)}</g>`);
    }
    parts.push("</g>");
  }
  const textSize = `font-size="${FONT_SIZES.edgeLabel}" font-weight="${FONT_WEIGHTS.edgeLabel}"`;
  for (const commit of positioned.commits) {
    const labelText = commit.label ?? "";
    if (labelText) {
      const w = estimateWidth(labelText);
      const h = FONT_SIZES.edgeLabel + 4;
      const cx = isLR ? commit.x : commit.x + GIT.labelOffset + w / 2;
      const cy = isLR ? commit.y + GIT.labelOffset : commit.y;
      parts.push(`<rect x="${r7(cx - w / 2 - 3)}" y="${r7(cy - h / 2)}" width="${r7(w + 6)}" height="${r7(h)}" rx="2" class="git-label-patch"/>`);
      parts.push(
        `<text x="${r7(cx)}" y="${r7(cy)}" text-anchor="middle" ${textSize} dy="${TEXT_BASELINE_SHIFT}" class="git-commit-label">${escapeXml(labelText)}</text>`
      );
    }
    let across = commit.x + GIT.labelOffset + (labelText ? estimateWidth(labelText) + GIT.tagGap * 2 : 0);
    for (const [k, tag] of commit.tags.entries()) {
      const w = estimateWidth(tag) + GIT.tagPadX * 2;
      const box2 = isLR ? {
        x: commit.x - w / 2,
        y: commit.y - GIT.commitRadius - GIT.tagGap * 2 - (k + 1) * GIT.tagHeight - k * GIT.tagGap
      } : { x: across, y: commit.y - GIT.tagHeight / 2 };
      across += w + GIT.tagGap * 2;
      parts.push(`<rect x="${r7(box2.x)}" y="${r7(box2.y)}" width="${r7(w)}" height="${GIT.tagHeight}" rx="3" class="git-tag"/>`);
      parts.push(
        `<text x="${r7(box2.x + w / 2)}" y="${r7(box2.y + GIT.tagHeight / 2)}" text-anchor="middle" ${textSize} dy="${TEXT_BASELINE_SHIFT}" class="git-tag-label">${escapeXml(tag)}</text>`
      );
    }
  }
  parts.push("</svg>");
  return parts.join("\n");
}
function estimateWidth(text7) {
  return estimateTextWidth(text7, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
}

// src/treemap/renderer.ts
var r8 = (n) => String(Math.round(n * 10) / 10);
function text2(t, size2, weight, cls, color) {
  const fill = color ? ` style="fill: ${escapeXml(color)}"` : "";
  return `<text x="${r8(t.x)}" y="${r8(t.y)}" text-anchor="${t.anchor}" font-size="${t.size ?? size2}" font-weight="${weight}" dy="${TEXT_BASELINE_SHIFT}" class="${cls}"${fill}>${escapeXml(t.text)}</text>`;
}
function box(n, fill, stroke, strokeWidth, cls) {
  const s = n.style;
  const opacity = s?.fill ? ` fill-opacity="${n.isSection ? 0.6 : 0.3}"` : "";
  return `<rect x="${r8(n.x)}" y="${r8(n.y)}" width="${r8(n.width)}" height="${r8(n.height)}" rx="2" fill="${escapeXml(s?.fill ?? fill)}"${opacity} stroke="${escapeXml(s?.stroke ?? stroke)}" stroke-width="${escapeXml(s?.strokeWidth ? String(parseFloat(s.strokeWidth)) : strokeWidth)}" class="${cls}"/>`;
}
function drawNode2(n, parts) {
  const T = TREEMAP;
  const color = n.style?.color;
  if (n.isSection) {
    parts.push(box(n, "none", "var(--_node-stroke)", "1", "treemap-section-box"));
    if (n.label) parts.push(text2(n.label, T.headerSize, T.headerWeight, "treemap-header", color));
    if (n.valueLabel) parts.push(text2(n.valueLabel, T.headerValueSize, T.headerValueWeight, "treemap-total", color));
  } else {
    parts.push(box(n, "var(--_node-fill)", "var(--_node-stroke)", "1", "treemap-leaf"));
    if (n.label) parts.push(text2(n.label, T.labelSize, T.labelWeight, "treemap-label", color));
    if (n.valueLabel) parts.push(text2(n.valueLabel, T.valueSize, T.valueWeight, "treemap-value", color));
  }
}
function renderTreemapSvg(positioned, colors, font = "Inter", transparent = false) {
  const T = TREEMAP;
  const parts = [];
  parts.push(svgOpenTag(positioned.width, positioned.height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push(`<style>
  .treemap-title { fill: var(--_text); }
  .treemap-header { fill: var(--_text); }
  .treemap-total { fill: var(--_text-sec); }
  .treemap-label { fill: var(--_text); }
  .treemap-value { fill: var(--_text-sec); }
</style>`);
  if (positioned.title) parts.push(text2(positioned.title, T.titleSize, T.titleWeight, "treemap-title"));
  for (const n of positioned.nodes.filter((node) => node.group < 0)) drawNode2(n, parts);
  const groups = [...new Set(positioned.nodes.map((n) => n.group).filter((group) => group >= 0))];
  for (const group of groups) {
    parts.push(`<g class="treemap-section" data-id="section-${group}">`);
    for (const n of positioned.nodes.filter((node) => node.group === group)) drawNode2(n, parts);
    parts.push("</g>");
  }
  parts.push("</svg>");
  return parts.join("\n");
}

// src/kanban/renderer.ts
var r9 = (n) => String(Math.round(n * 10) / 10);
function text3(t, size2, weight, cls) {
  return `<text x="${r9(t.x)}" y="${r9(t.y)}" text-anchor="${t.anchor}" font-size="${size2}" font-weight="${weight}" dy="${TEXT_BASELINE_SHIFT}" class="${cls}">${escapeXml(t.text)}</text>`;
}
function drawCard(card, parts) {
  const K = KANBAN;
  parts.push(`<rect x="${r9(card.x)}" y="${r9(card.y)}" width="${r9(card.width)}" height="${r9(card.height)}" rx="5" fill="var(--bg)" stroke="var(--_node-stroke)" stroke-width="1" class="kanban-card"/>`);
  if (card.priorityColor) {
    parts.push(`<line x1="${r9(card.x + 2)}" y1="${r9(card.y + 2)}" x2="${r9(card.x + 2)}" y2="${r9(card.y + card.height - 2)}" stroke="${escapeXml(card.priorityColor)}" stroke-width="${K.priorityWidth}" class="kanban-priority"/>`);
  }
  const tspans = card.lines.map(
    (line2, i) => `<tspan x="${r9(card.textX)}" y="${r9(card.textY + i * card.lineHeight)}" dy="${TEXT_BASELINE_SHIFT}">${escapeXml(line2)}</tspan>`
  ).join("");
  parts.push(`<text font-size="${K.textSize}" font-weight="${K.textWeight}" class="kanban-text">${tspans}</text>`);
  if (card.ticket) parts.push(text3(card.ticket, K.metaSize, K.metaWeight, "kanban-ticket"));
  if (card.assigned) parts.push(text3(card.assigned, K.metaSize, K.metaWeight, "kanban-assigned"));
}
function renderKanbanSvg(positioned, colors, font = "Inter", transparent = false) {
  const K = KANBAN;
  const parts = [];
  parts.push(svgOpenTag(positioned.width, positioned.height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push(`<style>
  .kanban-header { fill: var(--_text); }
  .kanban-text { fill: var(--_text); }
  .kanban-ticket { fill: var(--_text-sec); }
  .kanban-assigned { fill: var(--_text-sec); }
</style>`);
  for (const column of positioned.columns) {
    parts.push(`<g class="kanban-column" data-id="column-${column.index}">`);
    parts.push(`<rect x="${r9(column.x)}" y="${r9(column.y)}" width="${r9(column.width)}" height="${r9(column.height)}" rx="5" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" class="kanban-column-box"/>`);
    if (column.title) parts.push(text3(column.title, K.headerSize, K.headerWeight, "kanban-header"));
    for (const card of column.cards) drawCard(card, parts);
    parts.push("</g>");
  }
  parts.push("</svg>");
  return parts.join("\n");
}

// src/radar/layout.ts
var RADAR = {
  padding: 16,
  radius: 150,
  titleSize: 18,
  titleWeight: 600,
  titlePad: 10,
  labelSize: 13,
  labelWeight: 500,
  /** The labels' distance from the center, as a share of the radius, and a little more (Mermaid's axisLabelFactor and pad). */
  labelFactor: 1.05,
  labelPad: 4,
  legendGap: 24,
  legendRow: 20,
  legendSwatch: 12,
  legendSwatchGap: 6,
  legendSize: 13,
  legendWeight: 400
};
function angleOf(index, count) {
  return 2 * Math.PI * index / count - Math.PI / 2;
}
function layoutRadarDiagram(chart, _options = {}) {
  const R = RADAR;
  const { axes, curves, options } = chart;
  const n = axes.length;
  const radius = R.radius;
  const lineHeight = R.labelSize;
  const ringRadii = Array.from({ length: Math.max(0, Math.ceil(options.ticks)) }, (_, i) => radius * (i + 1) / options.ticks);
  const rings = options.graticule === "polygon" ? ringRadii.map((r13) => axes.map((_, j) => ({ x: r13 * Math.cos(angleOf(j, n)), y: r13 * Math.sin(angleOf(j, n)) }))) : ringRadii;
  let minX = -radius;
  let maxX2 = radius;
  let minY2 = -radius;
  let maxY2 = radius;
  const axisLines = axes.map((axis, i) => {
    const a = angleOf(i, n);
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const end = { x: radius * cos, y: radius * sin };
    const at = radius * R.labelFactor + R.labelPad;
    const x = at * cos;
    const y = at * sin + (sin > 0.01 ? lineHeight / 2 : sin < -0.01 ? -lineHeight / 2 : 0);
    const anchor = cos > 0.01 ? "start" : cos < -0.01 ? "end" : "middle";
    const width2 = measureTextWidth(axis.label, R.labelSize, R.labelWeight);
    const left = anchor === "start" ? x : anchor === "end" ? x - width2 : x - width2 / 2;
    minX = Math.min(minX, left);
    maxX2 = Math.max(maxX2, left + width2);
    minY2 = Math.min(minY2, y - lineHeight / 2);
    maxY2 = Math.max(maxY2, y + lineHeight / 2);
    return { end, label: { text: axis.label, x, y, anchor } };
  });
  const allValues = curves.flatMap((c) => c.values);
  const max = options.max ?? (allValues.length > 0 ? Math.max(...allValues) : options.min);
  const min = options.min;
  const scale = (value) => {
    if (max <= min) return 0;
    const clipped = Math.min(Math.max(value, min), max);
    return radius * (clipped - min) / (max - min);
  };
  const positionedCurves = [];
  curves.forEach((curve, index) => {
    if (n === 0 || curve.values.length !== n) return;
    const points = curve.values.map((v, i) => {
      const r13 = scale(v);
      return { x: r13 * Math.cos(angleOf(i, n)), y: r13 * Math.sin(angleOf(i, n)) };
    });
    positionedCurves.push({ index, label: curve.label, points });
  });
  const legendRows = options.showLegend ? curves : [];
  const legendX = maxX2 + R.legendGap;
  const legendTop = minY2;
  const legendWidth = legendRows.length > 0 ? R.legendSwatch + R.legendSwatchGap + Math.max(...legendRows.map((c) => measureTextWidth(c.label, R.legendSize, R.legendWeight))) : 0;
  if (legendRows.length > 0) {
    maxX2 = legendX + legendWidth;
    maxY2 = Math.max(maxY2, legendTop + legendRows.length * R.legendRow);
  }
  const titleSpace = chart.title ? R.titleSize + R.titlePad * 2 : 0;
  const dx = R.padding - minX;
  const dy = R.padding + titleSpace - minY2;
  const move = (p) => ({ x: p.x + dx, y: p.y + dy });
  const width = maxX2 - minX + R.padding * 2;
  const height = maxY2 - minY2 + R.padding * 2 + titleSpace;
  return {
    width,
    height,
    center: { x: dx, y: dy },
    graticule: options.graticule,
    rings: options.graticule === "polygon" ? rings.map((ring) => ring.map(move)) : rings,
    axes: axisLines.map((a) => ({ end: move(a.end), label: { ...a.label, x: a.label.x + dx, y: a.label.y + dy } })),
    curves: positionedCurves.map((c) => ({ ...c, points: c.points.map(move) })),
    legend: legendRows.map((curve, index) => ({
      index,
      label: curve.label,
      x: legendX + dx,
      y: legendTop + dy + index * R.legendRow + R.legendRow / 2
    })),
    ...chart.title ? { title: { text: chart.title, x: width / 2, y: R.padding + R.titlePad + R.titleSize / 2, anchor: "middle" } } : {}
  };
}

// src/radar/renderer.ts
var CURVE_FILL_OPACITY = 0.5;
var r10 = (n) => String(Math.round(n * 10) / 10);
function closedRoundCurve(points, tension = 0.17) {
  const n = points.length;
  let d = `M${r10(points[0].x)},${r10(points[0].y)}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const c1 = { x: p1.x + (p2.x - p0.x) * tension, y: p1.y + (p2.y - p0.y) * tension };
    const c2 = { x: p2.x - (p3.x - p1.x) * tension, y: p2.y - (p3.y - p1.y) * tension };
    d += ` C${r10(c1.x)},${r10(c1.y)} ${r10(c2.x)},${r10(c2.y)} ${r10(p2.x)},${r10(p2.y)}`;
  }
  return `${d} Z`;
}
var pointList = (points) => points.map((p) => `${r10(p.x)},${r10(p.y)}`).join(" ");
function text4(t, size2, weight, cls) {
  return `<text x="${r10(t.x)}" y="${r10(t.y)}" text-anchor="${t.anchor}" font-size="${size2}" font-weight="${weight}" dy="${TEXT_BASELINE_SHIFT}" class="${cls}">${escapeXml(t.text)}</text>`;
}
function renderRadarSvg(positioned, colors, font = "Inter", transparent = false) {
  const R = RADAR;
  const parts = [];
  const { center } = positioned;
  parts.push(svgOpenTag(positioned.width, positioned.height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push(`<style>
  .radar-ring { fill: none; stroke: var(--_inner-stroke); stroke-width: 1; }
  .radar-axis { stroke: var(--_line); stroke-width: 1; }
  .radar-label { fill: var(--_text); }
  .radar-legend { fill: var(--_text); }
  .radar-title { fill: var(--_text); }
</style>`);
  if (positioned.title) parts.push(text4(positioned.title, R.titleSize, R.titleWeight, "radar-title"));
  for (const ring of positioned.rings) {
    if (typeof ring === "number") {
      parts.push(`<circle cx="${r10(center.x)}" cy="${r10(center.y)}" r="${r10(ring)}" class="radar-ring"/>`);
    } else if (ring.length > 0) {
      parts.push(`<polygon points="${pointList(ring)}" class="radar-ring"/>`);
    }
  }
  for (const axis of positioned.axes) {
    parts.push(`<line x1="${r10(center.x)}" y1="${r10(center.y)}" x2="${r10(axis.end.x)}" y2="${r10(axis.end.y)}" class="radar-axis"/>`);
  }
  const paint = 'fill="var(--_node-fill)" stroke="var(--_node-stroke)"';
  const shapeOf = (curve) => positioned.graticule === "polygon" ? `<polygon points="${pointList(curve.points)}"` : `<path d="${closedRoundCurve(curve.points)}"`;
  for (const curve of positioned.curves) {
    parts.push(`<g class="radar-curve" data-id="curve-${curve.index}">`);
    parts.push(`${shapeOf(curve)} fill="var(--_node-fill)" fill-opacity="${CURVE_FILL_OPACITY}" stroke="none" class="radar-fill"/>`);
    parts.push("</g>");
  }
  for (const curve of positioned.curves) {
    parts.push(`<g class="radar-curve" data-id="curve-${curve.index}">`);
    parts.push(`${shapeOf(curve)} fill="none" stroke="var(--_node-stroke)" stroke-width="2" stroke-linejoin="round" class="radar-line"/>`);
    parts.push("</g>");
  }
  for (const axis of positioned.axes) parts.push(text4(axis.label, R.labelSize, R.labelWeight, "radar-label"));
  for (const item of positioned.legend) {
    parts.push(`<g class="radar-curve" data-id="curve-${item.index}">`);
    parts.push(`<rect x="${r10(item.x)}" y="${r10(item.y - R.legendSwatch / 2)}" width="${R.legendSwatch}" height="${R.legendSwatch}" rx="2" ${paint} stroke-width="2" class="radar-swatch"/>`);
    parts.push("</g>");
    parts.push(text4(
      { text: item.label, x: item.x + R.legendSwatch + R.legendSwatchGap, y: item.y, anchor: "start" },
      R.legendSize,
      R.legendWeight,
      "radar-legend"
    ));
  }
  parts.push("</svg>");
  return parts.join("\n");
}

// src/swimlane/layout.ts
var SWIMLANE = {
  /** Space between a lane's side and its nodes or gutter */
  lanePadding: 20,
  /** Space between the nodes of one layer in one lane */
  nodeSpacing: 28,
  /** Smallest lane, across the flow */
  minLaneSize: 120,
  /** Space around a lane title in its header */
  headerPadding: 10,
  /** Smallest channel between two layers, and between the header and the first layer */
  minChannel: 40,
  /** Distance between two parallel lines in a channel or a gutter */
  track: 10,
  /** Room for a self loop beside its node */
  selfLoop: 16
};
var FLAT_SHAPES = /* @__PURE__ */ new Set(["rectangle", "rounded", "stadium", "subroutine"]);
var EDGE_LABEL_PADDING = 8;
var LABEL_GAP = 6;
var LABEL_MARGIN = 8;
function placeLabels(labels, lines) {
  const sorted = [...labels].sort((a, b) => a.anchor() - b.anchor() || a.key - b.key);
  const placed = [];
  const centers = /* @__PURE__ */ new Map();
  for (const label of sorted) {
    const own = label.anchor();
    const half = label.width / 2;
    const blocks = [
      ...lines.filter((l) => l.route !== label.route && Math.abs(l.u - own) >= 0.5).map((l) => [l.u, l.u]),
      ...placed
    ];
    const free = (c) => blocks.every(([lo, hi]) => c + half + LABEL_GAP <= lo + 0.5 || c - half - LABEL_GAP >= hi - 0.5);
    const candidates = [own, ...blocks.flatMap(([lo, hi]) => [lo - half - LABEL_GAP, hi + half + LABEL_GAP])];
    const best = candidates.filter(free).sort((a, b) => Math.abs(a - own) - Math.abs(b - own) || b - a)[0];
    placed.push([best - half, best + half]);
    centers.set(label, best);
  }
  return centers;
}
function layoutSwimlaneDiagram(diagram, options = {}) {
  const padding = options.padding ?? 40;
  const nodeSpacing = options.nodeSpacing ?? SWIMLANE.nodeSpacing;
  const vertical = diagram.direction === "TB" || diagram.direction === "BT";
  const flipped = diagram.direction === "BT" || diagram.direction === "RL";
  const graph = diagram.graph;
  const T = SWIMLANE.track;
  const drawn = graph.edges.map((edge, index) => ({ edge, index })).filter(({ edge }) => graph.nodes.has(edge.source) && graph.nodes.has(edge.target));
  const flowOrder = /* @__PURE__ */ new Map();
  for (const { edge } of drawn) {
    for (const id of [edge.source, edge.target]) {
      if (!flowOrder.has(id)) flowOrder.set(id, graph.nodes.get(id));
    }
  }
  for (const [id, node] of graph.nodes) if (!flowOrder.has(id)) flowOrder.set(id, node);
  const elkGraph = {
    ...graph,
    nodes: flowOrder,
    direction: vertical ? "TB" : "LR",
    subgraphs: [],
    edges: drawn.map(({ edge }) => edge),
    linkStyles: /* @__PURE__ */ new Map()
  };
  const elk2 = layoutGraphSync(elkGraph, options, { "elk.layered.cycleBreaking.strategy": "DEPTH_FIRST" });
  const laneOf = /* @__PURE__ */ new Map();
  diagram.lanes.forEach((lane, index) => lane.nodeIds.forEach((id) => laneOf.set(id, index)));
  const items = /* @__PURE__ */ new Map();
  for (const node of elk2.nodes) {
    const lane = laneOf.get(node.id);
    if (lane === void 0) continue;
    items.set(node.id, {
      node,
      lane,
      layer: 0,
      elkCross: vertical ? node.x + node.width / 2 : node.y + node.height / 2,
      cu: vertical ? node.width : node.height,
      cv: vertical ? node.height : node.width,
      relU: 0,
      u: 0,
      v: 0
    });
  }
  const flowStart = (it) => vertical ? it.node.y : it.node.x;
  let layerCount = 0;
  let layerEnd = -Infinity;
  for (const it of [...items.values()].sort((a, b) => flowStart(a) - flowStart(b))) {
    if (flowStart(it) >= layerEnd) {
      layerCount++;
      layerEnd = flowStart(it) + it.cv;
    } else {
      layerEnd = Math.max(layerEnd, flowStart(it) + it.cv);
    }
    it.layer = layerCount - 1;
  }
  const rows = /* @__PURE__ */ new Map();
  const rowKey = (lane, layer) => `${lane}:${layer}`;
  for (const it of items.values()) {
    const key = rowKey(it.lane, it.layer);
    rows.set(key, [...rows.get(key) ?? [], it]);
  }
  const contentWidth = diagram.lanes.map(() => 0);
  for (const row of rows.values()) {
    row.sort((a, b) => a.elkCross - b.elkCross);
    const width = row.reduce((sum, it) => sum + it.cu, 0) + nodeSpacing * (row.length - 1);
    contentWidth[row[0].lane] = Math.max(contentWidth[row[0].lane], width);
  }
  for (const row of rows.values()) {
    const lane = row[0].lane;
    const width = row.reduce((sum, it) => sum + it.cu, 0) + nodeSpacing * (row.length - 1);
    let u2 = (contentWidth[lane] - width) / 2;
    for (const it of row) {
      it.relU = u2;
      u2 += it.cu + nodeSpacing;
    }
  }
  const layerSize = Array.from({ length: layerCount }, () => 0);
  for (const it of items.values()) layerSize[it.layer] = Math.max(layerSize[it.layer], it.cv);
  const crossKey = (it) => it.lane * 1e6 + it.relU;
  const labelSize = (text7) => {
    const metrics = measureMultilineText(text7, FONT_SIZES.edgeLabel, FONT_WEIGHTS.edgeLabel);
    const width = metrics.width + 2 * EDGE_LABEL_PADDING;
    const height = metrics.height + 2 * EDGE_LABEL_PADDING;
    return vertical ? { width, height } : { width: height, height: width };
  };
  const ports = /* @__PURE__ */ new Map();
  const usePort = (it, edge, side, key) => {
    const list = ports.get(it.node.id) ?? [];
    list.push({ edge, side, key });
    ports.set(it.node.id, list);
  };
  const portOffset = /* @__PURE__ */ new Map();
  const portU = (it, edge, side) => it.u + it.cu / 2 + (portOffset.get(`${it.node.id}|${edge}|${side}`) ?? 0);
  const relPortU = (it, edge, side) => it.relU + it.cu / 2 + (portOffset.get(`${it.node.id}|${edge}|${side}`) ?? 0);
  const gutterSlots = diagram.lanes.map(() => []);
  const gutterU = diagram.lanes.map(() => []);
  const channelStart = /* @__PURE__ */ new Map();
  const channelLabelSpace = /* @__PURE__ */ new Map();
  const channelLabels = /* @__PURE__ */ new Map();
  const placedLabels = /* @__PURE__ */ new Map();
  const trackV = (channel, track) => channelStart.get(channel) + (channelLabelSpace.get(channel) ?? 0) + (track + 1) * T;
  const top = (it) => it.v;
  const bottom = (it) => it.v + it.cv;
  const centerV = (it) => it.v + it.cv / 2;
  const blocked = (lane, u2, fromLayer, toLayer) => [...items.values()].some((it) => it.lane === lane && it.layer > fromLayer && it.layer < toLayer && u2 > it.relU - 4 && u2 < it.relU + it.cu + 4);
  const routes = [];
  const pending = [];
  for (const { edge, index } of drawn) {
    const s = items.get(edge.source);
    const t = items.get(edge.target);
    if (!s || !t) continue;
    const route = { edgeIndex: index, points: [], hsegs: [] };
    const label = edge.label ? { text: edge.label, ...labelSize(edge.label) } : void 0;
    routes.push(route);
    if (s === t) {
      const right = () => s.u + s.cu;
      const c = () => centerV(s);
      route.points = [
        () => ({ x: right(), y: c() - 8 }),
        () => ({ x: right() + SWIMLANE.selfLoop, y: c() - 8 }),
        () => ({ x: right() + SWIMLANE.selfLoop, y: c() + 8 }),
        () => ({ x: right(), y: c() + 8 })
      ];
      if (label) route.label = { ...label, at: () => ({ x: right() + SWIMLANE.selfLoop + label.width / 2 + 4, y: c() }) };
      continue;
    }
    if (s.layer === t.layer) {
      const [lo, hi] = crossKey(s) < crossKey(t) ? [s, t] : [t, s];
      const between = [...items.values()].some((it) => it.layer === s.layer && it !== s && it !== t && crossKey(it) > crossKey(lo) && crossKey(it) < crossKey(hi));
      if (!between) {
        const rightward = crossKey(s) < crossKey(t);
        const v2 = () => (Math.max(top(s), top(t)) + Math.min(bottom(s), bottom(t))) / 2;
        const su = () => rightward ? s.u + s.cu : s.u;
        const tu = () => rightward ? t.u : t.u + t.cu;
        route.points = [() => ({ x: su(), y: v2() }), () => ({ x: tu(), y: v2() })];
        if (label) route.label = { ...label, at: () => ({ x: (su() + tu()) / 2, y: v2() }) };
        continue;
      }
      usePort(s, index, "bottom", crossKey(t));
      usePort(t, index, "bottom", crossKey(s));
      const h = { channel: s.layer, from: () => portU(s, index, "bottom"), to: () => portU(t, index, "bottom"), track: 0 };
      route.hsegs = [h];
      route.points = [
        () => ({ x: h.from(), y: bottom(s) }),
        () => ({ x: h.from(), y: trackV(h.channel, h.track) }),
        () => ({ x: h.to(), y: trackV(h.channel, h.track) }),
        () => ({ x: h.to(), y: bottom(t) })
      ];
      if (label) addChannelLabel(route, label, s.layer, () => h.from(), t);
      continue;
    }
    usePort(s, index, "bottom", s.layer < t.layer ? crossKey(t) : Infinity);
    usePort(t, index, "top", s.layer < t.layer ? crossKey(s) : Infinity);
    if (s.layer < t.layer) {
      pending.push(() => {
        const from = () => portU(s, index, "bottom");
        const to = () => portU(t, index, "top");
        const adjacent = t.layer === s.layer + 1;
        const freeAtSource = !blocked(s.lane, relPortU(s, index, "bottom"), s.layer, t.layer);
        const freeAtTarget = !blocked(t.lane, relPortU(t, index, "top"), s.layer, t.layer);
        if (adjacent || freeAtSource || freeAtTarget) {
          const channel = adjacent || !freeAtSource ? s.layer : t.layer - 1;
          const h = { channel, from, to, track: 0 };
          route.hsegs = [h];
          route.points = [
            () => ({ x: from(), y: bottom(s) }),
            () => ({ x: from(), y: trackV(h.channel, h.track) }),
            () => ({ x: to(), y: trackV(h.channel, h.track) }),
            () => ({ x: to(), y: top(t) })
          ];
        } else {
          routeByGutter(route, s, t, index, from, to);
        }
        if (label) addChannelLabel(route, label, s.layer, from, t);
      });
    } else {
      routeByGutter(route, s, t, index, () => portU(s, index, "bottom"), () => portU(t, index, "top"), label);
    }
  }
  function routeByGutter(route, s, t, index, from, to, label) {
    const slot = gutterSlots[s.lane].length;
    gutterSlots[s.lane].push({ width: label ? Math.max(T, label.width + 8) : T });
    const g = () => gutterU[s.lane][slot];
    const out = { channel: s.layer, from, to: g, track: 0 };
    const back = { channel: t.layer - 1, from: g, to, track: 0 };
    route.hsegs = [out, back];
    route.points = [
      () => ({ x: from(), y: bottom(s) }),
      () => ({ x: from(), y: trackV(out.channel, out.track) }),
      () => ({ x: g(), y: trackV(out.channel, out.track) }),
      () => ({ x: g(), y: trackV(back.channel, back.track) }),
      () => ({ x: to(), y: trackV(back.channel, back.track) }),
      () => ({ x: to(), y: top(t) })
    ];
    if (label) {
      route.label = {
        ...label,
        at: () => {
          const u2 = g();
          const ends = [trackV(out.channel, out.track), trackV(back.channel, back.track)];
          const [lo, hi] = [Math.min(...ends), Math.max(...ends)];
          const half = label.height / 2 + LABEL_MARGIN;
          const crossings = [];
          for (const r13 of routes) {
            if (r13 === route) continue;
            const pts = r13.points.map((p) => p());
            for (let i = 1; i < pts.length; i++) {
              const [a, b] = [pts[i - 1], pts[i]];
              const across = Math.abs(a.y - b.y) < 0.5;
              if (across && Math.min(a.x, b.x) < u2 + label.width / 2 && Math.max(a.x, b.x) > u2 - label.width / 2) crossings.push(a.y);
            }
          }
          const mid = (lo + hi) / 2;
          const free = (v2) => v2 - half >= lo - 0.5 && v2 + half <= hi + 0.5 && crossings.every((c) => Math.abs(c - v2) >= half - 0.5);
          const best = [mid, ...crossings.flatMap((c) => [c - half, c + half])].filter(free).sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid))[0];
          return { x: u2, y: best ?? mid };
        }
      };
    }
  }
  function addChannelLabel(route, label, channel, at, t) {
    channelLabelSpace.set(channel, Math.max(channelLabelSpace.get(channel) ?? 0, label.height + 2 * LABEL_MARGIN));
    const entry = { route, width: label.width, anchor: at, key: crossKey(t) };
    channelLabels.set(channel, [...channelLabels.get(channel) ?? [], entry]);
    route.label = {
      ...label,
      at: () => ({ x: labelCenters(channel).get(entry), y: channelStart.get(channel) + channelLabelSpace.get(channel) / 2 })
    };
  }
  function labelCenters(channel) {
    const known = placedLabels.get(channel);
    if (known) return known;
    const v0 = channelStart.get(channel);
    const v1 = v0 + channelLabelSpace.get(channel);
    const lines = [];
    for (const r13 of routes) {
      const pts = r13.points.map((p) => p());
      for (let i = 1; i < pts.length; i++) {
        const [a, b] = [pts[i - 1], pts[i]];
        if (Math.abs(a.x - b.x) < 0.5 && Math.min(a.y, b.y) < v1 && Math.max(a.y, b.y) > v0) lines.push({ route: r13, u: a.x });
      }
    }
    const centers = placeLabels(channelLabels.get(channel), lines);
    placedLabels.set(channel, centers);
    return centers;
  }
  for (const [id, list] of ports) {
    const it = items.get(id);
    for (const side of ["top", "bottom"]) {
      const here = list.filter((p) => p.side === side).sort((a, b) => a.key - b.key);
      if (here.length < 2 || !FLAT_SHAPES.has(it.node.shape)) continue;
      const step = Math.min(14, it.cu * 0.6 / (here.length - 1));
      here.forEach((p, i) => portOffset.set(`${id}|${p.edge}|${side}`, (i - (here.length - 1) / 2) * step));
    }
  }
  pending.forEach((decide) => decide());
  const titles = diagram.lanes.map((lane) => lane.label ? measureMultilineText(lane.label, FONT_SIZES.groupHeader, FONT_WEIGHTS.groupHeader) : { width: 0, height: 0 });
  const titleHeight = Math.max(FONT_SIZES.groupHeader, ...titles.map((t) => t.height));
  const headerSize = diagram.lanes.length > 0 ? titleHeight + 2 * SWIMLANE.headerPadding : 0;
  const P = SWIMLANE.lanePadding;
  const laneLeft = [];
  const laneSize = [];
  let u = padding;
  diagram.lanes.forEach((_, lane) => {
    const gutter = gutterSlots[lane].reduce((sum, slot) => sum + slot.width, 0);
    const size2 = Math.max(
      SWIMLANE.minLaneSize,
      titles[lane].width + 2 * SWIMLANE.headerPadding,
      2 * P + contentWidth[lane] + (gutter > 0 ? gutter + P / 2 : 0)
    );
    laneLeft.push(u);
    laneSize.push(size2);
    const room = size2 - 2 * P - (gutter > 0 ? gutter + P / 2 : 0);
    const contentLeft = u + P + (room - contentWidth[lane]) / 2;
    for (const it of items.values()) if (it.lane === lane) it.u = contentLeft + it.relU;
    let g = u + size2 - P / 2 - gutter;
    gutterU[lane] = gutterSlots[lane].map((slot) => {
      const center = g + slot.width / 2;
      g += slot.width;
      return center;
    });
    u += size2;
  });
  const totalU = u + padding;
  const byChannel = /* @__PURE__ */ new Map();
  for (const route of routes) for (const h of route.hsegs) byChannel.set(h.channel, [...byChannel.get(h.channel) ?? [], h]);
  const trackCount = /* @__PURE__ */ new Map();
  for (const [channel, segs] of byChannel) {
    const ends = [];
    const span = (h) => [Math.min(h.from(), h.to()), Math.max(h.from(), h.to())];
    const across = segs.filter((h) => span(h)[1] - span(h)[0] > 0.5);
    for (const h of across.sort((a, b) => span(a)[0] - span(b)[0])) {
      const [lo, hi] = span(h);
      let track = ends.findIndex((end) => end + T / 2 <= lo);
      if (track < 0) track = ends.push(hi) - 1;
      else ends[track] = hi;
      h.track = track;
    }
    trackCount.set(channel, ends.length);
  }
  const channelSize = (channel) => Math.max(SWIMLANE.minChannel, (channelLabelSpace.get(channel) ?? 0) + ((trackCount.get(channel) ?? 0) + 1) * T + T);
  const bodyStart = padding + headerSize;
  let v = bodyStart;
  channelStart.set(-1, v);
  v += channelSize(-1);
  const layerStart = [];
  for (let layer = 0; layer < layerCount; layer++) {
    layerStart.push(v);
    v += layerSize[layer];
    channelStart.set(layer, v);
    v += channelSize(layer);
  }
  const bodyEnd = v;
  for (const it of items.values()) it.v = layerStart[it.layer] + (layerSize[it.layer] - it.cv) / 2;
  const flipV = (value) => flipped ? bodyStart + bodyEnd - value : value;
  const toXY = (p) => {
    const fv = flipV(p.y);
    return vertical ? { x: p.x, y: fv } : { x: fv, y: p.x };
  };
  const nodes = [...items.values()].map((it) => {
    const vTop = flipped ? bodyStart + bodyEnd - (it.v + it.cv) : it.v;
    return vertical ? { ...it.node, x: it.u, y: vTop, width: it.cu, height: it.cv } : { ...it.node, x: vTop, y: it.u, width: it.cv, height: it.cu };
  });
  const edges = routes.map((route) => {
    const edge = graph.edges[route.edgeIndex];
    const style = { ...graph.linkStyles.get("default") ?? {}, ...graph.linkStyles.get(route.edgeIndex) ?? {} };
    return {
      source: edge.source,
      target: edge.target,
      label: edge.label,
      style: edge.style,
      hasArrowStart: edge.hasArrowStart,
      hasArrowEnd: edge.hasArrowEnd,
      startKind: edge.startKind,
      endKind: edge.endKind,
      points: simplify(route.points.map((point) => toXY(point()))),
      labelPosition: route.label ? toXY(route.label.at()) : void 0,
      inlineStyle: Object.keys(style).length > 0 ? style : void 0
    };
  });
  const lanes = diagram.lanes.map((lane, index) => {
    const band = { u: laneLeft[index], v: padding, cu: laneSize[index], cv: bodyEnd - padding };
    return vertical ? {
      id: lane.id,
      label: lane.label,
      x: band.u,
      y: band.v,
      width: band.cu,
      height: band.cv,
      header: { x: band.u, y: padding, width: band.cu, height: headerSize }
    } : {
      id: lane.id,
      label: lane.label,
      x: band.v,
      y: band.u,
      width: band.cv,
      height: band.cu,
      header: { x: padding, y: band.u, width: headerSize, height: band.cu }
    };
  });
  const totalV = bodyEnd + padding;
  return {
    direction: diagram.direction,
    width: vertical ? totalU : totalV,
    height: vertical ? totalV : totalU,
    lanes,
    nodes,
    edges,
    laneOf
  };
}
function simplify(points) {
  const out = [];
  for (const p of points) {
    const last = out[out.length - 1];
    if (last && Math.abs(last.x - p.x) < 0.01 && Math.abs(last.y - p.y) < 0.01) continue;
    const before = out[out.length - 2];
    if (last && before) {
      const straight = Math.abs(before.x - last.x) < 0.01 && Math.abs(last.x - p.x) < 0.01 || Math.abs(before.y - last.y) < 0.01 && Math.abs(last.y - p.y) < 0.01;
      if (straight) out.pop();
    }
    out.push(p);
  }
  return out;
}

// src/swimlane/renderer.ts
var BODY_OPACITY = 0.35;
function renderSwimlaneSvg(diagram, colors, font = "Inter", transparent = false) {
  const vertical = diagram.direction === "TB" || diagram.direction === "BT";
  const under = [];
  const over = [];
  diagram.lanes.forEach((lane, index) => {
    const open = `<g class="swimlane-lane" data-id="lane-${index}" data-lane="${escapeXml(lane.id)}" data-label="${escapeXml(lane.label)}">`;
    const h = lane.header;
    const band = [
      open,
      `  <rect x="${lane.x}" y="${lane.y}" width="${lane.width}" height="${lane.height}" rx="0" ry="0" fill="var(--_node-fill)" fill-opacity="${BODY_OPACITY}" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`,
      `  <rect x="${h.x}" y="${h.y}" width="${h.width}" height="${h.height}" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${STROKE_WIDTHS.outerBox}" />`
    ];
    if (lane.label) {
      const cx = h.x + h.width / 2;
      const cy = h.y + h.height / 2;
      const title = renderMultilineText(
        lane.label,
        cx,
        cy,
        FONT_SIZES.groupHeader,
        // The title names who owns the lane's steps, so it takes the node text's color, not a subgraph header's fainter one
        `text-anchor="middle" font-size="${FONT_SIZES.groupHeader}" font-weight="${FONT_WEIGHTS.groupHeader}" fill="var(--_text)" class="swimlane-title"`
      );
      band.push(vertical ? `  ${title}` : `  <g transform="rotate(-90 ${cx} ${cy})">${title}</g>`);
    }
    band.push("</g>");
    under.push(band.join("\n"));
  });
  const nodesByLane = diagram.lanes.map(() => []);
  for (const node of diagram.nodes) {
    const index = diagram.laneOf.get(node.id);
    if (index === void 0) continue;
    nodesByLane[index].push(renderNode(node, font));
  }
  nodesByLane.forEach((nodes, index) => {
    if (nodes.length === 0) return;
    over.push([`<g class="swimlane-lane" data-id="lane-${index}">`, ...nodes, "</g>"].join("\n"));
  });
  return renderSvg(
    { width: diagram.width, height: diagram.height, nodes: [], edges: diagram.edges, groups: [] },
    colors,
    font,
    transparent,
    { under, over }
  );
}

// src/treeview/layout.ts
var TREEVIEW = {
  fontSize: FONT_SIZES.nodeLabel,
  weight: 400,
  directoryWeight: 700,
  /** Mermaid's rowIndent: from a parent's stem to its child's row */
  rowIndent: 10,
  /** Mermaid's paddingX and paddingY: around a name in its row */
  paddingX: 5,
  paddingY: 5,
  /** Between the widest name and the description column */
  descriptionGap: 16,
  /** A highlight box's inset from its row's top and bottom, how far it runs past everything, and its corner */
  highlightInset: 1,
  highlightOverhang: 8,
  highlightRadius: 3
};
function layoutTreeViewDiagram(diagram, options = {}) {
  const T = TREEVIEW;
  const padding = options.padding ?? 40;
  const rowHeight = measureMultilineText("M", T.fontSize, T.weight).height + 2 * T.paddingY;
  let top = padding;
  let right = padding;
  const pending = [];
  const branches = diagram.roots.map((root) => {
    const branch = { rows: [], lines: [] };
    const place = (node, depth) => {
      const x = padding + depth * (T.rowIndent + T.paddingX);
      const y = top;
      top += rowHeight;
      const text7 = node.directory ? `${node.name}/` : node.name;
      const width2 = measureTextWidth(text7, T.fontSize, node.directory ? T.directoryWeight : T.weight);
      const row = { label: { text: text7, x: x + T.paddingX, y: y + rowHeight / 2 }, directory: node.directory };
      branch.rows.push(row);
      pending.push({ row, node, x, y });
      right = Math.max(right, x + T.paddingX + width2);
      let lastChildMiddle;
      for (const child of node.children) {
        const at = place(child, depth + 1);
        const middle = at.y + rowHeight / 2;
        branch.lines.push({ x1: at.x - T.rowIndent, y1: middle, x2: at.x, y2: middle });
        lastChildMiddle = middle;
      }
      if (lastChildMiddle !== void 0) {
        const stem = x + T.paddingX;
        branch.lines.push({ x1: stem, y1: y + rowHeight, x2: stem, y2: lastChildMiddle + 0.5 });
      }
      return { x, y };
    };
    place(root, 0);
    return branch;
  });
  const column = right + T.descriptionGap;
  let contentRight = right;
  for (const { row, node } of pending) {
    if (!node.description) continue;
    row.description = { text: node.description, x: column, y: row.label.y };
    contentRight = Math.max(contentRight, column + measureTextWidth(node.description, T.fontSize, T.weight));
  }
  contentRight += T.paddingX;
  for (const { row, node, x, y } of pending) {
    if (!node.highlight) continue;
    row.highlight = {
      x,
      y: y + T.highlightInset,
      width: contentRight + T.highlightOverhang - x,
      height: rowHeight - 2 * T.highlightInset
    };
  }
  const anyHighlight = pending.some((p) => p.node.highlight);
  const width = (anyHighlight ? contentRight + T.highlightOverhang : contentRight) + padding;
  return { width, height: top + padding, branches };
}

// src/treeview/renderer.ts
var r11 = (n) => String(Math.round(n * 10) / 10);
function text5(t, cls, extra = "") {
  return `<text x="${r11(t.x)}" y="${r11(t.y)}" font-size="${TREEVIEW.fontSize}" dy="${TEXT_BASELINE_SHIFT}" xml:space="preserve" class="${cls}"${extra}>${escapeXml(t.text)}</text>`;
}
function renderTreeViewSvg(positioned, colors, font = "Inter", transparent = false) {
  const T = TREEVIEW;
  const parts = [];
  parts.push(svgOpenTag(positioned.width, positioned.height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push(`<style>
  .treeview-name { fill: var(--_text); }
  .treeview-description { fill: var(--_text-sec); }
</style>`);
  positioned.branches.forEach((branch, index) => {
    parts.push(`<g class="treeview-branch" data-id="branch-${index}">`);
    for (const row of branch.rows) {
      const h = row.highlight;
      if (!h) continue;
      parts.push(`<rect x="${r11(h.x)}" y="${r11(h.y)}" width="${r11(h.width)}" height="${r11(h.height)}" rx="${T.highlightRadius}" fill="color-mix(in srgb, var(--_arrow) 15%, var(--bg))" stroke="var(--_arrow)" stroke-width="1" class="treeview-highlight"/>`);
    }
    for (const l of branch.lines) {
      parts.push(`<line x1="${r11(l.x1)}" y1="${r11(l.y1)}" x2="${r11(l.x2)}" y2="${r11(l.y2)}" stroke="var(--_node-stroke)" stroke-width="1" class="treeview-line"/>`);
    }
    for (const row of branch.rows) {
      parts.push(text5(
        row.label,
        row.directory ? "treeview-name treeview-directory" : "treeview-name",
        ` font-weight="${row.directory ? T.directoryWeight : T.weight}"`
      ));
      if (row.description) parts.push(text5(row.description, "treeview-description", ' font-style="italic"'));
    }
    parts.push("</g>");
  });
  parts.push("</svg>");
  return parts.join("\n");
}

// src/ishikawa/layout.ts
var ISHIKAWA = {
  fontSize: FONT_SIZES.nodeLabel,
  headWeight: 600,
  causeWeight: 500,
  subWeight: 400,
  /** Mermaid's SPINE_BASE_LENGTH: a side's bone length to share out, halved */
  spineBase: 250,
  /** Mermaid's ANGLE: the main bones' slant from the spine */
  angle: 82 * Math.PI / 180,
  /** Mermaid's BONE_STUB, BONE_BASE and BONE_PER_CHILD: a horizontal bone's length */
  boneStub: 30,
  boneBase: 60,
  bonePerChild: 5,
  /** The shortest bone of a main cause without causes under it */
  minBone: 30,
  /** Mermaid's gap between the head and the first pair */
  headGap: 20,
  /** Between a pair and the next one */
  pairGap: 12,
  /** Widths names are wrapped to; Mermaid wraps the head's at about 110px */
  headWrap: 110,
  labelWrap: 160,
  /** Mermaid's padding of a main cause's box, across and down */
  boxPadX: 20,
  boxPadY: 3,
  /** Between a name and the end of its bone */
  labelGap: 4,
  /** Between rows along a main bone, beyond the tallest name */
  rowGap: 8,
  /** An arrowhead's length and half its width, on a main bone and on the others */
  mainArrow: { length: 10, halfWidth: 4 },
  subArrow: { length: 7, halfWidth: 2.5 }
};
var COS_A = Math.cos(ISHIKAWA.angle);
var SIN_A = Math.sin(ISHIKAWA.angle);
function nameLines(text7, width, weight) {
  const source = text7.replace(/<br\s*\/?>/gi, "\n");
  const wrap2 = (w) => wrapText(source, w, ISHIKAWA.fontSize, weight);
  const lines = wrap2(width);
  if (lines.length <= source.split("\n").length) return lines;
  let low = width / lines.length;
  let high = width;
  while (high - low > 1) {
    const mid = (low + high) / 2;
    if (wrap2(mid).length <= lines.length) high = mid;
    else low = mid;
  }
  return wrap2(high);
}
function textWidth(lines, weight) {
  return Math.max(0, ...lines.map((line2) => measureTextWidth(line2, ISHIKAWA.fontSize, weight)));
}
var lerp = (a, b, t) => a + (b - a) * t;
function arrow2(x, y, dx, dy, size2) {
  const length = Math.hypot(dx, dy) || 1;
  const ux = dx / length;
  const uy = dy / length;
  const bx = x - ux * size2.length;
  const by = y - uy * size2.length;
  return {
    points: [
      { x, y },
      { x: bx - uy * size2.halfWidth, y: by + ux * size2.halfWidth },
      { x: bx + uy * size2.halfWidth, y: by - ux * size2.halfWidth }
    ]
  };
}
function flatten(children, direction) {
  const entries = [];
  const order = [];
  const walk = (nodes, parentIndex, depth) => {
    const ordered = direction === -1 ? [...nodes].reverse() : nodes;
    for (const node of ordered) {
      const index = entries.length;
      entries.push({ node, lines: nameLines(node.text, ISHIKAWA.labelWrap, ISHIKAWA.subWeight), depth, parentIndex });
      if (depth % 2 === 0) {
        order.push(index);
        walk(node.children, index, depth + 1);
      } else {
        walk(node.children, index, depth + 1);
        order.push(index);
      }
    }
  };
  walk(children, -1, 2);
  return { entries, order };
}
function countUnder(node) {
  return node.children.reduce((sum, child) => sum + 1 + countUnder(child), 0);
}
function sideLength(causes, share, direction) {
  const minRow = ISHIKAWA.fontSize * 2;
  let length = share;
  for (const cause of causes) {
    const { entries } = flatten(cause.children, direction);
    if (entries.length === 0) continue;
    const lineHeight = ISHIKAWA.fontSize * LINE_HEIGHT_RATIO;
    const tallest = Math.max(...entries.map((e) => e.lines.length * lineHeight));
    const row = Math.max(minRow, tallest + ISHIKAWA.rowGap);
    length = Math.max(length, (entries.length + 1) * row / SIN_A);
  }
  return length;
}
function layoutCause(cause, startX, startY, direction, length) {
  const I = ISHIKAWA;
  const lineHeight = I.fontSize * LINE_HEIGHT_RATIO;
  const children = cause.children;
  const lineLength = children.length > 0 ? length : Math.max(I.minBone, length * 0.2);
  const dx = -COS_A * lineLength;
  const dy = SIN_A * lineLength * direction;
  const endX = startX + dx;
  const endY = startY + dy;
  const bones = [{ x1: startX, y1: startY, x2: endX, y2: endY, width: 2 }];
  const arrows = [arrow2(startX, startY, -dx, -dy, I.mainArrow)];
  const lines = nameLines(cause.text, I.labelWrap, I.causeWeight);
  const width = textWidth(lines, I.causeWeight) + 2 * I.boxPadX;
  const height = lines.length * lineHeight + 2 * I.boxPadY;
  const boxY = direction === 1 ? endY : endY - height;
  const box2 = { x: endX - width / 2, y: boxY, width, height };
  const label = { lines, x: endX, y: boxY + I.boxPadY + lineHeight / 2, anchor: "middle", lineHeight };
  const { entries, order } = flatten(children, direction);
  const ys = new Array(entries.length);
  order.forEach((entryIndex, slot) => {
    ys[entryIndex] = startY + dy * ((slot + 1) / (entries.length + 1));
  });
  const parents = /* @__PURE__ */ new Map();
  parents.set(-1, { x0: startX, y0: startY, x1: endX, y1: endY, childCount: children.length, drawn: 0 });
  const subLabels = [];
  entries.forEach((entry, i) => {
    const y = ys[i];
    const parent = parents.get(entry.parentIndex);
    const childCount = entry.node.children.length;
    let x0;
    let y0;
    let x1;
    if (entry.depth % 2 === 0) {
      const parentDy = parent.y1 - parent.y0;
      x0 = lerp(parent.x0, parent.x1, parentDy ? (y - parent.y0) / parentDy : 0.5);
      y0 = y;
      x1 = x0 - (childCount > 0 ? I.boneBase + childCount * I.bonePerChild : I.boneStub);
      bones.push({ x1: x0, y1: y, x2: x1, y2: y, width: 1 });
      arrows.push(arrow2(x0, y, 1, 0, I.subArrow));
    } else {
      const k = parent.drawn++;
      x0 = lerp(parent.x0, parent.x1, (parent.childCount - k) / (parent.childCount + 1));
      y0 = parent.y0;
      x1 = x0 - COS_A * ((y - y0) / (SIN_A * direction));
      bones.push({ x1: x0, y1: y0, x2: x1, y2: y, width: 1 });
      arrows.push(arrow2(x0, y0, x0 - x1, y0 - y, I.subArrow));
    }
    subLabels.push({
      lines: entry.lines,
      x: x1 - I.labelGap,
      y: y - (entry.lines.length - 1) * lineHeight / 2,
      anchor: "end",
      lineHeight
    });
    if (childCount > 0) parents.set(i, { x0, y0, x1, y1: y, childCount, drawn: 0 });
  });
  return { bones, arrows, box: box2, label, subLabels };
}
function textBounds(t, weight) {
  const width = textWidth(t.lines, weight);
  const left = t.anchor === "end" ? t.x - width : t.anchor === "middle" ? t.x - width / 2 : t.x;
  return { left, right: left + width, top: t.y - t.lineHeight / 2, bottom: t.y + (t.lines.length - 0.5) * t.lineHeight };
}
function causeBounds(c) {
  const xs = [c.box.x, c.box.x + c.box.width];
  const ys = [c.box.y, c.box.y + c.box.height];
  for (const b of c.bones) xs.push(b.x1, b.x2), ys.push(b.y1, b.y2);
  for (const a of c.arrows) for (const p of a.points) xs.push(p.x), ys.push(p.y);
  for (const t of c.subLabels) {
    const b = textBounds(t, ISHIKAWA.subWeight);
    xs.push(b.left, b.right);
    ys.push(b.top, b.bottom);
  }
  return { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) };
}
function shiftText(t, dx, dy) {
  t.x += dx;
  t.y += dy;
}
function shiftCause(c, dx, dy) {
  c.box.x += dx;
  c.box.y += dy;
  for (const b of c.bones) b.x1 += dx, b.x2 += dx, b.y1 += dy, b.y2 += dy;
  for (const a of c.arrows) for (const p of a.points) p.x += dx, p.y += dy;
  shiftText(c.label, dx, dy);
  for (const t of c.subLabels) shiftText(t, dx, dy);
}
function layoutIshikawaDiagram(diagram, options = {}) {
  const I = ISHIKAWA;
  const padding = options.padding ?? 40;
  const lineHeight = I.fontSize * LINE_HEIGHT_RATIO;
  const root = diagram.root;
  const headLines = nameLines(root.text, I.headWrap, I.headWeight);
  const headTextWidth = textWidth(headLines, I.headWeight);
  const headTextHeight = headLines.length * lineHeight;
  const headWidth = Math.max(60, headTextWidth + 6);
  const headHeight = Math.max(40, headTextHeight * 2 + 40);
  const head = {
    x: 0,
    y: 0,
    width: headWidth,
    height: headHeight,
    label: {
      lines: headLines,
      x: headWidth / 2 + 3,
      y: -headTextHeight / 2 + lineHeight / 2,
      anchor: "middle",
      lineHeight
    }
  };
  const causes = root.children;
  const upper = causes.filter((_, i) => i % 2 === 0);
  const lower = causes.filter((_, i) => i % 2 === 1);
  const upperCount = upper.reduce((sum, c) => sum + countUnder(c), 0);
  const lowerCount = lower.reduce((sum, c) => sum + countUnder(c), 0);
  let upperShare = I.spineBase;
  let lowerShare = I.spineBase;
  if (upperCount + lowerCount > 0) {
    const pool = I.spineBase * 2;
    const least = I.spineBase * 0.3;
    upperShare = Math.max(least, pool * (upperCount / (upperCount + lowerCount)));
    lowerShare = Math.max(least, pool * (lowerCount / (upperCount + lowerCount)));
  }
  const upperLength = sideLength(upper, upperShare, -1);
  const lowerLength = sideLength(lower, lowerShare, 1);
  const positioned = [];
  let boundary = -I.headGap;
  let spineLeft = 0;
  for (let p = 0; p * 2 < causes.length; p++) {
    const pair = [];
    const above = causes[p * 2];
    pair.push(layoutCause(above, 0, 0, -1, upperLength));
    const below = causes[p * 2 + 1];
    if (below) pair.push(layoutCause(below, 0, 0, 1, lowerLength));
    const bounds = pair.map(causeBounds);
    const right2 = Math.max(0, ...bounds.map((b) => b.right));
    const shift = boundary - right2;
    for (const c of pair) shiftCause(c, shift, 0);
    const left2 = Math.min(...bounds.map((b) => b.left)) + shift;
    boundary = left2 - I.pairGap;
    spineLeft = left2;
    positioned.push(...pair);
  }
  const spine = causes.length > 0 ? { x1: spineLeft, y1: 0, x2: 0, y2: 0, width: 2 } : void 0;
  const all = positioned.map(causeBounds);
  const headText = textBounds(head.label, I.headWeight);
  const left = Math.min(0, spineLeft, ...all.map((b) => b.left));
  const right = Math.max(headWidth * 1.2, headText.right, ...all.map((b) => b.right));
  const top = Math.min(-headHeight / 2, ...all.map((b) => b.top));
  const bottom = Math.max(headHeight / 2, ...all.map((b) => b.bottom));
  const dx = padding - left;
  const dy = padding - top;
  head.x += dx;
  head.y += dy;
  shiftText(head.label, dx, dy);
  for (const c of positioned) shiftCause(c, dx, dy);
  if (spine) {
    spine.x1 += dx;
    spine.x2 += dx;
    spine.y1 += dy;
    spine.y2 += dy;
  }
  return { width: right - left + 2 * padding, height: bottom - top + 2 * padding, head, spine, causes: positioned };
}

// src/ishikawa/renderer.ts
var r12 = (n) => String(Math.round(n * 10) / 10);
function text6(t, cls, weight) {
  const anchor = t.anchor === "start" ? "" : ` text-anchor="${t.anchor}"`;
  return t.lines.map((line2, i) => `<text x="${r12(t.x)}" y="${r12(t.y + i * t.lineHeight)}" font-size="${ISHIKAWA.fontSize}" font-weight="${weight}" dy="${TEXT_BASELINE_SHIFT}"${anchor} class="${cls}">${escapeXml(line2)}</text>`).join("\n");
}
function line(l, stroke, cls) {
  return `<line x1="${r12(l.x1)}" y1="${r12(l.y1)}" x2="${r12(l.x2)}" y2="${r12(l.y2)}" stroke="${stroke}" stroke-width="${l.width}" stroke-linecap="round" class="${cls}"/>`;
}
function renderIshikawaSvg(positioned, colors, font = "Inter", transparent = false) {
  const I = ISHIKAWA;
  const parts = [];
  parts.push(svgOpenTag(positioned.width, positioned.height, colors, transparent));
  parts.push(buildStyleBlock(font, false));
  parts.push(`<style>
  .ishikawa-head { fill: var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg))); }
  .ishikawa-head-label { fill: var(--bg); }
  .ishikawa-label { fill: var(--_text); }
</style>`);
  if (positioned.spine) parts.push(line(positioned.spine, "var(--_line)", "ishikawa-spine"));
  positioned.causes.forEach((cause, index) => {
    parts.push(`<g class="ishikawa-cause" data-id="cause-${index}">`);
    for (const bone of cause.bones) {
      parts.push(line(bone, "var(--_node-stroke)", bone.width === 2 ? "ishikawa-branch" : "ishikawa-sub-branch"));
    }
    for (const a of cause.arrows) {
      const points = a.points.map((p) => `${r12(p.x)},${r12(p.y)}`).join(" ");
      parts.push(`<polygon points="${points}" fill="var(--_node-stroke)" class="ishikawa-arrow"/>`);
    }
    const b = cause.box;
    parts.push(`<rect x="${r12(b.x)}" y="${r12(b.y)}" width="${r12(b.width)}" height="${r12(b.height)}" rx="3" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1.5" class="ishikawa-label-box"/>`);
    parts.push(text6(cause.label, "ishikawa-label ishikawa-cause-label", I.causeWeight));
    for (const t of cause.subLabels) parts.push(text6(t, "ishikawa-label", I.subWeight));
    parts.push("</g>");
  });
  const h = positioned.head;
  parts.push(`<path d="M ${r12(h.x)} ${r12(h.y - h.height / 2)} L ${r12(h.x)} ${r12(h.y + h.height / 2)} Q ${r12(h.x + h.width * 2.4)} ${r12(h.y)} ${r12(h.x)} ${r12(h.y - h.height / 2)} Z" class="ishikawa-head"/>`);
  parts.push(text6(h.label, "ishikawa-head-label", I.headWeight));
  parts.push("</svg>");
  return parts.join("\n");
}

// src/index.ts
function detectDiagramType2(text7) {
  const firstLine = text7.trim().split(/[\n;]/)[0]?.trim().toLowerCase() ?? "";
  if (/^xychart(-beta)?\b/.test(firstLine)) return "xychart";
  if (/^pie(?:\s|$)/i.test(firstLine)) return "pie";
  if (/^sequencediagram\s*$/.test(firstLine)) return "sequence";
  if (/^classdiagram\s*$/.test(firstLine)) return "class";
  if (/^erdiagram\s*$/.test(firstLine)) return "er";
  if (/^timeline(?:\s|$)/i.test(firstLine)) return "timeline";
  if (/^mindmap(?:\s|$)/i.test(firstLine)) return "mindmap";
  if (/^quadrantChart(?:\s|$)/i.test(firstLine)) return "quadrant";
  if (/^gantt(?:\s|$)/i.test(firstLine)) return "gantt";
  if (/^gitgraph(?:[\s:]|$)/.test(firstLine)) return "gitgraph";
  if (/^treemap(?:-beta)?(?:\s|$)/.test(firstLine)) return "treemap";
  if (/^kanban(?:\s|$)/.test(firstLine)) return "kanban";
  if (/^radar-beta(?:[\s:]|$)/.test(firstLine)) return "radar";
  if (/^swimlane-beta(?:\s|$)/.test(firstLine)) return "swimlane";
  if (/^treeview-beta(?:\s|$)/.test(firstLine)) return "treeview";
  if (/^ishikawa(?:-beta)?\b/.test(firstLine)) return "ishikawa";
  return "flowchart";
}
function buildColors(options) {
  return {
    bg: options.bg ?? DEFAULTS.bg,
    fg: options.fg ?? DEFAULTS.fg,
    line: options.line,
    accent: options.accent,
    muted: options.muted,
    surface: options.surface,
    border: options.border
  };
}
function renderMermaidSVG(text7, options = {}) {
  return withTextMeasurer(options.measureText, () => drawSVG(text7, options));
}
function drawSVG(text7, options) {
  text7 = decodeXML(text7);
  const colors = buildColors(options);
  const font = options.font ?? "Inter";
  const transparent = options.transparent ?? false;
  const diagramType = detectDiagramType2(text7);
  const lines = text7.split("\n").map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%"));
  switch (diagramType) {
    case "sequence": {
      const diagram = parseSequenceDiagram(lines);
      const positioned = layoutSequenceDiagram(diagram, options);
      return renderSequenceSvg(positioned, colors, font, transparent);
    }
    case "class": {
      const diagram = parseClassDiagram(lines);
      const positioned = layoutClassDiagramSync(diagram, options);
      return renderClassSvg(positioned, colors, font, transparent);
    }
    case "er": {
      const diagram = parseErDiagram(lines);
      const positioned = layoutErDiagramSync(diagram, options);
      return renderErSvg(positioned, colors, font, transparent);
    }
    case "xychart": {
      const chart = parseXYChart(lines);
      const positioned = layoutXYChart(chart, options);
      return renderXYChartSvg(positioned, colors, font, transparent, options.interactive ?? false);
    }
    case "pie": {
      const diagram = parsePieDiagram(lines);
      const positioned = layoutPieDiagram(diagram, options);
      return renderPieSvg(positioned, colors, font, transparent);
    }
    case "timeline": {
      const diagram = parseTimelineDiagram(lines);
      const positioned = layoutTimelineDiagram(diagram, options);
      return renderTimelineSvg(positioned, colors, font, transparent);
    }
    case "mindmap": {
      const rawLines = text7.split("\n").filter((l) => l.trim().length > 0 && !l.trim().startsWith("%%"));
      const diagram = parseMindmapDiagram(rawLines);
      const positioned = layoutMindmapDiagram(diagram, options);
      return renderMindmapSvg(positioned, colors, font, transparent);
    }
    case "quadrant": {
      const chart = parseQuadrantDiagram(lines);
      const positioned = layoutQuadrantDiagram(chart, options);
      return renderQuadrantSvg(positioned, colors, font, transparent);
    }
    case "gantt": {
      const diagram = parseGanttDiagram(lines);
      const positioned = layoutGanttDiagram(diagram, options);
      return renderGanttSvg(positioned, colors, font, transparent);
    }
    case "gitgraph": {
      const graph = parseGitGraph(lines);
      const positioned = layoutGitGraph(graph, options);
      return renderGitGraphSvg(positioned, colors, font, transparent);
    }
    case "treemap": {
      const rawLines = text7.split("\n").filter((l) => l.trim().length > 0 && !l.trim().startsWith("%%"));
      const chart = parseTreemapDiagram(rawLines);
      const positioned = layoutTreemapDiagram(chart, options);
      return renderTreemapSvg(positioned, colors, font, transparent);
    }
    case "kanban": {
      const chart = parseKanbanDiagram(text7.split("\n"));
      const positioned = layoutKanbanDiagram(chart, options);
      return renderKanbanSvg(positioned, colors, font, transparent);
    }
    case "radar": {
      const chart = parseRadarDiagram(text7);
      const positioned = layoutRadarDiagram(chart, options);
      return renderRadarSvg(positioned, colors, font, transparent);
    }
    case "swimlane": {
      const chart = parseSwimlaneDiagram(text7);
      const positioned = layoutSwimlaneDiagram(chart, options);
      return renderSwimlaneSvg(positioned, colors, font, transparent);
    }
    case "treeview": {
      const chart = parseTreeViewDiagram(text7);
      const positioned = layoutTreeViewDiagram(chart, options);
      return renderTreeViewSvg(positioned, colors, font, transparent);
    }
    case "ishikawa": {
      const chart = parseIshikawaDiagram(text7);
      const positioned = layoutIshikawaDiagram(chart, options);
      return renderIshikawaSvg(positioned, colors, font, transparent);
    }
    case "flowchart":
    default: {
      const graph = parseMermaid(text7);
      const positioned = layoutGraphSync(graph, options);
      return renderSvg(positioned, colors, font, transparent);
    }
  }
}
async function renderMermaidSVGAsync(text7, options = {}) {
  return renderMermaidSVG(text7, options);
}
var renderMermaidSync = renderMermaidSVG;
var renderMermaid = renderMermaidSVGAsync;
export {
  DEFAULTS,
  THEMES,
  fromShikiTheme,
  parseMermaid,
  renderMermaid,
  renderMermaidASCII,
  renderMermaidAscii,
  renderMermaidSVG,
  renderMermaidSVGAsync,
  renderMermaidSync
};
//# sourceMappingURL=index.js.map