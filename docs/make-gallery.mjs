// Draws docs/kinds.png, the gallery of diagram kinds in the README: eighteen
// diagrams about an online shop, each drawn by renderPicture in the
// github-light theme and set on a card of its own, three to a row. A diagram
// given { wide: true } takes a card the width of a row instead; none does now.
//
// It also draws each diagram alone as docs/kinds/<kind>.png, and writes each
// kind's picture and its box drawing (renderText) between the
// <!-- kinds:start --> and <!-- kinds:end --> markers of README.md and
// README.ja.md, so a kind's two drawings stand side by side in the READMEs.
//
// Run with `node docs/make-gallery.mjs` after a change that draws diagrams
// differently (one that raises LOCAL_REVISION), on a machine with Segoe UI.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

import { diagramColors, renderPicture, renderText } from '../scripts/diagram.mjs'
import { pickFonts } from '../scripts/fonts.mjs'

const require = createRequire(import.meta.url)
const { Resvg } = require('@resvg/resvg-js')

const here = path.dirname(fileURLToPath(import.meta.url))
const outFile = path.join(here, 'kinds.png')
const kindDir = path.join(here, 'kinds')

// One row each for flows, structures and data. Flowcharts and state diagrams
// run left to right to suit the wide cards; the ER diagram has two entities,
// since beautiful-mermaid spreads entities wide and ignores `direction`.
const DIAGRAMS = [
  ['flowchart', `graph LR
  A[Cart] --> B[Checkout]
  B --> C{Paid?}
  C -->|Yes| D[Ship order]
  C -->|No| E[Retry payment]`],
  ['sequenceDiagram', `sequenceDiagram
  participant U as User
  participant S as Shop
  participant P as Payments
  U->>S: Place order
  S->>P: Charge card
  P-->>S: Approved
  S-->>U: Confirmation`],
  ['stateDiagram-v2', `stateDiagram-v2
  direction LR
  [*] --> Pending
  Pending --> Paid
  Paid --> Shipped
  Shipped --> Delivered
  Pending --> Cancelled
  Delivered --> [*]`],
  ['classDiagram', `classDiagram
  class Order {
    +int id
    +total() Money
  }
  Customer <|-- Member
  Customer <|-- Guest
  Customer --> Order
  Order o-- LineItem`],
  ['erDiagram', `erDiagram
  CUSTOMER ||--o{ ORDER : places
  CUSTOMER {
    int id PK
    string name
  }
  ORDER {
    int id PK
    date placed
  }`],
  ['mindmap', `mindmap
  root((Shop))
    Catalog
      Search
    Checkout
      Payments
    Support`],
  ['xychart-beta', `xychart-beta
  title "Orders per month"
  x-axis [Jan, Feb, Mar, Apr, May]
  y-axis "Orders" 0 --> 500
  bar [180, 240, 310, 280, 420]`],
  ['pie', `pie title Payment methods
  "Card" : 58
  "Wallet" : 27
  "Bank transfer" : 15`],
  ['timeline', `timeline
  title Launch plan
  Q1 : Design : Prototype
  Q2 : Beta
  Q3 : Launch : Marketing`],
  ['gantt', `gantt
  title Store launch
  dateFormat YYYY-MM-DD
  axisFormat %b %d
  section Build
    Catalog      :done, cat, 2026-01-05, 10d
    Checkout     :active, pay, after cat, 12d
  section Launch
    Load testing :crit, load, after pay, 5d
    Go live      :milestone, after load, 0d
    Marketing    :after load, 14d`],
  ['gitGraph', `gitGraph
  commit id: "init"
  branch feature/cart
  commit id: "cart model"
  commit id: "cart page"
  checkout main
  commit id: "fix prices"
  branch feature/checkout
  commit id: "payment"
  checkout main
  merge feature/cart id: "merge cart"
  checkout feature/checkout
  commit id: "receipts" type: HIGHLIGHT
  checkout main
  merge feature/checkout id: "release" tag: "v1.0"`],
  ['quadrantChart', `quadrantChart
  title Product priorities
  x-axis Low effort --> High effort
  y-axis Low value --> High value
  quadrant-1 Plan
  quadrant-2 Do now
  quadrant-3 Maybe later
  quadrant-4 Skip
  Wishlist: [0.3, 0.8]
  Gift cards: [0.75, 0.7]
  Dark mode: [0.2, 0.35]
  Live chat: [0.8, 0.25]`],
  ['treemap-beta', `treemap-beta
title Sales by category
"Clothing"
    "Shirts": 40
    "Shoes": 25
    "Bags": 10
"Electronics"
    "Phones": 35
    "Audio": 15
"Books": 20`],
  ['kanban', `kanban
  todo[To do]
    a[Gift wrapping]@{ priority: 'Low' }
    b[Size guide]
  doing[In progress]
    c[Checkout redesign]@{ assigned: 'Ana', priority: 'High' }
  done[Done]
    d[Search filters]@{ ticket: SHOP-12 }`],
  ['radar-beta', `radar-beta
  title Couriers compared
  axis speed["Speed"], price["Price"], tracking["Tracking"]
  axis reach["Reach"], care["Care"]
  curve a["Courier A"]{5, 2, 4, 3, 4}
  curve b["Courier B"]{3, 5, 2, 4, 3}
  max 5`],
  ['swimlane-beta', `swimlane-beta LR
  subgraph customer [Customer]
    order[Place order]
    receive([Receive])
  end
  subgraph shop [Shop]
    check{In stock?}
    pack[Pack]
  end
  subgraph courier [Courier]
    deliver[Deliver]
  end
  order --> check
  check -->|Yes| pack
  check -->|No| order
  pack --> deliver
  deliver --> receive`],
  ['treeView-beta', `treeView-beta
shop/
├── catalog/
│   ├── products.json ## 1,240 items
│   └── prices.csv
├── orders/
│   └── 2026-12.csv :::highlight
└── README.md`],
  ['ishikawa-beta', `ishikawa-beta
  Late deliveries
    Warehouse
      Picking errors
      Short staff
    Courier
      Missed pickups
    Orders
      Wrong address
      Paid late
    Stock
      Counts out of date`],
]

const THEME = 'github-light'
const FONT = 'Segoe UI'

// The gallery's measures in px; it is about as wide as themes.png.
const TILE_W = 620
const TILE_H = 440
const GAP = 32
const MARGIN = 32
const CAPTION = 44
const INSET = 20
const RADIUS = 18
// The largest scale from a diagram's picture to its card, at which labels
// come out about as big as in themes.png.
const MAX_SCALE = 0.5

// Each kind's own picture: drawn at this scale from renderPicture's (labels
// about 24 px) and shown at half its width, so it stays sharp on high-density
// screens. A picture wider than KIND_MAX_W is scaled down to it.
const KIND_SCALE = 2 / 3
const KIND_MAX_W = 1440
const KIND_PAD = 24

// The README files and how each names a kind's picture for screen readers.
const READMES = [
  { file: 'README.md', alt: kind => `The ${kind} example drawn as a picture` },
  { file: 'README.ja.md', alt: kind => `${kind} の例を画像で描いたもの` },
]
const START = '<!-- kinds:start -->'
const END = '<!-- kinds:end -->'

/** A PNG of an SVG, with the labels' fonts. */
function toPng(svg, fonts) {
  return new Resvg(svg, { fitTo: { mode: 'original' }, font: { loadSystemFonts: false, fontFiles: fonts.files, defaultFontFamily: FONT } })
    .render()
    .asPng()
}

/** A kind's picture and its box drawing, folded under the kind's name. */
function kindSection(tile, alt) {
  return [
    '<details>',
    `<summary><code>${tile.kind}</code></summary>`,
    '',
    `<img src="docs/kinds/${tile.file}" alt="${alt(tile.kind)}" width="${tile.shownWidth}">`,
    '',
    '```text',
    tile.text,
    '```',
    '',
    '</details>',
  ].join('\n')
}

const tileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-tint-gallery-'))
try {
  // The values the mod draws with in a terminal: ROW_PX and the cell's shape before it is measured.
  const request = { theme: THEME, font: FONT, rowPx: 48, cellRatio: 2.125, lineEm: 1.308, textScale: 1, boxColors: true, outDir: tileDir }
  const tiles = DIAGRAMS.map(([kind, source, { wide = false } = {}], i) => {
    const { file } = renderPicture({ key: `tile-${i}`, source, math: [], maxColumns: 255, maxRows: 255 }, request)
    const png = fs.readFileSync(file)
    // The width and the height from the PNG's IHDR chunk.
    // Box drawing as the mod draws it where pictures can't be shown. A few run past 80 columns
    // (the flowchart running left to right), which a terminal of 120 columns holds.
    const { text } = renderText({ key: `text-${i}`, source, math: [], maxColumns: 120 })
    return { kind, wide, png, text, width: png.readUInt32BE(16), height: png.readUInt32BE(20) }
  })

  // Each card's place: three to a row, a wide card alone on a row of its own.
  const places = []
  let col = 0
  let row = 0
  for (const tile of tiles) {
    if (tile.wide && col > 0) {
      row++
      col = 0
    }
    places.push({ col, row })
    col += tile.wide ? 3 : 1
    if (col >= 3) {
      row++
      col = 0
    }
  }
  const rows = row + (col > 0 ? 1 : 0)

  // Every card takes the same scale, the one the largest diagram needs, so labels are one size throughout.
  const cardWidth = tile => (tile.wide ? TILE_W * 3 + GAP * 2 : TILE_W)
  const areaH = TILE_H - CAPTION - INSET
  const scale = Math.min(MAX_SCALE, ...tiles.map(tile => Math.min((cardWidth(tile) - INSET * 2) / tile.width, areaH / tile.height)))

  const page = diagramColors({ theme: 'auto' }).colors
  const card = diagramColors({ theme: THEME }).colors
  const width = MARGIN * 2 + TILE_W * 3 + GAP * 2
  const height = MARGIN * 2 + TILE_H * rows + GAP * (rows - 1)
  const cards = tiles.map((tile, i) => {
    const x = MARGIN + places[i].col * (TILE_W + GAP)
    const y = MARGIN + places[i].row * (TILE_H + GAP)
    const areaW = cardWidth(tile) - INSET * 2
    const w = tile.width * scale
    const h = tile.height * scale
    return [
      `<rect x="${x}" y="${y}" width="${cardWidth(tile)}" height="${TILE_H}" rx="${RADIUS}" ry="${RADIUS}" fill="${card.bg}"/>`,
      `<text x="${x + INSET}" y="${y + 32}" font-family="${FONT}" font-size="18" fill="${card.muted ?? card.fg}">${tile.kind}</text>`,
      `<image x="${x + INSET + (areaW - w) / 2}" y="${y + CAPTION + (areaH - h) / 2}" width="${w}" height="${h}" href="data:image/png;base64,${tile.png.toString('base64')}"/>`,
    ].join('')
  })
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${page.bg}"/>${cards.join('')}</svg>`

  const fonts = pickFonts({ font: FONT })
  fs.writeFileSync(outFile, toPng(svg, fonts))
  console.log(`${outFile}: ${width}x${height}, scale ${scale.toFixed(3)}`)

  // Each kind alone, on the card's background with a margin
  fs.mkdirSync(kindDir, { recursive: true })
  for (const tile of tiles) {
    const kindScale = Math.min(KIND_SCALE, (KIND_MAX_W - KIND_PAD * 2) / tile.width)
    const w = Math.round(tile.width * kindScale + KIND_PAD * 2)
    const h = Math.round(tile.height * kindScale + KIND_PAD * 2)
    const kindSvg = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">`,
      `<rect width="100%" height="100%" fill="${card.bg}"/>`,
      `<image x="${KIND_PAD}" y="${KIND_PAD}" width="${tile.width * kindScale}" height="${tile.height * kindScale}" href="data:image/png;base64,${tile.png.toString('base64')}"/>`,
      '</svg>',
    ].join('')
    tile.file = `${tile.kind}.png`
    tile.shownWidth = Math.round(w / 2)
    fs.writeFileSync(path.join(kindDir, tile.file), toPng(kindSvg, fonts))
    console.log(`${path.join(kindDir, tile.file)}: ${w}x${h}`)
  }

  // The kinds' sections between the markers of each README; the rest of the file is left as it is
  for (const readme of READMES) {
    const file = path.join(here, '..', readme.file)
    const old = fs.readFileSync(file, 'utf8')
    const start = old.indexOf(START)
    const end = old.indexOf(END)
    if (start < 0 || end < start) throw new Error(`${readme.file}: the ${START} and ${END} markers are missing`)
    const sections = tiles.map(tile => kindSection(tile, readme.alt)).join('\n\n')
    fs.writeFileSync(file, `${old.slice(0, start + START.length)}\n\n${sections}\n\n${old.slice(end)}`)
    console.log(`${file}: ${tiles.length} kinds`)
  }
} finally {
  fs.rmSync(tileDir, { recursive: true, force: true })
}
