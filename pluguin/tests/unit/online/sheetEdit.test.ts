import { describe, expect, it } from 'vitest';
import { editableFields, isSheetEdit } from '../../../packages/atlas-host/src/sheets/sheetEdit';
import { decodeControl } from '../../../src/app/online/protocol';

describe('character sheet editing', () => {
  it('includes only selected existing fields and preserves their values', () => {
    expect(editableFields({
      'connect-editable': ['name', 'stats', 'spells', 'hp'],
      stats: [10, 12, 14, 10, 10, 8], spells: ['Light'], hp: 20, secret: 'GM',
    }, 'Hero')).toEqual({ name: 'Hero', hp: 20, stats: [10, 12, 14, 10, 10, 8], spells: ['Light'] });
    expect(editableFields({ name: 'Hero' }, 'Hero')).toBeUndefined();
  });
  it('accepts edits with matching fields and rejects malformed values', () => {
    const edit = { base: { hp: 20, spells: ['Light'] }, values: { hp: 22, spells: ['Light', 'Shield'] } };
    expect(isSheetEdit(edit)).toBe(true);
    expect(decodeControl(JSON.stringify({ v: 1, type: 'sheet-edit', tokenId: 'hero', edit })).kind).toBe('message');
    expect(isSheetEdit({ base: { hp: 20 }, values: { name: 'Other' } })).toBe(false);
    expect(isSheetEdit({ base: { stats: [10, 10, 10, 10, 10, 10] }, values: { stats: [99] } })).toBe(false);
  });
  it('does not flatten complex entries', () => {
    expect(editableFields({ 'connect-editable': ['actions'], actions: [{ name: 'A', desc: 'B', extra: 1 }] }, 'Hero')).toBeUndefined();
  });
});
