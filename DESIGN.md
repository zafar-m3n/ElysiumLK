# Elysium: "Seoul to the Shelf"

The design world for elysium.lk. Elysium's one unique job is moving a foreign brand through every checkpoint between its origin and a Sri Lankan pharmacy shelf. The site is drawn from the paperwork of that journey: import manifests, regulatory stamps, consignment registers, dispensary labels and case files. It is set with the restraint of a luxury passport, not a shipping yard.

## Principles
1. **Documents, not cards.** Content sits on paper surfaces with ruled fields, document headers and margins. There are no rounded "SaaS cards" and no icon-heading-text grids.
2. **Ink is the only colour.** Stamp orange is ink: it marks checkpoints, actions and approvals, and nothing else.
3. **Every label is a real field.** Condensed type holds facts only: dates, origins, dosages, statuses, reference numbers. There are no decorative eyebrows above headings.
4. **One moving thing.** The route line on Home draws as you scroll and inks each checkpoint stamp. Everything else stays still, apart from feedback on interaction.
5. **Beauty leads the paper.** Photography sits large beside the documents, so the world reads as beauty and health first and logistics second.

## Tokens
| Token | Value | Use |
|---|---|---|
| paper | `#f6f6f3` | page ground |
| sheet | `#ffffff` | document surfaces |
| carbon | `#eceeec` | secondary sheets, table bands |
| ink | `#16202a` | text, rules (blue-black press ink) |
| ink-soft | `#47525b` | secondary text |
| mute | `#5d666d` | field labels |
| rule | `#cfd4d2` | hairlines |
| harbour | `#1c2b30` | night sections, footer |
| stamp | `#d0491b` | stamps, route line, small accents |
| stamp-ink | `#b9411a` | filled buttons (white text 5.6:1) |

Type:
- **Instrument Serif:** headlines.
- **Barlow Condensed (500/600):** fields, stamps and data. It echoes the "GLOBAL HOLDING" lettering in the logo.
- **Manrope:** body text.

## Components
- **Manifest:** a document header row (title left, reference right) over a grid of ruled fields (label above value).
- **Stamp:** a round double-ring SVG with text on a circular path and ink-texture filtering. Unreached, it is a dashed outline; reached, it is inked.
- **Route:** a vertical rail with origin and destination nodes; the line fills with scroll progress.
- **Register:** a numbered ledger table (No., Brand, Origin, Status).
- **Facts panel:** a supplement-facts box with heavy and hairline rules.
- **Dossier:** stacked sheets that pile up as you scroll (sticky).
- **Letterhead:** a company name in condensed capitals over a rule, with the sector and partners as fields.

## Pages
- **Home:** manifest hero, route journey through four checkpoints, arrival, register extract, D-NEX label, COSRX case file, partner intake.
- **Brands:** consignment register.
- **D-NEX:** dispensary label and facts panel.
- **Services:** dossier.
- **COSRX:** case file.
- **Divisions:** letterheads.
- **About:** logbook.
- **Contact:** intake declaration (same fields and behaviour as before).
