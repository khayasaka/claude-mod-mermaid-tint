// Tests for the box colors (scripts/box-colors.mjs).
// Run with `node --test tests/*.test.mjs`.
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { renderMermaidSVG } from '../vendor/beautiful-mermaid/index.mjs'

import { PALETTES, SERIES_CLASSES, colorBoxes } from '../scripts/box-colors.mjs'
import { resolveCss } from '../scripts/css.mjs'

// For each box group in the SVG (class and data-id), the attributes of the first shape inside
function boxes(svg) {
  return [...svg.matchAll(/<g class="(node|actor|class-node|entity)" data-id="([^"]*)"[^>]*>\s*<(?:rect|polygon|circle|path|g)\b([^>]*)>/g)].map(m => ({
    kind: m[1],
    id: m[2],
    stroke: /stroke="([^"]*)"/.exec(m[3])?.[1],
    fill: /fill="([^"]*)"/.exec(m[3])?.[1],
    width: /stroke-width="([^"]*)"/.exec(m[3])?.[1],
  }))
}

test('each box of a flowchart gets its own outline color and a light fill of that color', () => {
  const svg = colorBoxes(renderMermaidSVG('graph TD\n  A --> B\n  B --> C', {}), { theme: 'nord-light', light: true })
  const [a, b, c] = boxes(svg)
  assert.deepEqual([a.stroke, b.stroke, c.stroke], PALETTES['nord-light'].slice(0, 3))
  assert.equal(a.fill, `color-mix(in srgb, ${PALETTES['nord-light'][0]} 14%, var(--bg))`)
  // The default 0.75 is too thin, so colored outlines are 1.25
  assert.equal(a.width, '1.25')
})

test('a box given its own style and the start and end of a state diagram keep their colors, and take no color from the list', () => {
  const styled = boxes(colorBoxes(renderMermaidSVG('graph TD\n  A --> B\n  B --> C\n  style B fill:#ff0000,stroke:#00ff00', {}), { theme: 'nord', light: false }))
  assert.deepEqual(styled.map(box => box.stroke), [PALETTES.nord[0], '#00ff00', PALETTES.nord[1]])
  assert.equal(styled[1].fill, '#ff0000')

  const state = boxes(colorBoxes(renderMermaidSVG('stateDiagram-v2\n  [*] --> Idle\n  Idle --> Busy\n  Busy --> [*]', {}), { theme: 'nord', light: false }))
  const byId = Object.fromEntries(state.map(box => [box.id, box]))
  assert.equal(byId._start.fill, 'var(--_text)')
  assert.equal(byId._end.stroke, 'var(--_text)')
  assert.deepEqual([byId.Idle.stroke, byId.Busy.stroke], PALETTES.nord.slice(0, 2))
})

test('sequence participants, classes and ER entities are colored, and a participant drawn twice keeps one color', () => {
  const seq = boxes(colorBoxes(renderMermaidSVG('sequenceDiagram\n  participant U\n  participant S\n  U->>S: hi', {}), { theme: 'dracula', light: false }))
  const colorOf = Object.fromEntries(seq.map(box => [box.id, box.stroke]))
  assert.deepEqual([colorOf.U, colorOf.S], PALETTES.dracula.slice(0, 2))
  for (const box of seq) assert.equal(box.stroke, colorOf[box.id])

  const cls = boxes(colorBoxes(renderMermaidSVG('classDiagram\n  Animal <|-- Duck', {}), { theme: 'dracula', light: false }))
  assert.deepEqual(new Set(cls.map(box => box.stroke)).size, 2)
  const er = boxes(colorBoxes(renderMermaidSVG('erDiagram\n  CUSTOMER ||--o{ ORDER : places', {}), { theme: 'dracula', light: false }))
  assert.deepEqual(new Set(er.map(box => box.stroke)).size, 2)
})

test("a timeline's period shares one color with its events, and each period gets its own", () => {
  const svg = colorBoxes(renderMermaidSVG('timeline\n  2024 : Alpha : Beta\n  2025 : Stable', {}), { theme: 'nord-light', light: true })
  const [first, second] = svg.split('data-id="period-1"')
  const firstStrokes = [...first.matchAll(/class="timeline-box"[^>]*stroke="([^"]*)"/g)].map(m => m[1])
  const secondStrokes = [...second.matchAll(/class="timeline-box"[^>]*stroke="([^"]*)"/g)].map(m => m[1])
  assert.deepEqual(firstStrokes, Array(3).fill(PALETTES['nord-light'][0]))
  assert.deepEqual(secondStrokes, Array(2).fill(PALETTES['nord-light'][1]))
})

test("a mindmap's branches each get a color shared by the nodes on them, from the palette's second, and the root keeps the accent", () => {
  const svg = colorBoxes(renderMermaidSVG('mindmap\n  root\n    A\n      A1\n    B', {}), { theme: 'nord-light', light: true })
  const stroke = label => new RegExp(`stroke="([^"]*)"[^>]*/>\\s*<text[^>]*>${label}<`).exec(svg)?.[1]
  assert.equal(stroke('A'), PALETTES['nord-light'][1])
  assert.equal(stroke('A1'), PALETTES['nord-light'][1])
  assert.equal(stroke('B'), PALETTES['nord-light'][2])
  const root = svg.slice(svg.indexOf('<g class="mindmap-root"'), svg.indexOf('<g class="mindmap-node"'))
  assert.doesNotMatch(root, /stroke="#/)
})

test("a gantt chart's plain bars take one color per section, from the palette's second, and tagged bars keep theirs", () => {
  const source = [
    'gantt',
    '  section A',
    '    a1 :a1, 2024-01-01, 1d',
    '    a2 :active, a2, after a1, 1d',
    '  section B',
    '    b1 :b1, after a2, 1d',
    '    b2 :crit, b2, after b1, 1d',
    '    b3 :milestone, b3, after b2, 0d',
  ].join('\n')
  const svg = colorBoxes(renderMermaidSVG(source, {}), { theme: 'nord-light', light: true })
  const shape = task => svg.split(`data-task="${task}">`)[1].split('</g>')[0]
  const stroke = task => /stroke="([^"]*)"/.exec(shape(task))?.[1]
  assert.equal(stroke('a1'), PALETTES['nord-light'][1])
  assert.equal(stroke('b1'), PALETTES['nord-light'][2])
  assert.equal(stroke('b3'), PALETTES['nord-light'][2])
  // Active and critical bars take their class's colors, not a section's
  assert.equal(stroke('a2'), undefined)
  assert.equal(stroke('b2'), undefined)
})

test("a git graph's branches each get a color shared by their lines and commits", () => {
  const source = [
    'gitGraph',
    '  commit id: "a"',
    '  branch develop',
    '  commit id: "b"',
    '  checkout main',
    '  merge develop id: "m"',
  ].join('\n')
  const svg = colorBoxes(renderMermaidSVG(source, {}), { theme: 'nord-light', light: true })
  const strokes = cls =>
    [...svg.matchAll(new RegExp(`<g class="${cls}" data-id="([^"]*)">([\\s\\S]*?)</g>`, 'g'))].map(([, id, body]) => [
      id,
      /stroke="(#[^"]*)"/.exec(body)?.[1],
    ])
  const lines = new Map(strokes('git-branch-lines'))
  const marks = new Map(strokes('git-branch'))
  assert.equal(marks.size, 2)
  for (const [id, color] of marks) assert.equal(lines.get(id), color, id)
  assert.equal(marks.get('branch-0'), PALETTES['nord-light'][0])
  assert.equal(marks.get('branch-1'), PALETTES['nord-light'][1])
})

test('the auto theme picks colors by the background, a dark one mixing in more of the color', () => {
  const source = renderMermaidSVG('graph TD\n  A --> B', {})
  const [light] = boxes(colorBoxes(source, { theme: 'auto', light: true }))
  const [dark] = boxes(colorBoxes(source, { theme: 'auto', light: false }))
  assert.equal(light.stroke, PALETTES['github-light'][0])
  assert.equal(dark.stroke, PALETTES['catppuccin-mocha'][0])
  assert.ok(dark.fill.includes(' 20%,'), dark.fill)
})

test('resolveCss turns the fill into a plain color mixed into the background', () => {
  const svg = colorBoxes(renderMermaidSVG('graph TD\n  A --> B', {}), { theme: 'nord-light', light: true })
  const out = resolveCss(svg, { '--bg': '#ffffff', '--fg': '#000000' })
  const [a] = boxes(out)
  // #5e81ac mixed 14% into white
  assert.equal(a.fill, '#e8edf3')
  assert.ok(!out.includes('color-mix('), 'color-mix() left in the SVG')
})

test('each kanban column is tinted in a color of its own, its cards outlined in it and left in the background color', () => {
  const svg = colorBoxes(renderMermaidSVG('kanban\n  todo[Todo]\n    a[A]\n  done[Done]\n    b[B]', {}), { theme: 'nord-light', light: true })
  const columns = [...svg.matchAll(/<g class="kanban-column" data-id="[^"]*">([\s\S]*?)<\/g>/g)].map(m => m[1])
  assert.equal(columns.length, 2)
  columns.forEach((body, i) => {
    const color = PALETTES['nord-light'][i]
    assert.ok(body.includes(`fill="color-mix(in srgb, ${color} 14%, var(--bg))" stroke="${color}"`), body)
    assert.ok(body.includes(`fill="var(--bg)" stroke="${color}"`), body)
  })
})

test("each swimlane lane's band, header and nodes share a color of their own, the body tinted faintly", () => {
  const source = 'swimlane-beta LR\n  subgraph a [A]\n    x[X]\n  end\n  subgraph b [B]\n    y[Y]\n  end\n  x --> y'
  const svg = colorBoxes(renderMermaidSVG(source, {}), { theme: 'nord-light', light: true })
  const groups = [...svg.matchAll(/<g class="swimlane-lane" data-id="([^"]*)"[^>]*>([\s\S]*?)<\/g>/g)]
  // A band and a group of nodes for each lane
  assert.deepEqual(groups.map(m => m[1]), ['lane-0', 'lane-1', 'lane-0', 'lane-1'])
  groups.forEach(([, id, body]) => {
    const color = PALETTES['nord-light'][Number(id.slice('lane-'.length))]
    assert.ok(body.includes(`fill="color-mix(in srgb, ${color} 14%, var(--bg))"`), body)
    assert.ok(body.includes(`stroke="${color}"`), body)
  })
  assert.ok(groups[0][2].includes('fill-opacity="0.35"'), groups[0][2])
})

test("each tree view top-level node's lines share a color of their own, the names and the highlight keeping theirs", () => {
  const source = 'treeView-beta\n  a/\n    b :::highlight\n  c/\n    d\n  e'
  const svg = colorBoxes(renderMermaidSVG(source, {}), { theme: 'nord-light', light: true })
  const groups = [...svg.matchAll(/<g class="treeview-branch" data-id="([^"]*)"[^>]*>([\s\S]*?)<\/g>/g)]
  assert.deepEqual(groups.map(m => m[1]), ['branch-0', 'branch-1', 'branch-2'])
  groups.slice(0, 2).forEach(([, , body], i) => {
    const lines = [...body.matchAll(/<line\b[^>]*>/g)].map(m => m[0])
    assert.ok(lines.length > 0, body)
    for (const line of lines) assert.ok(line.includes(`stroke="${PALETTES['nord-light'][i]}"`), line)
  })
  // The names stay in the text color, and the highlight in the accent color
  assert.ok(!/<text\b[^>]*stroke="#/.test(groups[0][2]), groups[0][2])
  assert.ok(groups[0][2].includes('stroke="var(--_arrow)"'), groups[0][2])
  // A top-level node with nothing under it has no lines to color
  assert.ok(!groups[2][2].includes('<line'), groups[2][2])
})

test("each Ishikawa main cause shares a color with its bones, arrowheads and box, from the palette's second color, the names keeping theirs", () => {
  const source = 'ishikawa-beta\n  E\n  a\n    a1\n  b\n  c\n    c1\n      c2'
  const svg = colorBoxes(renderMermaidSVG(source, {}), { theme: 'nord-light', light: true })
  const groups = [...svg.matchAll(/<g class="ishikawa-cause" data-id="([^"]*)"[^>]*>([\s\S]*?)<\/g>/g)]
  assert.deepEqual(groups.map(m => m[1]), ['cause-0', 'cause-1', 'cause-2'])
  groups.forEach(([, , body], i) => {
    // The head takes the accent, which is often the palette's first color
    const color = PALETTES['nord-light'][i + 1]
    const lines = [...body.matchAll(/<line\b[^>]*>/g)].map(m => m[0])
    assert.ok(lines.length > 0, body)
    for (const line of lines) assert.ok(line.includes(`stroke="${color}"`), line)
    const arrows = [...body.matchAll(/<polygon\b[^>]*>/g)].map(m => m[0])
    assert.equal(arrows.length, lines.length, body)
    for (const arrow of arrows) assert.ok(arrow.includes(`fill="${color}"`), arrow)
    assert.ok(body.includes(`fill="color-mix(in srgb, ${color} 14%, var(--bg))"`), body)
    assert.ok(!/<text\b[^>]*(?:stroke|fill)="#/.test(body), body)
  })
  // The spine and the head stay outside the groups, in the line and accent colors
  assert.ok(/<line\b[^>]*stroke="var\(--_line\)"[^>]*class="ishikawa-spine"/.test(svg), svg)
})

// For each radar-curve group in the SVG, its data-id and the fill and stroke of its shape
function radarParts(svg) {
  return [...svg.matchAll(/<g class="radar-curve" data-id="([^"]*)">\s*<(?:path|rect)\b([^>]*)>/g)].map(m => ({
    id: m[1],
    fill: /fill="([^"]*)"/.exec(m[2])?.[1],
    stroke: /stroke="([^"]*)"/.exec(m[2])?.[1],
  }))
}

const RADAR = 'radar-beta\n  axis a, b, c\n  curve x{1, 2, 3}\n  curve y{3, 2, 1}'

test("each radar curve's fill, line and legend swatch share a color of its own", () => {
  const parts = radarParts(colorBoxes(renderMermaidSVG(RADAR, {}), { theme: 'nord-light', light: true }))
  // A fill, a line and a swatch for each of the two curves
  assert.equal(parts.length, 6)
  for (const part of parts) {
    const color = PALETTES['nord-light'][Number(part.id.replace('curve-', ''))]
    const tint = `color-mix(in srgb, ${color} 14%, var(--bg))`
    assert.ok(part.fill === tint || part.stroke === color, JSON.stringify(part))
    assert.ok(part.fill !== 'var(--_node-fill)' && part.stroke !== 'var(--_node-stroke)', JSON.stringify(part))
  }
})

test('with SERIES_CLASSES alone (box_colors set to false), radar curves are colored but boxes keep the theme color', () => {
  const parts = radarParts(colorBoxes(renderMermaidSVG(RADAR, {}), { theme: 'nord-light', light: true, classes: SERIES_CLASSES }))
  assert.deepEqual(new Set(parts.map(p => p.stroke === 'none' ? p.fill : p.stroke)).size, 4)
  const flow = colorBoxes(renderMermaidSVG('graph TD\n  A --> B', {}), { theme: 'nord-light', light: true, classes: SERIES_CLASSES })
  for (const box of boxes(flow)) {
    assert.equal(box.stroke, 'var(--_node-stroke)')
    assert.equal(box.fill, 'var(--_node-fill)')
  }
})
