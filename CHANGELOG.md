# Changelog

## 0.19.0

- Adds a diagram pane, off by default: with the new `pane` option set to `true`, the diagrams in Claude's replies are also shown one at a time in a pane beside the chat, drawn again to the pane's width and height. The replies keep their diagrams either way.
- The pane opens by itself when a reply brings a new diagram, which Claude Code draws only from 144 terminal columns (110 once you have opened it), and `/mermaid-tint pane` opens it at any width with the keyboard in it. `p` and `n` step through the session's 20 newest diagrams, wrapping around, `f` spreads the pane over the whole window and back (Escape puts it back too; Claude Code 2.1.334 or later), and `q` closes the pane. In box drawing the pane shows box drawing; with `mode` set to `off` there is no pane. Only diagrams drawn in the replies go to it.
- `/mermaid-tint` says whether the pane is on.

## 0.18.0

- Draws `ishikawa-beta` (and `ishikawa`), as pictures and in box drawing; it was left as code before. As in Mermaid, the first node is the effect and the rest are its causes, nested by their indent counted from the first cause's, a cause less indented than the first being a main cause; a text that starts with `ishikawa` is rejected, as Mermaid reads it as the keyword. A blank line right after the header and blanks at the end of the header line are skipped, where Mermaid rejects the diagram. The options in a frontmatter block and the theme variables are not read, and a diagram that starts with a frontmatter block stays code.
- In pictures, the diagram is a fishbone, as in Mermaid: the effect in a head filled with the accent, the main causes above and below the spine in turns, each on a slanted bone ending in its boxed name, and the causes under them on bones that turn between level and slanted, every bone pointing to the one it comes off. Names wrap by Japanese line breaking rules (kinsoku) into lines of even length, where Mermaid wraps at 15 letters between words; a main cause's box stands past its bone's end, the rows along a bone are at least a name's height apart, and each pair of main causes stands clear of everything drawn for the pair before, so no name runs over another. With `box_colors` on, each main cause shares a color with its bone, arrowheads, box and the causes under it, starting from the palette's second color, as the head takes the accent.
- In box drawing, the effect is on the first line and the causes are a tree under it, in the order written. A name that would pass 80 columns wraps by Japanese line breaking rules, so box drawing of an `ishikawa-beta` gets two-cell letters as they are, as a `kanban`'s does.
- Tells Claude that `ishikawa-beta` is drawn, where `teach_claude` is on.
- The gallery in the README shows an Ishikawa diagram too.
- Updates the bundled beautiful-mermaid to commit `1bbb148` of the fork, which adds the Ishikawa diagrams.

## 0.17.0

- Draws `swimlane-beta`, as pictures and in box drawing; it was left as code before. The statements are a flowchart's, and the top-level subgraphs are the lanes, as in Mermaid: `subgraph id [Title]` gives a lane its title, a step listed in two lanes stays in the first, a lane that loses all its steps that way is dropped unless an arrow points at it, a subgraph inside a lane is not drawn and its steps belong to the lane, and the steps outside every lane go to an untitled lane drawn first. The `TB` (the default), `BT`, `LR` and `RL` directions are read. A step listed again in a later lane without its shape keeps that lane, where Mermaid drops it. The options in a frontmatter block and the theme variables are not read, and a diagram that starts with a frontmatter block stays code.
- In pictures, the lanes stand side by side, each with its title in a header at the start of the flow (turned to run along it in `LR` and `RL`), and each step in its lane's band. The steps are laid out by layers of the flow, as in a flowchart, rather than by Mermaid's swimlane layout, and the arrows run at right angles between the layers; an arrow going back, or one that would cross a step, runs along the far side of its lane. A loop goes back at the arrow that closes it, so its steps follow the flow as written, and labels that would overlap, such as those of the arrows leaving a decision, stand side by side. Shapes, line styles, labels, `classDef`, `style` and `linkStyle` are drawn as in flowcharts. Arrows to a lane itself are not drawn. With `box_colors` on, each lane's band, header and steps share a color of their own, the band tinted faintly.
- In box drawing, each lane is a heading with its steps listed under it in the order written, and under each step the arrows leaving it, drawn with the flowchart's lines and arrow heads, a label inside the line and the lane the arrow goes to in brackets where it is another; an arrow to a lane points at the lane's name. A diagram fits 80 columns, and steps wrap by Japanese line breaking rules (kinsoku), so box drawing of a `swimlane-beta` gets two-cell letters as they are, as a `kanban`'s does.
- Draws `treeView-beta`, as pictures and in box drawing; it was left as code before. As in Mermaid, the depth of a node comes from its indent, or from the `├──`, `└──` and `│` it is drawn with; a name may be quoted, a trailing `/` makes a directory, `:::highlight` highlights a row and `## text` gives a description. Each node takes one line, where Mermaid lets a node run on to the next. `icon(…)` is read but not drawn, and the options in a frontmatter block and the theme variables are not read; a diagram that starts with a frontmatter block stays code.
- In pictures, the rows stand one under another with lines from each parent, as in Mermaid, without the `/` at the root: a directory in bold with its trailing `/`, a description in italics in one column after the longest name, and a highlighted row boxed in the accent color. With `box_colors` on, the lines under each top-level node share a color of their own, and the names keep the text color.
- In box drawing, the tree is drawn as Mermaid draws it, the descriptions in one column and a highlighted row marked with `▶`. A description that would pass 80 columns wraps inside its column, or under its row where the column is narrow, by Japanese line breaking rules (kinsoku), so box drawing of a `treeView-beta` gets two-cell letters as they are, as a `kanban`'s does.
- Tells Claude that `swimlane-beta` and `treeView-beta` are drawn, where `teach_claude` is on.
- The gallery in the README shows a swimlane diagram and a tree view too.
- Updates the bundled beautiful-mermaid to commit `0eed419` of the fork, which adds the swimlane diagrams and tree views.

## 0.16.1

- In pictures, a kanban card's text no longer breaks early, leaving its last letter alone on a line (`上げ` / `る`), nor runs into the card's padding. A line's width was the sum of its words' and letters' widths, each measured to its last drawn pixel and given padding of its own; now each is its advance, the room it takes before the next one, so a line of Japanese, measured letter by letter, comes to its true width. Box drawing is unchanged.
- Pictures drawn before are drawn again.
- Updates the bundled beautiful-mermaid to commit `25166ff` of the fork, which makes this fix.

## 0.16.0

Fixes places where a drawing said something other than the Mermaid code, as someone who sees only the drawing would read it, and reads syntax that was dropped before.

- Flowcharts: links ending in a circle or a cross (`--o`, `--x`, `o--o`, `x--x`, and their thick and dotted forms) are read, and drawn with their ends in pictures and in box drawing (`●` and `×`). Before, the rest of the line, with the box at the far end, was dropped. Invisible links (`~~~`) place their boxes without a line, and a link that cannot be read leaves the diagram as code. In box drawing, two links between the same two boxes, both ways or twice the same way, are drawn as two lines rather than as one line with arrows at both ends, and lines whose ends differ no longer share a point. A link to a subgraph itself is drawn to it.
- State diagrams: in box drawing, a composite state is a box in the diagram it is in, its contents drawn under the diagram in a frame of its own, so outer states no longer appear inside it and the lines to it are kept. `<<fork>>` and `<<join>>` are drawn as bars and `<<choice>>` as a diamond, in pictures and in box drawing; they were plain states named after their ids before. Notes (`note right of X : …`, and the form ending with `end note`) are drawn beside their states, joined to them by a dotted line; below and above them in left-to-right diagrams. In box drawing, the start and end are points (`●` and `◎`) rather than empty boxes, and a vertical line no longer shows through the spaces of a label on it.
- Class diagrams: in box drawing, lines from one box no longer run together. Lines with the same marker at a box (such as subclasses' inheritance lines) branch from one marker, lines with different markers leave from points of their own, and each crosses the gap between the levels on a row of its own, so a later line no longer covers an earlier one's marker. Relations are read as Mermaid reads them, a marker or none at each end of a solid or dotted line: `--` has no arrow, and `..`, markers at both ends (`*--o`, `<|--|>`, `<-->`) and lollipops (`()--`) are drawn rather than dropped with their classes. Cardinalities (`"1" --> "*"`) are drawn in box drawing. A `namespace` is drawn as a frame in pictures and listed under the drawing in box drawing.
- ER diagrams: in box drawing, each relation is routed on a path of its own, so two relations no longer share a line, and labels are no longer cut. Mermaid's cardinality words (`only one`, `zero or more`, `one or many` and the like), `to` and `optionally to`, quoted names and entities on a line of their own are read; a relation that cannot be read leaves the diagram as code rather than vanishing. In pictures, zero or one (`|o`) and one or more (`}|`) get Mermaid's markers.
- Sequence diagrams: all ten of Mermaid's arrows are told apart (no head, `-x` as a cross, `-)` as an open head, `<<->>` with heads at both ends), and `autonumber`, `activate` and `deactivate` are drawn. `critical` with its `option` and `box` groups are drawn; `option` was read as `opt` before, and a keyword now ends at a word boundary, so `android->>B` is a message. A participant made with `create` appears at the message that creates it, and one ended with `destroy` has its lifeline end in a cross. A block or box left open, a divider outside its block, and `create` or `destroy` without the message for it leave the diagram as code, as in Mermaid.
- Pie charts show their values in box drawing with `showData`. Mindmaps read the bang `))…((` and cloud `)…(` shapes, and draw them in pictures.
- In box drawing of bottom-to-top diagrams, rounded corners are turned over with the rest of the drawing.
- Pictures drawn before are drawn again.
- Updates the bundled beautiful-mermaid to commit `8feb989` of the fork, which makes these fixes.

## 0.15.0

- Draws `radar-beta`, as pictures and in box drawing; it was left as code before. Axes, curves with their values in the axes' order or by axis name, `title`, `max`, `min`, `ticks`, `graticule` and `showLegend` are read; `accTitle`, `accDescr` and comments are skipped. As in Mermaid, statements need no line breaks between them, and a chart without axes, a curve without values, values that mix both forms or a value missing for an axis leaves the chart as code. The options in a frontmatter block (`axisScaleFactor`, `curveTension` and the like) and the theme variables are not read, and a chart that starts with a frontmatter block stays code.
- In pictures, the axes run from the center, the first straight up and the rest clockwise, with the graticule as circles or polygons and each curve's values from `min` at the center to `max` at the rim, as in Mermaid; `max` is the largest value where not given. Each curve is drawn in a color of its own from the theme's box colors, with a translucent fill, and its lines over all the fills, so no curve hides another's line. Unlike Mermaid, the chart grows to fit its axis names rather than cutting them, and the legend stands to the right of the chart rather than over its corner. A curve with a different number of values than axes is left out of the chart, as in Mermaid.
- A radar chart's curves are colored with `box_colors` set to `false` too, as a chart's series must be told apart, as a pie chart's slices are.
- In box drawing, each axis is a heading, with a bar from `min` to `max` for each curve under it and the curve's value over `max`, so the curves can be compared along each axis. A chart fits 80 columns: long names take columns from the bars, and are never cut.
- Tells Claude that `radar-beta` is drawn, where `teach_claude` is on. Pictures drawn before are drawn again.
- Updates the bundled beautiful-mermaid to commit `e92aa74` of the fork, which adds the radar charts.

## 0.14.0

- Draws `kanban`, as pictures and in box drawing; it was left as code before. Columns and cards are told apart by indentation, as in Mermaid, and a card's `@{ … }` gives its `assigned`, `ticket`, `priority` and `label`. Node shapes, `:::class` and `::icon()` are read but not drawn, as in Mermaid's kanban. As in Mermaid, a card indented less than the columns, text after a node or a shape name in capitals leaves the chart as code. Stray spaces and a `%%` comment after a node are ignored. The options in a frontmatter block (`ticketBaseUrl` and the like) are not read.
- In pictures, the columns stand side by side with their names at the top and their cards stacked under them, each card with its text wrapped at the left, its ticket and person assigned below, and a bar along its left in its priority's color (`Very High`, `High`, `Low` and `Very Low`, as in Mermaid). With `box_colors` on, each column is tinted, and its cards outlined, in a color of its own.
- In box drawing, each column is a heading with its number of cards, its cards listed under it on tree lines, each followed by its priority, ticket and person assigned. A chart fits 80 columns.
- A card's text wraps by Japanese line breaking rules (kinsoku) in both: a punctuation mark, a closing bracket or a small kana does not start a line, and an opening bracket does not end one. Box drawing of a `kanban` gets two-cell letters as they are, rather than the stand-ins other kinds get, so the rules can see them. Markdown markers in a text are dropped, and `<br>` breaks the line.
- Tells Claude that `kanban` is drawn, where `teach_claude` is on. Pictures drawn before are drawn again.
- Updates the bundled beautiful-mermaid to commit `3d9a59b` of the fork, which adds the kanban boards.

## 0.13.0

- Draws `treemap-beta` (and `treemap`), as pictures and in box drawing; it was left as code before. Sections, leaves with their values (written with `:` or `,`), nesting by indentation, `title`, and `:::class` with `classDef` are read; `accTitle`, `accDescr` and comments are skipped. As in Mermaid, a negative value or a line that is neither a section nor a leaf leaves the chart as code. Stray spaces Mermaid trips on, such as at the end of a line or before a comment, are ignored. The options in a frontmatter block (`valueFormat` and the like) and the theme variables are not read.
- In pictures, the boxes are nested and laid out as Mermaid lays them out (squarified, largest first), each section with its name and total along its top and each leaf with its name and value in the middle; `classDef`'s `fill`, `stroke`, `stroke-width` and `color` are drawn. A name too long for its box is shortened with `…`, and a leaf of 0 and a section without leaves are left out. With `box_colors` on, the boxes under each top-level section share a color.
- In box drawing, the nesting is a tree, each item with its value, a bar of its share of the whole and that share in percent, largest first. Names are never cut: long names take columns from the bar, and where even a short bar does not fit, it is left out. A chart fits 80 columns.
- Tells Claude that `treemap-beta` is drawn, where `teach_claude` is on. Pictures drawn before are drawn again.
- Updates the bundled beautiful-mermaid to commit `ff729ee` of the fork, which adds the treemaps.

## 0.12.1

- Moves the plugin's scripts from `bin/` to `scripts/`. Claude Code puts a plugin's `bin/` folder on the Bash tool's `PATH`, so the twelve `.mjs` files showed up there as commands, though the mod runs them by their full path. `claude plugin validate` also warns about files in `bin/`, which claude.ai refuses, from Claude Code 2.1.336. Diagrams are drawn as before.

## 0.12.0

- Draws `quadrantChart`, as pictures and in box drawing; it was left as code before. Points' styles are read and drawn (`radius`, `color`, `stroke-color` and `stroke-width`, written on a point or through `:::class` and `classDef`), and so are an axis with only its low end, quoted texts and `accTitle` and `accDescr` lines. As in Mermaid, a coordinate outside 0 to 1 or a style it doesn't take leaves the chart as code. A point named after the header (`quadrantChart redraw: [0.5, 0.5]`) is read as a point.
- In pictures, the chart is laid out as Mermaid lays it out: a bordered plot whose quadrants are tinted with the accent, quadrant 1 most strongly, the quadrant names at the top of their quadrants, the axis labels centered on their halves, the y-axis's turned on their side, and each point's name below it. The plot widens for long names, and a point's name stays inside the plot and moves above, right or left of the point where it would cover another name or point.
- In box drawing, the quadrant names are written into the lines at the top of their quadrants, and each point is its number, with a list under the chart of each number's name and coordinates. A chart fits 80 columns.
- Tells Claude that `quadrantChart` is drawn, where `teach_claude` is on. Pictures drawn before are drawn again.
- Updates the bundled beautiful-mermaid to commit `57e9d55` of the fork, which redraws the quadrant charts.

## 0.11.1

- Draws a `gitGraph` cherry-pick's dashed line as a curve straight from the commit it copies. It ran along that commit's lane before, where the lane's solid line hid it, so it seemed to start where it turned. Box drawing is unchanged.
- Updates the bundled beautiful-mermaid to commit `e020d07` of the fork. Pictures drawn before are drawn again.

## 0.11.0

- Draws `gitGraph`, as pictures and in box drawing. `commit` (`id`, `type` and `tag`), `branch` (with `order`), `checkout` and `switch`, `merge` and `cherry-pick` are read, in the `LR`, `TB` and `BT` directions. Only commits given an `id` are labeled, as Mermaid's made-up ids change with every drawing. The options in a frontmatter block and the theme variables are not read, and a chart that starts with a frontmatter block stays code. Commands Mermaid rejects, such as a merge of a branch with no commits, leave the chart as code too.
- In pictures, merges have a ring inside, `REVERSE` commits are crossed out, `HIGHLIGHT` ones are squares, and cherry-picks have a dashed outline with a dashed line to the commit they copy; with `box_colors` on, each branch's lines and commits share a color. In box drawing, commits run one to a row, the newest on top, as `git log --graph` shows them, with each branch's name on its newest commit.
- Tells Claude that `gitGraph` is drawn, where `teach_claude` is on. Pictures drawn before are drawn again, so a `gitGraph` block cached as code is drawn.
- Updates the bundled beautiful-mermaid to commit `36ef2d9` of the fork, which adds the git graphs.

## 0.10.1

- Draws a `gantt` chart's vertical markers (tasks tagged `vert`) as a line across the rows with the name above the chart, and as a dotted column in box drawing. A marker takes no row but stays in the order of tasks, as in Mermaid, so a task after it with no start starts where it ends; such a chart was left as code before.
- Reads `tickInterval` (`1day`, `2week` and the like) and `weekday`: ticks fall at the interval given, a label that would run into the one before being left out, and week ticks start on the weekday given, or on Mondays.
- Writes the rest of the `axisFormat` directives in Mermaid's docs: `%c`, `%I`, `%p`, `%U`, `%w`, `%W`, `%x`, `%X` and `%Z` (`+0000`, as times are UTC).
- Widens a chart whose last tick label or marker name ran past its right edge.
- Updates the bundled beautiful-mermaid to commit `5b39c8e` of the fork. Pictures drawn before are drawn again.

## 0.10.0

- Draws `gantt` charts, as pictures and in box drawing. Sections, tasks, the `done`, `active`, `crit` and `milestone` tags, `after` and `until`, durations, `dateFormat`, `axisFormat` and `excludes` are read; `todayMarker`, `click`, `vert`, `tickInterval`, `weekday` and `displayMode` are left out. Dates are worked out in UTC, so a chart draws the same on any machine. A chart that refers to a task it doesn't define, or has a date its `dateFormat` doesn't read, stays code, where Mermaid would put the task at today's date, which would not match a picture drawn on another day.
- In pictures, a critical task is outlined in red, an active one tinted with the accent and a done one greyed out; with `box_colors` on, the plain bars of each section share a color, starting from the theme's second, as a mindmap's branches do. Week ticks fall on Mondays, next to the weekends `excludes weekends` shades. In box drawing, a task's tags are written after its bar, as the text has no colors.
- Tells Claude that `gantt` is drawn, where `teach_claude` is on. Pictures drawn before are drawn again, so a `gantt` block cached as code is drawn.
- Updates the bundled beautiful-mermaid to commit `efdd53a` of the fork, which adds the gantt charts.

## 0.9.1

- Removes old pictures from the cache folder with `$.fs.remove`, which Claude Code 2.1.333 added, so no `node` process is started for it. Older versions of Claude Code, which have no `$.fs.remove`, still leave the removal to `bin/prune.mjs`, and so does a removal that fails partway, for the files left. The mod still loads on 2.1.331 and 2.1.332 (checked on 2.1.332).

## 0.9.0

- Sizes boxes to their labels as drawn. beautiful-mermaid estimates text widths for Inter, which in other fonts was off by up to a third: Latin text in BIZ UDPGothic overran its estimate, and Japanese fell short of it, leaving wide margins. The diagram is now laid out twice: the first layout collects the labels, which are all measured in one picture in the fonts the diagram is drawn with, and the second lays the boxes out with those widths. Measuring adds about 0.1 s to a diagram the first time it is drawn. Pictures drawn before are drawn again.
- Updates the bundled beautiful-mermaid to commit `1299504` of the fork, which adds the `measureText` option this uses.

## 0.8.2

- Draws labels on Windows with `font` set to `auto`, the default. The mod gave the renderer no font there, since its default fonts were looked up only in the macOS and Linux folders, so pictures came out with no text. It now uses Segoe UI (or Arial) for labels and Consolas for class members, and falls back to Yu Gothic, Malgun Gothic and Microsoft YaHei for CJK text, so a font without those characters, such as Consolas, no longer leaves them out. Pictures drawn before are drawn again.

## 0.8.1

- Gives a timeline's boxes as much padding on each side as a flowchart's (20 px, up from 14), from commit `66b3272` of the fork. A long label drawn in a font a little wider than beautiful-mermaid's estimate, such as BIZ UDPGothic, no longer reaches the edges of its box.

## 0.8.0

- Box colors for timelines and mindmaps: each period of a timeline takes one color for its box and its events, and each branch from a mindmap's root takes one color for all its nodes. The root keeps the accent color, and the branches start from the theme's second box color, since the first is often the accent's hue. A vertical timeline (`timeline TD`), drawn with dots rather than boxes, isn't colored.
- Updates the bundled beautiful-mermaid to commit `b937557` of the fork, whose timeline and mindmap boxes now write their fill and outline as attributes and are grouped by period and by branch, as the other diagrams' boxes are.

## 0.7.3

- Draws again the diagrams cached by 0.6.1 to 0.7.2. The cache key's revision wasn't raised in 0.6.2 to 0.7.2, so a diagram drawn before kept its old drawing: box drawing with CJK labels a column off, and a `pie`, `timeline` or `mindmap` block that failed before stayed code.

## 0.7.2

- Updates the bundled beautiful-mermaid to commit `f8f3019` of the fork, which fixes two things in the new kinds:
  - A pie chart's legend widens its label column to the longest label, so a long label no longer runs into its value.
  - A mindmap with a node named `mindmap` (or starting with `title`) below the root is drawn: the node was read as the diagram's header, and the whole diagram stayed code.

## 0.7.1

- Fixes 0.7.0, which drew no diagrams once installed: Claude Code installs a plugin's packages only from the npm registry, so it skipped all of them when beautiful-mermaid came from the fork on GitHub. beautiful-mermaid, built from the same commit of the fork, is now bundled in `vendor/beautiful-mermaid` with its license, and its own dependencies, `elkjs` and `entities`, are installed from npm.
- The check for missing packages looks for `@resvg/resvg-js`, as beautiful-mermaid is no longer in `node_modules`.

## 0.7.0

- Draws `pie`, `timeline` and `mindmap` diagrams, as pictures and in box drawing. Their renderers come from [pull request #150](https://github.com/lukilabs/beautiful-mermaid/pull/150) to beautiful-mermaid, which isn't merged yet, so beautiful-mermaid is now installed from a pinned commit of the fork [khayasaka/beautiful-mermaid](https://github.com/khayasaka/beautiful-mermaid/tree/mermaid-tint). The fork also fixes their box drawing: a timeline no longer shows a `default:` heading and puts each event of a period on its own line, and the children of a mindmap's last branch are no longer indented one column too far.
- Leaves `quadrantChart` as code, as pictures and in box drawing alike: the same pull request draws it, but its box drawing cuts point labels to one letter.
- In a timeline, a formula whose text holds a colon stays as TeX, since a colon divides a period's events.
- Tells Claude it can use `pie`, `timeline` and `mindmap`.

## 0.6.2

- Keeps box drawing in its columns where labels hold Chinese, Japanese or Korean script, fullwidth forms or wide emoji. beautiful-mermaid's text renderer gave these letters one cell where the terminal draws two, so the box lines after them landed a column short. Each such letter is now laid out as two one-cell stand-ins and put back afterwards.
- Counts more letters as two cells wide: the ideographs beyond the BMP (U+20000 to U+3FFFD, such as 𠮷) and the emoji and symbols from U+2300 to U+2BFF that Unicode's East Asian Width marks Wide (✅, ⌛, ☕, ⭐ and the like). This also sizes pictures and box drawing that hold them correctly, and uses the CJK fonts for labels with those ideographs.

## 0.6.1

- Joins the cache folder with the separator its base folder already uses, so on Windows `/mermaid-tint` shows `C:\...\scratchpad\mermaid-tint\v2` instead of mixing `\` and `/`.

## 0.6.0

- First release, forked from [dazebug/mermaid-inline](https://github.com/dazebug/mermaid-inline) 0.1.3. Versions 0.2.0 to 0.5.2 were unpublished local versions.
- Renamed to `mermaid-tint`: the command is `/mermaid-tint`, and diagrams are cached under `mermaid-tint/v2`. Uninstall `mermaid-inline` before installing this plugin, or both draw the same diagrams.
- Declares the supported Claude Code versions in `plugin.json` (`engines["claude-code"]`: `>=2.1.331`, the version this release was tested on).
- Works on Windows: label fonts are also looked up in the Windows font folders, and `USERPROFILE` is used as the home folder when `HOME` is not set.
- Draws in a Windows terminal when Claude Code runs in WSL: diagram pictures up to 2 MiB are passed as data rather than as file paths, which the Windows terminal cannot open.
- Gives each box of a flowchart, state, sequence, class or ER diagram its own outline color from the theme, with a light fill of that color. The new option `box_colors` (default `true`) turns this off.
- Keeps the diagram pictures in the session's scratchpad, so Claude Code removes them with the session. Sessions without a scratchpad still use the cache folder, where pictures older than `cleanupPeriodDays` (30 days by default) are removed at session start.
- Removes the small steps (under 8 px) that beautiful-mermaid can leave in an edge just before its arrow head.
- Fixes arrow heads that resvg drew unrotated: class diagram arrows on downward edges, inheritance triangles, aggregation and composition diamonds, the start of `<-->` edges, and leftward messages in sequence diagrams.
- Tells Claude, once, when the renderer's npm packages are missing, and shows it in `/mermaid-tint`.

See the README for details.
