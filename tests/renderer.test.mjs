// Run with `node --test tests/*.test.mjs`; `claude plugin test` runs the *.test.ts files.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'

import { mixColors, resolveCss } from '../scripts/css.mjs'
import { cellWidth, diagramColors, fitToCells, renderPicture, renderText, withMath } from '../scripts/diagram.mjs'

const JETBRAINS = { rowPx: 48, cellRatio: 2.125, lineEm: 1.308, textScale: 1 }

test('color-mix weighs the two colors by their shares', () => {
  const white = { r: 255, g: 255, b: 255, a: 1 }
  const black = { r: 0, g: 0, b: 0, a: 1 }
  assert.deepEqual(mixColors(white, 0.2, black, undefined), { r: 51, g: 51, b: 51, a: 1 })
  // Mixing with transparent keeps the color and scales its alpha.
  assert.deepEqual(mixColors(white, 0.2, { r: 0, g: 0, b: 0, a: 0 }, undefined), { r: 255, g: 255, b: 255, a: 0.2 })
})

test('var() and color-mix() become plain colors, the base winning over the document', () => {
  const svg = [
    '<svg style="--bg:#ffffff;--fg:#000000">',
    '<style>svg { --_line: var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg))); --_text: var(--fg); }</style>',
    '<path stroke="var(--_line)" fill="var(--_text)"/><rect fill="var(--accent, var(--_text))"/>',
    '</svg>',
  ].join('')
  const out = resolveCss(svg, { '--bg': '#282c34' })
  // Half of #000000 into the base's #282c34.
  assert.ok(out.includes('<path stroke="#14161a" fill="#000000"/>'), out)
  assert.ok(!out.includes('var('), out)
  assert.ok(!out.includes('color-mix('), out)
  assert.ok(out.includes('<rect fill="#000000"'), out)
})

test('a diagram is sized to its labels at the text size, and shrunk to the room', () => {
  // 260 x 130 px of SVG at JetBrains Mono 13pt: 13px labels drawn at the 36.7px text size.
  const fit = fitToCells({ width: 260, height: 130 }, JETBRAINS, 200)
  assert.equal(fit.columns, Math.ceil((260 * fit.scale) / (48 / 2.125)))
  assert.equal(fit.rows, Math.ceil((130 * fit.scale) / 48))
  const narrow = fitToCells({ width: 260, height: 130 }, JETBRAINS, 20)
  assert.equal(narrow.columns, 20)
  assert.ok(narrow.scale < fit.scale)
})

test('a tall diagram is shrunk toward the screen height, but not below 60% of its labels', () => {
  const natural = fitToCells({ width: 100, height: 2000 }, JETBRAINS, 200)
  const fitted = fitToCells({ width: 100, height: 2000 }, JETBRAINS, 200, 40)
  assert.ok(Math.abs(fitted.scale - natural.scale * 0.6) < 1e-9)
  const short = fitToCells({ width: 100, height: 400 }, JETBRAINS, 200, 40)
  assert.ok(short.rows <= 40)
})

test('auto colors follow the terminal; a named theme brings its own background as a card', () => {
  assert.deepEqual(diagramColors({ terminal: { background: '#1e1e1e', foreground: '#cccccc' } }), {
    colors: { bg: '#1e1e1e', fg: '#cccccc', accent: '#d77757' },
    card: false,
    theme: 'auto',
  })
  assert.deepEqual(diagramColors({ prefersDark: false }).colors, { bg: '#ffffff', fg: '#24292f', accent: '#d77757' })
  const nord = diagramColors({ theme: 'nord', overrides: { accent: '#ff0000' } })
  assert.equal(nord.card, true)
  assert.equal(nord.colors.bg, '#2e3440')
  assert.equal(nord.colors.accent, '#ff0000')
  assert.equal(diagramColors({ theme: 'no-such-theme' }).theme, 'auto')
})

test('Hangul and CJK take two cells', () => {
  assert.equal(cellWidth('A→B'), 3)
  assert.equal(cellWidth('요청'), 4)
})

test('ideographs beyond the BMP and wide emoji below U+1F300 take two cells', () => {
  assert.equal(cellWidth('𠮷'), 2)
  assert.equal(cellWidth(String.fromCodePoint(0x3134a)), 2)
  assert.equal(cellWidth('✅⌛☕⭐'), 8)
  assert.equal(cellWidth('〈〉'), 4)
  // Halfwidth katakana and ambiguous-width symbols stay one cell
  assert.equal(cellWidth('ｱ★○'), 3)
})

test('box drawing keeps its columns where labels hold two-cell letters', () => {
  const art = renderText({ key: 'k', source: 'graph LR\n  A[開始] --> B[保存する]\n  B --> C[中文]\n  C --> D[한국어]\n  D --> E[𠮷野家 ✅]', kind: 'text', maxColumns: 120 })
  const widths = art.text.split('\n').map(cellWidth)
  assert.deepEqual(widths, widths.map(() => art.columns), art.text)
  assert.match(art.text, /開始/)
  assert.match(art.text, /𠮷野家 ✅/)
})

test('two-cell letters keep their columns in a sequence diagram, and private-use letters in a label stay', () => {
  const icon = ''
  const art = renderText({ key: 'k', source: `sequenceDiagram\n  せんぱい->>まゆ: 図を描いて ${icon}\n  まゆ-->>せんぱい: 描きました`, kind: 'text', maxColumns: 120 })
  const lines = art.text.split('\n')
  // The row of participant names ends in the same column as the boxes' top border
  assert.equal(cellWidth(lines[1]), cellWidth(lines[0]), art.text)
  assert.ok(lines[1].includes('│ せんぱい │'), art.text)
  assert.ok(art.text.includes(icon), art.text)
})

test('two-cell letters keep their columns in a state name, and a stand-in letter the source holds stays', () => {
  const art = renderText({ key: 'k', source: 'stateDiagram-v2\n  [*] --> 待機\n  待機 --> ᐁ実行中\n  ᐁ実行中 --> [*]', kind: 'text', maxColumns: 120 })
  const lines = art.text.split('\n')
  const label = lines.findIndex(line => line.includes('待機'))
  assert.ok(label > 0, art.text)
  assert.equal(cellWidth(lines[label]), cellWidth(lines[label - 1]), art.text)
  assert.ok(art.text.includes('ᐁ実行中'), art.text)
})

test('a combining mark, an accent or an arrow over a letter, takes no cell', () => {
  assert.equal(cellWidth('x\u0304 = y\u0302'), 5)
  assert.equal(cellWidth('v\u20d7'), 1)
})

test("box drawing keeps its columns where a label's letters carry combining marks", () => {
  const art = renderText({ key: 'k', source: 'graph LR\n  A[x\u0304 = y\u0302] --> B[v\u20d7]', kind: 'text', maxColumns: 80 })
  const widths = art.text.split('\n').map(cellWidth)
  assert.deepEqual(widths, widths.map(() => art.columns), art.text)
})

test('box drawing keeps its columns where a label holds a one-cell letter from beyond the BMP', () => {
  const script = String.fromCodePoint(0x1d49c)
  const art = renderText({ key: 'k', source: `graph LR\n  A[${script}] --> B[x]`, kind: 'text', maxColumns: 80 })
  const widths = art.text.split('\n').map(cellWidth)
  assert.deepEqual(widths, widths.map(() => art.columns), art.text)
})

// The spans the mod sends for formulas in `source`: each TeX with its text.
function spans(source, pairs) {
  return pairs.map(([tex, text]) => {
    const start = source.indexOf(tex)
    return { start, end: start + tex.length, text }
  })
}

test("a formula goes in as its text only where the diagram's structure stays as it was", () => {
  const source = 'graph LR\n  A -->|$\\lvert x\\rvert$| B\n  B --> C[$\\lbrack y\\rbrack$]\n  C --> D[$x^2$]'
  const math = spans(source, [['$\\lvert x\\rvert$', '|x|'], ['$\\lbrack y\\rbrack$', '[y]'], ['$x^2$', 'x²']])
  assert.equal(withMath(source, math), 'graph LR\n  A -->|$\\lvert x\\rvert$| B\n  B --> C[$\\lbrack y\\rbrack$]\n  C --> D[x²]')
})

test('a sequence diagram, whose labels run to the end of their line, takes every formula, and one without math is left alone', () => {
  const source = 'sequenceDiagram\n  A->>B: $\\lvert x\\rvert$ and $x^2$'
  const math = spans(source, [['$\\lvert x\\rvert$', '|x|'], ['$x^2$', 'x²']])
  assert.equal(withMath(source, math), 'sequenceDiagram\n  A->>B: |x| and x²')
  assert.equal(withMath('graph LR\n  A --> B'), 'graph LR\n  A --> B')
})

test('in another diagram the parser does not read, a formula goes in only if its text adds no bracket, comma, semicolon, bar or quote', () => {
  const source = 'xychart-beta\n  title "Growth of $x^2$"\n  x-axis [$\\binom{n}{k}$, $f(x)$, B]\n  bar [1, 2, 3]'
  const math = spans(source, [['$x^2$', 'x²'], ['$\\binom{n}{k}$', 'C(n, k)'], ['$f(x)$', 'f(x)']])
  assert.equal(withMath(source, math), 'xychart-beta\n  title "Growth of x²"\n  x-axis [$\\binom{n}{k}$, f(x), B]\n  bar [1, 2, 3]')
})

test('the picture and the box drawing both draw the math', () => {
  const source = 'graph LR\n  A[$x^2$] --> B'
  const art = renderText({ key: 'k', source, math: spans(source, [['$x^2$', 'x²']]), kind: 'text', maxColumns: 80 })
  assert.ok(art.text.includes('x²') && !art.text.includes('$'), art.text)
})

test('box drawing for a flowchart, and an error for a diagram too wide', () => {
  const item = { key: 'k', source: 'graph LR\n  A --> B', kind: 'text', maxColumns: 80 }
  const art = renderText(item)
  assert.ok(art.text.includes('A') && art.text.includes('►'), art.text)
  assert.equal(art.rows, art.text.split('\n').length)
  assert.throws(() => renderText({ ...item, maxColumns: 5 }), /wider than the 5/)
})

test('a picture is a PNG of whole cells; an unsupported diagram fails', () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-tint-'))
  const request = { ...JETBRAINS, outDir, theme: 'auto', overrides: {}, terminal: {}, prefersDark: true, font: 'auto' }
  const result = renderPicture({ key: 'p', source: 'graph TD\n  A[Start] --> B[End]', maxColumns: 80, maxRows: 40 }, request)
  const png = fs.readFileSync(result.file)
  assert.equal(png.subarray(1, 4).toString(), 'PNG')
  // The PNG's size is the box of cells it fills.
  assert.equal(png.readUInt32BE(16), Math.round(result.columns * (48 / 2.125)))
  assert.equal(png.readUInt32BE(20), result.rows * 48)
  assert.throws(() => renderPicture({ key: 'q', source: 'journey\n  title Plan', maxColumns: 80, maxRows: 40 }, request), /Invalid mermaid header/)
  fs.rmSync(outDir, { recursive: true, force: true })
})

const NEW_KINDS = {
  pie: 'pie title ペットの数\n  "犬" : 386\n  "猫" : 85',
  timeline: 'timeline\n  title 開発の流れ\n  2026-10 : mod を作る\n  2026-11 : 公開する : 0.6.2 を出す',
  // A child named "mindmap" once read as the header again and failed the whole diagram
  mindmap: 'mindmap\n  root((mermaid-tint))\n    描ける図\n      pie\n      mindmap\n    罫線\n      全角対応',
  gantt: 'gantt\n  title リリース計画\n  section 設計\n    要件の整理 :done, req, 2026-12-01, 3d\n    画面 :active, after req, 4d\n  section リリース\n    判定 :milestone, 2026-12-10, 0d',
  gitGraph: 'gitGraph\n  commit id: "初版"\n  branch 機能\n  commit id: "画面"\n  checkout main\n  merge 機能 id: "取り込み" tag: "v1"',
}

test('pie, timeline, mindmap, gantt and gitGraph are drawn both as pictures and as box drawing', () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-tint-'))
  const request = { ...JETBRAINS, outDir, theme: 'auto', overrides: {}, terminal: {}, prefersDark: true, font: 'auto' }
  for (const [key, source] of Object.entries(NEW_KINDS)) {
    const picture = renderPicture({ key, source, maxColumns: 80, maxRows: 40 }, request)
    assert.equal(fs.readFileSync(picture.file).subarray(1, 4).toString(), 'PNG', key)
    const art = renderText({ key, source, kind: 'text', maxColumns: 80 })
    assert.ok(art.text.length > 0, key)
  }
  fs.rmSync(outDir, { recursive: true, force: true })
})

test("box drawing of the new kinds keeps two-cell letters in their columns, and a timeline's events stay on lines of their own", () => {
  const pie = renderText({ key: 'p', source: NEW_KINDS.pie, kind: 'text', maxColumns: 80 }).text.split('\n')
  const dog = pie.find(line => line.startsWith('犬'))
  const cat = pie.find(line => line.startsWith('猫'))
  assert.equal(cellWidth(dog.slice(0, dog.indexOf('█'))), cellWidth(cat.slice(0, cat.indexOf('█'))), pie.join('\n'))
  const timeline = renderText({ key: 't', source: NEW_KINDS.timeline, kind: 'text', maxColumns: 80 }).text.split('\n')
  const boxes = timeline.filter(line => line.startsWith('│'))
  assert.deepEqual(boxes.map(cellWidth), boxes.map(() => cellWidth(boxes[0])), timeline.join('\n'))
  assert.ok(timeline.some(line => line.includes('0.6.2 を出す') && !line.includes('公開する')), timeline.join('\n'))
  assert.ok(!timeline.join('\n').includes('default'), timeline.join('\n'))
  // A gantt chart's bars start in one column whatever the width of the task names
  const gantt = renderText({ key: 'g', source: NEW_KINDS.gantt, kind: 'text', maxColumns: 80 }).text.split('\n')
  const rows = gantt.filter(line => line.includes('│'))
  const border = row => cellWidth(row.slice(0, row.indexOf('│')))
  assert.equal(rows.length, 3, gantt.join('\n'))
  assert.deepEqual(rows.map(border), rows.map(() => border(rows[0])), gantt.join('\n'))
  // A git graph draws one commit per row, the newest on top, with branch names in two-cell letters
  const git = renderText({ key: 'gg', source: NEW_KINDS.gitGraph, kind: 'text', maxColumns: 80 }).text.split('\n')
  assert.deepEqual(git.map(line => line.trimEnd()), ['◎─╮  取り込み (main) [v1]', '│ ●  画面 (機能)', '●─╯  初版'], git.join('\n'))
})

test('a quadrant chart is drawn as a picture and in box drawing, its box in one width with two-cell names', () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-tint-'))
  const request = { ...JETBRAINS, outDir, theme: 'auto', overrides: {}, terminal: {}, prefersDark: true, font: 'auto' }
  const source = [
    'quadrantChart',
    '  title 機能の優先度',
    '  x-axis 手間が小さい --> 手間が大きい',
    '  y-axis 効果が小さい --> 効果が大きい',
    '  quadrant-1 計画して進める',
    '  quadrant-3 余裕があれば',
    '  罫線の作り直し: [0.7, 0.85] radius: 8',
    '  凡例: [0.2, 0.4]',
  ].join('\n')
  const picture = renderPicture({ key: 'q', source, maxColumns: 80, maxRows: 40 }, request)
  assert.equal(fs.readFileSync(picture.file).subarray(1, 4).toString(), 'PNG')
  const art = renderText({ key: 'q', source, kind: 'text', maxColumns: 80 }).text.split('\n')
  // Every row of the box ends in the same column, past the two-cell y-axis labels and quadrant names
  const box = art.filter(line => /[│┐┤┘]$/.test(line))
  assert.ok(box.length > 10, art.join('\n'))
  assert.deepEqual(box.map(cellWidth), box.map(() => cellWidth(box[0])), art.join('\n'))
  assert.ok(art.some(line => line.includes(' 計画して進める ')), art.join('\n'))
  assert.deepEqual(art.slice(-2), ['1 罫線の作り直し (0.7, 0.85)', '2 凡例 (0.2, 0.4)'])
  fs.rmSync(outDir, { recursive: true, force: true })
})

test('a treemap is drawn as a picture and in box drawing, its values in one column after two-cell names', () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-tint-'))
  const request = { ...JETBRAINS, outDir, theme: 'auto', overrides: {}, terminal: {}, prefersDark: true, font: 'auto' }
  const source = [
    'treemap-beta',
    'title C: の使用量（GB）',
    '"ユーザー"',
    '    "AppData": 22',
    '    "ダウンロード": 9',
    '"Windows"',
    '    "WinSxS": 8',
    '    "System32": 6',
  ].join('\n')
  const picture = renderPicture({ key: 'tm', source, maxColumns: 80, maxRows: 40 }, request)
  assert.equal(fs.readFileSync(picture.file).subarray(1, 4).toString(), 'PNG')
  const art = renderText({ key: 'tm', source, kind: 'text', maxColumns: 80 }).text.split('\n')
  assert.equal(art[0], 'C: の使用量（GB）')
  // Every bar starts in the same column, past the two-cell names
  const rows = art.filter(line => line.includes('█'))
  const barAt = row => cellWidth(row.slice(0, row.indexOf('█')))
  assert.equal(rows.length, 6, art.join('\n'))
  assert.deepEqual(rows.map(barAt), rows.map(() => barAt(rows[0])), art.join('\n'))
  // Largest first, at each level
  assert.ok(rows[0].startsWith('ユーザー ') && rows[1].startsWith('├─ AppData '), art.join('\n'))
  fs.rmSync(outDir, { recursive: true, force: true })
})

test('a swimlane diagram is drawn as a picture, and in box drawing as a list per lane, wrapped by Japanese line breaking rules', () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-tint-'))
  const request = { ...JETBRAINS, outDir, theme: 'auto', overrides: {}, terminal: {}, prefersDark: true, font: 'auto', boxColors: true }
  const long = 'とても長い手順の説明で、八十マスに収まらないので、句読点の禁則を守って折り返されることを確かめます'
  const source = [
    'swimlane-beta LR',
    '  subgraph senpai [せんぱい]',
    '    ask[依頼する]',
    '  end',
    '  subgraph claude [Claude]',
    `    read[${long}]`,
    '  end',
    '  ask -->|頼む| read',
  ].join('\n')
  const picture = renderPicture({ key: 'sl', source, maxColumns: 80, maxRows: 40 }, request)
  assert.equal(fs.readFileSync(picture.file).subarray(1, 4).toString(), 'PNG')
  const art = renderText({ key: 'sl', source, kind: 'text', maxColumns: 80 }).text.split('\n')
  // 守 would fit, but the small っ after it cannot start a line, so 守 goes down with it
  assert.deepEqual(art.slice(0, 3), ['せんぱい', '└─ 依頼する', `     ─頼む─► ${long.slice(0, 32)}`], art.join('\n'))
  assert.ok(art[3].trim().startsWith('守って'), art.join('\n'))
  assert.equal(art[4], 'Claude', art.join('\n'))
  for (const line of art) assert.ok(cellWidth(line) <= 80, line)
  // The letters are passed as they are, so no line starts with a punctuation mark
  for (const line of art) assert.ok(!/^[ │├└─►]*[、。]/.test(line), art.join('\n'))
  // A step that stand-ins for two-cell letters would break right before 、 without splitting a pair:
  // x and 38 あ fill the 77 cells after └─, and the stand-ins know nothing of line breaking rules
  const step = `x${'あ'.repeat(38)}、あああ`
  const short = renderText({ key: 'sl2', source: `swimlane-beta\n  subgraph l [L]\n    s[${step}]\n  end`, kind: 'text', maxColumns: 80 }).text
  assert.deepEqual(short.split('\n'), ['L', `└─ x${'あ'.repeat(37)}`, `   あ、あああ`], short)
  fs.rmSync(outDir, { recursive: true, force: true })
})

test('a tree view is drawn as a picture, and in box drawing with its descriptions in one column, wrapped by Japanese line breaking rules', () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-tint-'))
  const request = { ...JETBRAINS, outDir, theme: 'auto', overrides: {}, terminal: {}, prefersDark: true, font: 'auto', boxColors: true }
  const long = 'とても長い説明で、八十マスに収まらないので、句読点の禁則を守って折り返されることを確かめるための文です'
  const source = [
    'treeView-beta',
    '  "プロジェクト/"',
    '    src/',
    `      index.ts ## ${long}`,
    '    README.md :::highlight',
    '  LICENSE',
  ].join('\n')
  const picture = renderPicture({ key: 'tv', source, maxColumns: 80, maxRows: 40 }, request)
  assert.equal(fs.readFileSync(picture.file).subarray(1, 4).toString(), 'PNG')
  const art = renderText({ key: 'tv', source, kind: 'text', maxColumns: 80 }).text.split('\n')
  // 守 would fit, but the small っ after it cannot start a line, so 守 goes down with it
  assert.deepEqual(art, [
    ' プロジェクト/',
    ' ├── src/',
    ` │   └── index.ts  ${long.slice(0, 29)}`,
    ` │                 ${long.slice(29)}`,
    '▶└── README.md',
    ' LICENSE',
  ], art.join('\n'))
  for (const line of art) assert.ok(cellWidth(line) <= 80, line)
  // A description that stand-ins for two-cell letters would break right before 、 without splitting a pair:
  // x and 38 あ fill the 77 cells after the name, and the stand-ins know nothing of line breaking rules
  const description = `x${'あ'.repeat(38)}、あああ`
  const short = renderText({ key: 'tv2', source: `treeView-beta\n  a ## ${description}`, kind: 'text', maxColumns: 80 }).text
  assert.deepEqual(short.split('\n'), [`a  x${'あ'.repeat(37)}`, '   あ、あああ'], short)
  fs.rmSync(outDir, { recursive: true, force: true })
})

test('an Ishikawa diagram is drawn as a picture, and in box drawing as a tree under the effect, wrapped by Japanese line breaking rules', () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-tint-'))
  const request = { ...JETBRAINS, outDir, theme: 'auto', overrides: {}, terminal: {}, prefersDark: true, font: 'auto', boxColors: true }
  const source = [
    'ishikawa-beta',
    '  WMI が固まる',
    '  メモリ',
    '    コミットの枯渇',
    '  プロセス',
    '    MSYS2 の同時起動',
  ].join('\n')
  const picture = renderPicture({ key: 'ik', source, maxColumns: 80, maxRows: 40 }, request)
  assert.equal(fs.readFileSync(picture.file).subarray(1, 4).toString(), 'PNG')
  const art = renderText({ key: 'ik', source, kind: 'text', maxColumns: 80 }).text.split('\n')
  assert.deepEqual(art, ['WMI が固まる', '├─ メモリ', '│  └─ コミットの枯渇', '└─ プロセス', '   └─ MSYS2 の同時起動'], art.join('\n'))
  // A name that stand-ins for two-cell letters would break right before 、 without splitting a pair:
  // x and 38 あ fill the 77 cells after └─, and the stand-ins know nothing of line breaking rules
  const name = `x${'あ'.repeat(38)}、あああ`
  const short = renderText({ key: 'ik2', source: `ishikawa\n  E\n  ${name}`, kind: 'text', maxColumns: 80 }).text
  assert.deepEqual(short.split('\n'), ['E', `└─ x${'あ'.repeat(37)}`, '   あ、あああ'], short)
  fs.rmSync(outDir, { recursive: true, force: true })
})

test('a radar chart is drawn as a picture, with box_colors on or off, and in box drawing, its bars in one column after two-cell names', () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-tint-'))
  const request = { ...JETBRAINS, outDir, theme: 'auto', overrides: {}, terminal: {}, prefersDark: true, font: 'auto' }
  const source = [
    'radar-beta',
    '  title 案の比べ合い',
    '  axis speed["速さ"], cost["手間の少なさ"]',
    '  curve a["案A"]{4, 1}',
    '  curve b["案B：ライブラリ"]{2, 3}',
    '  max 5',
  ].join('\n')
  for (const boxColors of [true, false]) {
    const picture = renderPicture({ key: `rd-${boxColors}`, source, maxColumns: 80, maxRows: 40 }, { ...request, boxColors })
    assert.equal(fs.readFileSync(picture.file).subarray(1, 4).toString(), 'PNG')
  }
  const art = renderText({ key: 'rd', source, kind: 'text', maxColumns: 80 }).text.split('\n')
  assert.deepEqual(art.filter(line => !line.includes('█')), ['案の比べ合い', '', '速さ', '', '手間の少なさ'])
  // Every bar starts in the same column, past the two-cell names, and ends with the value over max
  const rows = art.filter(line => line.includes('█'))
  const barAt = row => cellWidth(row.slice(0, row.indexOf('█')))
  assert.equal(rows.length, 4, art.join('\n'))
  assert.deepEqual(rows.map(barAt), rows.map(() => barAt(rows[0])), art.join('\n'))
  assert.ok(rows[0].startsWith('  案A ') && rows[0].endsWith('4 / 5'), art.join('\n'))
  fs.rmSync(outDir, { recursive: true, force: true })
})

test('a kanban is drawn as a picture and in box drawing, its Japanese text wrapped by kinsoku within 80 columns', () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-tint-'))
  const request = { ...JETBRAINS, outDir, theme: 'auto', overrides: {}, terminal: {}, prefersDark: true, font: 'auto' }
  // A comma falls where the 78th column would start a line, so the letter before it goes along
  const source = [
    'kanban',
    '  todo[やること]',
    `    a[${'あ'.repeat(38)}、いうえお]@{ assigned: 'まゆ', priority: 'High' }`,
    '  done[完了]',
  ].join('\n')
  const picture = renderPicture({ key: 'kb', source, maxColumns: 80, maxRows: 40 }, request)
  assert.equal(fs.readFileSync(picture.file).subarray(1, 4).toString(), 'PNG')
  const art = renderText({ key: 'kb', source, kind: 'text', maxColumns: 80 }).text.split('\n')
  assert.deepEqual(art, [
    'やること (1)',
    `└─ ${'あ'.repeat(37)}`,
    '   あ、いうえお  [High] @まゆ',
    '完了 (0)',
  ])
  assert.ok(Math.max(...art.map(cellWidth)) <= 80, art.join('\n'))
  fs.rmSync(outDir, { recursive: true, force: true })
})

test("a formula that turns into a colon is left as TeX in a timeline, where a colon divides events", () => {
  const source = 'timeline\n  2026 : f $\\colon$ g'
  const tex = '$\\colon$'
  const out = withMath(source, spans(source, [[tex, ':']]))
  assert.equal(out, source)
})
