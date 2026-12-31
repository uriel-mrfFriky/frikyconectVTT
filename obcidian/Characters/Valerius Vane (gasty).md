---
cssClasses: ["dnd-beyond-imported-character"]
obsidianUIMode: preview
atlas-template: "5e-2024-character-sheet-4r8tqz"
statblock: true
connect-editable: [name, ac, hp, speed, stats, description, traits, spells, actions, bonus_actions, reactions]
importer_version: 1.2.0
dndbeyond_id: 169276483
# ----- Override settings -----
embedDndBeyond: undefined
includeDescriptions: undefined
importOnStartup: undefined
importWhenOpening: undefined
importSkillValues: undefined
atlasResources: undefined
registerToken: true
# -------------------------------
name: Valerius Vane (gasty)
species: "Variant Human"
class: "Paladin / Warlock / Sorcerer"
subclass: "Oath of Vengeance / The Hexblade / Divine Soul"
level: 8
size: Medium
background: "Haunted One"
alignment: "Unaligned"
xp: 23000
tags: ["dnd-character", "variant-human", "Paladin", "Warlock", "Sorcerer"]
proficiency_bonus: "+3"
pb: "+3"
image: [[Valerius Vane (gasty)_169276483.png]]
heroic_inspiration:
  - name: Inspiration
    max: 1
    used: 1
    templateMax: 1
hp: 56
hp_current: 56
hp_temp: 0

hit_dice: "6d10, 1d8, 1d6"
hit_dice_spent: 0
hit_dice_pool:
  - name: "Hit Dice (d8)"
    max: 0
  - name: "Paladin (d10)"
    max: 6
    used: 0
  - name: "Warlock (d8)"
    max: 1
    used: 0
  - name: "Sorcerer (d6)"
    max: 1
    used: 0
death_save_success:
- name: Success
  max: 3
  used: 3
  templateMax: 3
death_save_failure:
- name: Failure
  max: 3
  used: 3
  templateMax: 3
initiative: +1 
ac: 18
speed: 30
stats:
  - 14
  - 12
  - 13
  - 8
  - 11
  - 19
str_save_override: "+4 " 
dex_save_override: "+2 " 
con_save_override: "+2 " 
int_save_override: "-2 " 
wis_save_override: "+3 " 
wis_save_prof: ◆
cha_save_override: "+11 " 
cha_save_prof: ◆
acrobatics_prof: ◇
acrobatics_override: "+1 "
animal_handling_prof: ◇
animal_handling_override: "+0 "
arcana_prof: ◆
arcana_override: "+2 "
athletics_prof: ◇
athletics_override: "+2 "
deception_prof: ◇
deception_override: "+4 "
history_prof: ◇
history_override: "-1 "
insight_prof: ◆
insight_override: "+3 "
intimidation_prof: ◇
intimidation_override: "+4 "
investigation_prof: ◆
investigation_override: "+2 "
medicine_prof: ◇
medicine_override: "+0 "
nature_prof: ◇
nature_override: "-1 "
perception_prof: ◆
perception_override: "+3 "
performance_prof: ◇
performance_override: "+4 "
persuasion_prof: ◇
persuasion_override: "+4 "
religion_prof: ◆
religion_override: "+2 "
sleight_of_hand_prof: ◇
sleight_of_hand_override: "+1 "
stealth_prof: ◇
stealth_override: "+1 dis"
survival_prof: ◇
survival_override: "+0 "
damage_resistances: None
damage_immunities: Disease
damage_vulnerabilities: None
senses: Passive Perception **13**, Passive Investigation **12**, Passive Insight **13**, 
passive_perception: 13
passive_investigation: 12
passive_insight: 13
languages: Abyssal, Celestial, Common, Draconic
armor_training: Heavy Armor, Light Armor, Medium Armor
weapon_proficiencies: Martial Weapons, Simple Weapons

weapon_mastery:
actions:
- name: "Unarmed Strike"
  range: "5 ft"
  attack: "+5"
  damage: "3"
  type: "Bludgeoning"
  desc: " "
- name: "**[Xiphos](#Xiphos)**"
  range: "10 ft (30 ft)"
  attack: "+5"
  damage: "1d8+4"
  type: "Piercing"
  desc: "Thrown "
- name: "**[Eldritch Blast](#Eldritch%20Blast)**"
  range: "120 ft"
  attack: "+7"
  damage: "1d10"
  type: "Force"
  desc: " "
- name: "**[Channel Divinity: Abjure Enemy](#Channel%20Divinity%20Abjure%20Enemy)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " "
- name: "**[Divine Sense](#Divine%20Sense)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " Uses: <input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' />/ long rest"
- name: "**[Lay on Hands Pool](#Lay%20on%20Hands%20Pool)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " Uses: <input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' /><input class='action-use' type='checkbox' />/ long rest"
- name: "Channel Divinity"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " Uses: <input class='action-use' type='checkbox' />/ short rest"
- name: "Extra Attack"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " "
bonus_actions:
- name: "**[Hex](#Hex)**"
  range: "90 ft"
  attack: ""
  damage: "1d6"
  type: "Necrotic"
  desc: " "
- name: "**[Shield of Faith](#Shield%20of%20Faith)**"
  range: "60 ft"
  attack: ""
  damage: ""
  type: ""
  desc: " "
- name: "**[Wrathful Smite](#Wrathful%20Smite)**"
  range: "Self"
  attack: "DC15 WIS"
  damage: "1d6"
  type: "Psychic"
  desc: " "
- name: "**[Channel Divinity: Vow of Enmity](#Channel%20Divinity%20Vow%20of%20Enmity)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " "
- name: "**[Harness Divine Power](#Harness%20Divine%20Power)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " Uses: <input class='action-use' type='checkbox' />/ long rest"
- name: "**[Hexblade’s Curse](#Hexblade’s%20Curse)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " Uses: <input class='action-use' type='checkbox' />/ short rest"
- name: "**[Polearm Master - Bonus Attack](#Polearm%20Master%20-%20Bonus%20Attack)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " "

reactions:
- name: "**[Shield](#Shield)**"
  range: "Self"
  attack: ""
  damage: ""
  type: ""
  desc: " "
- name: "**[Polearm Master - Opportunity Attack](#Polearm%20Master%20-%20Opportunity%20Attack)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " "

otheractions:
- name: "**[Divine Smite](#Divine%20Smite)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " "
- name: "Favored by the Gods"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " Uses: <input class='action-use' type='checkbox' />/ short rest"
- name: "Hex Warrior"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " "
spellcasting_ability: "CHA"
spell_save_dc: 15
spell_attack_bonus: +7

slots:
- name: 1st Level
  max: 4
  used: 4
- name: 2nd Level
  max: 2
  used: 2
- name: 3rd Level
  max: 0
  used: 0
- name: 4th Level
  max: 0
  used: 0
- name: 5th Level
  max: 0
  used: 0
- name: 6th Level
  max: 0
  used: 0
- name: 7th Level
  max: 0
  used: 0
- name: 8th Level
  max: 0
  used: 0
- name: 9th Level
  max: 0
  used: 0

tab_2:
- name: "**[Bless](#Bless)** " 
  attack: ""
  range: 30 ft
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Cure Wounds](#Cure%20Wounds)** " 
  attack: ""
  range: Touch
  duration: Instantaneous
  cost: "Action"
  damage: 1d8 + 4
  type: Healing
- name: "**[Hex](#Hex)** " 
  attack: ""
  range: 90 ft
  duration: Concentration, up to 1 hour
  cost: "Bonus Action"
  damage: 1d6
  type: Necrotic
- name: "**[Shield](#Shield)** " 
  attack: ""
  range: Self
  duration: Up to 1 round
  cost: "Reaction"
  damage: 
  type: 
- name: "**[Shield of Faith](#Shield%20of%20Faith)** " 
  attack: ""
  range: 60 ft
  duration: Concentration, up to 10 minutes
  cost: "Bonus Action"
  damage: 
  type: 
- name: "**[Wrathful Smite](#Wrathful%20Smite)** " 
  attack: "DC15 WIS"
  range: Self
  duration: Concentration, up to 1 minute
  cost: "Bonus Action"
  damage: 1d6
  type: Psychic

tab_3:
- name: "**[Bless](#Bless)** (Upcast)" 
  attack: ""
  range: 30 ft
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Cure Wounds](#Cure%20Wounds)** (Upcast)" 
  attack: ""
  range: Touch
  duration: Instantaneous
  cost: "Action"
  damage: 2d8 +4
  type: Healing
- name: "**[Hex](#Hex)** (Upcast)" 
  attack: ""
  range: 90 ft
  duration: Concentration, up to 1 hour
  cost: "Bonus Action"
  damage: 1d6
  type: Necrotic

spellcasting:
- name: "**[Eldritch Blast](#Eldritch%20Blast)** " 
  attack: "+7"
  range: 120 ft
  duration: Instantaneous
  cost: "Action"
  damage: 1d10
  type: Force
- name: "**[Mage Hand](#Mage%20Hand)** " 
  attack: ""
  range: 30 ft
  duration: Up to 1 minute
  cost: "Action"
  damage: 
  type:
class_features:
- name: "**[Hit Points](#Hit%20Points)**"
- name: "**[Proficiencies](#Proficiencies)**"
- name: "**[Equipment](#Equipment)**"
- name: "**[Divine Sense](#Divine%20Sense)**"
- name: "**[Lay on Hands](#Lay%20on%20Hands)**"
- name: "**[Fighting Style](#Fighting%20Style)**"
- name: "&nbsp;&nbsp;&nbsp;&nbsp;**[Dueling](#Dueling)**"
- name: "**[Spellcasting](#Spellcasting)**"
- name: "**[Divine Smite](#Divine%20Smite)**"
- name: "**[Divine Health](#Divine%20Health)**"
- name: "**[Sacred Oath](#Sacred%20Oath)**"
- name: "**[Ability Score Improvement](#Ability%20Score%20Improvement)**"
- name: "**[Extra Attack](#Extra%20Attack)**"
- name: "**[Aura of Protection](#Aura%20of%20Protection)**"
- name: "**[Channel Divinity](#Channel%20Divinity)**"
- name: "**[Oath Spells](#Oath%20Spells)**"
- name: "**[Otherworldly Patron](#Otherworldly%20Patron)**"
- name: "**[Pact Magic](#Pact%20Magic)**"
- name: "**[Expanded Spell List](#Expanded%20Spell%20List)**"
- name: "**[Hexblade’s Curse](#Hexblade’s%20Curse)**"
- name: "**[Hex Warrior](#Hex%20Warrior)**"
- name: "**[Sorcerous Origin](#Sorcerous%20Origin)**"
- name: "**[Divine Magic](#Divine%20Magic)**"
- name: "&nbsp;&nbsp;&nbsp;&nbsp;**[Law](#Law)**"
- name: "**[Favored by the Gods](#Favored%20by%20the%20Gods)**"

species_traits:
- name: "**[Age](#Age)**"
- name: "**[Size](#Size)**"
- name: "**[Speed](#Speed)**"
- name: "**[Languages](#Languages)**"
- name: "**[Ability Score Increase](#Ability%20Score%20Increase)**"
- name: "**[Skills](#Skills)**"
- name: "**[Feat](#Feat)**"

feats:
- name: "**[Polearm Master](#Polearm%20Master)**"
equipment:
- name: "**[Plate, +1](#Plate,%20+1)**"
  desc: "— **Quantity:** 1, **Weight:** 65 lb."
- name: "**[Shield](#Shield)**"
  desc: "— **Quantity:** 1, **Weight:** 6 lb."
- name: "**[Chain Mail](#Chain%20Mail)**"
  desc: "— **Quantity:** 1, **Weight:** 55 lb."
- name: "**[Yklwa](#Yklwa)**"
  desc: "— **Quantity:** 1, **Weight:** 2 lb."
- name: "**[Polearm](#Polearm)**"
  desc: "— **Quantity:** 1, **Weight:** 12 lb."
- name: "**[Backpack](#Backpack)**"
  desc: "— **Quantity:** 1, **Weight:** 5 lb."
- name: "**[Chest](#Chest)**"
  desc: "— **Quantity:** 1, **Weight:** 25 lb."
- name: "**[Clothes, Common](#Clothes,%20Common)**"
  desc: "— **Quantity:** 1, **Weight:** 3 lb."
- name: "**[Amulet](#Amulet)**"
  desc: "— **Quantity:** 1, **Weight:** 1 lb."
- name: "**[Bedroll](#Bedroll)**"
  desc: "— **Quantity:** 1, **Weight:** 7 lb."
- name: "**[Mess Kit](#Mess%20Kit)**"
  desc: "— **Quantity:** 1, **Weight:** 1 lb."
- name: "**[Rations (1 day)](#Rations%20(1%20day))**"
  desc: "— **Quantity:** 10, **Weight:** 2 lb."
- name: "**[Rope, Hempen (50 feet)](#Rope,%20Hempen%20(50%20feet))**"
  desc: "— **Quantity:** 1, **Weight:** 10 lb."
- name: "**[Tinderbox](#Tinderbox)**"
  desc: "— **Quantity:** 1, **Weight:** 1 lb."
- name: "**[Torch](#Torch)**"
  desc: "— **Quantity:** 10, **Weight:** 1 lb."
- name: "**[Waterskin](#Waterskin)**"
  desc: "— **Quantity:** 1, **Weight:** 5 lb."
- name: "**[Crowbar](#Crowbar)**"
  desc: "— **Quantity:** 1, **Weight:** 5 lb."
- name: "**[Hammer](#Hammer)**"
  desc: "— **Quantity:** 1, **Weight:** 3 lb."
- name: "**[Holy Water (flask)](#Holy%20Water%20(flask))**"
  desc: "— **Quantity:** 1, **Weight:** 1 lb."
- name: "**[Manacles](#Manacles)**"
  desc: "— **Quantity:** 1, **Weight:** 6 lb."
- name: "**[Mirror, Steel](#Mirror,%20Steel)**"
  desc: "— **Quantity:** 1, **Weight:** 0.5 lb."
- name: "**[Oil (flask)](#Oil%20(flask))**"
  desc: "— **Quantity:** 1, **Weight:** 1 lb."
- name: "**[Tinderbox](#Tinderbox)**"
  desc: "— **Quantity:** 1, **Weight:** 1 lb."
- name: "**[Torch](#Torch)**"
  desc: "— **Quantity:** 3, **Weight:** 1 lb."
- name: "**[Stake (Wooden)](#Stake%20(Wooden))**"
  desc: "— **Quantity:** 9, "
- name: "**[Holy Symbol](#Holy%20Symbol)**"
  desc: "— **Quantity:** 1, "
currency:
- 0
- 0
- 0
- 0
- 0
notes_2: |-

  
  
  <!-- PUT CUSTOM NOTES BELOW THIS LINE -->
  
age: 
height: 
weight: 
eyes: 
skin: 
hair: 
personality: |-
  
allies: |-
  
appearance:
---

```dnd-sheet-launcher-atlas
charId:169276483
```



<iframe class="dnd-frame" src="https://www.dndbeyond.com/characters/169276483"></iframe>

### Wrathful Smite
The next time you hit with a melee weapon attack during this spell’s duration, your attack deals an extra 1d6 psychic damage. Additionally, if the target is a creature, it must succeed on a Wisdom saving throw or be frightened of you until the spell ends. As an action, the creature can make a Wisdom check against your spell save DC to steel its resolve and end this spell.

### Shield of Faith
A shimmering field appears and surrounds a creature of your choice within range, granting it a +2 bonus to AC for the duration.

### Eldritch Blast
A beam of crackling energy streaks toward a creature within range. Make a ranged spell attack against the target. On a hit, the target takes 1d10 force damage.

The spell creates more than one beam when you reach higher levels: two beams at 5th level, three beams at 11th level, and four beams at 17th level. You can direct the beams at the same target or at different ones. Make a separate attack roll for each beam.

### Hex
You place a curse on a creature that you can see within range. Until the spell ends, you deal an extra 1d6 necrotic damage to the target whenever you hit it with an attack. Also, choose one ability when you cast the spell. The target has disadvantage on ability checks made with the chosen ability.  
  
If the target drops to 0 hit points before this spell ends, you can use a bonus action on a subsequent turn of yours to curse a new creature.  
  
A remove curse cast on the target ends this spell early.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd or 4th level, you can maintain your concentration on the spell for up to 8 hours. When you use a spell slot of 5th level or higher, you can maintain your concentration on the spell for up to 24 hours.

### Shield
An invisible barrier of magical force appears and protects you. Until the start of your next turn, you have a +5 bonus to AC, including against the triggering attack, and you take no damage from **magic missile**.

### Divine Sense
The presence of strong evil registers on your senses like a noxious odor, and powerful good rings like heavenly music in your ears. As an action, you can open your awareness to detect such forces. Until the end of your next turn, you know the location of any celestial, fiend, or undead within 60 feet of you that is not behind total cover. You know the type (celestial, fiend, or undead) of any being whose presence you sense, but not its identity (the vampire Count Strahd von Zarovich, for instance). Within the same radius, you also detect the presence of any place or object that has been consecrated or desecrated, as with the [spell]hallow[/spell] spell.

You can use this feature a number of times equal to 1 + your Charisma modifier. When you finish a long rest, you regain all expended uses.

### Lay on Hands Pool
Your blessed touch can heal wounds. You have a pool of healing power that replenishes when you take a long rest. With that pool, you can restore a total number of hit points equal to your paladin level × 5.

As an action, you can touch a creature and draw power from the pool to restore a number of hit points to that creature, up to the maximum amount remaining in your pool.

Alternatively, you can expend 5 hit points from your pool of healing to cure the target of one disease or neutralize one poison affecting it. You can cure multiple diseases and neutralize multiple poisons with a single use of Lay on Hands, expending hit points separately for each one.

This feature has no effect on undead and constructs.

### Divine Smite
Starting at 2nd level, when you hit a creature with a melee weapon attack, you can expend one spell slot to deal radiant damage to the target, in addition to the weapon’s damage. The extra damage is 2d8 for a 1st-level spell slot, plus 1d8 for each spell level higher than 1st, to a maximum of 5d8. The damage increases by 1d8 if the target is an undead or a fiend, to a maximum of 6d8.

### Channel Divinity: Abjure Enemy
As an action, you present your holy symbol and speak a prayer of denunciation, using your Channel Divinity. Choose one creature within 60 feet of you that you can see. That creature must make a Wisdom saving throw, unless it is immune to being [frightened](conditions.md#frightened). Fiends and undead have disadvantage on this saving throw.

On a failed save, the creature is [frightened](conditions.md#frightened) for 1 minute or until it takes any damage. While [frightened](conditions.md#frightened), the creature’s speed is 0, and it can’t benefit from any bonus to its speed.

On a successful save, the creature’s speed is halved for 1 minute or until the creature takes any damage.

### Channel Divinity: Vow of Enmity
As a bonus action, you can utter a vow of enmity against a creature you can see within 10 feet of you, using your Channel Divinity. You gain advantage on attack rolls against the creature for 1 minute or until it drops to 0 hit points or falls [unconscious](conditions.md#unconscious).

### Harness Divine Power
_3rd-level paladin feature_  
You can expend a use of your Channel Divinity to fuel your spells. As a bonus action, you touch your holy symbol, utter a prayer, and regain one expended spell slot, the level of which can be no higher than half your proficiency bonus (rounded up). The number of times you can use this feature is based on the level you’ve reached in this class: 3rd level, once; 7th level, twice; and 15th level, thrice. You regain all expended uses when you finish a long rest.

### Hexblade’s Curse
Starting at 1st level, you gain the ability to place a baleful curse on someone. As a bonus action, choose one creature you can see within 30 feet of you. The target is cursed for 1 minute. The curse ends early if the target dies, you die, or you are [incapacitated](conditions.md#incapacitated). Until the curse ends, you gain the following benefits:

*   You gain a bonus to damage rolls against the cursed target. The bonus equals your proficiency bonus.
*   Any attack roll you make against the cursed target is a critical hit on a roll of 19 or 20 on the d20.
*   If the cursed target dies, you regain hit points equal to your warlock level + your Charisma modifier (minimum of 1 hit point).

You can’t use this feature again until you finish a short or long rest.

### Polearm Master - Bonus Attack
When you take the [Attack](actions.md#Attack) action and attack with only a glaive, halberd, quarterstaff, or spear, you can use a bonus action to make a melee attack with the opposite end of the weapon. This attack uses the same ability modifier as the primary attack. The weapon’s damage die for this attack is a d4, and it deals bludgeoning damage.

### Polearm Master - Opportunity Attack
While you are wielding a glaive, halberd, pike, quarterstaff, or spear, other creatures provoke an opportunity attack from you when they enter your reach.

### Xiphos
A yklwa (pronounced YICK-ul-wah) is a simple melee weapon that is the traditional weapon of Chultan warriors. A yklwa consists of a 3-foot wooden shaft with a steel or stone blade up to 18 inches long. It costs 1 gp, and it deals 1d8 piercing damage on a hit. Although it has the thrown weapon property, the yklwa is not well balanced for throwing (range 10/30 ft.).

### Bless
You bless up to three creatures of your choice within range. Whenever a target makes an attack roll or a saving throw before the spell ends, the target can roll a d4 and add the number rolled to the attack roll or saving throw.

**At Higher Levels.** When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st.

### Cure Wounds
A creature you touch regains a number of hit points equal to 1d8 + your spellcasting ability modifier. This spell has no effect on undead or constructs.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 2nd level or higher, the healing increases by 1d8 for each slot level above 1st.

### Hex
You place a curse on a creature that you can see within range. Until the spell ends, you deal an extra 1d6 necrotic damage to the target whenever you hit it with an attack. Also, choose one ability when you cast the spell. The target has disadvantage on ability checks made with the chosen ability.  
  
If the target drops to 0 hit points before this spell ends, you can use a bonus action on a subsequent turn of yours to curse a new creature.  
  
A remove curse cast on the target ends this spell early.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd or 4th level, you can maintain your concentration on the spell for up to 8 hours. When you use a spell slot of 5th level or higher, you can maintain your concentration on the spell for up to 24 hours.

### Shield
An invisible barrier of magical force appears and protects you. Until the start of your next turn, you have a +5 bonus to AC, including against the triggering attack, and you take no damage from **magic missile**.

### Shield of Faith
A shimmering field appears and surrounds a creature of your choice within range, granting it a +2 bonus to AC for the duration.

### Wrathful Smite
The next time you hit with a melee weapon attack during this spell’s duration, your attack deals an extra 1d6 psychic damage. Additionally, if the target is a creature, it must succeed on a Wisdom saving throw or be frightened of you until the spell ends. As an action, the creature can make a Wisdom check against your spell save DC to steel its resolve and end this spell.

### Bless
You bless up to three creatures of your choice within range. Whenever a target makes an attack roll or a saving throw before the spell ends, the target can roll a d4 and add the number rolled to the attack roll or saving throw.

**At Higher Levels.** When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st.

### Cure Wounds
A creature you touch regains a number of hit points equal to 1d8 + your spellcasting ability modifier. This spell has no effect on undead or constructs.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 2nd level or higher, the healing increases by 1d8 for each slot level above 1st.

### Hex
You place a curse on a creature that you can see within range. Until the spell ends, you deal an extra 1d6 necrotic damage to the target whenever you hit it with an attack. Also, choose one ability when you cast the spell. The target has disadvantage on ability checks made with the chosen ability.  
  
If the target drops to 0 hit points before this spell ends, you can use a bonus action on a subsequent turn of yours to curse a new creature.  
  
A remove curse cast on the target ends this spell early.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd or 4th level, you can maintain your concentration on the spell for up to 8 hours. When you use a spell slot of 5th level or higher, you can maintain your concentration on the spell for up to 24 hours.

### Eldritch Blast
A beam of crackling energy streaks toward a creature within range. Make a ranged spell attack against the target. On a hit, the target takes 1d10 force damage.

The spell creates more than one beam when you reach higher levels: two beams at 5th level, three beams at 11th level, and four beams at 17th level. You can direct the beams at the same target or at different ones. Make a separate attack roll for each beam.

### Mage Hand
A spectral, floating hand appears at a point you choose within range. The hand lasts for the duration or until you dismiss it as an action. The hand vanishes if it is ever more than 30 feet away from you or if you cast this spell again.

You can use your action to control the hand. You can use the hand to manipulate an object, open an unlocked door or container, stow or retrieve an item from an open container, or pour the contents out of a vial. You can move the hand up to 30 feet each time you use it.

The hand can't attack, activate magic items, or carry more than 10 pounds.

### Hit Points
**Hit Dice:** 1d6 per sorcerer level  
**Hit Points at 1st Level:** 6 + your Constitution modifier  
**Hit Points at Higher Levels:** 1d6 (or 4) + your Constitution modifier per sorcerer level after 1st

### Proficiencies
**Armor:** None  
**Weapons:** Daggers, darts, slings, quarterstaffs, light crossbows  
**Tools:** None  
**Saving Throws:** Constitution, Charisma  
**Skills:** Choose two from Arcana, Deception, Insight, Intimidation, Persuasion, and Religion

### Equipment
You start with the following equipment, in addition to the equipment granted by your background:

*   (a) a light crossbow and 20 bolts or (b) any simple weapon
*   (a) a component pouch or (b) an arcane focus
*   (a) a dungeoneer’s pack or (b) an explorer’s pack
*   Two daggers

### Divine Sense
The presence of strong evil registers on your senses like a noxious odor, and powerful good rings like heavenly music in your ears. As an action, you can open your awareness to detect such forces. Until the end of your next turn, you know the location of any celestial, fiend, or undead within 60 feet of you that is not behind total cover. You know the type (celestial, fiend, or undead) of any being whose presence you sense, but not its identity (the vampire Count Strahd von Zarovich, for instance). Within the same radius, you also detect the presence of any place or object that has been consecrated or desecrated, as with the hallow spell.

You can use this feature a number of times equal to 1 + your Charisma modifier. When you finish a long rest, you regain all expended uses.

### Lay on Hands
Your blessed touch can heal wounds. You have a pool of healing power that replenishes when you take a long rest. With that pool, you can restore a total number of hit points equal to your paladin level × 5.

As an action, you can touch a creature and draw power from the pool to restore a number of hit points to that creature, up to the maximum amount remaining in your pool.

Alternatively, you can expend 5 hit points from your pool of healing to cure the target of one disease or neutralize one poison affecting it. You can cure multiple diseases and neutralize multiple poisons with a single use of Lay on Hands, expending hit points separately for each one.

This feature has no effect on undead and constructs.

### Fighting Style
At 2nd level, you adopt a style of fighting as your specialty. Choose one of the following options. You can’t take a Fighting Style option more than once, even if you later get to choose again.

### Dueling
When you are wielding a melee weapon in one hand and no other weapons, you gain a +2 bonus to damage rolls with that weapon.

### Spellcasting
An event in your past, or in the life of a parent or ancestor, left an indelible mark on you, infusing you with arcane magic. This font of magic, whatever its origin, fuels your spells. See [Spells Rules](https://www.dndbeyond.com/compendium/rules/basic-rules/spellcasting "Spells Rules") for the general rules of spellcasting and the [Spells Listing](https://www.dndbeyond.com/spells?filter-class=6&filter-search=&filter-sub-class=&filter-concentration=&filter-ritual=&filter-unlocked-content= "Spells Listing (Sorcerer)") for the sorcerer spell list.

##### Cantrips

At 1st level, you know four cantrips of your choice from the sorcerer spell list. You learn additional sorcerer cantrips of your choice at higher levels, as shown in the Cantrips Known column of the Sorcerer table.

##### Spell Slots

The Sorcerer table shows how many spell slots you have to cast your sorcerer spells of 1st level and higher. To cast one of these sorcerer spells, you must expend a slot of the spell’s level or higher. You regain all expended spell slots when you finish a long rest.

For example, if you know the 1st-level spell burning hands and have a 1st-level and a 2nd-level spell slot available, you can cast burning hands using either slot.

##### Spells Known of 1st Level and Higher

You know two 1st-level spells of your choice from the sorcerer spell list.

The Spells Known column of the Sorcerer table shows when you learn more sorcerer spells of your choice. Each of these spells must be of a level for which you have spell slots. For instance, when you reach 3rd level in this class, you can learn one new spell of 1st or 2nd level.

Additionally, when you gain a level in this class, you can choose one of the sorcerer spells you know and replace it with another spell from the sorcerer spell list, which also must be of a level for which you have spell slots.

##### Spellcasting Ability

Charisma is your spellcasting ability for your sorcerer spells, since the power of your magic relies on your ability to project your will into the world. You use your Charisma whenever a spell refers to your spellcasting ability. In addition, you use your Charisma modifier when setting the saving throw DC for a sorcerer spell you cast and when making an attack roll with one.

**Spell save DC** \= 8 + your proficiency bonus + your Charisma modifier

**Spell attack modifier** \= your proficiency bonus + your Charisma modifier

##### Spellcasting Focus

You can use an arcane focus (see the [Adventuring Gear](https://www.dndbeyond.com/compendium/rules/basic-rules/equipment#ArcaneFocus "Adventuring Gear") section) as a spellcasting focus for your sorcerer spells.

### Divine Smite
Starting at 2nd level, when you hit a creature with a melee weapon attack, you can expend one spell slot to deal radiant damage to the target, in addition to the weapon’s damage. The extra damage is 2d8 for a 1st-level spell slot, plus 1d8 for each spell level higher than 1st, to a maximum of 5d8. The damage increases by 1d8 if the target is an undead or a fiend, to a maximum of 6d8.

### Divine Health
By 3rd level, the divine magic flowing through you makes you immune to disease.

### Sacred Oath
When you reach 3rd level, you swear the oath that binds you as a paladin forever. Up to this time you have been in a preparatory stage, committed to the path but not yet sworn to it. Now you choose the Oath of Devotion detailed at the end of the class description or one from another source.

Your choice grants you features at 3rd level and again at 7th, 15th, and 20th level. Those features include oath spells and the Channel Divinity feature.

#### Oath Spells

Each oath has a list of associated spells. You gain access to these spells at the levels specified in the oath description. Once you gain access to an oath spell, you always have it prepared. Oath spells don’t count against the number of spells you can prepare each day.

If you gain an oath spell that doesn’t appear on the paladin spell list, the spell is nonetheless a paladin spell for you.

#### Channel Divinity

Your oath allows you to channel divine energy to fuel magical effects. Each Channel Divinity option provided by your oath explains how to use it.

When you use your Channel Divinity, you choose which option to use. You must then finish a short or long rest to use your Channel Divinity again.

Some Channel Divinity effects require saving throws. When you use such an effect from this class, the DC equals your paladin spell save DC.

### Ability Score Improvement
When you reach 4th level, and again at 8th, 12th, 16th, and 19th level, you can increase one ability score of your choice by 2, or you can increase two ability scores of your choice by 1. As normal, you can’t increase an ability score above 20 using this feature.

Using the optional feats rule, you can forgo taking this feature to take a feat of your choice instead.

### Extra Attack
Beginning at 5th level, you can attack twice, instead of once, whenever you take the Attack action on your turn.

### Aura of Protection
Starting at 6th level, whenever you or a friendly creature within 10 feet of you must make a saving throw, the creature gains a bonus to the saving throw equal to your Charisma modifier (with a minimum bonus of +1). You must be conscious to grant this bonus.

At 18th level, the range of this aura increases to 30 feet.

### Channel Divinity
When you take this oath at 3rd level, you gain the following two Channel Divinity options.

**Abjure Enemy.** As an action, you present your holy symbol and speak a prayer of denunciation, using your Channel Divinity. Choose one creature within 60 feet of you that you can see. That creature must make a Wisdom saving throw, unless it is immune to being frightened. Fiends and undead have disadvantage on this saving throw.

On a failed save, the creature is frightened for 1 minute or until it takes any damage. While frightened, the creature’s speed is 0, and it can’t benefit from any bonus to its speed.

On a successful save, the creature’s speed is halved for 1 minute or until the creature takes any damage.

**Vow of Enmity.** As a bonus action, you can utter a vow of enmity against a creature you can see within 10 feet of you, using your Channel Divinity. You gain advantage on attack rolls against the creature for 1 minute or until it drops to 0 hit points or falls unconscious.

### Oath Spells
You gain oath spells at the paladin levels listed.

##### Oath of Vengeance Spells

Paladin Level

Spells

3rd

bane, hunter’s mark

5th

hold person, misty step

9th

haste, protection from energy

13th

banishment, dimension door

17th

hold monster, scrying

### Otherworldly Patron
At 1st level, you have struck a bargain with an otherworldly being of your choice: the Fiend, which is detailed at the end of the class description, or one from another source. Your choice grants you features at 1st level and again at 6th, 10th, and 14th level.

### Pact Magic
Your arcane research and the magic bestowed on you by your patron have given you facility with spells. See [Spells Rules](https://www.dndbeyond.com/compendium/rules/basic-rules/spellcasting "Spells Rules") for the general rules of spellcasting and the [Spells Listing](https://www.dndbeyond.com/spells?filter-class=7&filter-search=&filter-sub-class=&filter-concentration=&filter-ritual=&filter-unlocked-content= "Spells Listing (Warlock)") for the warlock spell list.

##### Cantrips

You know two cantrips of your choice from the warlock spell list. You learn additional warlock cantrips of your choice at higher levels, as shown in the Cantrips Known column of the Warlock table.

##### Spell Slots

The Warlock table shows how many spell slots you have to cast your warlock spells of 1st through 5th level. The table also shows what the level of those slots is; all of your spell slots are the same level. To cast one of your warlock spells of 1st level or higher, you must expend a spell slot. You regain all expended Pact Magic spell slots when you finish a short or long rest.

For example, when you are 5th level, you have two 3rd-level spell slots. To cast the 1st-level spell witch bolt, you must spend one of those slots, and you cast it as a 3rd-level spell.

##### Spells Known of 1st Level and Higher

At 1st level, you know two 1st-level spells of your choice from the warlock spell list.

The Spells Known column of the Warlock table shows when you learn more warlock spells of your choice of 1st level and higher. A spell you choose must be of a level no higher than what’s shown in the table’s Slot Level column for your level. When you reach 6th level, for example, you learn a new warlock spell, which can be 1st, 2nd, or 3rd level.

Additionally, when you gain a level in this class, you can choose one of the warlock spells you know and replace it with another spell from the warlock spell list, which also must be of a level for which you have spell slots.

##### Spellcasting Ability

Charisma is your spellcasting ability for your warlock spells, so you use your Charisma whenever a spell refers to your spellcasting ability. In addition, you use your Charisma modifier when setting the saving throw DC for a warlock spell you cast and when making an attack roll with one.

**Spell save DC** \= 8 + your proficiency bonus + your Charisma modifier

**Spell attack modifier** \= your proficiency bonus + your Charisma modifier

##### Spellcasting Focus

You can use an arcane focus (see the [Adventuring Gear](https://www.dndbeyond.com/compendium/rules/basic-rules/equipment#ArcaneFocus "Adventuring Gear") section) as a spellcasting focus for your warlock spells.

### Expanded Spell List
The Hexblade lets you choose from an expanded list of spells when you learn a warlock spell. The following spells are added to the warlock spell list for you.

#### Hexblade Expanded Spells

Spell Level

Spells

1st

shield, wrathful smite

2nd

blur, branding smite

3rd

blink, elemental weapon

4th

phantasmal killer, staggering smite

5th

banishing smite, cone of cold

### Hexblade’s Curse
Starting at 1st level, you gain the ability to place a baleful curse on someone. As a bonus action, choose one creature you can see within 30 feet of you. The target is cursed for 1 minute. The curse ends early if the target dies, you die, or you are incapacitated. Until the curse ends, you gain the following benefits:

*   You gain a bonus to damage rolls against the cursed target. The bonus equals your proficiency bonus.
*   Any attack roll you make against the cursed target is a critical hit on a roll of 19 or 20 on the d20.
*   If the cursed target dies, you regain hit points equal to your warlock level + your Charisma modifier (minimum of 1 hit point).

You can’t use this feature again until you finish a short or long rest.

### Hex Warrior
At 1st level, you acquire the training necessary to effectively arm yourself for battle. You gain proficiency with medium armor, shields, and martial weapons.

The influence of your patron also allows you to mystically channel your will through a particular weapon. Whenever you finish a long rest, you can touch one weapon that you are proficient with and that lacks the two-handed property. When you attack with that weapon, you can use your Charisma modifier, instead of Strength or Dexterity, for the attack and damage rolls. This benefit lasts until you finish a long rest. If you later gain the Pact of the Blade feature, this benefit extends to every pact weapon you conjure with that feature, no matter the weapon’s type.

### Sorcerous Origin
Choose a sorcerous origin, which describes the source of your innate magical power: Draconic Bloodline, detailed at the end of the class description, or one from another source.

Your choice grants you features when you choose it at 1st level and again at 6th, 14th, and 18th level.

### Divine Magic
Your link to the divine allows you to learn spells from the cleric class. When your Spellcasting feature lets you learn or replace a sorcerer cantrip or a sorcerer spell of 1st level or higher, you can choose the new spell from the cleric spell list or the sorcerer spell list. You must otherwise obey all the restrictions for selecting the spell, and it becomes a sorcerer spell for you.

In addition, choose an affinity for the source of your divine power: good, evil, law, chaos, or neutrality. You learn an additional spell based on that affinity, as shown below. It is a sorcerer spell for you, but it doesn’t count against your number of sorcerer spells known. If you later replace this spell, you must replace it with a spell from the cleric spell list.

Affinity

Spell

Good

cure wounds

Evil

inflict wounds

Law

bless

Chaos

bane

Neutrality

protection from evil and good

### Law
You learn the bless spell, but it doesn’t count against your number of sorcerer spells known. If you later replace this spell, you must replace it with a spell from the cleric spell list.

### Favored by the Gods
Starting at 1st level, divine power guards your destiny. If you fail a saving throw or miss with an attack roll, you can roll 2d4 and add it to the total, possibly changing the outcome. Once you use this feature, you can’t use it again until you finish a short or long rest.

### Age
Humans reach adulthood in their late teens and live less than a century.

### Size
Humans vary widely in height and build, from barely 5 feet to well over 6 feet tall. Regardless of your position in that range, your size is Medium.

### Speed
Your base walking speed is 30 feet.

### Languages
You can speak, read, and write Common and one extra language of your choice. Humans typically learn the languages of other peoples they deal with, including obscure dialects. They are fond of sprinkling their speech with words borrowed from other tongues: Orc curses, Elvish musical expressions, Dwarvish military phrases, and so on.

### Ability Score Increase
Two different ability scores of your choice increase by 1.

### Skills
You gain proficiency in one skill of your choice.

### Feat
You gain one feat of your choice.

### Polearm Master
You gain the following benefits:

*   When you take the Attack action and attack with only a glaive, halberd, quarterstaff, or spear, you can use a bonus action to make a melee attack with the opposite end of the weapon. This attack uses the same ability modifier as the primary attack. The weapon’s damage die for this attack is a d4, and it deals bludgeoning damage.
*   While you are wielding a glaive, halberd, pike, quarterstaff, or spear, other creatures provoke an opportunity attack from you when they enter the reach you have with that weapon.

### Plate, +1
You have a +1 bonus to AC while wearing this armor.

### Shield
Shields require the Utilize action to Don or Doff. You gain the Armor Class benefit of a Shield only if you have training with it.

### Chain Mail
Made of interlocking metal rings, chain mail includes a layer of quilted fabric worn underneath the mail to prevent chafing and to cushion the impact of blows. The suit includes gauntlets.

### Yklwa
A yklwa (pronounced YICK-ul-wah) is a simple melee weapon that is the traditional weapon of Chultan warriors. A yklwa consists of a 3-foot wooden shaft with a steel or stone blade up to 18 inches long. It costs 1 gp, and it deals 1d8 piercing damage on a hit. Although it has the thrown weapon property, the yklwa is not well balanced for throwing (range 10/30 ft.).

### Polearm
Mastery of Advanced Weapons requires military training and skill. To use any of the special properties or the Weapon Mastery properties of the Polearm, you must take the Advanced Weapon Proficiency feat.

* * *

This weapon has the following Mastery Property. To use this property, you must have a feature that lets you use it.

_Set_. Weapons with this property allow you to prepare for an oncoming attack. If a target enters your reach while you wield a weapon with this property, you can use your Reaction to make a melee attack with the weapon against that target.

### Backpack
A backpack is a leather pack carried on the back, typically with straps to secure it. A backpack can hold 1 cubic foot/ 30 pounds of gear.

You can also strap items, such as a bedroll or a coil of rope, to the outside of a backpack.

### Chest
A chest can hold 12 cubic feet/ 300 pounds of gear.

### Clothes, Common
This set of clothes could consist of a loose shirt and baggy breeches, or a loose shirt and skirt or overdress. Cloth wrappings are used for shoes.

### Amulet
A holy symbol is a representation of a god or pantheon. A cleric or paladin can use a holy symbol as a spellcasting focus, as described in the [Spellcasting](https://www.dndbeyond.com/compendium/rules/basic-rules/spellcasting#MaterialM) section. To use the symbol in this way, the caster must hold it in hand, wear it visibly, or bear it on a shield.

### Bedroll
You never know where you’re going to sleep, and a bedroll helps you get better sleep in a hayloft or on the cold ground. A bedroll consists of bedding and a blanket thin enough to be rolled up and tied. In an emergency, it can double as a stretcher.

### Mess Kit
This tin box contains a cup and simple cutlery. The box clamps together, and one side can be used as a cooking pan and the other as a plate or shallow bowl.

### Rations (1 day)
Rations consist of dry foods suitable for extended travel, including jerky, dried fruit, hardtack, and nuts.

### Rope, Hempen (50 feet)
Rope, has 2 hit points and can be burst with a DC 17 Strength check.

### Tinderbox
This small container holds flint, fire steel, and tinder (usually dry cloth soaked in light oil) used to kindle a fire. Using it to light a torch -- or anything else with abundant, exposed fuel -- takes an action. Lighting any other fire takes 1 minute.

### Torch
A torch burns for 1 hour, providing bright light in a 20-foot radius and dim light for an additional 20 feet. If you make a melee attack with a burning torch and hit, it deals 1 fire damage.

### Waterskin
A waterskin can hold 4 pints of liquid.

### Crowbar
Using a crowbar grants advantage to Strength checks where the crowbar's leverage can be applied.

### Hammer
This one-handed hammer with an iron head is useful for pounding pitons into a wall.

### Holy Water (flask)
As an action, you can splash the contents of this flask onto a creature within 5 feet of you or throw it up to 20 feet, shattering it on impact. In either case, make a ranged attack against a target creature, treating the holy water as an improvised weapon. If the target is a fiend or undead, it takes 2d6 radiant damage.

A cleric or paladin may create holy water by performing a special ritual. The ritual takes 1 hour to perform, uses 25 gp worth of powdered silver, and requires the caster to expend a 1st-level spell slot.

### Manacles
These metal restraints can bind a Small or Medium creature. Escaping the manacles requires a successful DC 20 Dexterity check. Breaking them requires a successful DC 20 Strength check. Each set of manacles comes with one key. Without the key, a creature proficient with thieves' tools can pick the manacles' lock with a successful DC 15 Dexterity check. Manacles have 15 hit points.

### Mirror, Steel
A steel mirror is handy when you want to look around corners, signal friends with reflected sunlight, keep an eye on a medusa, make sure that you look good enough to present yourself to the queen, or examine wounds that you’ve received on hard-to-see parts of your body.

### Oil (flask)
Oil usually comes in a clay flask that holds 1 pint. As an action, you can splash the oil in this flask onto a creature within 5 feet of you or throw it up to 20 feet, shattering it on impact. Make a ranged attack against a target creature or object, treating the oil as an improvised weapon. On a hit, the target is covered in oil. If the target takes any fire damage before the oil dries (after 1 minute), the target takes an additional 5 fire damage from the burning oil. You can also pour a flask of oil on the ground to cover a 5-foot-square area, provided that the surface is level. If lit, the oil burns for 2 rounds and deals 5 fire damage to any creature that enters the area or ends its turn in the area. A creature can take this damage only once per turn.

### Tinderbox
This small container holds flint, fire steel, and tinder (usually dry cloth soaked in light oil) used to kindle a fire. Using it to light a torch -- or anything else with abundant, exposed fuel -- takes an action. Lighting any other fire takes 1 minute.

### Torch
A torch burns for 1 hour, providing bright light in a 20-foot radius and dim light for an additional 20 feet. If you make a melee attack with a burning torch and hit, it deals 1 fire damage.

### Stake (Wooden)
Stakes made out of wood, typically found in a monster hunter's pack.

### Holy Symbol
A holy symbol is a representation of a god or pantheon. A cleric or paladin can use a holy symbol as a spellcasting focus, as described in the [Spellcasting](https://www.dndbeyond.com/compendium/rules/basic-rules/spellcasting#MaterialM) section. To use the symbol in this way, the caster must hold it in hand, wear it visibly, or bear it on a shield.

