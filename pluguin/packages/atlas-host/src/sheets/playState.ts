/**
 * What a player spends and recovers during play (hit points, spell slots, hit dice) and the spells they can roll, read
 * from and written to the character note's frontmatter. Offered for notes whose author opted in with `connect-editable`.
 * Every change is relative to what the note says now, so two changes in a row never overwrite each other.
 */
export interface PlayPool { index: number; name: string; max: number; used: number }
export interface PlaySpell { index: number; name: string; attack?: string; damage?: string }
export interface PlayResource { index: number; name: string; max: number; used: number; recharge: 'short' | 'long' }
export interface PlayBonus { key: string; label: string; value: number }
export interface PlayState {
  level: number;
  /** Class features with limited uses, which the player adds themselves. */
  resources: PlayResource[];
  death: { success: number; failure: number };
  /** Save and skill bonuses and the spell numbers, as the sheet rolls them. */
  bonuses: PlayBonus[];
  hp: { current: number; max: number; temp: number };
  slots: PlayPool[];
  hitDice: PlayPool[];
  spells: PlaySpell[];
}
export type PlayAction =
  | { kind: 'hp'; delta: number }
  | { kind: 'temp'; value: number }
  | { kind: 'slot' | 'hitdie'; index: number; delta: 1 | -1 }
  | { kind: 'long-rest' | 'short-rest' }
  | { kind: 'level-up'; hp: number; die: number }
  | { kind: 'pool-max'; pool: 'slot' | 'hitdie'; index: number; value: number }
  | { kind: 'spell-add'; name: string; attack: string; damage: string }
  | { kind: 'spell-remove'; index: number }
  | { kind: 'resource-add'; name: string; max: number; recharge: 'short' | 'long' }
  | { kind: 'resource-remove'; index: number }
  | { kind: 'resource'; index: number; delta: 1 | -1 }
  | { kind: 'death'; which: 'success' | 'failure'; value: number }
  | { kind: 'bonus'; key: string; value: number }
  | { kind: 'spell'; index: number; part: 'attack' | 'damage' };

const MAX_POOLS = 12;
const MAX_SPELLS = 64;
const FORMULA = /^(?:[+-]\d{1,3}|\d{0,2}d\d{1,3}(?:\s*[+-]\s*\d{1,3})?)$/;

type Note = Record<string, unknown>;
const isObject = (value: unknown): value is Note => !!value && typeof value === 'object' && !Array.isArray(value);
const whole = (value: unknown, max = 9999): number | null =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= max ? value : null;

function pools(list: unknown): PlayPool[] {
  if (!Array.isArray(list)) return [];
  const found: PlayPool[] = [];
  list.forEach((item, index) => {
    if (!isObject(item) || typeof item.name !== 'string') return;
    const max = whole(item.max, 99);
    // A slot level or hit die with none yet is kept: levelling up raises it.
    if (max === null || found.length >= MAX_POOLS) return;
    found.push({ index, name: item.name.slice(0, 60), max, used: Math.min(max, whole(item.used, 99) ?? 0) });
  });
  return found;
}

const MAX_RESOURCES = 24;
const MAX_BONUSES = 32;
const BONUS_KEY = /^(?:[a-z_]{2,30}_override|spell_save_dc|spell_attack_bonus)$/;
const signedText = (value: number): string => (value >= 0 ? `+${value}` : String(value));
/** The number a bonus starts with (`"+1 dis"` is 1); what follows it is kept when it changes. */
const bonusParts = (value: unknown): { value: number; rest: string } | null => {
  const match = /^\s*([+-]?\d{1,2})(.*)$/.exec(typeof value === 'number' ? String(value) : typeof value === 'string' ? value : '');
  return match ? { value: Number(match[1]), rest: match[2]! } : null;
};
function bonusesOf(front: Note): PlayBonus[] {
  return Object.keys(front).filter((key) => BONUS_KEY.test(key)).flatMap((key) => {
    const parts = bonusParts(front[key]);
    const label = key.replace(/_override$/, '').replace(/_save$/, ' save').replace(/_/g, ' ');
    return parts ? [{ key, label, value: parts.value }] : [];
  }).slice(0, MAX_BONUSES);
}
function resourcesOf(list: unknown): PlayResource[] {
  if (!Array.isArray(list)) return [];
  const found: PlayResource[] = [];
  list.forEach((item, index) => {
    if (!isObject(item) || typeof item.name !== 'string' || found.length >= MAX_RESOURCES) return;
    const max = whole(item.max, 99);
    if (!max) return;
    found.push({ index, name: item.name.slice(0, 60), max, used: Math.min(max, whole(item.used, 99) ?? 0), recharge: item.recharge === 'short' ? 'short' : 'long' });
  });
  return found;
}
const proficiency = (level: number): number => 2 + Math.floor((Math.max(1, level) - 1) / 4);

/** `**[Eldritch Blast](#Eldritch%20Blast)**` reads as `Eldritch Blast`. */
const plainName = (name: string): string => name.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*|&nbsp;/g, '').trim().slice(0, 80);
const formula = (value: unknown): string | undefined => {
  const text = typeof value === 'number' ? String(value) : typeof value === 'string' ? value.trim() : '';
  return FORMULA.test(text) ? text : undefined;
};

function spellsOf(list: unknown): PlaySpell[] {
  if (!Array.isArray(list)) return [];
  const found: PlaySpell[] = [];
  list.forEach((item, index) => {
    if (!isObject(item) || typeof item.name !== 'string' || found.length >= MAX_SPELLS) return;
    const name = plainName(item.name);
    if (!name) return;
    const attack = formula(item.attack);
    const damage = formula(item.damage);
    found.push({ index, name, ...(attack ? { attack } : {}), ...(damage ? { damage } : {}) });
  });
  return found;
}

export function readPlayState(front: Note): PlayState | undefined {
  if (!Array.isArray(front['connect-editable'])) return undefined;
  const max = whole(front.hp);
  if (max === null) return undefined;
  const death = isObject(front.connect_death) ? front.connect_death : {};
  return {
    level: whole(front.level, 20) ?? 1,
    resources: resourcesOf(front.connect_resources),
    death: { success: whole(death.success, 3) ?? 0, failure: whole(death.failure, 3) ?? 0 },
    bonuses: bonusesOf(front),
    hp: { current: whole(front.hp_current) ?? max, max, temp: whole(front.hp_temp) ?? 0 },
    slots: pools(front.slots),
    hitDice: pools(front.hit_dice_pool),
    spells: spellsOf(front.spellcasting),
  };
}

const text = (value: unknown, length: number): value is string => typeof value === 'string' && value.trim().length <= length && value.length <= length;
const optionalFormula = (value: unknown): boolean => value === '' || formula(value) !== undefined;

export function isPlayAction(value: unknown): value is PlayAction {
  if (!isObject(value)) return false;
  switch (value.kind) {
    case 'hp': return typeof value.delta === 'number' && Number.isInteger(value.delta) && value.delta !== 0 && Math.abs(value.delta) <= 999;
    case 'temp': return whole(value.value, 999) !== null;
    case 'slot':
    case 'hitdie': return whole(value.index, 99) !== null && (value.delta === 1 || value.delta === -1);
    case 'long-rest':
    case 'short-rest': return true;
    case 'level-up': return (whole(value.hp, 99) ?? 0) >= 1 && whole(value.die, 99) !== null;
    case 'pool-max': return (value.pool === 'slot' || value.pool === 'hitdie') && whole(value.index, 99) !== null && whole(value.value, 99) !== null;
    case 'spell-add': return text(value.name, 80) && value.name !== '' && optionalFormula(value.attack) && optionalFormula(value.damage);
    case 'spell-remove': return whole(value.index, 999) !== null;
    case 'resource-add': return text(value.name, 60) && value.name !== '' && (whole(value.max, 99) ?? 0) >= 1 && (value.recharge === 'short' || value.recharge === 'long');
    case 'resource-remove': return whole(value.index, 99) !== null;
    case 'resource': return whole(value.index, 99) !== null && (value.delta === 1 || value.delta === -1);
    case 'death': return (value.which === 'success' || value.which === 'failure') && whole(value.value, 3) !== null;
    case 'bonus': return typeof value.key === 'string' && BONUS_KEY.test(value.key) && typeof value.value === 'number' && Number.isInteger(value.value) && Math.abs(value.value) <= 40;
    case 'spell': return whole(value.index, 999) !== null && (value.part === 'attack' || value.part === 'damage');
    default: return false;
  }
}

/**
 * Changes the note's frontmatter as `action` asks; false when there is nothing to change. `hp` is the token's own health
 * where it has one, so damage the GM dealt on the map counts. A spell roll changes nothing here.
 */
export function applyPlayAction(front: Note, action: PlayAction, hp?: { current: number; max: number }): boolean {
  const state = readPlayState(front);
  if (!state || action.kind === 'spell') return false;
  const max = hp?.max ?? state.hp.max;
  const current = hp?.current ?? state.hp.current;
  switch (action.kind) {
    case 'hp': {
      // Damage takes temporary hit points first; healing never passes the maximum.
      const absorbed = action.delta < 0 ? Math.min(state.hp.temp, -action.delta) : 0;
      front.hp_temp = state.hp.temp - absorbed;
      front.hp_current = Math.max(0, Math.min(max, current + action.delta + absorbed));
      // Back on their feet: the death saves start over.
      if (current === 0 && action.delta > 0) front.connect_death = { success: 0, failure: 0 };
      return true;
    }
    case 'temp':
      front.hp_temp = action.value;
      return true;
    case 'slot':
    case 'hitdie': {
      const pool = (action.kind === 'slot' ? state.slots : state.hitDice).find((entry) => entry.index === action.index);
      if (!pool) return false;
      const used = pool.used + action.delta;
      if (used < 0 || used > pool.max) return false;
      const list = front[action.kind === 'slot' ? 'slots' : 'hit_dice_pool'] as Note[];
      list[pool.index]!.used = used;
      return true;
    }
    case 'long-rest': {
      front.hp_current = max;
      front.hp_temp = 0;
      for (const pool of state.slots) (front.slots as Note[])[pool.index]!.used = 0;
      for (const resource of state.resources) (front.connect_resources as Note[])[resource.index]!.used = 0;
      front.connect_death = { success: 0, failure: 0 };
      // Half of all hit dice come back, at least one (5e).
      let back = Math.max(1, Math.floor(state.hitDice.reduce((sum, pool) => sum + pool.max, 0) / 2));
      for (const pool of state.hitDice) {
        const recovered = Math.min(pool.used, back);
        (front.hit_dice_pool as Note[])[pool.index]!.used = pool.used - recovered;
        back -= recovered;
      }
      return true;
    }
    case 'short-rest':
      for (const resource of state.resources) if (resource.recharge === 'short') (front.connect_resources as Note[])[resource.index]!.used = 0;
      return true;
    case 'level-up': {
      const die = state.hitDice.find((pool) => pool.index === action.die);
      if (!die || state.level >= 20 || max + action.hp > 9999) return false;
      (front.hit_dice_pool as Note[])[die.index]!.max = die.max + 1;
      front.level = state.level + 1;
      front.hp = max + action.hp;
      front.hp_current = current + action.hp;
      const gain = proficiency(state.level + 1) - proficiency(state.level);
      if (gain > 0) raiseProficiency(front, proficiency(state.level + 1), gain);
      return true;
    }
    case 'pool-max': {
      const pool = (action.pool === 'slot' ? state.slots : state.hitDice).find((entry) => entry.index === action.index);
      if (!pool) return false;
      const item = (front[action.pool === 'slot' ? 'slots' : 'hit_dice_pool'] as Note[])[pool.index]!;
      item.max = action.value;
      item.used = Math.min(pool.used, action.value);
      return true;
    }
    case 'spell-add': {
      const list = Array.isArray(front.spellcasting) ? front.spellcasting as unknown[] : [];
      if (list.length >= MAX_SPELLS) return false;
      front.spellcasting = [...list, { name: action.name.trim(), attack: action.attack, damage: action.damage }];
      return true;
    }
    case 'spell-remove': {
      if (!state.spells.some((spell) => spell.index === action.index)) return false;
      (front.spellcasting as unknown[]).splice(action.index, 1);
      return true;
    }
    case 'resource-add': {
      const list = Array.isArray(front.connect_resources) ? front.connect_resources as unknown[] : [];
      if (list.length >= MAX_RESOURCES) return false;
      front.connect_resources = [...list, { name: action.name.trim(), max: action.max, used: 0, recharge: action.recharge }];
      return true;
    }
    case 'resource-remove':
    case 'resource': {
      const resource = state.resources.find((entry) => entry.index === action.index);
      if (!resource) return false;
      const list = front.connect_resources as Note[];
      if (action.kind === 'resource-remove') list.splice(resource.index, 1);
      else {
        const used = resource.used + action.delta;
        if (used < 0 || used > resource.max) return false;
        list[resource.index]!.used = used;
      }
      return true;
    }
    case 'death':
      front.connect_death = { ...state.death, [action.which]: action.value };
      return true;
    case 'bonus': {
      const parts = bonusParts(front[action.key]);
      if (!parts) return false;
      front[action.key] = action.key === 'spell_save_dc' ? action.value : signedText(action.value) + parts.rest;
      return true;
    }
  }
}

/** The proficiency bonus went up: every number that counts it goes up with it (twice for expertise). */
function raiseProficiency(front: Note, bonus: number, gain: number): void {
  for (const key of ['pb', 'proficiency_bonus']) if (key in front) front[key] = signedText(bonus);
  const raise = (key: string, by: number): void => {
    const parts = bonusParts(front[key]);
    if (parts) front[key] = key === 'spell_save_dc' ? parts.value + by : signedText(parts.value + by) + parts.rest;
  };
  for (const key of Object.keys(front)) {
    if (!key.endsWith('_prof')) continue;
    const times = front[key] === '◈' ? 2 : front[key] === '◆' ? 1 : 0;
    if (times) raise(`${key.slice(0, -'_prof'.length)}_override`, gain * times);
  }
  raise('spell_save_dc', gain);
  raise('spell_attack_bonus', gain);
}

export function isPlayState(value: unknown): value is PlayState {
  if (!isObject(value) || !isObject(value.hp)) return false;
  const { current, max, temp } = value.hp;
  const pool = (item: unknown): boolean => isObject(item) && typeof item.name === 'string' && item.name.length <= 60
    && whole(item.index, 99) !== null && whole(item.max, 99) !== null && whole(item.used, 99) !== null;
  const { death, resources, bonuses } = value;
  if (whole(value.level, 20) === null || !isObject(death) || whole(death.success, 3) === null || whole(death.failure, 3) === null) return false;
  if (!Array.isArray(resources) || resources.length > MAX_RESOURCES || !resources.every((item) => pool(item) && ['short', 'long'].includes((item as Note).recharge as string))) return false;
  if (!Array.isArray(bonuses) || bonuses.length > MAX_BONUSES || !bonuses.every((item) => isObject(item) && typeof item.key === 'string' && BONUS_KEY.test(item.key)
    && text(item.label, 40) && typeof item.value === 'number' && Number.isInteger(item.value))) return false;
  return whole(current) !== null && whole(max) !== null && whole(temp) !== null
    && Array.isArray(value.slots) && value.slots.length <= MAX_POOLS && value.slots.every(pool)
    && Array.isArray(value.hitDice) && value.hitDice.length <= MAX_POOLS && value.hitDice.every(pool)
    && Array.isArray(value.spells) && value.spells.length <= MAX_SPELLS && value.spells.every((spell) => isObject(spell)
      && whole(spell.index, 999) !== null && typeof spell.name === 'string' && spell.name.length <= 80
      && (spell.attack === undefined || formula(spell.attack) !== undefined)
      && (spell.damage === undefined || formula(spell.damage) !== undefined));
}
