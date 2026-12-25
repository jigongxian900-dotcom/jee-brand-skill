# Jee Brand

**A brand design skill for making an identity that holds across applications.** Start from a brief for a new brand or carry an existing identity into new materials.

**Jee Brand 4.44.0** — Reinterpret an existing brand using approved originals. Separate protected assets from the new creative work and specify any requested changes to the mark. The brief selector now recognizes reinterpretation requests.

[Working with existing brands](references/brand-reinterpretation.md)

**Work from 4.43.0.** Open the original HTML for ten fictional identities, from a recycled-glass lamp to a community umbrella mascot. Each study shows the design at more than one touchpoint. **[View ten archived studies ↗](https://jigongxian900-dotcom.github.io/jee-brand-skill/edition-4-43/en.html)** · [Release notes](RELEASE.md) · [Download this release](https://github.com/jigongxian900-dotcom/jee-brand-skill/releases/tag/v4.44.0)


**[Explore the brand gallery](https://jigongxian900-dotcom.github.io/jee-charts-skill/jee/#brand)** · [Redirect a ticket](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#lab) · [Install Jee Brand](#install-and-verify) · [中文](README.md)

[![Five Jee Brand concept studies: paper lighting, citrus soda, tidal wayfinding, fine fragrance and garment repair](docs/media/series-two.jpg)](https://jigongxian900-dotcom.github.io/jee-charts-skill/jee/#brand)

Five fictional studies in different settings. AI-generated concept imagery introduces each one. The applications are separately drawn vectors you can download. These are not client commissions or manufactured products.

- **[01 · PLIIO](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#pliio)** Paper and warm light. One fan of lines carries from the shade to the box, the insert and the [motion study](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#motion).
- **[02 · ZUZU](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#zuzu)** Citrus soda. [Remove colour](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#identity): eight, ten and twelve segments and editable names still distinguish three flavours.
- **[03 · EBB](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#ebb)** Cobalt wayfinding. Reverse the arrows and change the destination. The [detached stub](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#lab) must still guide someone.
- **[04 · OVRA](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#ovra)** A silver cap and a paper sleeve. The cap’s tilted oval becomes a window. [Pull out the sample](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#scent) to see where the colour comes from.
- **[05 · RIVT](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#rivt)** Denim workwear. Two stitches become a mark. The same job number travels from [workshop tag to pickup screen](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#repair).

## Three changes you can try

### EBB | A ticket that still works once torn

Change **EAST PIER** to **WEST BREAKWATER**. The arrow turns left, the long destination wraps, and **0248** stays put. The stub is not a miniature of the whole ticket. It keeps the information a visitor needs after it is torn off.

[![EBB, West Breakwater: the sign, complete ticket and independent stub point left and retain 0248](docs/media/route-compare.jpg)](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#lab)

[Try three routes and export the sign, pass, stub and wordmark ↗](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#lab) · [Original East Pier ticket](docs/media/ebb.svg)

### OVRA | The colour comes out with the card

The oval is transparent, not a printed swatch. Change the insert, name and number for a different fragrance without redrawing the sleeve. Slide out the insert: the colour moves with it, and the two pieces still match.

[![OVRA 02 MOUSSE with the insert inside the sleeve, then fully withdrawn to reveal a transparent window](docs/media/ovra-mousse.svg)](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#scent)

[Pull out the insert and export both pieces ↗](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#scent) · [Three-sleeve SVG](docs/media/ovra.svg)

### RIVT | One repair number, two ways to read it

The workshop looks for **0782** to locate a jacket. Its owner wants to see **MENDING** or **READY**. The short film starts with the two bar tacks and goes on to show the artwork exported from the live study.

[![RIVT repair 0782: the XL jacket's workshop tag, mending view and ready-for-pickup view](docs/media/rivt-0782.svg)](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#repair)

[Change the number and size, then export both views ↗](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#repair) · [Watch the 15-second film](https://jigongxian900-dotcom.github.io/jee-brand-skill/film-en.html) · [Download MP4](https://jigongxian900-dotcom.github.io/jee-brand-skill/media/rivt-film.mp4)

## From brief to handoff

1. **Fix the context and assets.** Who uses it and where? Which mark, copy and structure must stay? [Project form](assets/project-form.md) · [Original-artwork checks](references/brand-fidelity.md)
2. **Test the hardest application before committing.** Try the narrow panel, longest name or smallest stub. Retain one distinctive shape, proportion or motion, then carry that through the imagery and other pieces. [Direction selection](references/design-direction.md)
3. **Test with the next real input.** Treat destinations, flavours and job stages as variables. Keep live text separate from outlined marks. Change a value and reopen the export to check clearance, fonts and legibility; proof print at actual size. [Variable copy](references/variable-copy.md) · [Delivery guide](references/delivery-quality.md)

**What you get:** the public studies supply concept images in PNG, SVGs with paths and some live text, and interactive proofs. Production artwork still needs real specifications; the sleeve is not a dieline and the pickup demo is not a live work-order service.

## Install and verify

No initial setup or API key is required for the local brief. Use Node.js for the optional checks. Image tools depend on the host.

Ask your agent to install jee-brand from https://github.com/jigongxian900-dotcom/jee-brand-skill or use the optional Node.js command below.

```sh
npx skills add jigongxian900-dotcom/jee-brand-skill --skill jee-brand
```

**Current version:** [Download the main source archive](https://github.com/jigongxian900-dotcom/jee-brand-skill/archive/refs/heads/main.zip). Rename the folder containing `SKILL.md` to `jee-brand`, place it under `.agents/skills/` and reload. Or clone it with Git. Back up any prior installation first and keep [LICENSE](LICENSE), [COMMERCIAL.md](COMMERCIAL.md#english) and upstream notices.

```sh
git clone https://github.com/jigongxian900-dotcom/jee-brand-skill.git .agents/skills/jee-brand
```

In an assistant that supports Agent Skills, send the prompt below with the [original ticket SVG](docs/media/ebb.svg). Or open `docs/en.html` locally to [try editing a ticket](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#lab) without installing.

> Use $jee-brand to redirect this EBB ticket to WEST BREAKWATER. Keep 0248, the four tide lines and the wordmark; reverse the arrows without mirroring the ticket. Export the full ticket and independent stub as SVGs. Reopen both and check the last letter, arrow and spacing.

[Host requirements and optional checks](PUBLIC-RELEASE.md) · [Download current source](https://github.com/jigongxian900-dotcom/jee-brand-skill/archive/refs/heads/main.zip)

<details>
<summary>Previous ZIP and checksum · 4.39.0+public.1</summary>

The checksum below is only for the original 87-file runtime archive, not the changing main branch. That archive predates this grant, excludes the gallery and retains its original terms.

**Historical archive:** To reproduce the earlier release, download [4.39.0+public.1](https://github.com/jigongxian900-dotcom/jee-brand-skill/releases/download/v4.39.0%2Bpublic.1/jee-brand-4.39.0%2Bpublic.1.zip) (9,297,734 bytes) and [SHA256SUMS.txt](https://github.com/jigongxian900-dotcom/jee-brand-skill/releases/download/v4.39.0%2Bpublic.1/SHA256SUMS.txt). Extract `jee-brand/` into a skills folder recognised by your host, such as `.agents/skills/` under the project root, then reload. Back up an existing installation first.

```sh
# macOS / Linux, from the folder containing both files
shasum -a 256 -c SHA256SUMS.txt
```

```powershell
# Windows PowerShell. Compare the output with the value below.
(Get-FileHash '.\jee-brand-4.39.0+public.1.zip' -Algorithm SHA256).Hash
```

```text
4a269b8420d71b9b54cdf5d2bdf577f058ae6ce1eedbaebc8b4a80774ba7bfe8
```

</details>

## Other briefs, from posters to co-branding

The five studies above show specific pieces of work. The following are process notes and sample handoffs, not additional campaign credits.

| Brief | Bring | Open |
| --- | --- | --- |
| A new identity or a redesign | A customer, a context and the toughest application | [Strategy](references/brand-strategy.md) · [Verbal identity](references/verbal-identity.md) · [Visual identity](references/visual-identity.md) |
| Launch, poster or product page | Product photos, approved claims and target dimensions | [Posters](references/poster-production.md) · [Commerce imagery](references/commerce-gallery.md) |
| Retail or co-branding | Market, permitted originals, both marks and usage rules | [Asset checks](references/brand-fidelity.md) · [Composition](references/layout-and-image.md) |
| Review or handoff | Latest source files, changes and editable fields | [Recheck the stub](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#handoff) · [Physical sample](assets/handoff/zhechao/README.md) · [Digital sample](assets/handoff/huiqian/README.md) |

## Original artwork and exercises

[Standalone interactive gallery](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html) · [RIVT cover](docs/media/brand-front.jpg) · [Full casebook](CASEBOOK.md) · [Film cover](docs/media/rivt-film.jpg) · [5-second excerpt](docs/media/rivt-film-preview.gif)

<details>
<summary>Expand concept images, SVGs, prompts and checks for all five studies</summary>

### 01　PLIIO · Seeing light through an unopened box

A shopper cannot switch on a boxed lamp. Fine lines on the carton hint at the shade. The insert splits that gesture into dawn, noon and dusk. On screen, the pleats open from the same hinge.

[![One frame of the PLIIO motion study](docs/media/motion-still.jpg)](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#motion)

[Motion source](docs/studies.js) · [Play the 4.2 s study ↗](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#motion) · [Original PNG](docs/media/pliio.png) · [Fold study SVG](docs/media/pliio.svg)

**Try this prompt · Add a panel**

```text
Use $jee-brand to add a Night panel to the attached PLIIO insert.
Keep all three original panels and the wordmark. Let the fan close again.
Deliver the full SVG and a preview of Night alone. Do not shrink the other
panels to fit. Check the space between each fold and the lettering.
```

### 02　ZUZU · Can you tell the flavours apart in one ink?

The half citrus at the bottom of each can becomes a whole fruit on the coaster. Lime goes between blood orange and grapefruit. Keep the stacked letters and centre, change the number of segments. In one ink, eight, ten and twelve segments still accompany the flavour names.

[![Blood orange, lime and grapefruit with eight, ten and twelve segments](docs/media/identity-range.jpg)](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#identity)

[Switch inks and download ↗](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#identity) · [Original PNG](docs/media/zuzu.png) · [Two-coaster SVG](docs/media/zuzu.svg)

**Try this prompt · Add a flavour**

```text
Use $jee-brand to add lime to the two attached ZUZU coasters.
Draw ten segments, keep the stacked mark, centre and rind width.
Return full-colour and one-ink SVGs with live flavour text.
Show the three designs at small size. Which detail is hardest to read?
```

### 03　EBB · A ticket that still works after admission

[Switch routes and save four SVGs ↗](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#lab) · [Original PNG](docs/media/ebb.png) · [East Pier ticket SVG](docs/media/ebb.svg)

**Try this prompt · Redirect a ticket**

```text
Use $jee-brand to change the attached EBB ticket to WEST BREAKWATER.
Point both arrows left, keep 0248, all four contours and the wordmark.
Do not mirror the whole ticket. Export the ticket and stub separately.
Reopen them and check the last letter, arrow and perforation for clearance.
```

### 04　OVRA · A glimpse through the sleeve

[Choose a scent and pull out the insert ↗](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#scent) · [Three sleeves in SVG](docs/media/ovra.svg) · [Full concept image](docs/media/ovra.png)

**Try this prompt · Rename a scent**

```text
Use $jee-brand to rename OVRA 02 MOUSSE to 02 MOSS on the sleeve and insert.
Leave the cutout unchanged. Place the sleeve on a dark surface to test transparency.
```

The silver cap, glass and carton materials are conceptual. The editable files are the sleeve and insert SVGs, not production dies or engineering drawings.

### 05　RIVT · A repair you can locate

[Change the sample number, size and stage ↗](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html#repair) · [Patch and repair record SVG](docs/media/rivt.svg) · [Full concept image](docs/media/rivt.png)

**Try this prompt · Mark a repair ready**

```text
Use $jee-brand for repair 0782, an XL jacket. Move it from MENDING to READY.
Keep the leading zero, size and left elbow position. Can someone distinguish
the two states without colour?
```

The demo runs locally. It does not look up jobs or send notifications. [View both studies’ source](docs/editions.js)

</details>

## Repository guide

| Path | Contents |
| --- | --- |
| [SKILL.md](SKILL.md) · [Public release guide](PUBLIC-RELEASE.md) | Skill entry, host requirements, installation and optional checks |
| [assets](assets/) | Brief form, local workbench and two handoff exercises. Open downloaded HTML in a browser |
| [references](references/brand-knowledge.md) · [evals](evals/README.md) | Scope, design methods and evaluation |
| [scripts](scripts/) | Asset, change and print-area checks. They do not grade taste |
| [docs](docs/) · [CASEBOOK.md](CASEBOOK.md) | Standalone gallery, interactive study source and exercises |
| [Release](RELEASE.md) | Current changes and the historical release |

## Scope and rights

This public edition is based on the general 4.44.0 workflow. It excludes internal brand rules, private repository history and client originals. Supply authorised assets for existing brands. Generation and export depend on the host. These studies do not establish production readiness, trademark clearance, client outcomes or certification.

The project-owned Skill is offered under the [PolyForm Noncommercial License 1.0.0](LICENSE). Commercial use outside its grant requires [separate written permission](COMMERCIAL.md#english). Work, media, sample assets and third-party content are not relicensed. The Claude Artisan index keeps its [upstream MIT licence](references/artisan-source/LICENSE.txt). Earlier copies retain their terms. See the [release scope](PUBLIC-RELEASE.md).

## More from Jee

[Jee home](https://jigongxian900-dotcom.github.io/jee-charts-skill/jee/) · [Brand gallery](https://jigongxian900-dotcom.github.io/jee-charts-skill/jee/#brand) · [Pro & commercial use](https://jigongxian900-dotcom.github.io/jee-charts-skill/jee/pro.html) · [Commercial licensing](COMMERCIAL.md#english)

**Jee Brand** · [Brand gallery](https://jigongxian900-dotcom.github.io/jee-brand-skill/en.html) · [Exercises](CASEBOOK.md)

**Jee Charts** · [Chart gallery](https://jigongxian900-dotcom.github.io/jee-charts-skill/portfolio/) · [GitHub](https://github.com/jigongxian900-dotcom/jee-charts-skill)

**Jee PPT** · [Presentation gallery](https://jigongxian900-dotcom.github.io/jee-ppt-skill/) · [GitHub](https://github.com/jigongxian900-dotcom/jee-ppt-skill)
