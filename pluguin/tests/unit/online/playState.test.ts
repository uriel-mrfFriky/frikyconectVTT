import { describe, expect, it } from 'vitest';
import { applyPlayAction, isPlayState, readPlayState } from '../../../packages/atlas-host/src/sheets/playState';
import { decodeControl } from '../../../src/app/online/protocol';

const note = () => ({
  'connect-editable': ['name'], hp: 56, hp_current: 40, hp_temp: 5,
  slots: [{ name: '1st Level', max: 4, used: 4 }, { name: '3rd Level', max: 0, used: 0 }],
  hit_dice_pool: [{ name: 'Paladin (d10)', max: 6, used: 5 }],
  spellcasting: [{ name: '**[Eldritch Blast](#Eldritch%20Blast)** ', attack: '+7', damage: '1d10' }, { name: 'Mage Hand', attack: '', damage: null }],
});

describe('play state', () => {
  it('reads only opted-in notes, with plain spell names and existing pools', () => {
    expect(readPlayState({ hp: 10 })).toBeUndefined();
    const state = readPlayState(note())!;
    expect(isPlayState(state)).toBe(true);
    expect(state.slots).toEqual([{ index: 0, name: '1st Level', max: 4, used: 4 }, { index: 1, name: '3rd Level', max: 0, used: 0 }]);
    expect(state.spells).toEqual([{ index: 0, name: 'Eldritch Blast', attack: '+7', damage: '1d10' }, { index: 1, name: 'Mage Hand' }]);
  });
  it('takes damage from temporary hit points first and heals up to the maximum', () => {
    const front = note();
    applyPlayAction(front, { kind: 'hp', delta: -8 });
    expect([front.hp_current, front.hp_temp]).toEqual([37, 0]);
    applyPlayAction(front, { kind: 'hp', delta: 999 });
    expect(front.hp_current).toBe(56);
  });
  it('counts from the token health when the map has one', () => {
    const front = note();
    applyPlayAction(front, { kind: 'hp', delta: 2 }, { current: 10, max: 56 });
    expect(front.hp_current).toBe(12);
  });
  it('never spends more than there is and recovers on a long rest', () => {
    const front = note();
    expect(applyPlayAction(front, { kind: 'slot', index: 0, delta: 1 })).toBe(false);
    expect(applyPlayAction(front, { kind: 'long-rest' })).toBe(true);
    expect([front.hp_current, front.slots[0]!.used, front.hit_dice_pool[0]!.used]).toEqual([56, 0, 2]);
  });
  it('levels up without D&D Beyond: hit points, hit dice and proficiency', () => {
    const front = { ...note(), level: 8, pb: '+3', arcana_prof: '◆', arcana_override: '+2 ', stealth_prof: '◇', stealth_override: '+1 dis', spell_save_dc: 15 };
    expect(applyPlayAction(front, { kind: 'level-up', hp: 7, die: 0 })).toBe(true);
    expect([front.level, front.hp, front.hp_current, front.hit_dice_pool[0]!.max]).toEqual([9, 63, 47, 7]);
    expect([front.pb, front.arcana_override, front.stealth_override, front.spell_save_dc]).toEqual(['+4', '+3 ', '+1 dis', 16]);
  });
  it('adds and spends spells and resources the player names', () => {
    const front: Record<string, unknown> = note();
    applyPlayAction(front, { kind: 'resource-add', name: 'Channel Divinity', max: 1, recharge: 'short' });
    applyPlayAction(front, { kind: 'resource', index: 0, delta: 1 });
    applyPlayAction(front, { kind: 'short-rest' });
    applyPlayAction(front, { kind: 'spell-add', name: 'Shield', attack: '', damage: '' });
    applyPlayAction(front, { kind: 'spell-remove', index: 1 });
    applyPlayAction(front, { kind: 'pool-max', pool: 'slot', index: 1, value: 2 });
    const state = readPlayState(front)!;
    expect(state.resources[0]!.used).toBe(0);
    expect(state.spells.map((spell) => spell.name)).toEqual(['Eldritch Blast', 'Shield']);
    expect(state.slots[1]!.max).toBe(2);
    expect(isPlayState(state)).toBe(true);
  });
  it('accepts only well-formed messages', () => {
    const send = (action: unknown) => decodeControl(JSON.stringify({ v: 1, type: 'sheet-play', tokenId: 'hero', action })).kind;
    expect(send({ kind: 'slot', index: 0, delta: 1 })).toBe('message');
    expect(send({ kind: 'hp', delta: 1.5 })).not.toBe('message');
    expect(send({ kind: 'slot', index: 0, delta: 5 })).not.toBe('message');
  });
});
