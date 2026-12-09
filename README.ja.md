# Mermaid Tint

[English](README.md) | 日本語

Claude の返信にある Mermaid の図を、ターミナルの中にそのまま図として描く、Claude Code の [mod](https://code.claude.com/docs/en/plugins/mods/overview) です。
Claude が ` ```mermaid ` のコードブロックを書くと、その場所にコードではなく図が出ます。
ラベルは、まわりの文字と同じ大きさで描きます。
画像を出せないターミナルでは、同じ図を Unicode の罫線で描きます。

![Claude Code の返信に、フローチャート・シーケンス図・状態遷移図が画像で描かれている画面。箱ごとに枠の色と薄い塗りが違う](docs/screenshot.png)

*Windows の gooztty で、テーマを `nord-light`、ラベルのフォントを BIZ UDPGothic にしたもの。*

[dazebug/mermaid-inline](https://github.com/dazebug/mermaid-inline) 0.1.3 を元に、Windows で使えるようにし、図の見た目と後片付けを直したものです。
元の作者と MIT のライセンスはそのまま引き継いでいます。
公開は 0.6.0 からです。
0.2.0〜0.5.2 は、公開する前に手元で直していたときの版です。

## 元の mermaid-inline との違い

- **Windows で使える**
  - フォントを Windows のフォントフォルダー（`~\AppData\Local\Microsoft\Windows\Fonts`・`%WINDIR%\Fonts`）からも探します。
    元は macOS と Linux のフォルダーしか探しませんでした。
  - `font` が `auto` のときは、ラベルを Segoe UI で描き、CJK の文字は Yu Gothic・Malgun Gothic・Microsoft YaHei で描きます。
    元は Windows に既定のフォントが無く、ラベルが描かれませんでした。
  - `HOME` の無い Windows では、`USERPROFILE` をホームとして使います。
- **WSL の Claude Code を Windows のターミナルで使っても描ける**：図の PNG を、ファイルのパスではなくデータで渡します。
  元はパスで渡していたので、Windows のターミナルが WSL のファイルを開けず、空の枠になっていました。
  2 MiB を超える図だけは、今までどおりパスで渡します。
- **箱ごとに色を付ける**：フローチャート・状態遷移図・シーケンス図・クラス図・ER 図の箱に、テーマの配色から1つずつ違う色の枠を付け、中をその色で薄く塗ります。
  タイムラインは時期とその出来事が同じ色に、マインドマップは中心から出た枝ごとに同じ色になります。
  ガントチャートは、タグの付いていない棒が section ごとに同じ色になります。
  gitGraph は、ブランチごとに線とコミットが同じ色になります。
  treemap は、一番上の section ごとに、その中の箱が同じ色になります。
  kanban は、列ごとに、列の塗りとその中のカードの枠が同じ色になります。
  swimlane は、レーンごとに、レーンの帯・見出し・中の手順が同じ色になります。
  treeView は、一番上の階層のノードごとに、その下のつなぎ線が同じ色になります。
  ishikawa は、大骨ごとに、骨・名前の枠・その下の原因が同じ色になります。
  radar は、系列ごとに違う色になります。
  設定の `box_colors` を `false` にすると、元と同じテーマの1色に戻ります。
  ただし radar の系列は、データの系列なので色分けしたままにします。
- **図が残り続けない**：描いた図は、セッションの scratchpad に置きます。
  Claude Code が古いセッションを片付けるときに、図も一緒に消えます。
  scratchpad の無いセッション（API キーでのログイン、Bedrock など）では、元と同じキャッシュのフォルダーに置きます。
  そこにある図は、`cleanupPeriodDays`（既定は 30 日）より古くなったら、セッションの開始時に消します。
- **線と矢印の描き崩れを直した**
  - 線の途中にできる 8px 未満の小さな段差を消します。
    元は、矢印の手前で線が少し折れて見えることがありました。
  - 矢印の向きを、resvg が読める形に書き直します。
    元は、クラス図の矢印が下向きの線でも右を向き、継承の三角・集約とコンポジションのひし形・`<-->` の始点の矢印が出ず、シーケンス図の左向きの矢印が右を向いていました。
- **描ける図が多い**：`pie`・`timeline`・`mindmap`・`gantt`・`gitGraph`・`quadrantChart`・`treemap-beta`・`kanban`・`radar-beta`・`swimlane-beta`・`treeView-beta`・`ishikawa-beta` も、画像と罫線の両方で描きます。
  元はコードのまま残していました。
- **図が Mermaid のコードと同じ意味になる**：画像を出せないところで罫線の図だけを見ても、コードと同じことが読み取れるように直しました。
  元は、読めない書き方の線を、その先の箱ごと黙って消していました（フローチャートの `--o`・`--x`、クラス図の `--`・`..`・両端の印、ER 図の多重度の別名など）。
  罫線では、同じ2つの箱の間の2本の線が1本に重なり、クラス図の継承の三角が後の線に隠れることもありました。
  状態遷移図の `<<fork>>`・`<<join>>`・`<<choice>>`・注記と、シーケンス図の矢印の種類・`autonumber`・`create`・`destroy` も描き分けます。
  Mermaid がエラーにする書き方は、一部を消した図を描かずに、コードのまま残します。
- **日本語などのラベルでも罫線の図がずれない**：中国語・日本語・韓国語の文字や幅の広い絵文字のように、ターミナルで2マスになる文字を2マスとして配置します。
  元は、その後ろの罫線が1マス左にずれていました。
- **どのフォントでもラベルが箱に収まる**：ラベルを、画像を描くときのフォントで測り、その幅に合わせて箱を作ります。
  元は beautiful-mermaid の Inter に合わせた見積もりを使っていたので、幅の広いフォントではラベルが箱の端に届き、日本語のラベルは左右の余白が広すぎました。
- **パッケージが無いことを知らせる**：図を描くための npm のパッケージが見つからないときは、次のプロンプトで Claude に知らせ、`/mermaid-tint` にも表示します。

## 動く環境

- Claude Code 2.1.331 以降の、ターミナルのセッション（`plugin.json` の `engines` で宣言しています）
- `PATH` に Node.js 18 以降と npm があること。
  Claude Code は、plugin を入れるときに npm で描画用のパッケージを入れ、mod は `node` で図を描きます
- 画像の図には、kitty graphics protocol で画像を出せるターミナルが要ります。
  Ghostty・cmux（Ghostty が土台）・kitty が対象で、tmux の中では出ません（tmux が画像を通さないため）。
  そのほかのターミナル（iTerm2・WezTerm・Terminal.app・Windows Terminal など）では、罫線の図になります
- macOS・Linux・Windows

デスクトップアプリ・VS Code・`claude -p` では何もせず、返信はいつもどおり表示されます。

## インストール

Claude Code のターミナルのセッションで、プロンプトに次のように入力します。

```
/plugin install mermaid-tint --marketplace khayasaka/claude-mod-mermaid-tint
```

marketplace を追加するか聞かれたら `y` で答え、スコープを選びます（最初に並ぶのはユーザーのスコープです）。

シェルから入れるときは、次のように実行します。

```
claude plugin install mermaid-tint --marketplace khayasaka/claude-mod-mermaid-tint
```

新しいセッションを始めるか、開いているセッションで `/reload-plugins` を実行します。
`/plugin` の有効な mod の一覧に `mermaid-tint` が載り、`/mermaid-tint` でこのターミナルで画像を描くかと、使うフォント・色・デザインが分かります。

元の mermaid-inline が入っていれば、先にアンインストールしてください。
両方入れると、同じ図を2つの mod が描こうとします。

mod は Claude Code の early access の機能で、API はリリースごとに変わることがあります。
この mod は Claude Code 2.1.331 で動作を確かめました。

## 更新

```
claude plugin marketplace update claude-mod-mermaid-tint
claude plugin update mermaid-tint@claude-mod-mermaid-tint
```

その後、Claude Code を起動し直します。
mod が自分で自分を更新することはありません。

## Windows で使うとき

- **ターミナル**：Windows で画像を出せるのは、今のところ Ghostty の Windows 向けの fork の gooztty で確かめただけです。
  Claude Code は、ターミナルの名前が kitty か Ghostty のときだけ画像を描くので、gooztty では次の2つが要ります。
  - 設定の `mode` を `on` にする（`auto` は、ターミナルを Ghostty か kitty と判定したときだけ画像にします）
  - 環境変数 `CLAUDE_CODE_FORCE_TERMINAL_IMAGES=1` を付けて Claude Code を起動する

  どちらも、画像を出せないターミナル（Windows Terminal など）で付けると、図が空の枠になります。
  gooztty のときだけ付くよう、PowerShell のプロファイルなどで `$Env:TERM_PROGRAM -eq 'gooztty'` を見て設定してください。
- **WSL**：WSL の Claude Code を gooztty で使うときは、Windows の環境変数 `TERM_PROGRAM` が WSL に渡るよう、`WSLENV` に `TERM_PROGRAM/u` を足してください。
  Linux では、日本語のラベルのために `fonts-noto-cjk` などを入れてください。

## 描ける図

次の種類を、どれも画像と罫線の両方で描きます。
ほかの種類（`journey`・`sankey-beta` など）や、読み取れない図は、Claude が書いたままのコードブロックで残ります。

| 種類 | 罫線の図 | 注意 |
|---|---|---|
| フローチャート（`graph`・`flowchart`） | 箱を矢印でつなぐ | 向きはどれでも描きます。 |
| `sequenceDiagram` | 参加者の縦線と、その間のメッセージ | |
| `stateDiagram-v2` | フローチャートと同じく、箱を矢印でつなぐ | |
| `classDiagram` | メンバーを書いたクラスの箱を、関係の線でつなぐ | |
| `erDiagram` | 属性を書いたエンティティの箱を、関係の線でつなぐ | |
| `mindmap` | 中心からの木 | |
| `xychart-beta` | 軸の上の棒や折れ線 | 棒グラフと折れ線グラフです。 |
| `pie` | 項目ごとの棒と割合 | |
| `timeline` | 時期ごとの箱と、その右に出来事 | |
| `gantt` | 日付の軸の上に、タスクごとの棒 | `todayMarker`・`click`・`displayMode` の行は読み飛ばし、日付は UTC で計算します。週の目盛りは、`weekday` の指定が無ければ月曜から始めます（Mermaid は日曜から）。定義していないタスクを参照する図や、`dateFormat` で読めない日付がある図は、コードのまま残します（Mermaid は、そのタスクを今日の日付に置きます）。 |
| `gitGraph` | `git log --graph` と同じく、1コミットを1行に、新しいものを上に | `id` を書いたコミットにだけラベルを付けます（Mermaid が作る id は、描くたびに変わるため）。 |
| `quadrantChart` | 点を番号で示し、図の下に番号ごとの名前と座標 | 点の装飾（`radius`・`color`・`stroke-color`・`stroke-width`、`:::class` と `classDef`）も描きます。点の名前は、ほかの名前や点に重ならない場所に置きます（Mermaid は点の下に置いたまま重ねます）。 |
| `treemap-beta`（`treemap` も） | 入れ子を木で示し、項目ごとに値・全体に対する割合の棒・割合を、値の大きい順に | Mermaid と同じく入れ子の四角で描き、`classDef` の装飾も描きます。値 0 の葉と、子の無い section は描きません。名前は途中で切りません。 |
| `kanban` | 列ごとの見出しの下にカードを並べ、カードの後ろに priority・チケット番号・担当者 | Mermaid と同じく列を横に並べてカードを積み、カードにチケット番号と担当者、priority の色の線を描きます。カードの本文は禁則処理をして折り返し、markdown の記号は外します。Mermaid の kanban と同じく、ノードの形・`:::class`・`::icon()` は描きません。 |
| `radar-beta` | 軸ごとの見出しの下に、系列ごとの棒（`min` から `max` まで）と `値 / max` | Mermaid と同じく中心から軸を伸ばして系列ごとの線を描き、系列ごとに色を変えます。軸の名前が切れないように図を広げ、凡例は図の右に置きます。 |
| `swimlane-beta` | レーンごとの見出しの下に、手順を書いた順に並べ、各手順の下にそこから出る矢印と、別のレーンへの矢印なら行き先のレーン | Mermaid と同じくレーンを並べ、各レーンの手順をその帯の中に置き、矢印を直角に引きます。手順の配置は、Mermaid の swimlane のレイアウトではなく、フローチャートと同じく流れの段で決めます。レーンの中の subgraph は箱として描かず、中の手順はそのレーンに入れます。レーンそのものへの矢印は、罫線の図だけで描きます。前のレーンの手順を、後のレーンで形を付けずに書き直しても、後のレーンは消しません（Mermaid は消します）。 |
| `treeView-beta` | Mermaid の罫線と同じ形の木で、説明を1つの列にそろえ、強調の行に `▶` を付けます。80 マスを超える説明は、禁則処理をして折り返します | Mermaid と同じく、親から子の行へつなぎ線を引いて行を並べます。根の `/` は描きません。ディレクトリは末尾の `/` を残して太字に、説明は一番長い名前の先の列に斜体で、強調の行はテーマの強調の色の枠で囲みます。アイコン（`icon(…)`）は描きません。1行に1ノードとして読みます（Mermaid は次の行に続けて書けます）。 |
| `ishikawa-beta`（`ishikawa` も） | 1行目に結果、その下に原因を書いた順に木で並べます。80 マスを超える名前は、禁則処理をして折り返します | Mermaid と同じく魚の骨の形で描きます。頭に結果、背骨の上下に交互に大骨、その下の原因は横と斜めの骨を交互に伸ばします。名前は禁則処理をして行の長さをそろえて折り返し、大骨の名前の枠は骨の先の外に置き、大骨の組どうしは前の組と重ならないように離して、名前どうしが重ならないようにします。宣言の直後の空行と、宣言の行末の空白は読み飛ばします（Mermaid はエラーにします）。 |

`gitGraph`・`quadrantChart`・`treemap-beta`・`kanban`・`radar-beta`・`swimlane-beta`・`treeView-beta`・`ishikawa-beta` の frontmatter の設定（`showBranches`・`valueFormat`・`ticketBaseUrl`・`curveTension`・`showIcons` など）とテーマの変数は読みません。
frontmatter で始まる `gitGraph`・`radar-beta`・`swimlane-beta`・`treeView-beta`・`ishikawa-beta` は、コードのまま残します。

![オンラインショップを題材にした18の小さな図を、白いカードに3枚ずつ並べたもの。フローチャート・シーケンス図・状態遷移図・クラス図・ER 図・マインドマップ・棒グラフ・円グラフ・タイムライン・ガントチャート・gitGraph・quadrantChart・treemap・kanban・レーダーチャート・swimlane・treeView・特性要因図](docs/kinds.png)

*どの種類も `github-light` のテーマで、ラベルのフォントは Segoe UI。種類ごとの画像と罫線は、[種類ごとの画像と罫線](#種類ごとの画像と罫線)で並べて見られます。*

図を描くのは、コードブロックが閉じていて、返信の一番上の階層か、箇条書きの項目の中にあるときです。
箇条書きの中の図は、その項目の字下げの位置に描きます。
引用の中の図と、まだ書き出し中の図（閉じるフェンスが届いていないもの）は、コードのままです。
ターミナルより幅の広い図は、幅に収まるよう縮めます。
画面より高い図は、ラベルが元の 60% より小さくならない範囲で、画面の高さに近づけて縮めます。

ラベルの中の数式は、LaTeX と同じく `$` で囲んで書けます（`$$`・`\(…\)`・`\[…\]` も使えます）。
[LaTeX Inline](https://github.com/dazebug/latex-inline) が画像を出せない場所で使う Unicode の文字で描きます。
たとえば `$x^2$` は x²、`$\alpha \le \beta$` は α ≤ β、`$\frac{a+b}{c}$` は (a + b)/c になります。
`$5` のように数式を始めない `$` は、書いたままです。
線のラベルの `|x|` のように、文字にすると図の書き方が変わってしまう数式も、書いたままです。

画像を描くセッションでだけ、Claude のシステムプロンプトに短い節を足します。
Mermaid のブロックが図として表示されること、描ける種類、図を小さくラベルを短くすることを伝えるものです。
`teach_claude` を `false` にすると、システムプロンプトには何も足しません。
そのときは、Claude が自分から書いたときか、頼んだときだけ図が出ます。

[LaTeX Inline](https://github.com/dazebug/latex-inline) と一緒に使えます。
図と数式の両方を含む返信では、どちらが先に動いても、それぞれの mod が自分の部分を描きます。
2つの間の空行がそろうよう、LaTeX Inline は 0.3.3 以降を使ってください。

### 種類ごとの画像と罫線

種類の名前を開くと、ギャラリーの図を1つだけ描いた画像と、画像を出せない場所で mod が描く罫線の図が並んで出ます。

<!-- kinds:start -->

<details>
<summary><code>flowchart</code></summary>

<img src="docs/kinds/flowchart.png" alt="flowchart の例を画像で描いたもの" width="627">

```text
┌──────┐     ┌──────────┐     ◇───────◇     ┌───────────────┐
│      │     │          │     │       │     │               │
│ Cart ├────►│ Checkout ├────►│ Paid? ├─Yes►│   Ship order  │
│      │     │          │     │       │     │               │
└──────┘     └──────────┘     ◇───┬───◇     └───────────────┘
                                  │
                                 No
                                  │
                                  │
                                  │
                                  │         ┌───────────────┐
                                  │         │               │
                                  └────────►│ Retry payment │
                                            │               │
                                            └───────────────┘
```

</details>

<details>
<summary><code>sequenceDiagram</code></summary>

<img src="docs/kinds/sequenceDiagram.png" alt="sequenceDiagram の例を画像で描いたもの" width="431">

```text
┌──────┐          ┌──────┐       ┌──────────┐
│ User │          │ Shop │       │ Payments │
└───┬──┘          └───┬──┘       └─────┬────┘
    │                 │                │
    │   Place order   │                │
    │─────────────────▶                │
    │                 │                │
    │                 │  Charge card   │
    │                 │────────────────▶
    │                 │                │
    │                 │   Approved     │
    │                 ◀╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌│
    │                 │                │
    │  Confirmation   │                │
    ◀╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌│                │
    │                 │                │
┌───┴──┐          ┌───┴──┐       ┌─────┴────┐
│ User │          │ Shop │       │ Payments │
└──────┘          └──────┘       └──────────┘
```

</details>

<details>
<summary><code>stateDiagram-v2</code></summary>

<img src="docs/kinds/stateDiagram-v2.png" alt="stateDiagram-v2 の例を画像で描いたもの" width="664">

```text
        ╭─────────╮     ╭───────────╮     ╭─────────╮     ╭───────────╮
        │         │     │           │     │         │     │           │
●──────►│ Pending ├────►│    Paid   ├────►│ Shipped ├────►│ Delivered ├──────►◎
        │         │     │           │     │         │     │           │
        ╰────┬────╯     ╰───────────╯     ╰─────────╯     ╰───────────╯
             │
             │
             │
             │
             │
             │          ╭───────────╮
             │          │           │
             └─────────►│ Cancelled │
                        │           │
                        ╰───────────╯
```

</details>

<details>
<summary><code>classDiagram</code></summary>

<img src="docs/kinds/classDiagram.png" alt="classDiagram の例を画像で描いたもの" width="514">

```text
┌──────────┐
│ Customer │
└──────────┘
        │ △
        │ └───────────────┬────────────┐
        ▼                 │            │
┌───────────────┐    ┌────────┐    ┌───────┐
│ Order         │    │ Member │    │ Guest │
├───────────────┤    └────────┘    └───────┘
│ +id: int      │
├───────────────┤
│ +total: Money │
└───────────────┘
        ◇
      ┌─┘
      │
┌──────────┐
│ LineItem │
└──────────┘
```

</details>

<details>
<summary><code>erDiagram</code></summary>

<img src="docs/kinds/erDiagram.png" alt="erDiagram の例を画像で描いたもの" width="574">

```text
┌────────────────┐      ┌────────────────┐
│ CUSTOMER       │      │ ORDER          │
├────────────────┤      ├────────────────┤
│ PK int id      ││───○╟│ PK int id      │
│    string name │places│    date placed │
└────────────────┘      └────────────────┘
```

</details>

<details>
<summary><code>mindmap</code></summary>

<img src="docs/kinds/mindmap.png" alt="mindmap の例を画像で描いたもの" width="378">

```text
Shop
├─ Catalog
│  └─ Search
├─ Checkout
│  └─ Payments
└─ Support
```

</details>

<details>
<summary><code>xychart-beta</code></summary>

<img src="docs/kinds/xychart-beta.png" alt="xychart-beta の例を画像で描いたもの" width="720">

```text
                         Orders per month

 500┤····························································
    │
    │
    │                                                  ████████
 400┤··················································████████··
    │                                                  ████████
    │                                                  ████████
    │                          ████████                ████████
 300┤··························████████····████████····████████··
    │                          ████████    ████████    ████████
    │              ████████    ████████    ████████    ████████
 200┤··············████████····████████····████████····████████··
    │  ████████    ████████    ████████    ████████    ████████
    │  ████████    ████████    ████████    ████████    ████████
    │  ████████    ████████    ████████    ████████    ████████
 100┤··████████····████████····████████····████████····████████··
    │  ████████    ████████    ████████    ████████    ████████
    │  ████████    ████████    ████████    ████████    ████████
    │  ████████    ████████    ████████    ████████    ████████
   0┼··████████····████████····████████····████████····████████··
    ┼──────┬───────────┬───────────┬───────────┬───────────┬─────
          Jan         Feb         Mar         Apr         May
```

</details>

<details>
<summary><code>pie</code></summary>

<img src="docs/kinds/pie.png" alt="pie の例を画像で描いたもの" width="657">

```text
Payment methods

Card           ████████████          58%
Wallet         █████                 27%
Bank transfer  ███                   15%
```

</details>

<details>
<summary><code>timeline</code></summary>

<img src="docs/kinds/timeline.png" alt="timeline の例を画像で描いたもの" width="454">

```text
Launch plan

┌────────────────┐
│ Q1 ─ Design    │
│      Prototype │
└────────────────┘

┌────────────────┐
│ Q2 ─ Beta      │
└────────────────┘

┌────────────────┐
│ Q3 ─ Launch    │
│      Marketing │
└────────────────┘
```

</details>

<details>
<summary><code>gantt</code></summary>

<img src="docs/kinds/gantt.png" alt="gantt の例を画像で描いたもの" width="720">

```text
Store launch

Build
  Catalog      │░░░░░░░░░░░░ done
  Checkout     │            ▓▓▓▓▓▓▓▓▓▓▓▓▓▓ active
Launch
  Load testing │                          ██████ crit
  Go live      │                                ◆
  Marketing    │                                ████████████████
               └┬───────┬───────┬────────┬───────┬───────┬───────
                Jan 05  Jan 12  Jan 19   Jan 26  Feb 02  Feb 09
```

</details>

<details>
<summary><code>gitGraph</code></summary>

<img src="docs/kinds/gitGraph.png" alt="gitGraph の例を画像で描いたもの" width="582">

```text
◎───╮  release (main) [v1.0]
│   ■  receipts (feature/checkout)
◎─╮ │  merge cart
│ │ ●  payment
●─┼─╯  fix prices
│ ●    cart page (feature/cart)
│ ●    cart model
●─╯    init
```

</details>

<details>
<summary><code>quadrantChart</code></summary>

<img src="docs/kinds/quadrantChart.png" alt="quadrantChart の例を画像で描いたもの" width="484">

```text
                           Product priorities

           ┌──────── Do now ────────┬───────── Plan ─────────┐
           │                        │                        │
           │                        │                        │
High value │              1         │                        │
           │                        │           2            │
           │                        │                        │
           ├───── Maybe later ──────┼───────── Skip ─────────┤
           │                        │                        │
           │          3             │                        │
 Low value │                        │             4          │
           │                        │                        │
           │                        │                        │
           └────────────────────────┴────────────────────────┘
                   Low effort              High effort

1 Wishlist (0.3, 0.8)
2 Gift cards (0.75, 0.7)
3 Dark mode (0.2, 0.35)
4 Live chat (0.8, 0.25)
```

</details>

<details>
<summary><code>treemap-beta</code></summary>

<img src="docs/kinds/treemap-beta.png" alt="treemap-beta の例を画像で描いたもの" width="720">

```text
Sales by category

Clothing     75  ██████████░░░░░░░░░░  52%
├─ Shirts    40  ██████░░░░░░░░░░░░░░  28%
├─ Shoes     25  ███░░░░░░░░░░░░░░░░░  17%
└─ Bags      10  █░░░░░░░░░░░░░░░░░░░   7%
Electronics  50  ███████░░░░░░░░░░░░░  34%
├─ Phones    35  █████░░░░░░░░░░░░░░░  24%
└─ Audio     15  ██░░░░░░░░░░░░░░░░░░  10%
Books        20  ███░░░░░░░░░░░░░░░░░  14%
```

</details>

<details>
<summary><code>kanban</code></summary>

<img src="docs/kinds/kanban.png" alt="kanban の例を画像で描いたもの" width="642">

```text
To do (2)
├─ Gift wrapping  [Low]
└─ Size guide
In progress (1)
└─ Checkout redesign  [High] @Ana
Done (1)
└─ Search filters  SHOP-12
```

</details>

<details>
<summary><code>radar-beta</code></summary>

<img src="docs/kinds/radar-beta.png" alt="radar-beta の例を画像で描いたもの" width="491">

```text
Couriers compared

Speed
  Courier A  ████████████████████  5 / 5
  Courier B  ████████████░░░░░░░░  3 / 5

Price
  Courier A  ████████░░░░░░░░░░░░  2 / 5
  Courier B  ████████████████████  5 / 5

Tracking
  Courier A  ████████████████░░░░  4 / 5
  Courier B  ████████░░░░░░░░░░░░  2 / 5

Reach
  Courier A  ████████████░░░░░░░░  3 / 5
  Courier B  ████████████████░░░░  4 / 5

Care
  Courier A  ████████████████░░░░  4 / 5
  Courier B  ████████████░░░░░░░░  3 / 5
```

</details>

<details>
<summary><code>swimlane-beta</code></summary>

<img src="docs/kinds/swimlane-beta.png" alt="swimlane-beta の例を画像で描いたもの" width="720">

```text
Customer
├─ Place order
│    ──► In stock? [Shop]
└─ Receive
Shop
├─ In stock?
│    ─Yes─► Pack
│    ─No─► Place order [Customer]
└─ Pack
     ──► Deliver [Courier]
Courier
└─ Deliver
     ──► Receive [Customer]
```

</details>

<details>
<summary><code>treeView-beta</code></summary>

<img src="docs/kinds/treeView-beta.png" alt="treeView-beta の例を画像で描いたもの" width="265">

```text
 shop/
 ├── catalog/
 │   ├── products.json  1,240 items
 │   └── prices.csv
 ├── orders/
▶│   └── 2026-12.csv
 └── README.md
```

</details>

<details>
<summary><code>ishikawa-beta</code></summary>

<img src="docs/kinds/ishikawa-beta.png" alt="ishikawa-beta の例を画像で描いたもの" width="506">

```text
Late deliveries
├─ Warehouse
│  ├─ Picking errors
│  └─ Short staff
├─ Courier
│  └─ Missed pickups
├─ Orders
│  ├─ Wrong address
│  └─ Paid late
└─ Stock
   └─ Counts out of date
```

</details>

<!-- kinds:end -->

## デザイン

既定のテーマの `auto` は、ターミナルの背景の上に、ターミナルの文字の色で図を描きます。
矢印の先は Claude のオレンジです。
図がターミナルの一部に見えるようにするためです。
beautiful-mermaid のテーマを選ぶと、そのテーマの背景の上にカードのように描きます。
`colors` で、1色ずつ変えることもできます。

![同じフローチャートを4つのデザインで描いたもの。暗い端末の auto と、tokyo-night・github-light・catppuccin-latte のカード。どれも箱ごとに枠の色と薄い塗りが違う](docs/themes.png)

*左上から `auto`（暗い端末）、`tokyo-night`、`github-light`、`catppuccin-latte`。ラベルのフォントは Segoe UI。*

## 設定

`/plugin configure mermaid-tint@claude-mod-mermaid-tint` か、`/config` のパネルで設定します。
値は自分の設定の `pluginConfigs` に保存され、ほかの人には影響しません。

| 項目 | 既定値 | 意味 |
| :- | :- | :- |
| `mode` | `auto` | `auto` は、tmux の外の Ghostty・cmux・kitty では画像、ほかのターミナルでは罫線で描きます。`on` はいつも画像、`text` はいつも罫線で描き、`off` はコードブロックのままにします。 |
| `teach_claude` | `true` | 画像を描くセッションで、システムプロンプトに図の節を足します。 |
| `theme` | `auto` | `auto` か、`zinc-light`・`zinc-dark`・`tokyo-night`・`tokyo-night-storm`・`tokyo-night-light`・`catppuccin-mocha`・`catppuccin-latte`・`nord`・`nord-light`・`dracula`・`github-light`・`github-dark`・`solarized-light`・`solarized-dark`・`one-dark` のどれかです。 |
| `colors` | なし | テーマより優先する色を、`キー=#rrggbb` の組を空白で区切って書きます。キーは `bg`（背景）・`fg`（文字）・`line`（線）・`accent`（矢印の先・強調・グラフの系列）・`muted`（補助の文字）・`surface`（箱の塗り）・`border`（箱の枠）です。例：`accent=#7aa2f7 line=#5c6370` |
| `box_colors` | `true` | 箱ごとに、テーマの配色から違う色の枠と薄い塗りを付けます。タイムラインは時期ごと、マインドマップは中心から出た枝ごと、ガントチャートのタグの付いていない棒は section ごと、gitGraph はブランチごと、treemap は一番上の section ごと、kanban は列ごと、swimlane はレーンごと、treeView のつなぎ線は一番上の階層のノードごと、ishikawa は大骨ごと、radar は系列ごとに1色です。`false` にすると、テーマの1色になります。ただし radar の系列は、データの系列なので色分けしたままにします。図の中で `style` を書いた箱は、その色のままです。 |
| `pane` | `false` | `true` にすると、返信の中の図をチャットの横のペインにも1枚ずつ出します（下の「図のペイン」）。返信の中の図は、どちらでもそのまま描きます。 |
| `font` | `auto` | ラベルのフォントです。`auto` は、macOS では Helvetica Neue、Linux では DejaVu Sans・Noto Sans・Liberation Sans、Windows では Segoe UI です。またはインストール済みのフォントの名前を書きます。ハングルなどの CJK の文字は、その文字を持つシステムのフォントで描きます。フォントに無い文字を含むラベルは、ラベル全体をその代わりのフォントで描きます。 |
| `text_scale` | `1` | ターミナルの文字に対するラベルの大きさです。 |
| `node_path` | `node` | 描画に使う Node.js の実行ファイルです。 |
| `font_metrics` | `auto` | `auto` は、セッションの開始時にターミナルのフォントを測ります（下の節）。`manual` は、次の2つの値をいつも使います。 |
| `cell_aspect` | `2.125` | ターミナルのセルの高さを幅で割った値（ピクセル）です。 |
| `line_height` | `1.308` | ターミナルのフォントでの、セルの高さ（em）です。 |

使えなかった値（知らないテーマ名・形の崩れた色など）は、`/mermaid-tint` に表示します。

塗りの濃さは、背景が明るいときは 14%、暗いときは 20% です。
`auto` のテーマや、色の表に無いテーマでは、背景が明るければ GitHub Light、暗ければ Catppuccin Mocha の配色から色を選びます。

## 図のペイン

設定の `pane` を `true` にすると、返信の中の図をチャットの横のペインにも出します。
ペインでは、図をペインの幅と高さに合わせて描き直すので、返信の中より大きく見られます。

- 新しい図を含む返信が届くと、ペインが自分で開いて、その図を出します。
  ただし、Claude Code の決まりで、mod が自分で開くペインはターミナルが 144 桁以上のときだけ表示されます（一度自分で開いたペインは 110 桁以上）。
- `/mermaid-tint pane` で、ターミナルの幅に関係なくペインを開けます。
  キーボードもペインに移るので、すぐに図を切り替えられます。
- `p` で前の図、`n` で次の図に切り替え、`q` でペインを閉じます。
  セッションの図を新しいものから 20 枚まで覚えていて、閉じた後に `/mermaid-tint pane` で開き直すと、同じ図を見られます。
- `f` で、ペインをウィンドウ全体に広げ、図を大きく描き直します。
  もう一度 `f` を押すか Esc で、元の位置に戻ります。
  全画面は Claude Code 2.1.334 からの機能で、それより前の版では `f` を押してもペインはそのままです。
- 縦に長い図は、文字が小さくなりすぎない大きさまでしか縮めないので、ペインの下にはみ出すことがあります。
  ペインにキーボードがあるときに、矢印キーかマウスのホイールでスクロールして見てください。
- 罫線で描くターミナルでは、ペインにも罫線で出します。
  `mode` が `off` のときは、ペインを使いません。
- ペインに出すのは、返信の中で描けた図だけです。
  コードブロックのまま残った図は出しません。

## ターミナルに合わせる

ターミナルは、画像を渡されたセルの大きさに引き伸ばして表示します。
そのため、図がゆがまないようにするにはセルの形を、ラベルをまわりの文字と同じ大きさにするにはセルの高さ（em）を知る必要があります。
`font_metrics` が `auto`（既定）のときは、[LaTeX Inline](https://github.com/dazebug/latex-inline#matching-your-terminal-font) と同じ方法で、セッションの開始時にこれを求めます。
ターミナルに設定されたフォントを探し（Ghostty の設定の最初の `font-family`、無ければ Ghostty の組み込みの JetBrains Mono。kitty は `kitty.conf` の `font_family`）、フォントのファイルから寸法を読んで、ターミナルと同じ方法でセルの大きさを計算します。
フォントを拡大しているときや、ターミナルの設定でセルを調整しているときは、測った値がずれます。
そのときは `font_metrics` を `manual` にして、`cell_aspect` と `line_height` を自分で入れてください。

`auto` のテーマは、ターミナルの背景と文字の色も、ターミナルの設定から読みます。
Ghostty は `background`・`foreground`、無ければ `theme` の色（`light:…,dark:…` の組は macOS のダークモードに従います）、どちらも無ければ Ghostty の既定の色です。
kitty は `background`・`foreground` で、`kitten themes` が書く `include` の行もたどります。
分からないときは、Claude Code のダーク・ライトのテーマに合う色を使います。
背景の色がずれていると、線のラベルの後ろの箱が違う色の四角に見えます。
そのときは、`colors` の `bg` にターミナルの背景の色を書いてください。

## 罫線の図

画像を出せないところでは、beautiful-mermaid の文字の描画で、図を Unicode の罫線で描きます。

```
┌────────────┐    ┌────────────┐    ┌──────────┐
│ Storefront │    │ Orders API │    │ Payments │
└──────┬─────┘    └──────┬─────┘    └─────┬────┘
       │                 │                │
       │  POST /orders   │                │
       │─────────────────▶                │
       │                 │                │
       │                 │  Charge card   │
       │                 │────────────────▶
       │                 │                │
       │                 │    Charged     │
       │                 ◀╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌│
       │                 │                │
       │   201 Created   │                │
       ◀╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌│                │
       │                 │                │
┌──────┴─────┐    ┌──────┴─────┐    ┌─────┴────┐
│ Storefront │    │ Orders API │    │ Payments │
└────────────┘    └────────────┘    └──────────┘
```

ほかの種類の罫線の図は、[種類ごとの画像と罫線](#種類ごとの画像と罫線)で見られます。

罫線の図は縮められないので、ターミナルより幅の広い図はコードブロックのままです。
箱の色付けは、罫線の図には付きません。

ターミナルで2マスになる文字（Unicode の East Asian Width で全角の、中国語・日本語・韓国語の文字、全角の英数字・記号、幅の広い絵文字）は2マスとして配置するので、その後ろの罫線の位置はずれません。
「○」「★」のような幅が決まっていない記号は1マスとして配置します。
そのため、これらを2マスで描く設定のターミナルでは、その後ろの罫線が1マスずれます。

## プライバシー

Mermaid Tint は、データを集めず、マシンの外に何も送りません。
サーバーを持たず、ネットワークにもつなぎません。
図はマシンの中の `node` のプロセスが描き、画像として scratchpad かキャッシュのフォルダーに置きます。
実行・読み書きするものは、すべて次の節に書いています。

## 実行・読み書きするもの

- **実行するもの**
  - `node scripts/render.mjs`：新しい図をまとめて描くときに1回ずつ、plugin のフォルダーから実行します。
    図の Mermaid のコードは、標準入力で渡します。
    beautiful-mermaid で図を組み立て、画像のときは [resvg](https://github.com/RazrFalcon/resvg) で PNG にします。
  - `node scripts/terminal.mjs`：Ghostty・cmux・kitty で画像を描くときに、セッションの開始時に1回実行します。
    macOS で Ghostty のテーマがダークモードに従うときは、`defaults read -g AppleInterfaceStyle` を実行します。
  - `node scripts/prune.mjs`：キャッシュのフォルダーに古い図があり、Claude Code が 2.1.333 より前のときだけ、セッションの開始時に1回実行します。
    2.1.333 以降は、プロセスを起動せずに `$.fs.remove` で消します。
    渡されたフォルダーの中の、名前に区切り文字を含まない `.png`・`.json` だけを消します。
  - どれも Claude Code の `$.process.run` で、シェルを通さず引数の配列で、`node_path` の `node` を起動します。
    ターミナルの確認は 10 秒、描画は 60 秒で止めます。
    別の `node` のプロセスにしているのは、Claude Code が mod を Node.js の API も WebAssembly も無い環境で動かし、mod 自身のファイルしか読み込ませないためです。
    図を描く npm のパッケージは、その中では読み込めません。
- **書くもの**：図ごとの PNG と小さな JSON です。
  置き場所は、セッションの scratchpad の `mermaid-tint/v2` です。
  scratchpad の無いセッションでは、`$XDG_CACHE_HOME/mermaid-tint/v2`（既定は `~/.cache/mermaid-tint/v2`）です。
  キャッシュのフォルダーは、いつ消してもかまいません。
- **読むもの**
  - 上のファイル
  - ターミナルの設定：Ghostty の `config`（`~/.config/ghostty`、macOS では `~/Library/Application Support/com.mitchellh.ghostty`）と、`config-file` で読み込むファイル、`theme` で指定したテーマのファイル（`~/.config/ghostty/themes` か、Ghostty・cmux のテーマのフォルダー）。kitty は `~/.config/kitty/kitty.conf` と、そこから読み込むファイル
  - ターミナルのフォントを探して測るための、フォントのフォルダーにあるフォントのファイルのヘッダー
  - ラベルを描くフォント
  - 環境変数の `TERM`・`TERM_PROGRAM`・`KITTY_WINDOW_ID`・`TMUX`・`HOME`・`USERPROFILE`・`XDG_CACHE_HOME`・`XDG_CONFIG_HOME`・`GHOSTTY_RESOURCES_DIR`・`WINDIR`・`SystemRoot`
  - Claude Code の設定の `theme` と `cleanupPeriodDays`
- **ネットワーク**：動いている間は使いません。
  beautiful-mermaid は SVG にウェブフォントの `@import` を書きますが、描く前に取り除きます。
  resvg にはマシンの中のフォントのファイルを渡し、何も取りに行きません。
  plugin を入れるときに、Claude Code が `package-lock.json` で固定した npm のパッケージ（`@resvg/resvg-js`・`elkjs`・`entities` と、その依存）をダウンロードします。
  beautiful-mermaid は、fork の [khayasaka/beautiful-mermaid](https://github.com/khayasaka/beautiful-mermaid/tree/mermaid-tint) でビルドしたものを `vendor/beautiful-mermaid` に同梱しています。
- **送るもの**：マシンの外には何も送りません。
  図のコードはマシンの中の `node` に標準入力で渡し、画像はファイルとして返ってきます。
- **認証情報**：何も読みません。
- **hook**
  - `session.start`：このターミナルでの図の出し方を決め、画像のときはフォントと色を測り、`/mermaid-tint` を登録します。
    キャッシュのフォルダーの古い図も、ここで片付けます。
  - `classic.SessionStart`：scratchpad の場所を受け取ります。
  - `command.run`：`/mermaid-tint` と `/mermaid-tint pane` に答えます。
  - `prompt.compose`：上で書いた図の節をシステムプロンプトに足します。
  - `prompt.submit`：描画用のパッケージが無いときに、Claude への知らせを1回だけ添えます。
  - `ui.render`：アシスタントのメッセージだけが対象です。
    Mermaid のブロックを含む返信を描き直し、図はこの mod が描いて、まわりの文章は Claude Code（と LaTeX Inline などのほかの plugin）に返します。
    保存されるメッセージは書き換えません。
    `pane` が `true` のときは、図のペインも描きます。
    ペインの図の一覧と表示中の番号は、セッションの間だけ Claude Code の plugin の状態（`$.state`）に置きます。
- **Claude への変更**：上で書いた、画像を描くときだけのシステムプロンプトの節と、`/mermaid-tint` のコマンドです。

## 図を描けないとき

- 描けない種類の図や、読み取れない図はコードブロックのまま残り、返信のほかの部分は描きます。
  beautiful-mermaid は、ノードの ID を ASCII の英数字で書いたものしか読めません。
  ID をほかの文字で書いたフローチャートは何も描けないので、コードのままです（ラベルはどの文字でもかまいません）。
- 描画の `node` を起動できないとき（`node` が無い、パッケージが無いなど）は、すべての図がコードブロックのままで、次のセッションでまた試します。
- 新しい図を描いている間は、一瞬コードブロックが見えてから図に置き換わります。
  ターミナルの幅が変わると、新しい幅で描き直します。

## 制限

- 返信をターミナルからコピーすると、Mermaid のコードではなく、画像の代わりの文字がコピーされます。
- beautiful-mermaid の図の組み立て方は、mermaid.js と違うところがあります（間隔や線のラベルの位置など）。
  新しい書き方を読めないこともあります。
- 罫線の図で、図の左上の隅の箱から始まりの印が違う線が3本以上出ると、線が重なることがあります。
- シーケンス図の半分の矢じり（`-|\` など、Mermaid の開発版にある書き方）は読みません。
- 状態遷移図で、入れ子の状態そのものに付けた注記は、ほかの箱に重なることがあります。
- ctrl+o で表示する Claude の思考は、コードブロックのままです。
  Claude Code に、mod がそこを描き直す方法が無いためです。
- ctrl+o のトランスクリプトの表示のように、Claude Code がメッセージの上に見出しを付けるところでは、図を含む返信の見出しの下に空行が1つ多く、図の後の文章の上に空行が無くなることがあります。
  Claude Code がそこでは空行を省き、mod からは普通の表示と見分けられないためです。

## うまく動かないとき

まず `/mermaid-tint` を実行してください。
このターミナルで画像と罫線のどちらで描くかと、画像のときは見つけたフォント・色と、使うデザインが分かります。
さらに調べるときは、`claude --debug` で Claude Code を起動し、デバッグのログで `mermaid-tint` を探します。
`not loaded:` で終わる行は、mod が読み込まれなかった理由です。
`ui.render (AssistantMessage) refused` の行は、Claude Code が受け付けなかった描画です。

## 開発

clone したフォルダーを、`claude --plugin-dir ./claude-mod-mermaid-tint` で1回のセッションだけ読み込めます。
その場で読み込んだ plugin には Claude Code がパッケージを入れないので、先に clone の中で `npm ci --ignore-scripts` を実行してください。
`claude plugin test` で、コードの読み取りと hook のテストを実行します。
`node --test tests/*.test.mjs` で、描画・色・フォントの測定のテストを実行します。

## 謝辞

- 元の plugin は、dazebug の [mermaid-inline](https://github.com/dazebug/mermaid-inline) です。
- 図の組み立ては、Craft の [beautiful-mermaid](https://github.com/lukilabs/beautiful-mermaid) です。
  文字の描画は Alexander Grooff の [mermaid-ascii](https://github.com/AlexanderGrooff/mermaid-ascii) が元で、配置には [ELK](https://github.com/kieler/elkjs) を使っています。
  画像にするのは [resvg](https://github.com/RazrFalcon/resvg) です。
- 円グラフ・タイムライン・マインドマップの描画は、Daniele Rolli さんが beautiful-mermaid に出した [プルリクエスト #150](https://github.com/lukilabs/beautiful-mermaid/pull/150) のものです。
  fork の [khayasaka/beautiful-mermaid](https://github.com/khayasaka/beautiful-mermaid/tree/mermaid-tint) で、タイムラインとマインドマップの罫線の描画を直して使っています。
- ターミナルのセルは、[Ghostty](https://github.com/ghostty-org/ghostty)（MIT）の `src/font/Metrics.zig` と同じ方法で測ります。
  コードは [LaTeX Inline](https://github.com/dazebug/latex-inline) と共通です。
- ラベルの数式は、LaTeX Inline の変換のコードを写した `hooks/tex.ts` で文字にします。
- キャッシュのファイル名には、bryc がパブリックドメインで公開している文字列のハッシュ [cyrb53](https://github.com/bryc/code/blob/master/jshash/experimental/cyrb53.js) を使っています。
- 箱の色付けは、[NahumLitvin/prismantis](https://github.com/NahumLitvin/prismantis) が文字の図で箱ごとに色を変えているのを参考にしました。

## ライセンス

MIT です。[LICENSE](LICENSE) を見てください。
描画用のパッケージは、それぞれのライセンスに従います。
beautiful-mermaid（MIT。ライセンスと一緒に `vendor/beautiful-mermaid` に同梱）、elkjs（EPL-2.0）、entities（BSD-2-Clause）、resvg-js（MPL-2.0）です。
