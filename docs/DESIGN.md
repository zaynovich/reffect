# Design system: `@diamotion/design`

The single source of the look of the site (`apps/web`) and the studio (`apps/studio`). A change made here reaches both.

## 1. Where to make a change

| To change | File (in `packages/design/src`) |
|---|---|
| Colour, radius, font, motion | `tokens.ts`, then regenerate `theme.css` |
| Hairline, shadow, menu, tooltip, headline | `ui.css` |
| The coloured wallpaper of a first screen (site only) | `wash.css` |
| A button, a field, a piece of the editor grid | `styles.ts` |
| A React component | `react/` |
| Dark and light behaviour | `theme.ts` |

```bash
pnpm --filter @diamotion/design build   # writes theme.css from tokens.ts (never edit it by hand)
pnpm --filter @diamotion/design check   # fails when theme.css is stale
pnpm typecheck
```

## 2. Using it in an app

```css
@import "tailwindcss";
@import "@diamotion/design/theme.css";
@import "@diamotion/design/wash.css";   /* site only: the studio uses flat surfaces */
@import "@diamotion/design/ui.css";   /* also makes Tailwind read the classes in styles.ts and react/ */
```

```ts
import { color, motion } from '@diamotion/design';
import { iconBtn } from '@diamotion/design/styles';
import { Logo } from '@diamotion/design/react';
import { themeScript } from '@diamotion/design/theme';
```

The package ships TypeScript source, so each app lists it in `transpilePackages`.

## 3. Tokens (`tokens.ts`)

### Colours

The default Tailwind palette is removed, so these are the only colours. In CSS the names are written `fg-muted`.

| Name | Dark | Light | Used for |
|---|---|---|---|
| `canvas` | `#08060A` | `#FFFFFF` | App background |
| `bg` | `#110F14` | `#F7F6F9` | Cards and sections |
| `panel` | `#17141B` | `#F4F3F6` | Panels and menus |
| `raised` | `#25212B` | `#E8E6EC` | Hover and pressed |
| `line` | white 10% | ink 10% | Borders |
| `line-strong` | white 18% | ink 18% | Stronger borders |
| `fg` | `#FFFFFF` | `#08060A` | Primary text |
| `fg-muted` | `#D4D4D4` | `#45424C` | Secondary text and icons |
| `fg-subtle` | `#A3A3A3` | `#6B6872` | Hints |
| `focus` | `#00C2FF` | `#0077A8` | Focus ring, open panel, menu highlight, separators, timeline selection |
| `logo-core` | `#FFFFFF` | `#08060A` | Centre of the mark |

Brand colours are the same in both themes: `cyan #00C2FF`, `amber #FFC200`, `crimson #FF002C`, `green #00FF2C`.
Text on them is `on-cyan`, `on-amber` and `on-green` (`#171717`) and `on-crimson` (white). `white` and `black`
are for drawing over footage only. Timeline signals (`track`): `audio` cyan, `text` amber, `effect` crimson,
`video` neutral.

### Radius, type and motion

- `radius`: `sm` 8px, `md` 10px, `lg` 16px, `xl` 24px.
- `font`: `sans` is Inter, with Noto Sans Arabic, and `serif` is Noto Serif, with Noto Naskh Arabic; `mono` is the
  system face. `fontByLang` adds the Hebrew, Devanagari, Japanese, Korean or Chinese face for that language, after Inter in `sans`.
- `motion.duration` in seconds: `fast` 0.12, `base` 0.2, `slow` 0.36.
- `motion.ease`: `standard`, `enter`, `exit`. `motion.spring` for springs.

## 4. Shared look

### `ui.css`

| Item | Purpose |
|---|---|
| `--site-line` | Grid hairlines (opaque, so crossing lines do not add up) |
| `--menu-edge` | Border of menus and tooltips |
| `--menu-shadow`, `--dialog-shadow` | Depth of menus and of dialogs |
| `--tile-from`, `-to`, `-edge`, `-shadow` | Raised tool tiles |
| `.headline` | Serif headline |
| `menu-surface` | Menu surface: plain white in light, translucent and blurred in dark, no border, short drop. The opener positions it |
| `menu-item` | A 28px row, filled with `focus` under the pointer or keyboard; with `data-danger` it is red, and filled red with white text |
| `tip-surface` | Tooltip with the same material and border |

### Loading

`Skeleton`, `SkeletonText` and `SkeletonRegion` from `@diamotion/design/react`. Blocks are still and flat, and
follow the measurements of the screen that is coming. A screen keeps its own layout next to its components.

### `wash.css`

`grain`: a fine static noise over the element’s own surface (the projects page’s start band).

`hero-wash`: three soft lights in the brand colours with a fine grain. Static.


## 5. Recipes (`styles.ts`)

Class strings for `className`.

| Name | Description |
|---|---|
| `focusRing`, `focusRingError`, `linkFocus` | Focus ring: default, error, links |
| `primaryBtn`, `secondaryBtn` | Full-width form buttons |
| `fieldBase` | Input field |
| `pillPrimary`, `pillSecondary` | Small 32px pill: filled or outlined |
| `ctaClass` | The site's large call to action |
| `createBtn` | "New project" |
| `importBtn` | Imports the first clip |
| `iconBtn`, `iconBtnOn` | Icon button, idle and on |
| `ghostBtn`, `textBtn` | Quiet text button (two names, one recipe) |
| `railButton`, `rail` | Side rail button and the rail |
| `railButtonOn`, `railButtonOff` | The open panel (soft blue with a blue icon) and the others |
| `appBar` | Editor header |
| `panelBar`, `timelineBar` | Panel header and timeline header |
| `sectionCard`, `sectionLabel` | Editor section and its title |
| `column` | The site's ruled column |
| `textArea`, `searchField` | Multi-line and search fields: hairline edge, accent halo on focus |
| `valueField`, `valueBox` | Every field that takes a value (section 5.2) |
| `actionBtn` | Full-width action inside a panel: solid hairline, no fill |
| `outlineCard` | Card inside a panel, such as one effect: hairline, no fill |
| `tabs`, `tab` | Selection style 1: separate tinted tabs (section 5.1) |
| `tileGrid`, `tileCell` | Choices merged into one ruled box, two to a row (the effects panel); an odd last cell spans the row |
| `panelHead`, `panelTools` | A side panel’s fixed head and fixed main tools |
| `segmented`, `segment` | Selection style 2: segmented control (section 5.1) |
| `dangerBtn` | Confirms a destructive dialog |
| `TRACK_FILL`, `CLIP_TINT` | Track button fill and clip tint: `cyan` `amber` `crimson` `green` |

### 5.1 Selection controls

The system provides two styles. Both mark the chosen option with `aria-pressed`, and both group their options in an
element with `role="group"` and an accessible name.

| Style | Recipes | Appearance | Use | Current use |
|---|---|---|---|---|
| 1. Tabs | `tabs`, `tab` | No container. The chosen tab has a soft `focus` tint and `focus` text | Switching between sets of content | Current, Drafts and Deleted on the projects page |
| 2. Segmented control | `segmented`, `segment` | A bordered track. The chosen segment is raised, with `fg` text | A view option beside a field | Last edited and Name, beside the project search |

### 5.2 Value fields

Text, number and select fields share the appearance of the search field: a `site-line` hairline on `canvas`, `md`
corners, and on focus a `focus` edge with a soft halo. Fields have no transition, so that they change theme together
with the surface around them. Use `valueField` on the control itself, and `valueBox` around
an input that shows a unit. Do not give a field a fill or a ring of its own.

## 6. Components (`react/`)

A component takes its text as props and never reads an app's state.

| Component | Props | Notes |
|---|---|---|
| `Logo` | `size` (`xxs` `xs` `sm` `md` `lg` `xl` `xxl` or a number), `variant` (`tinted` for the landing page's first screen, with `logoAmber`, `filled` for the product, `outline` for the company, `color` kept for later), `stroke`, `wordmark`, `product`, `title`, `className` | Server safe. Sizes 12, 16, 24, 32, 48, 64, 96px take lines of 0.75, 1, 1.5, 2, 3, 3, 4px (`LOGO_STROKES`). With `wordmark`, `product` adds a serif, crimson name of the same size and weight |
| `ThemeToggle` | Standard `button` attributes | Pass `aria-label` and `className` |
| `TooltipLayer` | None | Mount once. Any element with `data-tip` gets a tooltip; `data-tip-side="end"` places it beside |
| `ResizeHandle` | `orientation`, `value`, `min`, `max`, `invert`, `rtl`, `label`, `onChange`, `onReset`, `className` | A hairline that becomes a 2px blue line on hover, focus or drag. Arrow keys and double-click work |
| `Switch` | `checked`, `onChange`, `label` | |
| `Checkbox` | Standard `input` attributes except `type` | Rounded square that fills with the accent; wrap it in a `label` |
| `Disclosure` | `summary`, `name`, `children` | Server safe. A boxed `details`: 1px `site-line` border, `md` corners, a turning chevron, and the content under a hairline. Used by the common questions on the support page |
| `GlassBackdrop` | none | Server safe. Progressive rippled, frosted glass behind a positioned bar, always shown. Solid only where blur is unsupported |
| `WindowFrame` | `title`, `docked`, `className`, `children` | Desktop window frame with `crimson`, `amber` and `green` controls. `docked` removes the bottom edge and corners so that the frame meets the line below |
| `tile`, `TOOL_PATHS` | | Tool tile style and the `cut`, `text`, `effect`, `audio` drawings |

### Icons

Icons take the text colour and accept `size` (default 16) and `className`. Exceptions: `PlayIcon` and `PauseIcon`
accept `size` only; `SeekIcon` takes `n` (seconds), `forward` and `size` (default 18).

`UndoIcon` `RedoIcon` `SplitIcon` `TrashIcon` `PlusIcon` `MinusIcon` `UploadIcon` `FolderIcon` `FilmIcon` `PlayIcon` `PauseIcon` `SearchIcon` `HelpIcon` `LanguageIcon` `GridViewIcon` `ListViewIcon` `CenterIcon` `ArrowIcon` (takes `angle` and `size`) `TextIcon` `SparklesIcon` `NodesIcon` `RepeatIcon` `Back10Icon` `Forward10Icon` `MagnetIcon` `MaximizeIcon` `MinimizeIcon` `SettingsIcon` `ImageIcon` `MusicIcon` `FileIcon` `ChevronUpIcon` `ChevronDownIcon` `MoreIcon` `RippleIcon` `ArrowStartIcon` `CpuIcon` `MessageIcon` `UserIcon` `CheckIcon` `XIcon` `AlignStartIcon` `AlignCenterIcon` `AlignEndIcon` `DownloadIcon` `SpeakerIcon` `SpeakerOffIcon` `SystemIcon` `SeekIcon` `PointerIcon`

## 7. Screen specifications

### 7.1 Landing page editor preview

- The landing page is a stack of separate `rounded-xl` cards with a 12px gap and no column rules. The first, feature and
  closing cards have a `fade-stroke` edge (clear at the top); the preview card and the footer have a full border. All of
  these edges use `--card-line`.
- Text pages (About, Support, Changelog, Terms, Privacy) use the same cards: `TextPage`, `TextSection` and `cardEdge`.
- The first card starts at the very top of the page, behind the header, with square top corners.
- The first card and the preview card have no wash. The preview window has the same fill,
  set apart by `--card-line` and the menu shadow. The editor sits in its centre, with no window frame.
- The timeline shows the ruler, the lanes and the playhead. It has no track buttons.
- The footer is one `rounded-xl` card with a full border and no fill.

The site header has no lines. `GlassBackdrop` is always on: a progressive blur under a tint of the page colour,
full at the top and clear at the bottom. It stays when the system asks for less transparency.

### 7.2 Studio projects page

- Header: the mark, then "Diamotion" in the sans face and "Web" in the serif face and `crimson` (`Logo` with
  `product`). "Web" names the edition and is not translated.
- Toolbar: selection style 1 for the project sets; the search field followed by selection style 2 for sorting.
- Cards are separate, without ruled cells: a 16:9 thumbnail with a `line` border and `xl` corners, then the name and
  date, with the menu beside them. The duration sits at the end corner of the thumbnail.
- The loading placeholder follows the same grid and proportions.

### 7.3 Studio editor

- A scrolling panel keeps space above its first control, so that a focus halo is never cut.
- A field uses `dir="auto"` only once it has text; an empty one follows the page, so that its placeholder reads
  correctly.
- Panel actions (extract audio, add text, fit and fill) use `actionBtn`. Dashed borders are kept for drop targets.
- Effects are listed as `outlineCard`.
- The text panel offers "Add text" and a grid of templates. A template card shows a sample on a dark frame, and
  selecting the card adds the text; there is no second button.
- Saved templates appear under "My templates", with a delete control on each card.
- Alignment is a 3 by 3 grid of anchors, a margin for all sides and one for each side. The grid does not mirror in
  right-to-left languages, because it pictures the frame.
- Captions have their own panel: a text area, subtitle import, a template choice and the list of captions.
- Settings, Media and storage, shows what is stored and offers to empty Deleted and to remove unused files. Resetting
  and deleting all data are offered on the projects page only. Every action asks for confirmation.
- New text has a shadow only: black at 64% opacity, blur 24 and offset 6, 6, in pixels of a 1920 px tall frame.
- Trimming the edge of one selected clip trims the same edge of every selected clip by the same amount. The group
  stops at the first limit any of them reaches, and the change is one undo step.
- Track buttons are hidden by default. Settings turns them on, and the choice is stored in the browser.
- The project name shows a text cursor, because selecting it starts renaming.

## 8. Dark and light (`theme.ts`)

- `themeScript`: inline it in `<body>`; before the first paint it applies the `theme` key of `localStorage`, or the system setting.
- `toggleTheme()`: switches and saves.
- `watchTheme()`: follows the system, other tabs and Back navigation. Returns its cleanup.

The site and the studio share one origin, so they share the choice.

## 9. Outside the package

`Modal`, `Select`, `ContextMenu`, `CommandSearch`, the projects page and the timeline stay in `apps/studio`, because
they depend on its state and strings. They take their look from `styles.ts` and `ui.css`. Components that read the
site's language stay in `apps/web`.

## 10. Rules for additions

1. Use colour names (`fg`, `canvas`, `focus`). Write `white` or `black` only over footage.
2. Write class names in full; Tailwind cannot see names assembled at run time.
3. A style used by both apps belongs in `styles.ts`; a component without app state belongs in `react/`.
4. Use logical properties (`start`, `end`, `ps`) so right-to-left languages work.
5. Update this document with every addition.
