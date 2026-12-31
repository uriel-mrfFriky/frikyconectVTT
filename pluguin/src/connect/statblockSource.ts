/**
 * The stat block a token links, read as Atlas reads it (`linkedCreatures` in `packages/atlas-host/src/sheets`, shared
 * with Tabletop), and each note's card as Atlas draws it (`statblockCards.ts`): what players see where their page can
 * show it, unless its template hides fields from players.
 */
import { TFile, type App, type EventRef } from 'obsidian';
import { editableFields, isSheetEdit, type EditableSheet, type SheetEdit } from '../../packages/atlas-host/src/sheets/sheetEdit';
import type { Character } from '@atlas-vtt/api-types';
import { applyPlayAction, isPlayAction, readPlayState, type PlayAction, type PlayState } from '../../packages/atlas-host/src/sheets/playState';
import { tokenHealth } from './stockAtlas';
import type { StatblockSource } from '../app/online/atlas/toolParts';
import { linkedCreatures, notePath } from '../../packages/atlas-host/src/sheets/linkedCreature';
import { templateHidesFields } from '../../packages/atlas-host/src/sheets/templateSheets';
import { captureCard, cardKey, cardKeyParts, StatblockCards } from './statblockCards';

export function obsidianStatblocks(app: App): StatblockSource {
  const listeners = new Set<() => void>();
  const notify = (): void => listeners.forEach((listener) => listener());
  const cards = new StatblockCards((key) => {
    const { notePath: path, art } = cardKeyParts(key);
    return captureCard(app, path, art);
  }, notify);
  const linked = linkedCreatures(app, {
    label: 'Atlas VTT Connect',
    onTemplatesRead: () => {
      cards.forget();
      notify();
    },
  });
  return {
    editable(token: Character): EditableSheet | undefined {
      const path = typeof token.statblockPath === 'string' ? notePath(token.statblockPath) : '';
      const file = path ? app.vault.getAbstractFileByPath(path) : null;
      if (!(file instanceof TFile)) return undefined;
      const front = app.metadataCache.getFileCache(file)?.frontmatter as Record<string, unknown> | undefined;
      return front ? editableFields(front, file.basename) : undefined;
    },
    async edit(token: Character, change: SheetEdit): Promise<boolean> {
      const path = typeof token.statblockPath === 'string' ? notePath(token.statblockPath) : '';
      const file = path ? app.vault.getAbstractFileByPath(path) : null;
      if (!(file instanceof TFile) || !isSheetEdit(change)) return false;
      let saved = false;
      await app.fileManager.processFrontMatter(file, (front: Record<string, unknown>) => {
        const current = editableFields(front, file.basename);
        if (!current || Object.keys(change.base).some(key =>
          !(key in current) || JSON.stringify(current[key as keyof EditableSheet]) !== JSON.stringify(change.base[key as keyof EditableSheet]))) return;
        Object.assign(front, change.values);
        saved = true;
      });
      return saved;
    },
    play(token: Character): PlayState | undefined {
      const path = typeof token.statblockPath === 'string' ? notePath(token.statblockPath) : '';
      const file = path ? app.vault.getAbstractFileByPath(path) : null;
      if (!(file instanceof TFile)) return undefined;
      const front = app.metadataCache.getFileCache(file)?.frontmatter as Record<string, unknown> | undefined;
      const state = front ? readPlayState(front) : undefined;
      // Damage the GM deals on the map is on the token, not in the note: the token's health is the one shown.
      const health = state && tokenHealth(app, token.id);
      return state && health ? { ...state, hp: { ...state.hp, current: health.current, max: health.max } } : state;
    },
    async act(token: Character, action: PlayAction): Promise<boolean> {
      const path = typeof token.statblockPath === 'string' ? notePath(token.statblockPath) : '';
      const file = path ? app.vault.getAbstractFileByPath(path) : null;
      if (!(file instanceof TFile) || !isPlayAction(action)) return false;
      const health = tokenHealth(app, token.id);
      let saved = false;
      let current: unknown;
      let maximum: number | undefined;
      await app.fileManager.processFrontMatter(file, (front: Record<string, unknown>) => {
        saved = applyPlayAction(front, action, health ?? undefined);
        current = front.hp_current;
        if (action.kind === 'level-up' && typeof front.hp === 'number') maximum = front.hp;
      });
      if (saved && health && (action.kind === 'hp' || action.kind === 'long-rest' || action.kind === 'level-up') && typeof current === 'number') health.set(current, maximum);
      return saved;
    },
    read(token: Character): unknown {
      return linked.read(token);
    },
    card(token: Character) {
      const path = typeof token.statblockPath === 'string' ? notePath(token.statblockPath) : '';
      const imagePath = typeof token.imagePath === 'string' ? token.imagePath : '';
      const art = imagePath ? { imagePath, ringColor: typeof token.ringColor === 'string' ? token.ringColor : undefined, showRing: token.showRing } : null;
      if (!path) return null;
      // Atlas's card shows every field: none where the template hides some from players (Atlas 0.9's `players`), nor
      // while its template is not read; the player gets the text sheet, which leaves them out.
      const templated = linked.templated(path);
      if (templated && (templated.template === undefined || templateHidesFields(templated.template))) return null;
      return cards.get(cardKey(path, art));
    },
    onChange(listener: () => void): () => void {
      // Once a second at most: a note being typed in changes the cache on every keystroke.
      let timer: number | null = null;
      const changed = (): void => {
        if (timer !== null) return;
        timer = window.setTimeout(() => {
          timer = null;
          listener();
        }, 1000);
      };
      listeners.add(changed);
      const stopTemplates = linked.watchTemplates();
      const refs: EventRef[] = [
        app.metadataCache.on('changed', (file) => {
          cards.forget(file.path);
          changed();
        }),
        ...['fantasy-statblocks:bestiary:resolved', 'fantasy-statblocks:bestiary:updated'].map((name) => app.workspace.on(name as never, (() => {
          cards.forget();
          changed();
        }) as never)),
      ];
      return () => {
        if (timer !== null) window.clearTimeout(timer);
        timer = null;
        listeners.delete(changed);
        stopTemplates();
        app.metadataCache.offref(refs[0]!);
        for (const ref of refs.slice(1)) app.workspace.offref(ref);
      };
    },
  };
}
