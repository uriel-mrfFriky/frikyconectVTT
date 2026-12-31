// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { SheetView } from '../../../online-client/sheetView.mts';

describe('play panel on the player sheet', () => {
  it('shows the numbers and asks the GM for each change', () => {
    const sent: unknown[] = [];
    const make = (tag = 'div') => document.body.appendChild(document.createElement(tag));
    const body = make();
    const view = new SheetView({
      panel: make(), body, tabs: make(), closeButton: make('button') as HTMLButtonElement, toggleButton: make('button') as HTMLButtonElement,
      onRoll: () => true, onPlay: (_token, action) => { sent.push(action); return true; },
    });
    view.receive([{ tokenId: 'hero', name: 'Hero', resources: [], sheet: null, play: {
      level: 8, resources: [], death: { success: 0, failure: 0 }, bonuses: [],
      hp: { current: 40, max: 56, temp: 0 }, slots: [{ index: 0, name: '1st Level', max: 4, used: 4 }], hitDice: [],
      spells: [{ index: 0, name: 'Eldritch Blast', attack: '+7', damage: '1d10' }],
    } }]);
    view.setOpen(true);
    expect(body.textContent).toContain('Hit points 40 / 56');
    const button = (label: string) => [...body.querySelectorAll('button')].find((b) => (b.getAttribute('aria-label') ?? b.textContent) === label)!;
    expect(button('Use 1st Level').disabled).toBe(true);
    button('Recover 1st Level').click();
    button('Damage').click();
    button('Eldritch Blast damage').click();
    expect(sent).toEqual([{ kind: 'slot', index: 0, delta: -1 }, { kind: 'hp', delta: -1 }, { kind: 'spell', index: 0, part: 'damage' }]);
    view.dispose();
  });
});
