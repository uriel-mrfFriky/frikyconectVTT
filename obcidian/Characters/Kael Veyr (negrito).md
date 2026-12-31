---
cssClasses: ["dnd-beyond-imported-character"]
obsidianUIMode: preview
atlas-template: "5e-2024-character-sheet-4r8tqz"
statblock: true
connect-editable: [name, ac, hp, speed, stats, description, traits, spells, actions, bonus_actions, reactions]
importer_version: 1.2.0
dndbeyond_id: 170667740
# ----- Override settings -----
embedDndBeyond: undefined
includeDescriptions: undefined
importOnStartup: undefined
importWhenOpening: undefined
importSkillValues: undefined
atlasResources: undefined
registerToken: true
# -------------------------------
name: Kael Veyr (negrito)
species: "Variant Human"
class: "Wizard"
subclass: "School of Evocation"
level: 8
size: Medium
background: "Sage"
alignment: "Unaligned"
xp: 23000
tags: ["dnd-character", "variant-human", "Wizard"]
proficiency_bonus: "+3"
pb: "+3"
image: [[Kael Veyr_170667740.png]]
heroic_inspiration:
  - name: Inspiration
    max: 1
    used: 1
    templateMax: 1
hp: 30
hp_current: 30
hp_temp: 0

hit_dice: "8d6"
hit_dice_spent: 0
hit_dice_pool:
  - name: "Hit Dice (d8)"
    max: 0
  - name: "Wizard (d6)"
    max: 8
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
ac: 11
speed: 30
stats:
  - 9
  - 12
  - 10
  - 18
  - 14
  - 13
str_save_override: "-1 " 
dex_save_override: "+1 " 
con_save_override: "+0 " 
int_save_override: "+7 " 
int_save_prof: ◆
wis_save_override: "+5 " 
wis_save_prof: ◆
cha_save_override: "+1 "
acrobatics_prof: ◇
acrobatics_override: "+1 "
animal_handling_prof: ◇
animal_handling_override: "+2 "
arcana_prof: ◆
arcana_override: "+7 "
athletics_prof: ◇
athletics_override: "-1 "
deception_prof: ◇
deception_override: "+1 "
history_prof: ◆
history_override: "+7 "
insight_prof: ◇
insight_override: "+2 "
intimidation_prof: ◇
intimidation_override: "+1 "
investigation_prof: ◆
investigation_override: "+7 "
medicine_prof: ◇
medicine_override: "+2 "
nature_prof: ◇
nature_override: "+4 "
perception_prof: ◆
perception_override: "+5 "
performance_prof: ◇
performance_override: "+1 "
persuasion_prof: ◇
persuasion_override: "+1 "
religion_prof: ◆
religion_override: "+7 "
sleight_of_hand_prof: ◇
sleight_of_hand_override: "+1 "
stealth_prof: ◇
stealth_override: "+1 "
survival_prof: ◇
survival_override: "+2 "
damage_resistances: None
damage_immunities: None
damage_vulnerabilities: None
senses: Passive Perception **15**, Passive Investigation **17**, Passive Insight **12**, 
passive_perception: 15
passive_investigation: 17
passive_insight: 12
languages: Common, Draconic, Elvish, Goblin

weapon_mastery:
actions:
- name: "**[Fire Bolt](#Fire%20Bolt)**"
  range: "120 ft"
  attack: "+7"
  damage: "1d10"
  type: "Fire"
  desc: " "
bonus_actions:
- name: "**[Misty Step](#Misty%20Step)**"
  range: "Self"
  attack: ""
  damage: ""
  type: ""
  desc: " "

reactions:
- name: "**[Counterspell](#Counterspell)**"
  range: "60 ft"
  attack: ""
  damage: ""
  type: ""
  desc: " "
- name: "**[Feather Fall](#Feather%20Fall)**"
  range: "60 ft"
  attack: ""
  damage: ""
  type: ""
  desc: " "
- name: "**[Shield](#Shield)**"
  range: "Self"
  attack: ""
  damage: ""
  type: ""
  desc: " "

otheractions:
- name: "**[Cantrip Formulas](#Cantrip%20Formulas)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " "
- name: "Arcane Recovery"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " Uses: <input class='action-use' type='checkbox' />/ long rest"
- name: "Sculpt Spells"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " "
spellcasting_ability: "INT"
spell_save_dc: 15
spell_attack_bonus: +7

slots:
- name: 1st Level
  max: 4
  used: 4
- name: 2nd Level
  max: 3
  used: 3
- name: 3rd Level
  max: 3
  used: 3
- name: 4th Level
  max: 2
  used: 2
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
- name: "**[Alarm](#Alarm)** " 
  attack: ""
  range: 30 ft
  duration: Up to 8 hours
  cost: "Time: 1 minute"
  damage: 
  type: 
- name: "**[Comprehend Languages](#Comprehend%20Languages)** " 
  attack: ""
  range: Self
  duration: Up to 1 hour
  cost: "Action"
  damage: 
  type: 
- name: "**[Detect Magic](#Detect%20Magic)** " 
  attack: ""
  range: Self
  duration: Concentration, up to 10 minutes
  cost: "Action"
  damage: 
  type: 
- name: "**[Disguise Self](#Disguise%20Self)** " 
  attack: ""
  range: Self
  duration: Up to 1 hour
  cost: "Action"
  damage: 
  type: 
- name: "**[Feather Fall](#Feather%20Fall)** " 
  attack: ""
  range: 60 ft
  duration: Up to 1 minute
  cost: "Reaction"
  damage: 
  type: 
- name: "**[Mage Armor](#Mage%20Armor)** " 
  attack: ""
  range: Touch
  duration: Up to 8 hours
  cost: "Action"
  damage: 
  type: 
- name: "**[Magic Missile](#Magic%20Missile)** " 
  attack: ""
  range: 120 ft
  duration: Instantaneous
  cost: "Action"
  damage: 1d4 + 1 + 1
  type: Force
- name: "**[Shield](#Shield)** " 
  attack: ""
  range: Self
  duration: Up to 1 round
  cost: "Reaction"
  damage: 
  type: 
- name: "**[Unseen Servant](#Unseen%20Servant)** " 
  attack: ""
  range: 60 ft
  duration: Up to 1 hour
  cost: "Action"
  damage: 
  type: 

tab_3:
- name: "**[Blindness/Deafness](#Blindness/Deafness)** " 
  attack: "DC15 CON"
  range: 30 ft
  duration: Up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Blur](#Blur)** " 
  attack: ""
  range: Self
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Hold Person](#Hold%20Person)** " 
  attack: "DC15 WIS"
  range: 60 ft
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Locate Object](#Locate%20Object)** " 
  attack: ""
  range: Self
  duration: Concentration, up to 10 minutes
  cost: "Action"
  damage: 
  type: 
- name: "**[Magic Missile](#Magic%20Missile)** (Upcast)" 
  attack: ""
  range: 120 ft
  duration: Instantaneous
  cost: "Action"
  damage: 1d4 +1
  type: Force
- name: "**[Mirror Image](#Mirror%20Image)** " 
  attack: ""
  range: Self
  duration: Up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Misty Step](#Misty%20Step)** " 
  attack: ""
  range: Self
  duration: Instantaneous
  cost: "Bonus Action"
  damage: 
  type: 
- name: "**[See Invisibility](#See%20Invisibility)** " 
  attack: ""
  range: Self
  duration: Up to 1 hour
  cost: "Action"
  damage: 
  type: 
- name: "**[Spider Climb](#Spider%20Climb)** " 
  attack: ""
  range: Touch
  duration: Concentration, up to 1 hour
  cost: "Action"
  damage: 
  type: 
- name: "**[Suggestion](#Suggestion)** " 
  attack: "DC15 WIS"
  range: 30 ft
  duration: Concentration, up to 8 hours
  cost: "Action"
  damage: 
  type: 
- name: "**[Web](#Web)** " 
  attack: "DC15 DEX"
  range: 60 ft
  duration: Concentration, up to 1 hour
  cost: "Action"
  damage: 
  type: 

tab_4:
- name: "**[Blindness/Deafness](#Blindness/Deafness)** (Upcast)" 
  attack: "DC15 CON"
  range: 30 ft
  duration: Up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Counterspell](#Counterspell)** " 
  attack: ""
  range: 60 ft
  duration: Instantaneous
  cost: "Reaction"
  damage: 
  type: 
- name: "**[Dispel Magic](#Dispel%20Magic)** " 
  attack: ""
  range: 120 ft
  duration: Instantaneous
  cost: "Action"
  damage: 
  type: 
- name: "**[Fireball](#Fireball)** " 
  attack: "DC15 DEX"
  range: 150 ft
  duration: Instantaneous
  cost: "Action"
  damage: 8d6
  type: Fire
- name: "**[Fly](#Fly)** " 
  attack: ""
  range: Touch
  duration: Concentration, up to 10 minutes
  cost: "Action"
  damage: 
  type: 
- name: "**[Hold Person](#Hold%20Person)** (Upcast)" 
  attack: "DC15 WIS"
  range: 60 ft
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Hypnotic Pattern](#Hypnotic%20Pattern)** " 
  attack: "DC15 WIS"
  range: 120 ft
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Magic Missile](#Magic%20Missile)** (Upcast)" 
  attack: ""
  range: 120 ft
  duration: Instantaneous
  cost: "Action"
  damage: 1d4 +1
  type: Force
- name: "**[Major Image](#Major%20Image)** " 
  attack: ""
  range: 120 ft
  duration: Concentration, up to 10 minutes
  cost: "Action"
  damage: 
  type: 
- name: "**[Nondetection](#Nondetection)** " 
  attack: ""
  range: Touch
  duration: Up to 8 hours
  cost: "Action"
  damage: 
  type: 
- name: "**[Water Breathing](#Water%20Breathing)** " 
  attack: ""
  range: 30 ft
  duration: Up to 24 hours
  cost: "Action"
  damage: 
  type: 

tab_5:
- name: "**[Blindness/Deafness](#Blindness/Deafness)** (Upcast)" 
  attack: "DC15 CON"
  range: 30 ft
  duration: Up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Counterspell](#Counterspell)** (Upcast)" 
  attack: ""
  range: 60 ft
  duration: Instantaneous
  cost: "Reaction"
  damage: 
  type: 
- name: "**[Dimension Door](#Dimension%20Door)** " 
  attack: ""
  range: 500 ft
  duration: Instantaneous
  cost: "Action"
  damage: 
  type: 
- name: "**[Dispel Magic](#Dispel%20Magic)** (Upcast)" 
  attack: ""
  range: 120 ft
  duration: Instantaneous
  cost: "Action"
  damage: 
  type: 
- name: "**[Fireball](#Fireball)** (Upcast)" 
  attack: "DC15 DEX"
  range: 150 ft
  duration: Instantaneous
  cost: "Action"
  damage: 9d6
  type: Fire
- name: "**[Fly](#Fly)** (Upcast)" 
  attack: ""
  range: Touch
  duration: Concentration, up to 10 minutes
  cost: "Action"
  damage: 
  type: 
- name: "**[Greater Invisibility](#Greater%20Invisibility)** " 
  attack: ""
  range: Touch
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Hold Person](#Hold%20Person)** (Upcast)" 
  attack: "DC15 WIS"
  range: 60 ft
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Magic Missile](#Magic%20Missile)** (Upcast)" 
  attack: ""
  range: 120 ft
  duration: Instantaneous
  cost: "Action"
  damage: 1d4 +1
  type: Force
- name: "**[Major Image](#Major%20Image)** (Upcast)" 
  attack: ""
  range: 120 ft
  duration: Concentration, up to 10 minutes
  cost: "Action"
  damage: 
  type: 
- name: "**[Polymorph](#Polymorph)** " 
  attack: "DC15 WIS"
  range: 60 ft
  duration: Concentration, up to 1 hour
  cost: "Action"
  damage: 
  type: 
- name: "**[Wall of Fire](#Wall%20of%20Fire)** " 
  attack: "DC15 DEX"
  range: 120 ft
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 5d8
  type: Fire

spellcasting:
- name: "**[Dancing Lights](#Dancing%20Lights)** " 
  attack: ""
  range: 120 ft
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Fire Bolt](#Fire%20Bolt)** " 
  attack: "+7"
  range: 120 ft
  duration: Instantaneous
  cost: "Action"
  damage: 2d10
  type: Fire
- name: "**[Mage Hand](#Mage%20Hand)** " 
  attack: ""
  range: 30 ft
  duration: Up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Message](#Message)** " 
  attack: ""
  range: 120 ft
  duration: Up to 1 round
  cost: "Action"
  damage: 
  type:
class_features:
- name: "**[Hit Points](#Hit%20Points)**"
- name: "**[Proficiencies](#Proficiencies)**"
- name: "**[Equipment](#Equipment)**"
- name: "**[Spellcasting](#Spellcasting)**"
- name: "**[Arcane Recovery](#Arcane%20Recovery)**"
- name: "**[Arcane Tradition](#Arcane%20Tradition)**"
- name: "**[Ability Score Improvement](#Ability%20Score%20Improvement)**"
- name: "**[Evocation Savant](#Evocation%20Savant)**"
- name: "**[Sculpt Spells](#Sculpt%20Spells)**"
- name: "**[Potent Cantrip](#Potent%20Cantrip)**"

species_traits:
- name: "**[Age](#Age)**"
- name: "**[Size](#Size)**"
- name: "**[Speed](#Speed)**"
- name: "**[Languages](#Languages)**"
- name: "**[Ability Score Increase](#Ability%20Score%20Increase)**"
- name: "**[Skills](#Skills)**"
- name: "**[Feat](#Feat)**"

feats:
- name: "**[Svirfneblin Magic](#Svirfneblin%20Magic)**"
equipment:
- name: "**[Dagger](#Dagger)**"
  desc: "— **Quantity:** 1, **Weight:** 1 lb."
- name: "**[Ink (1 ounce bottle)](#Ink%20(1%20ounce%20bottle))**"
  desc: "— **Quantity:** 1, "
- name: "**[Backpack](#Backpack)**"
  desc: "— **Quantity:** 1, **Weight:** 5 lb."
- name: "**[Clothes, Common](#Clothes,%20Common)**"
  desc: "— **Quantity:** 1, **Weight:** 3 lb."
- name: "**[Spellbook](#Spellbook)**"
  desc: "— **Quantity:** 1, **Weight:** 3 lb."
- name: "**[Small Knife](#Small%20Knife)**"
  desc: "— **Quantity:** 1, "
- name: "**[Arcane Focus](#Arcane%20Focus)**"
  desc: "— **Quantity:** 1, "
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
currency:
- 0
- 0
- 0
- 109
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
charId:170667740
```



<iframe class="dnd-frame" src="https://www.dndbeyond.com/characters/170667740"></iframe>

### Shield
An invisible barrier of magical force appears and protects you. Until the start of your next turn, you have a +5 bonus to AC, including against the triggering attack, and you take no damage from **magic missile**.

### Feather Fall
Choose up to five falling creatures within range. A falling creature's rate of descent slows to 60 feet per round until the spell ends. If the creature lands before the spell ends, it takes no falling damage and can land on its feet, and the spell ends for that creature.

### Misty Step
Briefly surrounded by silvery mist, you teleport up to 30 feet to an unoccupied space that you can see.

### Counterspell
You attempt to interrupt a creature in the process of casting a spell. If the creature is casting a spell of 3rd level or lower, its spell fails and has no effect. If it is casting a spell of 4th level or higher, make an ability check using your spellcasting ability. The DC equals 10 + the spell's level. On a success, the creature's spell fails and has no effect.

**At Higher Levels.** When you cast this spell using a spell slot of 4th level or higher, the interrupted spell has no effect if its level is less than or equal to the level of the spell slot you used.

### Fire Bolt
You hurl a mote of fire at a creature or object within range. Make a ranged spell attack against the target. On a hit, the target takes 1d10 fire damage. A flammable object hit by this spell ignites if it isn't being worn or carried.

This spell's damage increases by 1d10 when you reach 5th level (2d10), 11th level (3d10), and 17th level (4d10).

### Cantrip Formulas
_3rd-level wizard feature_

You have scribed a set of arcane formulas in your spellbook that you can use to formulate a cantrip in your mind. Whenever you finish a long rest and consult those formulas in your spellbook, you can replace one wizard cantrip you know with another cantrip from the wizard spell list.

### Alarm
You set an alarm against unwanted intrusion. Choose a door, a window, or an area within range that is no larger than a 20-foot cube. Until the spell ends, an alarm alerts you whenever a Tiny or larger creature touches or enters the warded area. When you cast the spell, you can designate creatures that won't set off the alarm. You also choose whether the alarm is mental or audible.

A mental alarm alerts you with a ping in your mind if you are within 1 mile of the warded area. This ping awakens you if you are sleeping.

An audible alarm produces the sound of a hand bell for 10 seconds within 60 feet.

### Comprehend Languages
For the duration, you understand the literal meaning of any spoken language that you hear. You also understand any written language that you see, but you must be touching the surface on which the words are written. It takes about 1 minute to read one page of text.

This spell doesn't decode secret messages in a text or a glyph, such as an arcane sigil, that isn't part of a written language.

### Detect Magic
For the duration, you sense the presence of magic within 30 feet of you. If you sense magic in this way, you can use your action to see a faint aura around any visible creature or object in the area that bears magic, and you learn its school of magic, if any.

The spell can penetrate most barriers, but it is blocked by 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood or dirt.

### Disguise Self
You make yourself--including your clothing, armor, weapons, and other belongings on your person--look different until the spell ends or until you use your action to dismiss it. You can seem 1 foot shorter or taller and can appear thin, fat, or in between. You can't change your body type, so you must adopt a form that has the same basic arrangement of limbs. Otherwise, the extent of the illusion is up to you.

The changes wrought by this spell fail to hold up to physical inspection. For example, if you use this spell to add a hat to your outfit, objects pass through the hat, and anyone who touches it would feel nothing or would feel your head and hair. If you use this spell to appear thinner than you are, the hand of someone who reaches out to touch you would bump into you while it was seemingly still in midair.

To discern that you are disguised, a creature can use its action to inspect your appearance and must succeed on an Intelligence (Investigation) check against your spell save DC.

### Feather Fall
Choose up to five falling creatures within range. A falling creature's rate of descent slows to 60 feet per round until the spell ends. If the creature lands before the spell ends, it takes no falling damage and can land on its feet, and the spell ends for that creature.

### Mage Armor
You touch a willing creature who isn't wearing armor, and a protective magical force surrounds it until the spell ends. The target's base AC becomes 13 + its Dexterity modifier. The spell ends if the target dons armor or if you dismiss the spell as an action.

### Magic Missile
You create three glowing darts of magical force. Each dart hits a creature of your choice that you can see within range. A dart deals 1d4 + 1 force damage to its target. The darts all strike simultaneously, and you can direct them to hit one creature or several.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 2nd level or higher, the spell creates one more dart for each slot level above 1st.

### Shield
An invisible barrier of magical force appears and protects you. Until the start of your next turn, you have a +5 bonus to AC, including against the triggering attack, and you take no damage from **magic missile**.

### Unseen Servant
This spell creates an invisible, mindless, shapeless, Medium force that performs simple tasks at your command until the spell ends. The servant springs into existence in an unoccupied space on the ground within range. It has AC 10, 1 hit point, and a Strength of 2, and it can't attack. If it drops to 0 hit points, the spell ends.

Once on each of your turns as a bonus action, you can mentally command the servant to move up to 15 feet and interact with an object. The servant can perform simple tasks that a human servant could do, such as fetching things, cleaning, mending, folding clothes, lighting fires, serving food, and pouring wine. Once you give the command, the servant performs the task to the best of its ability until it completes the task, then waits for your next command.

If you command the servant to perform a task that would move it more than 60 feet away from you, the spell ends.

### Blindness/Deafness
You can blind or deafen a foe. Choose one creature that you can see within range to make a Constitution saving throw. If it fails, the target is either blinded or deafened (your choice) for the duration. At the end of each of its turns, the target can make a Constitution saving throw. On a success, the spell ends.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd level or higher, you can target one additional creature for each slot level above 2nd.

### Blur
Your body becomes blurred, shifting and wavering to all who can see you. For the duration, any creature has disadvantage on attack rolls against you. An attacker is immune to this effect if it doesn't rely on sight, as with blindsight, or can see through illusions, as with truesight.

### Hold Person
Choose a humanoid that you can see within range. The target must succeed on a Wisdom saving throw or be paralyzed for the duration. At the end of each of its turns, the target can make another Wisdom saving throw. On a success, the spell ends on the target.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd level or higher, you can target one additional humanoid for each slot level above 2nd. The humanoids must be within 30 feet of each other when you target them.

### Locate Object
Describe or name an object that is familiar to you. You sense the direction to the object's location, as long as that object is within 1,000 feet of you. If the object is in motion, you know the direction of its movement.

The spell can locate a specific object known to you, as long as you have seen it up close--within 30 feet--at least once. Alternatively, the spell can locate the nearest object of a particular kind, such as a certain kind of apparel, jewelry, furniture, tool, or weapon.

This spell can't locate an object if any thickness of lead, even a thin sheet, blocks a direct path between you and the object.

### Magic Missile
You create three glowing darts of magical force. Each dart hits a creature of your choice that you can see within range. A dart deals 1d4 + 1 force damage to its target. The darts all strike simultaneously, and you can direct them to hit one creature or several.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 2nd level or higher, the spell creates one more dart for each slot level above 1st.

### Mirror Image
Three illusory duplicates of yourself appear in your space. Until the spell ends, the duplicates move with you and mimic your actions, shifting position so it's impossible to track which image is real. You can use your action to dismiss the illusory duplicates.

Each time a creature targets you with an attack during the spell's duration, roll a d20 to determine whether the attack instead targets one of your duplicates.

If you have three duplicates, you must roll a 6 or higher to change the attack's target to a duplicate. With two duplicates, you must roll an 8 or higher. With one duplicate, you must roll an 11 or higher.

A duplicate's AC equals 10 + your Dexterity modifier. If an attack hits a duplicate, the duplicate is destroyed. A duplicate can be destroyed only by an attack that hits it. It ignores all other damage and effects. The spell ends when all three duplicates are destroyed.

A creature is unaffected by this spell if it can't see, if it relies on senses other than sight, such as blindsight, or if it can perceive illusions as false, as with truesight.

### Misty Step
Briefly surrounded by silvery mist, you teleport up to 30 feet to an unoccupied space that you can see.

### See Invisibility
For the duration, you see invisible creatures and objects as if they were visible, and you can see into the Ethereal Plane. Ethereal creatures and objects appear ghostly and translucent.

### Spider Climb
Until the spell ends, one willing creature you touch gains the ability to move up, down, and across vertical surfaces and upside down along ceilings, while leaving its hands free. The target also gains a climbing speed equal to its walking speed.

### Suggestion
You suggest a course of activity (limited to a sentence or two) and magically influence a creature you can see within range that can hear and understand you. Creatures that can't be charmed are immune to this effect. The suggestion must be worded in such a manner as to make the course of action sound reasonable. Asking the creature to stab itself, throw itself onto a spear, immolate itself, or do some other obviously harmful act ends the spell.

The target must make a Wisdom saving throw. On a failed save, it pursues the course of action you described to the best of its ability. The suggested course of action can continue for the entire duration. If the suggested activity can be completed in a shorter time, the spell ends when the subject finishes what it was asked to do.

You can also specify conditions that will trigger a special activity during the duration. For example, you might suggest that a knight give her warhorse to the first beggar she meets. If the condition isn't met before the spell expires, the activity isn't performed.

If you or any of your companions damage the target, the spell ends.

### Web
You conjure a mass of thick, sticky webbing at a point of your choice within range. The webs fill a 20-foot cube from that point for the duration. The webs are difficult terrain and lightly obscure their area.

If the webs aren't anchored between two solid masses (such as walls or trees) or layered across a floor, wall, or ceiling, the conjured web collapses on itself, and the spell ends at the start of your next turn. Webs layered over a flat surface have a depth of 5 feet.

Each creature that starts its turn in the webs or that enters them during its turn must make a Dexterity saving throw. On a failed save, the creature is restrained as long as it remains in the webs or until it breaks free.

A creature restrained by the webs can use its action to make a Strength check against your spell save DC. If it succeeds, it is no longer restrained.

The webs are flammable. Any 5-foot cube of webs exposed to fire burns away in 1 round, dealing 2d4 fire damage to any creature that starts its turn in the fire.

### Blindness/Deafness
You can blind or deafen a foe. Choose one creature that you can see within range to make a Constitution saving throw. If it fails, the target is either blinded or deafened (your choice) for the duration. At the end of each of its turns, the target can make a Constitution saving throw. On a success, the spell ends.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd level or higher, you can target one additional creature for each slot level above 2nd.

### Counterspell
You attempt to interrupt a creature in the process of casting a spell. If the creature is casting a spell of 3rd level or lower, its spell fails and has no effect. If it is casting a spell of 4th level or higher, make an ability check using your spellcasting ability. The DC equals 10 + the spell's level. On a success, the creature's spell fails and has no effect.

**At Higher Levels.** When you cast this spell using a spell slot of 4th level or higher, the interrupted spell has no effect if its level is less than or equal to the level of the spell slot you used.

### Dispel Magic
Choose one creature, object, or magical effect within range. Any spell of 3rd level or lower on the target ends. For each spell of 4th level or higher on the target, make an ability check using your spellcasting ability. The DC equals 10 + the spell's level. On a successful check, the spell ends.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 4th level or higher, you automatically end the effects of a spell on the target if the spell's level is equal to or less than the level of the spell slot you used.

### Fireball
A bright streak flashes from your pointing finger to a point you choose within range and then blossoms with a low roar into an explosion of flame. Each creature in a 20-foot-radius sphere centered on that point must make a Dexterity saving throw. A target takes 8d6 fire damage on a failed save, or half as much damage on a successful one.

The fire spreads around corners. It ignites flammable objects in the area that aren't being worn or carried.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d6 for each slot level above 3rd.

### Fly
You touch a willing creature. The target gains a flying speed of 60 feet for the duration. When the spell ends, the target falls if it is still aloft, unless it can stop the fall.

**At Higher Levels.** When you cast this spell using a spell slot of 4th level or higher, you can target one additional creature for each slot level above 3rd.

### Hold Person
Choose a humanoid that you can see within range. The target must succeed on a Wisdom saving throw or be paralyzed for the duration. At the end of each of its turns, the target can make another Wisdom saving throw. On a success, the spell ends on the target.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd level or higher, you can target one additional humanoid for each slot level above 2nd. The humanoids must be within 30 feet of each other when you target them.

### Hypnotic Pattern
You create a twisting pattern of colors that weaves through the air inside a 30-foot cube within range. The pattern appears for a moment and vanishes. Each creature in the area who sees the pattern must make a Wisdom saving throw. On a failed save, the creature becomes charmed for the duration. While charmed by this spell, the creature is incapacitated and has a speed of 0.

The spell ends for an affected creature if it takes any damage or if someone else uses an action to shake the creature out of its stupor.

### Magic Missile
You create three glowing darts of magical force. Each dart hits a creature of your choice that you can see within range. A dart deals 1d4 + 1 force damage to its target. The darts all strike simultaneously, and you can direct them to hit one creature or several.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 2nd level or higher, the spell creates one more dart for each slot level above 1st.

### Major Image
You create the image of an object, a creature, or some other visible phenomenon that is no larger than a 20-foot cube. The image appears at a spot that you can see within range and lasts for the duration. It seems completely real, including sounds, smells, and temperature appropriate to the thing depicted. You can't create sufficient heat or cold to cause damage, a sound loud enough to deal thunder damage or deafen a creature, or a smell that might sicken a creature (like a troglodyte's stench).

As long as you are within range of the illusion, you can use your action to cause the image to move to any other spot within range. As the image changes location, you can alter its appearance so that its movements appear natural for the image. For example, if you create an image of a creature and move it, you can alter the image so that it appears to be walking. Similarly, you can cause the illusion to make different sounds at different times, even making it carry on a conversation, for example.

Physical interaction with the image reveals it to be an illusion, because things can pass through it. A creature that uses its action to examine the image can determine that it is an illusion with a successful Intelligence (Investigation) check against your spell save DC. If a creature discerns the illusion for what it is, the creature can see through the image, and its other sensory qualities become faint to the creature.

**At Higher Levels.** When you cast this spell using a spell slot of 6th level or higher, the spell lasts until dispelled, without requiring your concentration.

### Nondetection
For the duration, you hide a target that you touch from divination magic. The target can be a willing creature or a place or an object no larger than 10 feet in any dimension. The target can't be targeted by any divination magic or perceived through magical scrying sensors.

### Water Breathing
This spell grants up to ten willing creatures you can see within range the ability to breathe underwater until the spell ends. Affected creatures also retain their normal mode of respiration.

### Blindness/Deafness
You can blind or deafen a foe. Choose one creature that you can see within range to make a Constitution saving throw. If it fails, the target is either blinded or deafened (your choice) for the duration. At the end of each of its turns, the target can make a Constitution saving throw. On a success, the spell ends.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd level or higher, you can target one additional creature for each slot level above 2nd.

### Counterspell
You attempt to interrupt a creature in the process of casting a spell. If the creature is casting a spell of 3rd level or lower, its spell fails and has no effect. If it is casting a spell of 4th level or higher, make an ability check using your spellcasting ability. The DC equals 10 + the spell's level. On a success, the creature's spell fails and has no effect.

**At Higher Levels.** When you cast this spell using a spell slot of 4th level or higher, the interrupted spell has no effect if its level is less than or equal to the level of the spell slot you used.

### Dimension Door
You teleport yourself from your current location to any other spot within range. You arrive at exactly the spot desired. It can be a place you can see, one you can visualize, or one you can describe by stating distance and direction, such as "200 feet straight downward" or "upward to the northwest at a 45- degree angle, 300 feet."

You can bring along objects as long as their weight doesn't exceed what you can carry. You can also bring one willing creature of your size or smaller who is carrying gear up to its carrying capacity. The creature must be within 5 feet of you when you cast this spell.

If you would arrive in a place already occupied by an object or a creature, you and any creature traveling with you each take 4d6 force damage, and the spell fails to teleport you.

### Dispel Magic
Choose one creature, object, or magical effect within range. Any spell of 3rd level or lower on the target ends. For each spell of 4th level or higher on the target, make an ability check using your spellcasting ability. The DC equals 10 + the spell's level. On a successful check, the spell ends.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 4th level or higher, you automatically end the effects of a spell on the target if the spell's level is equal to or less than the level of the spell slot you used.

### Fireball
A bright streak flashes from your pointing finger to a point you choose within range and then blossoms with a low roar into an explosion of flame. Each creature in a 20-foot-radius sphere centered on that point must make a Dexterity saving throw. A target takes 8d6 fire damage on a failed save, or half as much damage on a successful one.

The fire spreads around corners. It ignites flammable objects in the area that aren't being worn or carried.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d6 for each slot level above 3rd.

### Fly
You touch a willing creature. The target gains a flying speed of 60 feet for the duration. When the spell ends, the target falls if it is still aloft, unless it can stop the fall.

**At Higher Levels.** When you cast this spell using a spell slot of 4th level or higher, you can target one additional creature for each slot level above 3rd.

### Greater Invisibility
You or a creature you touch becomes invisible until the spell ends. Anything the target is wearing or carrying is invisible as long as it is on the target's person.

### Hold Person
Choose a humanoid that you can see within range. The target must succeed on a Wisdom saving throw or be paralyzed for the duration. At the end of each of its turns, the target can make another Wisdom saving throw. On a success, the spell ends on the target.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd level or higher, you can target one additional humanoid for each slot level above 2nd. The humanoids must be within 30 feet of each other when you target them.

### Magic Missile
You create three glowing darts of magical force. Each dart hits a creature of your choice that you can see within range. A dart deals 1d4 + 1 force damage to its target. The darts all strike simultaneously, and you can direct them to hit one creature or several.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 2nd level or higher, the spell creates one more dart for each slot level above 1st.

### Major Image
You create the image of an object, a creature, or some other visible phenomenon that is no larger than a 20-foot cube. The image appears at a spot that you can see within range and lasts for the duration. It seems completely real, including sounds, smells, and temperature appropriate to the thing depicted. You can't create sufficient heat or cold to cause damage, a sound loud enough to deal thunder damage or deafen a creature, or a smell that might sicken a creature (like a troglodyte's stench).

As long as you are within range of the illusion, you can use your action to cause the image to move to any other spot within range. As the image changes location, you can alter its appearance so that its movements appear natural for the image. For example, if you create an image of a creature and move it, you can alter the image so that it appears to be walking. Similarly, you can cause the illusion to make different sounds at different times, even making it carry on a conversation, for example.

Physical interaction with the image reveals it to be an illusion, because things can pass through it. A creature that uses its action to examine the image can determine that it is an illusion with a successful Intelligence (Investigation) check against your spell save DC. If a creature discerns the illusion for what it is, the creature can see through the image, and its other sensory qualities become faint to the creature.

**At Higher Levels.** When you cast this spell using a spell slot of 6th level or higher, the spell lasts until dispelled, without requiring your concentration.

### Polymorph
This spell transforms a creature that you can see within range into a new form. An unwilling creature must make a Wisdom saving throw to avoid the effect. The spell has no effect on a shapechanger or a creature with 0 hit points.

The transformation lasts for the duration, or until the target drops to 0 hit points or dies. The new form can be any beast whose challenge rating is equal to or less than the target's (or the target's level, if it doesn't have a challenge rating). The target's game statistics, including mental ability scores, are replaced by the statistics of the chosen beast. It retains its alignment and personality.

The target assumes the hit points of its new form. When it reverts to its normal form, the creature returns to the number of hit points it had before it transformed. If it reverts as a result of dropping to 0 hit points, any excess damage carries over to its normal form. As long as the excess damage doesn't reduce the creature's normal form to 0 hit points, it isn't knocked unconscious.

The creature is limited in the actions it can perform by the nature of its new form, and it can't speak, cast spells, or take any other action that requires hands or speech.

The target's gear melds into the new form. The creature can't activate, use, wield, or otherwise benefit from any of its equipment.

### Wall of Fire
You create a wall of fire on a solid surface within range. You can make the wall up to 60 feet long, 20 feet high, and 1 foot thick, or a ringed wall up to 20 feet in diameter, 20 feet high, and 1 foot thick. The wall is opaque and lasts for the duration.

When the wall appears, each creature within its area must make a Dexterity saving throw. On a failed save, a creature takes 5d8 fire damage, or half as much damage on a successful save.

One side of the wall, selected by you when you cast this spell, deals 5d8 fire damage to each creature that ends its turn within 10 feet of that side or inside the wall. A creature takes the same damage when it enters the wall for the first time on a turn or ends its turn there. The other side of the wall deals no damage.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 5th level or higher, the damage increases by 1d8 for each slot level above 4th.

### Dancing Lights
You create up to four torch-sized lights within range, making them appear as torches, lanterns, or glowing orbs that hover in the air for the duration. You can also combine the four lights into one glowing vaguely humanoid form of Medium size. Whichever form you choose, each light sheds dim light in a 10-foot radius.

As a bonus action on your turn, you can move the lights up to 60 feet to a new spot within range. A light must be within 20 feet of another light created by this spell, and a light winks out if it exceeds the spell's range.

### Fire Bolt
You hurl a mote of fire at a creature or object within range. Make a ranged spell attack against the target. On a hit, the target takes 1d10 fire damage. A flammable object hit by this spell ignites if it isn't being worn or carried.

This spell's damage increases by 1d10 when you reach 5th level (2d10), 11th level (3d10), and 17th level (4d10).

### Mage Hand
A spectral, floating hand appears at a point you choose within range. The hand lasts for the duration or until you dismiss it as an action. The hand vanishes if it is ever more than 30 feet away from you or if you cast this spell again.

You can use your action to control the hand. You can use the hand to manipulate an object, open an unlocked door or container, stow or retrieve an item from an open container, or pour the contents out of a vial. You can move the hand up to 30 feet each time you use it.

The hand can't attack, activate magic items, or carry more than 10 pounds.

### Message
You point your finger toward a creature within range and whisper a message. The target (and only the target) hears the message and can reply in a whisper that only you can hear.

You can cast this spell through solid objects if you are familiar with the target and know it is beyond the barrier. Magical silence, 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood blocks the spell. The spell doesn't have to follow a straight line and can travel freely around corners or through openings.

### Hit Points
**Hit Dice:** 1d6 per wizard level  
**Hit Points at 1st Level:** 6 + your Constitution modifier  
**Hit Points at Higher Levels:** 1d6 (or 4) + your Constitution modifier per wizard level after 1st

### Proficiencies
**Armor:** None  
**Weapons:** Daggers, darts, slings, quarterstaffs, light crossbows  
**Tools:** None  
**Saving Throws:** Intelligence, Wisdom  
**Skills:** Choose two from Arcana, History, Insight, Investigation, Medicine, and Religion

### Equipment
You start with the following equipment, in addition to the equipment granted by your background:

*   (a) a quarterstaff or (b) a dagger
*   (a) a component pouch or (b) an arcane focus
*   (a) a scholar’s pack or (b) an explorer’s pack
*   A spellbook

### Spellcasting
As a student of arcane magic, you have a spellbook containing spells that show the first glimmerings of your true power. See [Spells Rules](https://www.dndbeyond.com/compendium/rules/basic-rules/spellcasting "Spells Rules") for the general rules of spellcasting and the [Spells Listing](https://www.dndbeyond.com/spells?filter-class=8&filter-search=&filter-sub-class=&filter-concentration=&filter-ritual=&filter-unlocked-content= "Spells Listing (Wizard)") for the wizard spell list.

##### Cantrips

At 1st level, you know three cantrips of your choice from the wizard spell list. You learn additional wizard cantrips of your choice at higher levels, as shown in the Cantrips Known column of the Wizard table.

##### Spellbook

At 1st level, you have a spellbook containing six 1st-level wizard spells of your choice. Your spellbook is the repository of the wizard spells you know, except your cantrips, which are fixed in your mind.

##### Preparing and Casting Spells

The Wizard table shows how many spell slots you have to cast your wizard spells of 1st level and higher. To cast one of these spells, you must expend a slot of the spell’s level or higher. You regain all expended spell slots when you finish a long rest.

You prepare the list of wizard spells that are available for you to cast. To do so, choose a number of wizard spells from your spellbook equal to your Intelligence modifier + your wizard level (minimum of one spell). The spells must be of a level for which you have spell slots.

For example, if you’re a 3rd-level wizard, you have four 1st-level and two 2nd-level spell slots. With an Intelligence of 16, your list of prepared spells can include six spells of 1st or 2nd level, in any combination, chosen from your spellbook. If you prepare the 1st-level spell magic missile, you can cast it using a 1st-level or a 2nd-level slot. Casting the spell doesn’t remove it from your list of prepared spells.

You can change your list of prepared spells when you finish a long rest. Preparing a new list of wizard spells requires time spent studying your spellbook and memorizing the incantations and gestures you must make to cast the spell: at least 1 minute per spell level for each spell on your list.

##### Spellcasting Ability

Intelligence is your spellcasting ability for your wizard spells, since you learn your spells through dedicated study and memorization. You use your Intelligence whenever a spell refers to your spellcasting ability. In addition, you use your Intelligence modifier when setting the saving throw DC for a wizard spell you cast and when making an attack roll with one.

**Spell save DC** \= 8 + your proficiency bonus + your Intelligence modifier

**Spell attack modifier** \= your proficiency bonus + your Intelligence modifier

##### Ritual Casting

You can cast a wizard spell as a ritual if that spell has the ritual tag and you have the spell in your spellbook. You don’t need to have the spell prepared.

##### Spellcasting Focus

You can use an arcane focus (see the [Adventuring Gear](https://www.dndbeyond.com/compendium/rules/basic-rules/equipment#ArcaneFocus "Adventuring Gear") section) as a spellcasting focus for your wizard spells.

##### Learning Spells of 1st Level and Higher

Each time you gain a wizard level, you can add two wizard spells of your choice to your spellbook for free. Each of these spells must be of a level for which you have spell slots, as shown on the Wizard table. On your adventures, you might find other spells that you can add to your spellbook (see the “Your Spellbook” sidebar).

> **YOUR SPELLBOOK**
> 
> The spells that you add to your spellbook as you gain levels reflect the arcane research you conduct on your own, as well as intellectual breakthroughs you have had about the nature of the multiverse. You might find other spells during your adventures. You could discover a spell recorded on a scroll in an evil wizard’s chest, for example, or in a dusty tome in an ancient library.
> 
> **Copying a Spell into the Book.** When you find a wizard spell of 1st level or higher, you can add it to your spellbook if it is of a spell level you can prepare and if you can spare the time to decipher and copy it.
> 
> Copying that spell into your spellbook involves reproducing the basic form of the spell, then deciphering the unique system of notation used by the wizard who wrote it. You must practice the spell until you understand the sounds or gestures required, then transcribe it into your spellbook using your own notation.
> 
> For each level of the spell, the process takes 2 hours and costs 50 gp. The cost represents material components you expend as you experiment with the spell to master it, as well as the fine inks you need to record it. Once you have spent this time and money, you can prepare the spell just like your other spells.
> 
> **Replacing the Book.** You can copy a spell from your own spellbook into another book—for example, if you want to make a backup copy of your spellbook. This is just like copying a new spell into your spellbook, but faster and easier, since you understand your own notation and already know how to cast the spell. You need spend only 1 hour and 10 gp for each level of the copied spell.
> 
> If you lose your spellbook, you can use the same procedure to transcribe the spells that you have prepared into a new spellbook. Filling out the remainder of your spellbook requires you to find new spells to do so, as normal. For this reason, many wizards keep backup spellbooks in a safe place.
> 
> **The Book’s Appearance.** Your spellbook is a unique compilation of spells, with its own decorative flourishes and margin notes. It might be a plain, functional leather volume that you received as a gift from your master, a finely bound gilt-edged tome you found in an ancient library, or even a loose collection of notes scrounged together after you lost your previous spellbook in a mishap.

### Arcane Recovery
You have learned to regain some of your magical energy by studying your spellbook. Once per day when you finish a short rest, you can choose expended spell slots to recover. The spell slots can have a combined level that is equal to or less than half your wizard level (rounded up), and none of the slots can be 6th level or higher.

For example, if you’re a 4th-level wizard, you can recover up to two levels worth of spell slots. You can recover either a 2nd-level spell slot or two 1st-level spell slots.

### Arcane Tradition
When you reach 2nd level, you choose an arcane tradition, shaping your practice of magic through one of eight schools: Abjuration, Conjuration, Divination, Enchantment, Evocation, Illusion, Necromancy, or Transmutation. The School of Evocation is detailed at the end of the class description, and more choices are available in other sources.

Your choice grants you features at 2nd level and again at 6th, 10th, and 14th level.

### Ability Score Improvement
When you reach 8th level, and again at 12th, 16th, and 19th level, you can increase one ability score of your choice by 2, or you can increase two ability scores of your choice by 1. As normal, you can’t increase an ability score above 20 using this feature.

Using the optional feats rule, you can forgo taking this feature to take a feat of your choice instead.

### Evocation Savant
Beginning when you select this school at 2nd level, the gold and time you must spend to copy an evocation spell into your spellbook is halved.

### Sculpt Spells
Beginning at 2nd level, you can create pockets of relative safety within the effects of your evocation spells. When you cast an evocation spell that affects other creatures that you can see, you can choose a number of them equal to 1 + the spell’s level. The chosen creatures automatically succeed on their saving throws against the spell, and they take no damage if they would normally take half damage on a successful save.

### Potent Cantrip
Starting at 6th level, your damaging cantrips affect even creatures that avoid the brunt of the effect. When a creature succeeds on a saving throw against your cantrip, the creature takes half the cantrip’s damage (if any) but suffers no additional effect from the cantrip.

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

### Svirfneblin Magic
You have inherited the innate spellcasting ability of your ancestors. This ability allows you to cast nondetection on yourself at will, without needing a material component. You can also cast each of the following spells once with this ability: blindness/deafness, blur, and disguise self. You regain the ability to cast these spells when you finish a long rest.

Intelligence is your spellcasting ability for these spells, and you cast them at their lowest possible levels.

### Dagger
Proficiency with a Dagger allows you to add your proficiency bonus to the attack roll for any attack you make with it.

* * *

This weapon has the following mastery property. To use this property, you must have a feature that lets you use it.

**_Nick._** When you make the extra attack of the Light property, you can make it as part of the Attack action instead of as a Bonus Action. You can make this extra attack only once per turn.

### Ink (1 ounce bottle)
Ink is typically used with an ink pen to write.

### Backpack
A backpack is a leather pack carried on the back, typically with straps to secure it. A backpack can hold 1 cubic foot/ 30 pounds of gear.

You can also strap items, such as a bedroll or a coil of rope, to the outside of a backpack.

### Clothes, Common
This set of clothes could consist of a loose shirt and baggy breeches, or a loose shirt and skirt or overdress. Cloth wrappings are used for shoes.

### Spellbook
Essential for wizards, a spellbook is a leather-bound tome with 100 blank vellum pages suitable for recording spells.

### Small Knife
A small knife, typically found in a scholar's pack.

### Arcane Focus
An arcane focus is a special item designed to channel the power of arcane spells. A sorcerer, warlock, or wizard can use such an item as a spellcasting focus, as described in the [Spellcasting](https://www.dndbeyond.com/compendium/rules/basic-rules/spellcasting#MaterialM) section.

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

