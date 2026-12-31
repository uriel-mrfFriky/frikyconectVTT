# Editing a character sheet

The player can open **Edit character** in the sheet drawer in the browser or the joined Obsidian tab. Saving writes the selected fields to the linked note in the GM's vault. The player must control a visible token linked to that note.

## Enable editing

Add a list of editable fields to the character note's frontmatter. Keep the note's existing Atlas template and other properties.

```yaml
---
statblock: true
name: Anna
ac: 15
hp: 24
speed: 30 ft.
stats: [10, 16, 14, 12, 13, 8]
spells:
  - Light
actions:
  - name: Example action
    desc: Example description
connect-editable: [name, ac, hp, speed, stats, spells, actions]
---
```

Supported fields are `name`, `ac`, `hp`, `speed`, `stats`, `description`, `traits`, `spells`, `actions`, `bonus_actions` and `reactions`. Only fields already present in the frontmatter and listed in `connect-editable` are offered. Lists may contain strings or objects with `name` and `desc`. Other list formats remain untouched.

Ability scores use the 5e order STR, DEX, CON, INT, WIS, CHA. The `hp` field is the stat block's value. Current token resource bars are separate and are not changed by this editor. Derived bonuses and spell slots are not calculated automatically.

If the note changes while a draft is open, saving may fail. Cancel and reopen the editor to load the latest values.

## Build and use

Build the Obsidian plugin with `npm run build` and install its generated `dist/main.js`, `dist/styles.css` and the root `manifest.json` in the plugin directory. Build the web client with `npm run build:page`. To use the modified web client, serve the generated `dist-page` and set Connect's **Player page** setting to its URL. The upstream hosted page does not include local changes.

## Playing from the sheet

A note with a `connect-editable` list also gives its player a play panel in the sheet drawer: damage, healing and temporary hit points, using and recovering spell slots and hit dice, attack and damage rolls of the entries in `spellcasting`, and a long rest (full hit points, all slots, half the hit dice). Changes are saved to the note, and to the token's health on an open map.

Characters are managed here, not in D&D Beyond. **Manage character** in the same drawer levels up (hit points gained and the class's hit die; the proficiency bonus and what counts it follow), sets slot and hit die totals, adds and removes spells and limited-use resources, and corrects save, skill and spell numbers. A new level's class features and slots are not filled in by themselves: add them there or with **Edit character**.
