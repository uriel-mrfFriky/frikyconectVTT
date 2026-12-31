/**
 * What a player spends and recovers during play (hit points, spell slots, hit dice) and the spells they can roll, read
 * from and written to the character note's frontmatter. Offered for notes whose author opted in with `connect-editable`.
 * Every change is relative to what the note says now, so two changes in a row never overwrite each other.
 */
export interface PlayPool { index: number; name: string; max: number; used: number }
export interface PlaySpell { index: number; name: string; attack?: string; damage?: string }
export interface PlayState {
  hp: { current: number; max: number; temp: number };
  slots: PlayPool[];
  hitDice: PlayPool[];
  spells: PlaySpell[];
}
export type PlayAction =
  | { kind: 'hp'; delta: number }
  | { kind: 'temp'; value: number }
  | { kind: 'slot' | 'hitdie'; index: number; delta: 1 | -1 }
  | { kind: 'long-rest' }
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
    if (!max || found.length >= MAX_POOLS) return;
    found.push({ index, name: item.name.slice(0, 60), max, used: Math.min(max, whole(item.used, 99) ?? 0) });
  });
  return found;
}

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
  return {
    hp: { current: whole(front.hp_current) ?? max, max, temp: whole(front.hp_temp) ?? 0 },
    slots: pools(front.slots),
    hitDice: pools(front.hit_dice_pool),
    spells: spellsOf(front.spellcasting),
  };
}

export function isPlayAction(value: unknown): value is PlayAction {
  if (!isObject(value)) return false;
  switch (value.kind) {
    case 'hp': return typeof value.delta === 'number' && Number.isInteger(value.delta) && value.delta !== 0 && Math.abs(value.delta) <= 999;
    case 'temp': return whole(value.value, 999) !== null;
    case 'slot':
    case 'hitdie': return whole(value.index, 99) !== null && (value.delta === 1 || value.delta === -1);
    case 'long-rest': return true;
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
      // Half of all hit dice come back, at least one (5e).
      let back = Math.max(1, Math.floor(state.hitDice.reduce((sum, pool) => sum + pool.max, 0) / 2));
      for (const pool of state.hitDice) {
        const recovered = Math.min(pool.used, back);
        (front.hit_dice_pool as Note[])[pool.index]!.used = pool.used - recovered;
        back -= recovered;
      }
      return true;
    }
  }
}

export function isPlayState(value: unknown): value is PlayState {
  if (!isObject(value) || !isObject(value.hp)) return false;
  const { current, max, temp } = value.hp;
  const pool = (item: unknown): boolean => isObject(item) && typeof item.name === 'string' && item.name.length <= 60
    && whole(item.index, 99) !== null && whole(item.max, 99) !== null && whole(item.used, 99) !== null;
  return whole(current) !== null && whole(max) !== null && whole(temp) !== null
    && Array.isArray(value.slots) && value.slots.length <= MAX_POOLS && value.slots.every(pool)
    && Array.isArray(value.hitDice) && value.hitDice.length <= MAX_POOLS && value.hitDice.every(pool)
    && Array.isArray(value.spells) && value.spells.length <= MAX_SPELLS && value.spells.every((spell) => isObject(spell)
      && whole(spell.index, 999) !== null && typeof spell.name === 'string' && spell.name.length <= 80
      && (spell.attack === undefined || formula(spell.attack) !== undefined)
      && (spell.damage === undefined || formula(spell.damage) !== undefined));
}
