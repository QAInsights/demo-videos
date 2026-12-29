# Asset catalog

Generated from `catalog.json` by `node scripts/generate.mjs`. Do not edit.

Search it with `node scripts/find.mjs <words>`. A placeholder does not meet the kit rules yet, but its path points to working material to upgrade. No link means it is not built yet.

## Components

| Id | Summary | Frames | Status |
| --- | --- | --- | --- |
| [Stage](shared/motion/src/components/layout/Stage.tsx) | Full-frame background with the 8% safe area, centered content and kit fonts. | 120 | ready |
| [HeroTitle](shared/motion/src/components/text/HeroTitle.tsx) | Big headline that fits the frame. Words rise, sharpen and settle one after another. | 120 | ready |
| [TypedCommand](shared/motion/src/components/product/TypedCommand.tsx) | Types a command with human timing, a caret and one key sound per character, then presses Enter. | 240 | ready |
| [KineticSwap](shared/motion/src/components/text/KineticSwap.tsx) | Flips one word in a sentence through several options. | 180 | ready |
| [GradientSweep](shared/motion/src/components/text/GradientSweep.tsx) | Light passes across a phrase. | 45 | ready |
| [BigNumber](shared/motion/src/components/text/BigNumber.tsx) | Counts up to one large measured value with a unit and a label. | 90 | ready |
| [LogoReveal](shared/motion/src/components/text/LogoReveal.tsx) | A bar of light draws the logo from left to right. | 75 | ready |
| [EndCard](shared/motion/src/components/text/EndCard.tsx) | Closing card with logo, name, URL and a copyable command. | 180 | ready |
| [TerminalWindow](shared/motion/src/components/product/TerminalWindow.tsx) | Floating dark terminal window with a slight 3D tilt. Children go inside and size themselves to it. | 90 | ready |
| [OutputStream](shared/motion/src/components/product/OutputStream.tsx) | Output lines cascade in and a spinner becomes a checkmark. | 90 | ready |
| [FocusLine](shared/motion/src/components/product/FocusLine.tsx) | Enlarges one line and blurs the rest. | 75 | ready |
| [Cursor](shared/motion/src/components/product/Cursor.tsx) | Curved click with a classic pointer or a gradient paper plane in Blue Dark, Blue Light, Cobalt, Lagoon, Indigo or Iris, with an optional light trail. | 90 | ready |
| [FletchCursor](shared/motion/src/components/product/FletchCursor.tsx) | Fletch arrow and hand with per-pack click coordinates for Robot, Neon, Dot Matrix and Mercury. | 90 | ready |
| [Telly](shared/motion/src/components/explain/Telly.tsx) | Robot mascot with five SVG poses, a wave, timed blinks and horizontal gaze. | 144 | ready |
| [SpeechBubble](shared/motion/src/components/explain/SpeechBubble.tsx) | Mint dialogue bubble that pops in above a character and shrinks away. | 133 | ready |
| [ClickRipple](shared/motion/src/components/product/ClickRipple.tsx) | Ring expands from a click point. | 24 | ready |
| [Keycap](shared/motion/src/components/product/Keycap.tsx) | Oversized 3D key that presses down on a set frame. | 75 | ready |
| [BeforeAfter](shared/motion/src/components/explain/BeforeAfter.tsx) | A glowing line wipes the old way away to show the new way. Scenes go in before and after, normally a Stage each. | 120 | ready |
| [FlowDiagram](shared/motion/src/components/explain/FlowDiagram.tsx) | Nodes connect in order and a pulse travels the links. | 150 | ready |
| [Callout](shared/motion/src/components/explain/Callout.tsx) | Leader line connects a label to a detail. | 75 | ready |
| [FeatureGrid](shared/motion/src/components/explain/FeatureGrid.tsx) | Cards arrive in sequence and one lifts forward. | 120 | ready |
| [ChapterCard](shared/motion/src/components/explain/ChapterCard.tsx) | Section label with a large title. | 120 | ready |
| [Caption](shared/motion/src/components/explain/Caption.tsx) | Burned-in subtitles with word-level highlighting. | 150 | ready |
| [BrowserWindow](shared/motion/src/components/product/BrowserWindow.tsx) | Floating light browser window with an address bar. Takes a screenshot, children or both. | 90 | ready |
| [BookmarkCard](shared/motion/src/components/product/BookmarkCard.tsx) | Saved link with a title, URL and a checkmark that pops into place. | 90 | ready |
| [SwatchTitle](shared/motion/src/components/text/SwatchTitle.tsx) | Gradient headline with staggered color swatches. | 120 | ready |
| [FeatureRoll](shared/motion/src/components/explain/FeatureRoll.tsx) | Fast icon and gradient feature cards with an independent final hold. | 660 | ready |
| [IslandBadge](shared/motion/src/components/explain/IslandBadge.tsx) | Centered Dynamic-Island frosted chapter pill with step badge and label. | 90 | ready |
| [DualMarquee](shared/motion/src/components/explain/DualMarquee.tsx) | Two opposing smoothly scrolling horizontal card rows with soft edge fades. | 180 | ready |
| [RotatingPillStrip](shared/motion/src/components/product/RotatingPillStrip.tsx) | Continuously rotating row of floating reply pills with gentle vertical bob and tilt. | 180 | ready |
| [RankCharacter](shared/motion/src/components/explain/RankCharacter.tsx) | Blinking countdown digit with a crown for first place. | 180 | ready |
| [QuestionCharacter](shared/motion/src/components/explain/QuestionCharacter.tsx) | Bouncing question mark with a blinking dot. | 180 | ready |
| [CommentBubble](shared/motion/src/components/explain/CommentBubble.tsx) | Smiling speech bubble with a timed wink and spark. | 240 | ready |
| [PerformanceArt](shared/motion/src/components/explain/PerformanceArt.tsx) | Animated performance icons, pulse and illustrative load trace. | 180 | ready |
| [MetricBars](shared/motion/src/components/explain/MetricBars.tsx) | Colored bars rise in sequence relative to the largest value. | 180 | ready |
| [ScoreMeter](shared/motion/src/components/explain/ScoreMeter.tsx) | A wave travels across 24 segments as a score fills in. | 90 | ready |

### Stage

![Stage](shared/motion/previews/Stage.jpg)

Use when: Every new shot. Wrap the content of the scene in it. Avoid when: You are placing a component inside another Stage.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `tone` | `"dark" \| "light"` | `dark` | Near-black or off-white background. Children pick matching accents. |

### HeroTitle

![HeroTitle](shared/motion/previews/HeroTitle.jpg)

Use when: One short statement carries the shot. Two to six words is best. Avoid when: The text is a paragraph or a command. Use Caption or TypedCommand.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `text` | `string` | `$product.tagline` | Headline copy. |
| `highlight` | `string` | none | Word or phrase from text to paint in the accent gradient. |
| `start` | `number` | `0` | Local frame when the first word enters. |
| `size` | `number` | none | Fixed font size in px. Leave out to fit the safe area. |
| `align` | `"center" \| "left"` | `center` | Text alignment. |

### TypedCommand

![TypedCommand](shared/motion/previews/TypedCommand.jpg)

Use when: The viewer should follow a command being entered. Avoid when: The command only needs to be read. Use EndCard.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `command` | `string` | `$product.commands.install` | Command to type. |
| `prompt` | `string` | `$` | Prompt symbol. Empty hides it. |
| `start` | `number` | `0` | Local frame when typing begins. |
| `seed` | `string` | `take` | Changes the rhythm and the key sounds. Same seed, same take. |
| `pace` | `number` | `1` | Time between keys. 0.5 is twice as fast. |
| `enter` | `boolean` | `true` | Play Enter and hide the caret after the last key. |
| `sound` | `boolean` | `true` | Play key sounds. |
| `volume` | `number` | `0.3` | Key sound volume from 0 to 1. |
| `size` | `number` | none | Fixed font size in px. Leave out to fit the safe area. |

### KineticSwap

![KineticSwap](shared/motion/previews/KineticSwap.jpg)

Use when: A sentence changes meaning with one word. Avoid when: There is only one word to show. Use HeroTitle.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `prefix` | `string` | `$product.swap.prefix` | Fixed first line. |
| `words` | `string[]` | `$product.swap.words` | Words to flip through. The last one stays. |
| `start` | `number` | `0` | Local frame when it begins. |
| `hold` | `number` | `60` | Frames per word. |

### GradientSweep

![GradientSweep](shared/motion/previews/GradientSweep.jpg)

Use when: One phrase needs a second look. Avoid when: The words are still animating in, as in HeroTitle.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `text` | `string` | `$product.name` | Phrase to light up. Children replace it. |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `45` | Frames until it finishes. |

### BigNumber

![BigNumber](shared/motion/previews/BigNumber.jpg)

Use when: One measured result is the whole shot. Avoid when: The number is illustrative or unverified.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `value` | `number` | `$product.numbers.peak.value` | Number to count up to. |
| `unit` | `string` | `$product.numbers.peak.unit` | Small unit after the number. Empty hides it. |
| `label` | `string` | `$product.numbers.peak.label` | Line under the number. Empty hides it. |
| `decimals` | `number` | `0` | Digits after the point, 0 to 3. |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `45` | Frames of counting. |
| `size` | `number` | none | Largest font size in px. Shrinks to fit the space. |

### LogoReveal

![LogoReveal](shared/motion/previews/LogoReveal.jpg)

Use when: Introducing the product mark. Avoid when: The logo is already on screen.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `logo` | `string` | `$product.logo` | Image path in public. |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `45` | Frames until it finishes. |
| `size` | `number` | none | Height in px. |

### EndCard

![EndCard](shared/motion/previews/EndCard.jpg)

Use when: The last shot of a video. Avoid when: The viewer still needs to see a result.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `name` | `string` | `$product.name` | Product name. |
| `url` | `string` | `$product.url` | Address, painted in the accent gradient. |
| `command` | `string` | `$product.commands.install` | Install command. Empty hides it. |
| `tagline` | `string` | `` | Optional line under the name. |
| `logo` | `string` | `$product.logo` | Image path in public. Empty hides it. Children replace it. |
| `start` | `number` | `0` | Local frame when the card enters. |
| `copyAt` | `number` | `90` | Frames after start when the copy icon becomes a check. |
| `sound` | `boolean` | `true` | Play the copy sound. |
| `volume` | `number` | `0.35` | Copy sound volume from 0 to 1. |

### TerminalWindow

![TerminalWindow](shared/motion/previews/TerminalWindow.jpg)

Use when: Showing commands or output in context. Avoid when: Showing a web page.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `title` | `string` | `Terminal` | Title bar text. |
| `tilt` | `number` | `3` | 3D tilt in degrees. 0 is flat. |
| `start` | `number` | `0` | Local frame when it begins. |

### OutputStream

![OutputStream](shared/motion/previews/OutputStream.jpg)

Use when: A command has just run. Avoid when: The output is a single number. Use BigNumber.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `lines` | `string[]` | `$product.output` | Output lines. |
| `start` | `number` | `0` | Local frame when it begins. |
| `resolveAt` | `number` | `45` | Frames after start when the spinner becomes a check. |
| `focus` | `number` | none | Line index to enlarge once resolved. |

### FocusLine

![FocusLine](shared/motion/previews/FocusLine.jpg)

Use when: One line of output matters. Avoid when: Every line matters equally.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `lines` | `string[]` | `$product.output` | All lines. |
| `index` | `number` | `2` | Line to enlarge, from 0. |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `45` | Frames until it finishes. |

### Cursor

![Cursor](shared/motion/previews/Cursor.jpg)

Use when: A click causes the next change. Avoid when: The action happens on the keyboard.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `plane` | `blueDark \| blueLight \| cobalt \| lagoon \| indigo \| iris` | none | Choose a paper plane gradient, e.g. `<Cursor plane="cobalt" />`. Omit for the classic pointer. Custom children take precedence. |
| `from` | `{ x: number; y: number }` | `[object Object]` | Start as fractions of the frame, 0 to 1. |
| `to` | `{ x: number; y: number }` | `[object Object]` | Click point as fractions of the frame, 0 to 1. |
| `at` | `number` | `60` | Frame of the click. Movement begins 45 frames earlier. |
| `bend` | `number` | `-0.06` | Sideways curve of the path, in frame widths. |
| `sound` | `boolean` | `true` | Play the click. |
| `volume` | `number` | `0.35` | Sound volume from 0 to 1. |
| `trail` | `boolean` | `false` | Turn the paper plane along its path and trace the tail in screen space. Ignored for classic or custom pointers. |

### FletchCursor

![FletchCursor](shared/motion/previews/FletchCursor.jpg)

Use when: Point to a product control and press it with an illustrated hand. Avoid when: A paper plane or classic pointer fits the shot. Use Cursor for those.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `pack` | `robot \| neon \| dot-matrix \| mercury` | `robot` | Choose the pair of SVGs and their hotspots. |
| `from` | `{ x: number; y: number }` | `[object Object]` | Start as fractions of the frame, 0 to 1. |
| `to` | `{ x: number; y: number }` | `[object Object]` | Click point as fractions of the frame, 0 to 1. |
| `at` | `number` | `60` | Frame of the click. Movement begins 45 frames earlier. |
| `bend` | `number` | `-0.06` | Sideways curve of the path, in frame widths. |
| `sound` | `boolean` | `true` | Play the click. |
| `volume` | `number` | `0.35` | Sound volume from 0 to 1. |
| `height` | `number` | `78` | Drawing height in pixels. Each state scales around its hotspot. |
| `handLead` | `number` | `8` | Frames before the click to show the hand. |
| `release` | `number` | none | Local frame to restore the arrow. Omit to hold the hand. |

### Telly

![Telly](shared/motion/previews/Telly.jpg)

Use when: Illustrate a mascot change, wink or flight. Avoid when: A shot needs a rotating 3D character. Use the Blender rig in the film project.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `pose` | `original \| violet \| wink \| full \| hover` | `hover` | Orange head, violet head, wink, full robot with boots or hovering robot. |
| `size` | `number` | `560` | Square side in pixels, capped at the safe area. |
| `waveFrom` | `number` | `0` | Local frame where the wave cycle crosses neutral. |
| `blinks` | `number[]` | `58` | Local frames when the eyes close. Use [] for a fixed gaze. |
| `glance` | `number` | `0` | Horizontal eye offset from -7.8 to 7.8 in SVG units. |

### SpeechBubble

![SpeechBubble](shared/motion/previews/SpeechBubble.jpg)

Use when: Give a character a short line or reaction. Avoid when: The text needs more than two lines or runs throughout the scene.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `text` | `string` | `$product.robTheBots.question` | A short line from product copy. |
| `duration` | `number` | `133` | Local frames including the entry and exit, at least 31. |
| `aside` | `boolean` | `false` | Place the bubble left of center with its tail pointing right. |
| `fontFamily` | `string` | `CabinetGrotesk-Extrabold` | Use the Stage headline font or a family loaded by the film. |

### ClickRipple

![ClickRipple](shared/motion/previews/ClickRipple.jpg)

Use when: Marking the exact click point. Avoid when: Nothing was clicked.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `point` | `{ x: number; y: number }` | `[object Object]` | Center as fractions of the frame, 0 to 1. |
| `at` | `number` | `0` | Frame of the click. |
| `radius` | `number` | `120` | Final radius in px. |

### Keycap

![Keycap](shared/motion/previews/Keycap.jpg)

Use when: One key press is the idea of the shot. Avoid when: Typing a full command. Use TypedCommand.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `label` | `string` | `Enter` | Text on the key. |
| `at` | `number` | `30` | Frame when the key is fully down. |
| `sound` | `boolean` | `true` | Play the Enter sound. |
| `volume` | `number` | `0.35` | Sound volume from 0 to 1. |

### BeforeAfter

![BeforeAfter](shared/motion/previews/BeforeAfter.jpg)

Use when: Comparing two states of the same thing. Avoid when: The two states do not line up.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `45` | Frame when the wipe begins. |
| `duration` | `number` | `45` | Frames until it finishes. |
| `to` | `number` | `1` | Where the wipe stops, 0 to 1. 0.5 keeps both sides on screen. |

### FlowDiagram

![FlowDiagram](shared/motion/previews/FlowDiagram.jpg)

Use when: Explaining a sequence of two to five steps. Avoid when: The steps have no order. Use FeatureGrid.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `nodes` | `string[]` | `$product.steps` | One to five short steps. |
| `start` | `number` | `0` | Local frame when it begins. |
| `step` | `number` | `24` | Frames between steps. |

### Callout

![Callout](shared/motion/previews/Callout.jpg)

Use when: Naming one part of a visible UI. Avoid when: More than two labels are needed.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `label` | `string` | `$product.numbers.peak.label` | Label text. |
| `point` | `{ x: number; y: number }` | `[object Object]` | Detail to name, as fractions of the frame, 0 to 1. |
| `offset` | `{ x: number; y: number }` | `[object Object]` | Label position from the point in px. Negative x puts it on the left. Switches side when it would not fit. |
| `start` | `number` | `0` | Local frame when it begins. |

### FeatureGrid

![FeatureGrid](shared/motion/previews/FeatureGrid.jpg)

Use when: Listing two to four parallel features. Avoid when: The items form a sequence. Use FlowDiagram.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `items` | `{ title: string; text?: string }[]` | `$product.features` | One to four features. |
| `selected` | `number` | `1` | Card that lifts, from 0. -1 lifts none. |
| `liftAt` | `number` | `60` | Frames after start when it lifts. |
| `start` | `number` | `0` | Local frame when it begins. |

### ChapterCard

![ChapterCard](shared/motion/previews/ChapterCard.jpg)

Use when: Separating parts of a longer video. Avoid when: The video is under 30 seconds.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `label` | `string` | `$product.chapter.label` | Small line above. Empty hides it. |
| `title` | `string` | `$product.chapter.title` | Chapter title. |
| `start` | `number` | `0` | Local frame when it begins. |

### Caption

![Caption](shared/motion/previews/Caption.jpg)

Use when: The video will autoplay muted. Avoid when: The headline already says the same words.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `words` | `{ text: string; startMs: number; endMs: number }[]` | `$product.caption` | Timed words. Start each word after the first with a space. Captions from @remotion/captions fit too. |

### BrowserWindow

![BrowserWindow](shared/motion/previews/BrowserWindow.jpg)

Use when: Showing a web page or web app. Avoid when: Showing a terminal. Use TerminalWindow.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `url` | `string` | `$product.url` | Address bar text. |
| `image` | `string` | `` | Screenshot path in public, cropped from the top. Empty shows only children. |
| `tilt` | `number` | `3` | 3D tilt in degrees. 0 is flat. |
| `start` | `number` | `0` | Local frame when it begins. |

### BookmarkCard

![BookmarkCard](shared/motion/previews/BookmarkCard.jpg)

Use when: A save needs a visible confirmation. Stack multiple cards to bury a link. Avoid when: The actual browser UI is the focus.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `title` | `string` | `$product.quickLinks.collections.3.links.0.0` | Link name. |
| `url` | `string` | `$product.quickLinks.collections.3.links.0.1` | Domain or URL. |
| `color` | `string` | `#5143f4` | Six-digit hex bookmark color. |
| `at` | `number` | `24` | Frame when the checkmark lands. |

### SwatchTitle

![SwatchTitle](shared/motion/previews/SwatchTitle.jpg)

Use when: Introduce a theme sequence above a dark background. Avoid when: The next scene needs to be visible immediately.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `text` | `string` | `$product.quickLinks.themeTitle` | Insert \| before the gradient phrase. |
| `colors` | `string[]` | `#FFF2A1,#DBCBF6,#AFE2CF` | Two to eight CSS colors in reveal order. |
| `start` | `number` | `0` | Local frame to begin. |

### FeatureRoll

![FeatureRoll](shared/motion/previews/FeatureRoll.jpg)

Use when: Show breadth after the walkthrough. Search icons with node scripts/find.mjs --kind icon. Avoid when: Viewers need time to study each feature. Use FeatureGrid.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `items` | `{label: string, icon: string}[]` | `$product.quickLinks.features` | One card per entry. Use an SVG filename stem in public/features. |
| `start` | `number` | `0` | Local frame to begin. |
| `duration` | `number` | `600` | Frames divided equally among all entries. |
| `extraHold` | `number` | `60` | Additional frames for the last card before it exits. |

### IslandBadge

![IslandBadge](shared/motion/previews/IslandBadge.jpg)

Use when: Labeling a workflow step cleanly above a centered demo window without splitting eye focus. Avoid when: A full-screen chapter break is needed. Use ChapterCard.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `step` | `string` | `$product.chapter.label` | Short monospace step indicator. |
| `label` | `string` | `$product.chapter.title` | Concise step description. |
| `start` | `number` | `0` | Local frame when the pill enters. |

### DualMarquee

![DualMarquee](shared/motion/previews/DualMarquee.jpg)

Use when: Showcasing 8 to 20+ supported platforms, providers, or integrations after the payoff. Avoid when: The viewer must compare two to four features side by side. Use FeatureGrid.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `row1` | `Array<{ title: string; subtitle?: string }>` | `$product.marquee.row1` | Cards scrolling left in the top row. |
| `row2` | `Array<{ title: string; subtitle?: string }>` | `$product.marquee.row2` | Cards scrolling right in the bottom row. |
| `speed` | `number` | `128` | Top row scroll speed in px/s (bottom row runs at 0.88x). |

### RotatingPillStrip

![RotatingPillStrip](shared/motion/previews/RotatingPillStrip.jpg)

Use when: Framing an end card or showcase with a lively stream of quick actions or reply chips. Avoid when: The viewer needs to click a single stationary chip.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `items` | `Array<{ emoji?: string; label: string }>` | `$product.prompticon.endStripChips` | Pill items repeated smoothly across the strip. |
| `highlight` | `string` | `Customize` | Exact label to tint with the highlight pill style. Empty disables. |
| `speed` | `number` | `120` | Horizontal scroll speed in px/s. |

### RankCharacter

![RankCharacter](shared/motion/previews/RankCharacter.jpg)

Use when: Reveal one position in a top ten. Avoid when: Large counts or percentages. Use BigNumber.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `rank` | `number` | `1` | Integer rank from 1 to 10. |
| `color` | `string` | `#2568F4` | Primary paint color. |
| `crown` | `boolean` | `true` | Drop a crown on first place. |

### QuestionCharacter

![QuestionCharacter](shared/motion/previews/QuestionCharacter.jpg)

Use when: Introduce a question alongside large text. Avoid when: An instruction that needs a demonstration.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `color` | `string` | `#2568F4` | Primary paint color. |
| `level` | `number` | `0` | Audio response from 0 to 1. |

### CommentBubble

![CommentBubble](shared/motion/previews/CommentBubble.jpg)

Use when: Invite viewers to reply after the closing link. Avoid when: A chat transcript or a dense closing screen.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `color` | `string` | `#2568F4` | Primary paint color. |
| `level` | `number` | `0` | Audio response from 0 to 1. |
| `winkAt` | `number` | `126` | Local frame at the center of the wink. |

### PerformanceArt

![PerformanceArt](shared/motion/previews/PerformanceArt.jpg)

Use when: Frame a performance topic with a matching motion graphic. Avoid when: Reporting measurements. Use MetricBars with sourced data.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `profile` | `string` | `cpu` | users, trend, throughput, timeout, cpu, parallel, functions, latency, file or messages. |
| `color` | `string` | `#2568F4` | Primary paint color. |
| `level` | `number` | `0` | Audio response from 0 to 1. |

### MetricBars

![MetricBars](shared/motion/previews/MetricBars.jpg)

Use when: Compare a short series with a common baseline. Avoid when: Comparisons that require negative values or exact numeric labels.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `data` | `Record<string, number>` | `$product.pluginParade.traffic.monthlyVisits` | One to four characters per label with nonnegative values. |
| `stagger` | `number` | `4` | Frames between bar starts, 0 to 12. |

### ScoreMeter

![ScoreMeter](shared/motion/previews/ScoreMeter.jpg)

Use when: Place a visual scale beside a numeric score. Avoid when: A precise reading without a separate numeric label.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `value` | `number` | `100` | Score from 0 to 100. |
| `color` | `string` | `#2568F4` | Primary paint color. |

## Transitions

| Id | Summary | Frames | Status |
| --- | --- | --- | --- |
| [RiseIn](shared/motion/src/components/transitions/RiseIn.tsx) | Children rise and fade in. | 24 | ready |
| [LiftOut](shared/motion/src/components/transitions/LiftOut.tsx) | Children lift and fade out, about 30% faster than they entered. | 17 | ready |
| [ScaleBlurIn](shared/motion/src/components/transitions/ScaleBlurIn.tsx) | Children scale up out of a blur. | 24 | ready |
| [ZoomThrough](shared/motion/src/components/transitions/ZoomThrough.tsx) | Camera pushes through one scene into the next. Scenes go in before and after, normally a Stage each. | 24 | ready |
| [WhipPan](shared/motion/src/components/transitions/WhipPan.tsx) | Fast sideways pan with motion blur. Scenes go in before and after, normally a Stage each. | 24 | ready |
| [Morph](shared/motion/src/components/transitions/Morph.tsx) | One card changes size and content into another. Card contents go in before and after. | 24 | ready |
| [CircleWipe](shared/motion/src/components/transitions/CircleWipe.tsx) | The next scene expands in a circle from a point. Scenes go in before and after, normally a Stage each. | 24 | ready |
| [FadeThroughBlack](shared/motion/src/components/transitions/FadeThroughBlack.tsx) | The scene fades to black, then the next fades up. Scenes go in before and after, normally a Stage each. | 41 | ready |
| [SoftWipe](shared/motion/src/components/transitions/SoftWipe.tsx) | Soft diagonal wipe across two aligned scenes. | 18 | ready |

### RiseIn

![RiseIn](shared/motion/previews/RiseIn.jpg)

Use when: Default entry for small elements. Avoid when: Using HeroTitle, which has its own entry.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `24` | Frames until settled. |
| `distance` | `number` | `64` | Pixels to rise. |

### LiftOut

![LiftOut](shared/motion/previews/LiftOut.jpg)

Use when: Default exit. Avoid when: The next shot continues from the same object. Use Morph.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `17` | Frames until gone. About 30% shorter than RiseIn. |
| `distance` | `number` | `64` | Pixels to lift. |

### ScaleBlurIn

![ScaleBlurIn](shared/motion/previews/ScaleBlurIn.jpg)

Use when: Bringing in a window or card. Avoid when: Animating small text.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `24` | Frames until settled. |
| `from` | `number` | `0.86` | Starting scale. |
| `blur` | `number` | `15` | Starting blur in px. |

### ZoomThrough

![ZoomThrough](shared/motion/previews/ZoomThrough.jpg)

Use when: Moving from problem to solution. Avoid when: Used twice in the same video.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `24` | Frames until it finishes. |

### WhipPan

![WhipPan](shared/motion/previews/WhipPan.jpg)

Use when: Moving quickly between similar shots. Avoid when: The viewer is still reading.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `24` | Frames until it finishes. |
| `direction` | `"left" \| "right"` | `left` | Way the scenes travel. |

### Morph

![Morph](shared/motion/previews/Morph.jpg)

Use when: The second thing is the result of the first. Avoid when: The two things are unrelated.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `24` | Frames until it finishes. |
| `from` | `{ width: number; height: number }` | `[object Object]` | First card. Width is a fraction of the safe area, height is px. |
| `to` | `{ width: number; height: number }` | `[object Object]` | Second card. |

### CircleWipe

![CircleWipe](shared/motion/previews/CircleWipe.jpg)

Use when: A click opens the next scene. Avoid when: There is no origin point on screen.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `24` | Frames until it finishes. |
| `origin` | `{ x: number; y: number }` | `[object Object]` | Center as fractions of the frame, 0 to 1. |

### FadeThroughBlack

![FadeThroughBlack](shared/motion/previews/FadeThroughBlack.jpg)

Use when: Separating acts or changing mood. Avoid when: Energy should stay high.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `41` | Frames for both halves. The fade out takes 17 of 41. |

### SoftWipe

![SoftWipe](shared/motion/previews/SoftWipe.jpg)

Use when: The same product view changes theme or state. Supply full-frame before and after scenes. Avoid when: The layouts are unrelated.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame to begin. |
| `duration` | `number` | `17` | Frames from first reveal to full coverage. |

## Effects

| Id | Summary | Frames | Status |
| --- | --- | --- | --- |
| [LightPool](shared/motion/src/components/effects/LightPool.tsx) | Dark studio backdrop with a soft pool of light, an overhead beam and drifting specks. | 180 | ready |
| [LightWave](shared/motion/src/components/effects/LightWave.tsx) | A beam of light crosses the frame and reveals the next scene. Pass a full Stage as before and as after. | 45 | ready |
| [ShimmerReveal](shared/motion/src/components/effects/ShimmerReveal.tsx) | Light crosses a card as it lands. Children go inside. | 45 | ready |
| [ParticleAssemble](shared/motion/src/components/effects/ParticleAssemble.tsx) | Characters fly together to form the logo. | 120 | ready |
| [DepthPop](shared/motion/src/components/effects/DepthPop.tsx) | A result lifts forward in 3D while what is behind it blurs. Pass background and children. | 24 | ready |
| [AuroraBackdrop](shared/motion/src/components/effects/AuroraBackdrop.tsx) | Slow looping violet and cyan light with grain. Put it first inside a Stage. | 480 | ready |
| [SilkPaperBackdrop](shared/motion/src/components/effects/SilkPaperBackdrop.tsx) | Luminous layered pastel silk-wave backdrop with fine paper grain. Put it first inside a light Stage. | 120 | ready |
| [ParadeBackdrop](shared/motion/src/components/effects/ParadeBackdrop.tsx) | Seeded confetti and four rotating paper shapes around the edges. | 180 | ready |

### LightPool

![LightPool](shared/motion/previews/LightPool.jpg)

Use when: Frame a centered character or floating product on a dark stage. Avoid when: The underlying footage needs to show through.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `pool` | `string` | `#362F66` | Color behind the subject. |
| `beam` | `string` | `#BDACFF` | Color of the overhead light. |
| `intensity` | `number` | `0.22` | Beam opacity from 0 to 1. |
| `offset` | `number` | `0` | Frame offset for continuous drift across cuts. |

### LightWave

![LightWave](shared/motion/previews/LightWave.jpg)

Use when: Enter is pressed and the result appears, or one scene becomes another. Avoid when: Two other effects are already in the video.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `45` | Frames for the beam to cross. |
| `tilt` | `number` | `12` | Beam angle in degrees, 0 to 40. |

### ShimmerReveal

![ShimmerReveal](shared/motion/previews/ShimmerReveal.jpg)

Use when: A result card appears. Avoid when: The card stays on screen under a second.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `45` | Frames for the light to cross. |
| `card` | `boolean` | `true` | Draw a card behind the children. |

### ParticleAssemble

![ParticleAssemble](shared/motion/previews/ParticleAssemble.jpg)

Use when: A logo reveal needs a larger moment. Avoid when: The logo fills its whole square, so it has no shape to form.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `logo` | `string` | `$product.logo` | Image path in public. Its shape is sampled for you. |
| `text` | `string` | `$product.commands.report` | Characters to fly in. |
| `start` | `number` | `12` | Frame when they begin to move. |
| `seed` | `string` | `assemble` | Changes the order they move in. |
| `size` | `number` | none | Size in px. |

### DepthPop

![DepthPop](shared/motion/previews/DepthPop.jpg)

Use when: Pulling one result out of a busy window. Avoid when: The background is empty.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `24` | Frames until it finishes. |

### AuroraBackdrop

![AuroraBackdrop](shared/motion/previews/AuroraBackdrop.jpg)

Use when: A text-only shot looks too empty. Avoid when: A window or screenshot is on screen.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `period` | `number` | `480` | Frames per loop. |
| `strength` | `number` | `1` | Brightness, 0 to 2. |

### SilkPaperBackdrop

![SilkPaperBackdrop](shared/motion/previews/SilkPaperBackdrop.jpg)

Use when: A bright, airy Apple-style light backdrop fits better than a dark aurora. Avoid when: The scene uses dark mode.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `period` | `number` | `480` | Frames per full ambient drift loop. |
| `strength` | `number` | `1` | Opacity multiplier for the pastel silk ribbons (0 to 2). |

### ParadeBackdrop

![ParadeBackdrop](shared/motion/previews/ParadeBackdrop.jpg)

Use when: Celebrate a milestone behind a title. Avoid when: Busy footage with important controls at the edges.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `variant` | `number` | `0` | Rotate the four corner colors, 0 to 3. |
| `dense` | `boolean` | `false` | Increase the confetti count. |
| `level` | `number` | `0` | Audio response from 0 to 1. |

## Sounds

| Id | Summary | Frames | Status |
| --- | --- | --- | --- |
| [key_soft_01](shared/motion/public/sfx/key_soft_01.wav) | Soft key tap, take 1 of 8. | 3 | ready |
| [key_soft_02](shared/motion/public/sfx/key_soft_02.wav) | Soft key tap, take 2 of 8. | 3 | ready |
| [key_soft_03](shared/motion/public/sfx/key_soft_03.wav) | Soft key tap, take 3 of 8. | 3 | ready |
| [key_soft_04](shared/motion/public/sfx/key_soft_04.wav) | Soft key tap, take 4 of 8. | 3 | ready |
| [key_soft_05](shared/motion/public/sfx/key_soft_05.wav) | Soft key tap, take 5 of 8. | 3 | ready |
| [key_soft_06](shared/motion/public/sfx/key_soft_06.wav) | Soft key tap, take 6 of 8. | 3 | ready |
| [key_soft_07](shared/motion/public/sfx/key_soft_07.wav) | Soft key tap, take 7 of 8. | 3 | ready |
| [key_soft_08](shared/motion/public/sfx/key_soft_08.wav) | Soft key tap, take 8 of 8. | 3 | ready |
| [key_space_01](shared/motion/public/sfx/key_space_01.wav) | Lower, softer spacebar tap. | 3 | ready |
| [key_enter_01](shared/motion/public/sfx/key_enter_01.wav) | Deeper Enter press with a short tail. | 9 | ready |
| [whoosh_soft_01](shared/motion/public/sfx/whoosh_soft_01.wav) | Soft airy whoosh. | 24 | ready |
| [whoosh_wide_01](shared/motion/public/sfx/whoosh_wide_01.wav) | Medium whoosh with a wide stereo spread. | 33 | ready |
| [whoosh_hard_01](shared/motion/public/sfx/whoosh_hard_01.wav) | Sharp fast whoosh. | 21 | ready |
| [whoosh_reverse_01](shared/motion/public/sfx/whoosh_reverse_01.wav) | Whoosh that builds backwards into a cut. | 30 | ready |
| [whoosh_short_01](shared/motion/public/sfx/whoosh_short_01.wav) | Very short swish. | 12 | ready |
| [ui_pop_01](shared/motion/public/sfx/ui_pop_01.wav) | Small airy pop. | 14 | ready |
| [ui_response_01](shared/motion/public/sfx/ui_response_01.wav) | Warm pluck for a finished response. | 27 | ready |
| [ui_copy_01](shared/motion/public/sfx/ui_copy_01.wav) | Copy confirmation. | 80 | ready |
| [mouse_soft_01](shared/motion/public/sfx/mouse_soft_01.wav) | Soft mouse click. | 10 | ready |
| [build_short_01](shared/motion/public/sfx/build_short_01.wav) | Short riser. | 33 | ready |
| [impact_thud_01](shared/motion/public/sfx/impact_thud_01.wav) | Soft low thud. | 26 | ready |
| [magic_shimmer_01](shared/motion/public/sfx/magic_shimmer_01.wav) | Bright shimmer. | 80 | ready |
| [brand_signature_01](shared/motion/public/sfx/brand_signature_01.wav) | Short sonic logo. | 108 | ready |
| [typing_burst_01](shared/motion/public/sfx/typing_burst_01.wav) | Continuous recorded typing on a real keyboard. | 66 | ready |
| [success_chime_01](shared/motion/public/sfx/success_chime_01.wav) | Two-note success chime. | 51 | ready |
| [ui_tick_01](shared/motion/public/sfx/ui_tick_01.wav) | Small dry tap. | 6 | ready |
| [error_soft_01](shared/motion/public/sfx/error_soft_01.wav) | Two soft falling notes for an error. | 80 | ready |
| [ambience_room_01](shared/motion/public/sfx/ambience_room_01.wav) | Six seconds of very quiet room tone. | 360 | ready |
| [music_calm_01](shared/motion/public/sfx/music_calm_01.wav) | Calm 16-second music loop at 120 BPM. Loops without a gap. | 960 | ready |
| [music_drop_01](shared/motion/public/sfx/music_drop_01.wav) | 30-second launch music at 120 BPM. The beat drops at 4 seconds. | 1800 | ready |
| [ambience_pad_01](shared/motion/public/sfx/ambience_pad_01.wav) | Six-second warm pad that swells and fades. | 360 | ready |
| [mouse_crisp_01](shared/motion/public/sfx/mouse_crisp_01.wav) | Crisp mouse click with an audible release. | 10 | ready |
| [mouse_double_01](shared/motion/public/sfx/mouse_double_01.wav) | Double click. | 19 | ready |
| [build_long_01](shared/motion/public/sfx/build_long_01.wav) | Long 2.4-second riser. | 144 | ready |
| [build_suction_01](shared/motion/public/sfx/build_suction_01.wav) | Riser that pulls inward and stops. | 50 | ready |
| [impact_hit_01](shared/motion/public/sfx/impact_hit_01.wav) | Full impact with a bright edge and a tail. | 99 | ready |
| [impact_sub_01](shared/motion/public/sfx/impact_sub_01.wav) | Deep sub drop. | 75 | ready |
| [magic_sparkle_01](shared/motion/public/sfx/magic_sparkle_01.wav) | Three high sparkling notes. | 80 | ready |
| [ui_slide_01](shared/motion/public/sfx/ui_slide_01.wav) | Soft panel slide. | 18 | ready |
| [ui_toggle_01](shared/motion/public/sfx/ui_toggle_01.wav) | Small switch. | 5 | ready |
| [bookmark_chime_01](shared/motion/public/sfx/bookmark_chime_01.wav) | Glass bell with a soft answering note. | 120 | ready |
| [key_marimba_01](shared/motion/public/sfx/key_marimba_01.wav) | Muted pitched marimba key tap. | 15 | ready |
| [whoosh_flight_01](shared/motion/public/sfx/whoosh_flight_01.wav) | Panning air sweep with a bright tail. | 51 | ready |
| [theme_swatches_01](shared/motion/public/sfx/theme_swatches_01.wav) | Soft lead-in and three ascending swatch notes. | 210 | ready |
| [ui_peek_01](shared/motion/public/sfx/ui_peek_01.wav) | Two rising pops and a bright ringing note. | 120 | ready |
| [logo_landing_01](shared/motion/public/sfx/logo_landing_01.wav) | Five ascending notes over a warm resolving chord. | 300 | ready |
| [piano_key_01](shared/motion/public/sfx/piano_key_01.wav) | Soft felt-piano keystroke note (A4, A major pentatonic). | 25 | ready |
| [piano_key_02](shared/motion/public/sfx/piano_key_02.wav) | Soft felt-piano keystroke note (B4, A major pentatonic). | 25 | ready |
| [piano_key_03](shared/motion/public/sfx/piano_key_03.wav) | Soft felt-piano keystroke note (C#5, A major pentatonic). | 25 | ready |
| [piano_key_04](shared/motion/public/sfx/piano_key_04.wav) | Soft felt-piano keystroke note (E5, A major pentatonic). | 25 | ready |
| [piano_key_05](shared/motion/public/sfx/piano_key_05.wav) | Soft felt-piano keystroke note (F#5, A major pentatonic). | 25 | ready |
| [piano_key_06](shared/motion/public/sfx/piano_key_06.wav) | Soft felt-piano keystroke note (A5, A major pentatonic). | 25 | ready |
| [piano_enter_01](shared/motion/public/sfx/piano_enter_01.wav) | Warm two-note felt-piano interval (E4 + B4) for Enter or shortcut presses. | 39 | ready |
| [signal_exchange_01](shared/motion/public/sfx/signal_exchange_01.wav) | Stereo call and response with a brush pass. | 120 | ready |
| [paper_feed_01](shared/motion/public/sfx/paper_feed_01.wav) | Paper feeds in three steps and locks with Enter. | 90 | ready |
| [plot_points_01](shared/motion/public/sfx/plot_points_01.wav) | Five ascending mallet strikes move across the stereo field. | 120 | ready |
| [typing_submit_01](shared/motion/public/sfx/typing_submit_01.wav) | Five uneven keystrokes, Enter and a wooden note. | 120 | ready |
| [signal_split_01](shared/motion/public/sfx/signal_split_01.wav) | One strike divides into two outward stereo paths. | 120 | ready |
| [monitor_pulse_01](shared/motion/public/sfx/monitor_pulse_01.wav) | Two paired low pulses with a high monitor beep. | 120 | ready |
| [clock_timeout_01](shared/motion/public/sfx/clock_timeout_01.wav) | Four ticks lead to a metallic timeout strike. | 120 | ready |
| [motor_ramp_01](shared/motion/public/sfx/motor_ramp_01.wav) | A motor climbs in steps and holds its pitch. | 120 | ready |
| [bell_trio_01](shared/motion/public/sfx/bell_trio_01.wav) | Three suspended metallic notes spread left to right. | 210 | ready |
| [crown_landing_01](shared/motion/public/sfx/crown_landing_01.wav) | Suction build, impact, ringing crown and paper scatter. | 360 | ready |
| [brush_feather_01](shared/motion/public/sfx/brush_feather_01.wav) | A stereo brush opens into shimmer and high chimes. | 240 | ready |
| [ribbon_sweep_01](shared/motion/public/sfx/ribbon_sweep_01.wav) | Ribbon flyby with a low mallet accent. | 120 | ready |
| [mallet_answer_01](shared/motion/public/sfx/mallet_answer_01.wav) | Three metallic notes resolve the opening question. | 180 | ready |
| [robot_step_01](shared/motion/public/sfx/robot_step_01.wav) | One steel boot plants heel then toe. | 24 | ready |
| [robot_march_01](shared/motion/public/sfx/robot_march_01.wav) | Six boots land across the stereo field. | 45 | ready |
| [robot_chirp_01](shared/motion/public/sfx/robot_chirp_01.wav) | Two quick electronic notes. | 16 | ready |
| [robot_jump_01](shared/motion/public/sfx/robot_jump_01.wav) | A motor winds up into a rising swoop. | 45 | ready |
| [robot_landing_01](shared/motion/public/sfx/robot_landing_01.wav) | A pair of staggered metal boot impacts. | 27 | ready |
| [robot_servo_01](shared/motion/public/sfx/robot_servo_01.wav) | Short geared motor turn. | 26 | ready |
| [robot_question_01](shared/motion/public/sfx/robot_question_01.wav) | Rising electronic question with a small motor shrug. | 40 | ready |
| [robot_answer_01](shared/motion/public/sfx/robot_answer_01.wav) | Three upward chirps answer the question. | 37 | ready |
| [robot_hover_01](shared/motion/public/sfx/robot_hover_01.wav) | Twin oscillators spin up with a soft exhaust pulse. | 90 | ready |
| [robot_flyby_01](shared/motion/public/sfx/robot_flyby_01.wav) | A falling whistle and rush of air travel right to left. | 89 | ready |

## Feature icons

Pass the ID as `icon` in FeatureRoll. Copy the [MIT notice](shared/motion/public/features/LICENSE.txt) with the SVGs.

| Preview | ID | Description |
| --- | --- | --- |
| <img src="shared/motion/public/features/smart-search.svg" width="36" alt=""> | [smart-search](shared/motion/public/features/smart-search.svg) | Smart Search feature icon (SVG). |
| <img src="shared/motion/public/features/quick-launcher.svg" width="36" alt=""> | [quick-launcher](shared/motion/public/features/quick-launcher.svg) | Quick Launcher feature icon (SVG). |
| <img src="shared/motion/public/features/child-bookmarks.svg" width="36" alt=""> | [child-bookmarks](shared/motion/public/features/child-bookmarks.svg) | Child Bookmarks feature icon (SVG). |
| <img src="shared/motion/public/features/address-bar-search.svg" width="36" alt=""> | [address-bar-search](shared/motion/public/features/address-bar-search.svg) | Address Bar Search feature icon (SVG). |
| <img src="shared/motion/public/features/search-lens.svg" width="36" alt=""> | [search-lens](shared/motion/public/features/search-lens.svg) | Search Lens feature icon (SVG). |
| <img src="shared/motion/public/features/related-links.svg" width="36" alt=""> | [related-links](shared/motion/public/features/related-links.svg) | Related Links feature icon (SVG). |
| <img src="shared/motion/public/features/worktable.svg" width="36" alt=""> | [worktable](shared/motion/public/features/worktable.svg) | Worktable feature icon (SVG). |
| <img src="shared/motion/public/features/web-search.svg" width="36" alt=""> | [web-search](shared/motion/public/features/web-search.svg) | Web Search feature icon (SVG). |
| <img src="shared/motion/public/features/pause-tabs.svg" width="36" alt=""> | [pause-tabs](shared/motion/public/features/pause-tabs.svg) | Pause Tabs feature icon (SVG). |
| <img src="shared/motion/public/features/tab-cleanup.svg" width="36" alt=""> | [tab-cleanup](shared/motion/public/features/tab-cleanup.svg) | Tab Cleanup feature icon (SVG). |
| <img src="shared/motion/public/features/bookmark-notes.svg" width="36" alt=""> | [bookmark-notes](shared/motion/public/features/bookmark-notes.svg) | Bookmark Notes feature icon (SVG). |
| <img src="shared/motion/public/features/archive-restore.svg" width="36" alt=""> | [archive-restore](shared/motion/public/features/archive-restore.svg) | Archive & Restore feature icon (SVG). |
| <img src="shared/motion/public/features/smart-paste.svg" width="36" alt=""> | [smart-paste](shared/motion/public/features/smart-paste.svg) | Smart Paste feature icon (SVG). |
| <img src="shared/motion/public/features/ai-titles.svg" width="36" alt=""> | [ai-titles](shared/motion/public/features/ai-titles.svg) | AI Titles feature icon (SVG). |
| <img src="shared/motion/public/features/tidy-my-board.svg" width="36" alt=""> | [tidy-my-board](shared/motion/public/features/tidy-my-board.svg) | Tidy My Board feature icon (SVG). |
| <img src="shared/motion/public/features/build-my-board.svg" width="36" alt=""> | [build-my-board](shared/motion/public/features/build-my-board.svg) | Build My Board feature icon (SVG). |
| <img src="shared/motion/public/features/starter-templates.svg" width="36" alt=""> | [starter-templates](shared/motion/public/features/starter-templates.svg) | Starter Templates feature icon (SVG). |
| <img src="shared/motion/public/features/chrome-import.svg" width="36" alt=""> | [chrome-import](shared/motion/public/features/chrome-import.svg) | Chrome Import feature icon (SVG). |
| <img src="shared/motion/public/features/dead-link-check.svg" width="36" alt=""> | [dead-link-check](shared/motion/public/features/dead-link-check.svg) | Dead Link Check feature icon (SVG). |
| <img src="shared/motion/public/features/speed-dial.svg" width="36" alt=""> | [speed-dial](shared/motion/public/features/speed-dial.svg) | Speed Dial feature icon (SVG). |
| <img src="shared/motion/public/features/now-row.svg" width="36" alt=""> | [now-row](shared/motion/public/features/now-row.svg) | Now Row feature icon (SVG). |
| <img src="shared/motion/public/features/live-tab-groups.svg" width="36" alt=""> | [live-tab-groups](shared/motion/public/features/live-tab-groups.svg) | Live Tab Groups feature icon (SVG). |
| <img src="shared/motion/public/features/smart-links.svg" width="36" alt=""> | [smart-links](shared/motion/public/features/smart-links.svg) | Smart Links feature icon (SVG). |
| <img src="shared/motion/public/features/side-panel.svg" width="36" alt=""> | [side-panel](shared/motion/public/features/side-panel.svg) | Side Panel feature icon (SVG). |
| <img src="shared/motion/public/features/to-dos.svg" width="36" alt=""> | [to-dos](shared/motion/public/features/to-dos.svg) | To-dos feature icon (SVG). |
| <img src="shared/motion/public/features/scratchpad.svg" width="36" alt=""> | [scratchpad](shared/motion/public/features/scratchpad.svg) | Scratchpad feature icon (SVG). |
| <img src="shared/motion/public/features/focus-timer.svg" width="36" alt=""> | [focus-timer](shared/motion/public/features/focus-timer.svg) | Focus Timer feature icon (SVG). |
| <img src="shared/motion/public/features/profiles.svg" width="36" alt=""> | [profiles](shared/motion/public/features/profiles.svg) | Profiles feature icon (SVG). |
| <img src="shared/motion/public/features/pets.svg" width="36" alt=""> | [pets](shared/motion/public/features/pets.svg) | Pets feature icon (SVG). |
| <img src="shared/motion/public/features/local-ai.svg" width="36" alt=""> | [local-ai](shared/motion/public/features/local-ai.svg) | Local AI feature icon (SVG). |
| <img src="shared/motion/public/features/custom-fonts.svg" width="36" alt=""> | [custom-fonts](shared/motion/public/features/custom-fonts.svg) | Custom Fonts feature icon (SVG). |
| <img src="shared/motion/public/features/appearance.svg" width="36" alt=""> | [appearance](shared/motion/public/features/appearance.svg) | Appearance feature icon (SVG). |
| <img src="shared/motion/public/features/local-first.svg" width="36" alt=""> | [local-first](shared/motion/public/features/local-first.svg) | Local-First feature icon (SVG). |
| <img src="shared/motion/public/features/zero-telemetry.svg" width="36" alt=""> | [zero-telemetry](shared/motion/public/features/zero-telemetry.svg) | Zero Telemetry feature icon (SVG). |
| <img src="shared/motion/public/features/google-drive-sync.svg" width="36" alt=""> | [google-drive-sync](shared/motion/public/features/google-drive-sync.svg) | Google Drive Sync feature icon (SVG). |
| <img src="shared/motion/public/features/and-more.svg" width="36" alt=""> | [and-more](shared/motion/public/features/and-more.svg) | and more feature icon (SVG). |
