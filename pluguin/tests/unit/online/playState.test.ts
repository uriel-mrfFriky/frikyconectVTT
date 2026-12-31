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
    expect(state.slots).toEqual([{ index: 0, name: '1st Level', max: 4, used: 4 }]);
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
  it('accepts only well-formed messages', () => {
    const send = (action: unknown) => decodeControl(JSON.stringify({ v: 1, type: 'sheet-play', tokenId: 'hero', action })).kind;
    expect(send({ kind: 'slot', index: 0, delta: 1 })).toBe('message');
    expect(send({ kind: 'hp', delta: 1.5 })).not.toBe('message');
    expect(send({ kind: 'slot', index: 0, delta: 5 })).not.toBe('message');
  });
});
