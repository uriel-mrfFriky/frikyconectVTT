---
cssClasses: ["dnd-beyond-imported-character"]
obsidianUIMode: preview
atlas-template: "5e-2024-character-sheet-4r8tqz"
statblock: true
connect-editable: [name, ac, hp, speed, stats, description, traits, spells, actions, bonus_actions, reactions]
importer_version: 1.2.0
dndbeyond_id: 169317673
# ----- Override settings -----
embedDndBeyond: undefined
includeDescriptions: undefined
importOnStartup: undefined
importWhenOpening: undefined
importSkillValues: undefined
atlasResources: undefined
registerToken: true
# -------------------------------
name: Adenghar (fede)
species: "Half-Elf"
class: "Warlock"
subclass: "The Hexblade"
level: 8
size: Medium
background: "Hermit"
alignment: "Unaligned"
xp: 0
tags: ["dnd-character", "half-elf", "Warlock"]
proficiency_bonus: "+3"
pb: "+3"
image: [[Adenghar (fede)_169317673.png]]
heroic_inspiration:
  - name: Inspiration
    max: 1
    used: 1
    templateMax: 1
hp: 49
hp_current: 49
hp_temp: 6

hit_dice: "8d8"
hit_dice_spent: 7
hit_dice_pool:
  - name: "Hit Dice (d8)"
    max: 0
  - name: "Warlock (d8)"
    max: 8
    used: 7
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
initiative: +2 
ac: 13
speed: 30
stats:
  - 9
  - 14
  - 16
  - 10
  - 13
  - 17
str_save_override: "-1 " 
dex_save_override: "+2 " 
con_save_override: "+3 " 
int_save_override: "+0 " 
wis_save_override: "+4 " 
wis_save_prof: ◆
cha_save_override: "+6 " 
cha_save_prof: ◆
acrobatics_prof: ◇
acrobatics_override: "+2 "
animal_handling_prof: ◇
animal_handling_override: "+1 "
arcana_prof: ◆
arcana_override: "+3 "
athletics_prof: ◇
athletics_override: "-1 "
deception_prof: ◇
deception_override: "+3 "
history_prof: ◇
history_override: "+0 "
insight_prof: ◇
insight_override: "+1 "
intimidation_prof: ◆
intimidation_override: "+6 "
investigation_prof: ◆
investigation_override: "+3 "
medicine_prof: ◆
medicine_override: "+4 "
nature_prof: ◇
nature_override: "+0 "
perception_prof: ◆
perception_override: "+4 "
performance_prof: ◇
performance_override: "+3 "
persuasion_prof: ◇
persuasion_override: "+3 "
religion_prof: ◆
religion_override: "+3 "
sleight_of_hand_prof: ◇
sleight_of_hand_override: "+2 "
stealth_prof: ◇
stealth_override: "+2 "
survival_prof: ◇
survival_override: "+1 "
damage_resistances: None
damage_immunities: Magical Sleep
damage_vulnerabilities: None
senses: Passive Perception **14**, Passive Investigation **13**, Passive Insight **11**, Darkvision 60ft
passive_perception: 14
passive_investigation: 13
passive_insight: 11
languages: Abyssal, Common, Elvish, Infernal
armor_training: Light Armor, Medium Armor
weapon_proficiencies: Martial Weapons, Simple Weapons
tool_proficiencies: Herbalism Kit
weapon_mastery:
actions:
- name: "**[Quarterstaff](#Quarterstaff)**"
  range: "5 ft "
  attack: "+2"
  damage: "1d6-1"
  type: "Bludgeoning"
  desc: "Versatile, Topple "
- name: "**[Eldritch Blast](#Eldritch%20Blast)**"
  range: "120 ft"
  attack: "+6"
  damage: "1d10+3"
  type: "Force"
  desc: " "
bonus_actions:
- name: "**[Hex](#Hex)**"
  range: "90 ft"
  attack: ""
  damage: "1d6"
  type: "Necrotic"
  desc: " "
- name: "**[Misty Step](#Misty%20Step)**"
  range: "Self"
  attack: ""
  damage: ""
  type: ""
  desc: " "
- name: "**[Hexblade’s Curse](#Hexblade’s%20Curse)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " Uses: <input class='action-use' type='checkbox' checked/>/ short rest"

reactions:
- name: "**[Counterspell](#Counterspell)**"
  range: "60 ft"
  attack: ""
  damage: ""
  type: ""
  desc: " "

otheractions:
- name: "**[Accursed Specter](#Accursed%20Specter)**"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " Uses: <input class='action-use' type='checkbox' />/ long rest"
- name: "Hex Warrior"
  range: ""
  attack: ""
  damage: ""
  type: ""
  desc: " "
spellcasting_ability: "CHA"
spell_save_dc: 14
spell_attack_bonus: +6

slots:
- name: 1st Level
  max: 0
  used: 0
- name: 2nd Level
  max: 0
  used: 0
- name: 3rd Level
  max: 0
  used: 0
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
- name: "**[Armor of Agathys](#Armor%20of%20Agathys)** " 
  attack: ""
  range: Self
  duration: Up to 1 hour
  cost: "Action"
  damage: null + 5
  type: Cold
- name: "**[Find Familiar](#Find%20Familiar)** " 
  attack: ""
  range: 10 ft
  duration: Instantaneous
  cost: "Time: 1 hour"
  damage: 
  type: 
- name: "**[Hex](#Hex)** " 
  attack: ""
  range: 90 ft
  duration: Concentration, up to 1 hour
  cost: "Bonus Action"
  damage: 1d6
  type: Necrotic

tab_5:
- name: "**[Banishment](#Banishment)** " 
  attack: "DC14 CHA"
  range: 60 ft
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 
  type: 
- name: "**[Shadow of Moil](#Shadow%20of%20Moil)** " 
  attack: ""
  range: Self
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 2d8
  type: Necrotic

tab_4:
- name: "**[Counterspell](#Counterspell)** " 
  attack: ""
  range: 60 ft
  duration: Instantaneous
  cost: "Reaction"
  damage: 
  type: 
- name: "**[Hypnotic Pattern](#Hypnotic%20Pattern)** " 
  attack: "DC14 WIS"
  range: 120 ft
  duration: Concentration, up to 1 minute
  cost: "Action"
  damage: 
  type: 

spellcasting:
- name: "**[Eldritch Blast](#Eldritch%20Blast)** " 
  attack: "+6"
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
- name: "**[Minor Illusion](#Minor%20Illusion)** " 
  attack: ""
  range: 30 ft
  duration: Up to 1 minute
  cost: "Action"
  damage: 
  type: 

tab_3:
- name: "**[Hold Person](#Hold%20Person)** " 
  attack: "DC14 WIS"
  range: 60 ft
  duration: Concentration, up to 1 minute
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
class_features:
- name: "**[Hit Points](#Hit%20Points)**"
- name: "**[Proficiencies](#Proficiencies)**"
- name: "**[Equipment](#Equipment)**"
- name: "**[Otherworldly Patron](#Otherworldly%20Patron)**"
- name: "**[Pact Magic](#Pact%20Magic)**"
- name: "**[Eldritch Invocations](#Eldritch%20Invocations)**"
- name: "&nbsp;&nbsp;&nbsp;&nbsp;**[Agonizing Blast](#Agonizing%20Blast)**"
- name: "&nbsp;&nbsp;&nbsp;&nbsp;**[Repelling Blast](#Repelling%20Blast)**"
- name: "&nbsp;&nbsp;&nbsp;&nbsp;**[Voice of the Chain Master](#Voice%20of%20the%20Chain%20Master)**"
- name: "&nbsp;&nbsp;&nbsp;&nbsp;**[Grasp of Hadar](#Grasp%20of%20Hadar)**"
- name: "**[Pact Boon](#Pact%20Boon)**"
- name: "&nbsp;&nbsp;&nbsp;&nbsp;**[Pact of the Chain](#Pact%20of%20the%20Chain)**"
- name: "**[Ability Score Improvement](#Ability%20Score%20Improvement)**"
- name: "**[Expanded Spell List](#Expanded%20Spell%20List)**"
- name: "**[Hexblade’s Curse](#Hexblade’s%20Curse)**"
- name: "**[Hex Warrior](#Hex%20Warrior)**"
- name: "**[Accursed Specter](#Accursed%20Specter)**"

species_traits:
- name: "**[Ability Score Increase](#Ability%20Score%20Increase)**"
- name: "**[Age](#Age)**"
- name: "**[Size](#Size)**"
- name: "**[Speed](#Speed)**"
- name: "**[Darkvision](#Darkvision)**"
- name: "**[Fey Ancestry](#Fey%20Ancestry)**"
- name: "**[Skill Versatility](#Skill%20Versatility)**"
- name: "**[Languages](#Languages)**"

feats:
- name: "**[Elven Accuracy](#Elven%20Accuracy)**"
equipment:
- name: "**[Leather](#Leather)**"
  desc: "— **Quantity:** 1, **Weight:** 10 lb."
- name: "**[Dagger](#Dagger)**"
  desc: "— **Quantity:** 1, **Weight:** 1 lb."
- name: "**[Dagger](#Dagger)**"
  desc: "— **Quantity:** 1, **Weight:** 1 lb."
- name: "**[Quarterstaff](#Quarterstaff)**"
  desc: "— **Quantity:** 1, **Weight:** 4 lb."
- name: "**[Crossbow, Light](#Crossbow,%20Light)**"
  desc: "— **Quantity:** 1, **Weight:** 5 lb."
- name: "**[Crossbow Bolts](#Crossbow%20Bolts)**"
  desc: "— **Quantity:** 20, **Weight:** 1.5 lb."
- name: "**[Backpack](#Backpack)**"
  desc: "— **Quantity:** 1, **Weight:** 5 lb."
- name: "**[Blanket](#Blanket)**"
  desc: "— **Quantity:** 1, **Weight:** 3 lb."
- name: "**[Clothes, Common](#Clothes,%20Common)**"
  desc: "— **Quantity:** 1, **Weight:** 3 lb."
- name: "**[Herbalism Kit](#Herbalism%20Kit)**"
  desc: "— **Quantity:** 1, **Weight:** 3 lb."
- name: "**[Arcane Focus](#Arcane%20Focus)**"
  desc: "— **Quantity:** 1, "
- name: "**[Crowbar](#Crowbar)**"
  desc: "— **Quantity:** 1, **Weight:** 5 lb."
- name: "**[Hammer](#Hammer)**"
  desc: "— **Quantity:** 1, **Weight:** 3 lb."
- name: "**[Piton](#Piton)**"
  desc: "— **Quantity:** 10, **Weight:** 0.25 lb."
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
- 5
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
charId:169317673
```



<iframe class="dnd-frame" src="https://www.dndbeyond.com/characters/169317673"></iframe>

### Eldritch Blast
A beam of crackling energy streaks toward a creature within range. Make a ranged spell attack against the target. On a hit, the target takes 1d10 force damage.

The spell creates more than one beam when you reach higher levels: two beams at 5th level, three beams at 11th level, and four beams at 17th level. You can direct the beams at the same target or at different ones. Make a separate attack roll for each beam.

### Hex
You place a curse on a creature that you can see within range. Until the spell ends, you deal an extra 1d6 necrotic damage to the target whenever you hit it with an attack. Also, choose one ability when you cast the spell. The target has disadvantage on ability checks made with the chosen ability.  
  
If the target drops to 0 hit points before this spell ends, you can use a bonus action on a subsequent turn of yours to curse a new creature.  
  
A remove curse cast on the target ends this spell early.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd or 4th level, you can maintain your concentration on the spell for up to 8 hours. When you use a spell slot of 5th level or higher, you can maintain your concentration on the spell for up to 24 hours.

### Misty Step
Briefly surrounded by silvery mist, you teleport up to 30 feet to an unoccupied space that you can see.

### Counterspell
You attempt to interrupt a creature in the process of casting a spell. If the creature is casting a spell of 3rd level or lower, its spell fails and has no effect. If it is casting a spell of 4th level or higher, make an ability check using your spellcasting ability. The DC equals 10 + the spell's level. On a success, the creature's spell fails and has no effect.

**At Higher Levels.** When you cast this spell using a spell slot of 4th level or higher, the interrupted spell has no effect if its level is less than or equal to the level of the spell slot you used.

### Hexblade’s Curse
Starting at 1st level, you gain the ability to place a baleful curse on someone. As a bonus action, choose one creature you can see within 30 feet of you. The target is cursed for 1 minute. The curse ends early if the target dies, you die, or you are [incapacitated](conditions.md#incapacitated). Until the curse ends, you gain the following benefits:

*   You gain a bonus to damage rolls against the cursed target. The bonus equals your proficiency bonus.
*   Any attack roll you make against the cursed target is a critical hit on a roll of 19 or 20 on the d20.
*   If the cursed target dies, you regain hit points equal to your warlock level + your Charisma modifier (minimum of 1 hit point).

You can’t use this feature again until you finish a short or long rest.

### Accursed Specter
Starting at 6th level, you can curse the soul of a person you slay, temporarily binding it to your service. When you slay a humanoid, you can cause its spirit to rise from its corpse as a [monster]specter[/monster], the statistics for which are in the _Monster Manual_. When the specter appears, it gains temporary hit points equal to half your warlock level. Roll initiative for the specter, which has its own turns. It obeys your verbal commands, and it gains a special bonus to its attack rolls equal to your Charisma modifier (minimum of +0).

The specter remains in your service until the end of your next long rest, at which point it vanishes to the afterlife.

Once you bind a specter with this feature, you can’t use the feature again until you finish a long rest.

### Quarterstaff
Proficiency with a Quarterstaff allows you to add your proficiency bonus to the attack roll for any attack you make with it.

* * *

This weapon has the following mastery property. To use this property, you must have a feature that lets you use it.

**_Topple._** If you hit a creature with this weapon, you can force the creature to make a Constitution saving throw (DC 8 plus the ability modifier used to make the attack roll and your Proficiency Bonus). On a failed save, the creature has the Prone condition.

### Armor of Agathys
A protective magical force surrounds you, manifesting as a spectral frost that covers you and your gear. You gain 5 temporary hit points for the duration. If a creature hits you with a melee attack while you have these hit points, the creature takes 5 cold damage.

**_At Higher Levels._** When you cast this spell using a spell slot of 2nd level or higher, both the temporary hit points and the cold damage increase by 5 for each slot.

### Find Familiar
You gain the service of a familiar, a spirit that takes an animal form you choose: bat, cat, crab, frog (toad), hawk, lizard, octopus, owl, poisonous snake, fish (quipper), rat, raven, sea horse, spider, or weasel. Appearing in an unoccupied space within range, the familiar has the statistics of the chosen form, though it is a celestial, fey, or fiend (your choice) instead of a beast.

Your familiar acts independently of you, but it always obeys your commands. In combat, it rolls its own initiative and acts on its own turn. A familiar can't attack, but it can take other actions as normal.

When the familiar drops to 0 hit points, it disappears, leaving behind no physical form. It reappears after you cast this spell again. As an action, you can temporarily dismiss the familiar to a pocket dimension. Alternatively, you can dismiss it forever. As an action while it is temporarily dismissed, you can cause it to reappear in any unoccupied space within 30 feet of you. Whenever the familiar drops to 0 hit points or disappears into the pocket dimension, it leaves behind in its space anything it was wearing or carrying.

While your familiar is within 100 feet of you, you can communicate with it telepathically. Additionally, as an action, you can see through your familiar's eyes and hear what it hears until the start of your next turn, gaining the benefits of any special senses that the familiar has. During this time, you are deaf and blind with regard to your own senses.

You can't have more than one familiar at a time. If you cast this spell while you already have a familiar, you instead cause it to adopt a new form. Choose one of the forms from the above list. Your familiar transforms into the chosen creature.

Finally, when you cast a spell with a range of touch, your familiar can deliver the spell as if it had cast the spell. Your familiar must be within 100 feet of you, and it must use its reaction to deliver the spell when you cast it. If the spell requires an attack roll, you use your attack modifier for the roll.

### Hex
You place a curse on a creature that you can see within range. Until the spell ends, you deal an extra 1d6 necrotic damage to the target whenever you hit it with an attack. Also, choose one ability when you cast the spell. The target has disadvantage on ability checks made with the chosen ability.  
  
If the target drops to 0 hit points before this spell ends, you can use a bonus action on a subsequent turn of yours to curse a new creature.  
  
A remove curse cast on the target ends this spell early.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd or 4th level, you can maintain your concentration on the spell for up to 8 hours. When you use a spell slot of 5th level or higher, you can maintain your concentration on the spell for up to 24 hours.

### Banishment
You attempt to send one creature that you can see within range to another plane of existence. The target must succeed on a Charisma saving throw or be banished.

If the target is native to the plane of existence you’re on, you banish the target to a harmless demiplane. While there, the target is incapacitated. The target remains there until the spell ends, at which point the target reappears in the space it left or in the nearest unoccupied space if that space is occupied.

If the target is native to a different plane of existence than the one you’re on, the target is banished with a faint popping noise, returning to its home plane. If the spell ends before 1 minute has passed, the target reappears in the space it left or in the nearest unoccupied space if that space is occupied. Otherwise, the target doesn’t return.

_**At Higher Levels.**_ When you cast this spell using a spell slot of 5th level or higher, you can target one additional creature for each slot level above 4th.

### Shadow of Moil
Flame-like shadows wreathe your body until the spell ends, causing you to become heavily obscured to others. The shadows turn dim light within 10 feet of you into darkness, and bright light in the same area to dim light.

Until the spell ends, you have resistance to radiant damage. In addition, whenever a creature within 10 feet of you hits you with an attack, the shadows lash out at that creature, dealing it 2d8 necrotic damage.

### Counterspell
You attempt to interrupt a creature in the process of casting a spell. If the creature is casting a spell of 3rd level or lower, its spell fails and has no effect. If it is casting a spell of 4th level or higher, make an ability check using your spellcasting ability. The DC equals 10 + the spell's level. On a success, the creature's spell fails and has no effect.

**At Higher Levels.** When you cast this spell using a spell slot of 4th level or higher, the interrupted spell has no effect if its level is less than or equal to the level of the spell slot you used.

### Hypnotic Pattern
You create a twisting pattern of colors that weaves through the air inside a 30-foot cube within range. The pattern appears for a moment and vanishes. Each creature in the area who sees the pattern must make a Wisdom saving throw. On a failed save, the creature becomes charmed for the duration. While charmed by this spell, the creature is incapacitated and has a speed of 0.

The spell ends for an affected creature if it takes any damage or if someone else uses an action to shake the creature out of its stupor.

### Eldritch Blast
A beam of crackling energy streaks toward a creature within range. Make a ranged spell attack against the target. On a hit, the target takes 1d10 force damage.

The spell creates more than one beam when you reach higher levels: two beams at 5th level, three beams at 11th level, and four beams at 17th level. You can direct the beams at the same target or at different ones. Make a separate attack roll for each beam.

### Mage Hand
A spectral, floating hand appears at a point you choose within range. The hand lasts for the duration or until you dismiss it as an action. The hand vanishes if it is ever more than 30 feet away from you or if you cast this spell again.

You can use your action to control the hand. You can use the hand to manipulate an object, open an unlocked door or container, stow or retrieve an item from an open container, or pour the contents out of a vial. You can move the hand up to 30 feet each time you use it.

The hand can't attack, activate magic items, or carry more than 10 pounds.

### Minor Illusion
You create a sound or an image of an object within range that lasts for the duration. The illusion also ends if you dismiss it as an action or cast this spell again.

If you create a sound, its volume can range from a whisper to a scream. It can be your voice, someone else's voice, a lion's roar, a beating of drums, or any other sound you choose. The sound continues unabated throughout the duration, or you can make discrete sounds at different times before the spell ends.

If you create an image of an object--such as a chair, muddy footprints, or a small chest--it must be no larger than a 5-foot cube. The image can't create sound, light, smell, or any other sensory effect. Physical interaction with the image reveals it to be an illusion, because things can pass through it.

If a creature uses its action to examine the sound or image, the creature can determine that it is an illusion with a successful Intelligence (Investigation) check against your spell save DC. If a creature discerns the illusion for what it is, the illusion becomes faint to the creature.

### Hold Person
Choose a humanoid that you can see within range. The target must succeed on a Wisdom saving throw or be paralyzed for the duration. At the end of each of its turns, the target can make another Wisdom saving throw. On a success, the spell ends on the target.

**At Higher Levels.** When you cast this spell using a spell slot of 3rd level or higher, you can target one additional humanoid for each slot level above 2nd. The humanoids must be within 30 feet of each other when you target them.

### Misty Step
Briefly surrounded by silvery mist, you teleport up to 30 feet to an unoccupied space that you can see.

### Hit Points
**Hit Dice:** 1d8 per warlock level  
**Hit Points at 1st Level:** 8 + your Constitution modifier  
**Hit Points at Higher Levels:** 1d8 (or 5) + your Constitution modifier per warlock level after 1st

### Proficiencies
**Armor:** Light armor  
**Weapons:** Simple weapons  
**Tools:** None  
**Saving Throws:** Wisdom, Charisma  
**Skills:** Choose two skills from Arcana, Deception, History, Intimidation, Investigation, Nature, and Religion

### Equipment
You start with the following equipment, in addition to the equipment granted by your background:

*   (a) a light crossbow and 20 bolts or (b) any simple weapon
*   (a) a component pouch or (b) an arcane focus
*   (a) a scholar’s pack or (b) a dungeoneer’s pack
*   Leather armor, any simple weapon, and two daggers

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

### Eldritch Invocations
In your study of occult lore, you have unearthed eldritch invocations, fragments of forbidden knowledge that imbue you with an abiding magical ability.

At 2nd level, you gain two eldritch invocations of your choice. Your invocation options are detailed at the end of the class description. When you gain certain warlock levels, you gain additional invocations of your choice, as shown in the Invocations Known column of the Warlock table.

Additionally, when you gain a level in this class, you can choose one of the invocations you know and replace it with another invocation that you could learn at that level.

If an eldritch invocation has prerequisites, you must meet them to learn it. You can learn the invocation at the same time that you meet its prerequisites. A level prerequisite refers to your level in this class.

### Agonizing Blast
_Prerequisite: eldritch blast cantrip_

When you cast eldritch blast, add your Charisma modifier to the damage it deals on a hit.

### Repelling Blast
_Prerequisite: eldritch blast cantrip_

When you hit a creature with eldritch blast, you can push the creature up to 10 feet away from you in a straight line.

### Voice of the Chain Master
_Prerequisite: Pact of the Chain feature_

You can communicate telepathically with your familiar and perceive through your familiar’s senses as long as you are on the same plane of existence. Additionally, while perceiving through your familiar’s senses, you can also speak through your familiar in your own voice, even if your familiar is normally incapable of speech.

### Grasp of Hadar
_Prerequisite: eldritch blast cantrip_

Once on each of your turns when you hit a creature with your eldritch blast, you can move that creature in a straight line 10 feet closer to you.

### Pact Boon
At 3rd level, your otherworldly patron bestows a gift upon you for your loyal service. You gain one of the following features of your choice.

### Pact of the Chain
You learn the find familiar spell and can cast it as a ritual. The spell doesn’t count against your number of spells known.

When you cast the spell, you can choose one of the normal forms for your familiar or one of the following special forms: imp, pseudodragon, quasit, or sprite.

Additionally, when you take the Attack action, you can forgo one of your own attacks to allow your familiar to make one attack with its reaction.

### Ability Score Improvement
When you reach 8th level, and again at 12th, 16th, and 19th level, you can increase one ability score of your choice by 2, or you can increase two ability scores of your choice by 1. As normal, you can’t increase an ability score above 20 using this feature.

Using the optional feats rule, you can forgo taking this feature to take a feat of your choice instead.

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

### Accursed Specter
Starting at 6th level, you can curse the soul of a person you slay, temporarily binding it to your service. When you slay a humanoid, you can cause its spirit to rise from its corpse as a specter, the statistics for which are in the _[Monster Manual](https://www.dndbeyond.com/sources/mm "Monster Manual")_. When the specter appears, it gains temporary hit points equal to half your warlock level. Roll initiative for the specter, which has its own turns. It obeys your verbal commands, and it gains a special bonus to its attack rolls equal to your Charisma modifier (minimum of +0).

The specter remains in your service until the end of your next long rest, at which point it vanishes to the afterlife.

Once you bind a specter with this feature, you can’t use the feature again until you finish a long rest.

### Ability Score Increase
Your Charisma score increases by 2, and two other ability scores of your choice increase by 1.

### Age
Half-elves mature at the same rate humans do and reach adulthood around the age of 20. They live much longer than humans, however, often exceeding 180 years.

### Size
Half-elves are about the same size as humans, ranging from 5 to 6 feet tall. Your size is Medium.

### Speed
Your base walking speed is 30 feet.

### Darkvision
Thanks to your elf blood, you have superior vision in dark and dim conditions. You can see in dim light within 60 feet of you as if it were bright light, and in darkness as if it were dim light. You can’t discern color in darkness, only shades of gray.

### Fey Ancestry
You have advantage on saving throws against being charmed, and magic can’t put you to sleep.

### Skill Versatility
You gain proficiency in two skills of your choice.

### Languages
You can speak, read, and write Common, Elvish, and one extra language of your choice.

### Elven Accuracy
The accuracy of elves is legendary, especially that of elf archers and spellcasters. You have uncanny aim with attacks that rely on precision rather than brute force. You gain the following benefits:

*   Increase your Dexterity, Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.
*   Whenever you have advantage on an attack roll using Dexterity, Intelligence, Wisdom, or Charisma, you can reroll one of the dice once.

### Leather
The breastplate and shoulder protectors of this armor are made of leather that has been stiffened by being boiled in oil. The rest of the armor is made of softer and more flexible materials.

### Dagger
Proficiency with a Dagger allows you to add your proficiency bonus to the attack roll for any attack you make with it.

* * *

This weapon has the following mastery property. To use this property, you must have a feature that lets you use it.

**_Nick._** When you make the extra attack of the Light property, you can make it as part of the Attack action instead of as a Bonus Action. You can make this extra attack only once per turn.

### Dagger
Proficiency with a Dagger allows you to add your proficiency bonus to the attack roll for any attack you make with it.

* * *

This weapon has the following mastery property. To use this property, you must have a feature that lets you use it.

**_Nick._** When you make the extra attack of the Light property, you can make it as part of the Attack action instead of as a Bonus Action. You can make this extra attack only once per turn.

### Quarterstaff
Proficiency with a Quarterstaff allows you to add your proficiency bonus to the attack roll for any attack you make with it.

* * *

This weapon has the following mastery property. To use this property, you must have a feature that lets you use it.

**_Topple._** If you hit a creature with this weapon, you can force the creature to make a Constitution saving throw (DC 8 plus the ability modifier used to make the attack roll and your Proficiency Bonus). On a failed save, the creature has the Prone condition.

### Crossbow, Light
Proficiency with a Light Crossbow allows you to add your proficiency bonus to the attack roll for any attack you make with it.

* * *

This weapon has the following mastery property. To use this property, you must have a feature that lets you use it.

_**Slow.**_ If you hit a creature with this weapon and deal damage to it, you can reduce its Speed by 10 feet until the start of your next turn. If the creature is hit more than once by weapons that have this property, the Speed reduction doesn’t exceed 10 feet.

### Crossbow Bolts
Crossbow bolts are used with a weapon that has the ammunition property to make a ranged attack. Each time you attack with the weapon, you expend one piece of ammunition. Drawing the ammunition from a quiver, case, or other container is part of the attack (you need a free hand to load a one-handed weapon). At the end of the battle, you can recover half your expended ammunition by taking a minute to search the battlefield.

### Backpack
A backpack is a leather pack carried on the back, typically with straps to secure it. A backpack can hold 1 cubic foot/ 30 pounds of gear.

You can also strap items, such as a bedroll or a coil of rope, to the outside of a backpack.

### Blanket
A thick, quilted, blanket made to keep you warm in cold weather.

### Clothes, Common
This set of clothes could consist of a loose shirt and baggy breeches, or a loose shirt and skirt or overdress. Cloth wrappings are used for shoes.

### Herbalism Kit
This kit contains a variety of instruments such as clippers, mortar and pestle, and pouches and vials used by herbalists to create remedies and potions. Proficiency with this kit lets you add your proficiency bonus to any ability checks you make to identify or apply herbs. Also, proficiency with this kit is required to create antitoxin and any potion of healing.

### Arcane Focus
An arcane focus is a special item designed to channel the power of arcane spells. A sorcerer, warlock, or wizard can use such an item as a spellcasting focus, as described in the [Spellcasting](https://www.dndbeyond.com/compendium/rules/basic-rules/spellcasting#MaterialM) section.

### Crowbar
Using a crowbar grants advantage to Strength checks where the crowbar's leverage can be applied.

### Hammer
This one-handed hammer with an iron head is useful for pounding pitons into a wall.

### Piton
When a wall doesn’t offer handholds and footholds, you can make your own. A piton is a steel spike with an eye through which you can loop a rope.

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

