/**
 * The table the DM's browser hosts: the campaign's state, kept in this browser, served to players through Connect's own
 * hosting. Atlas's API is stood in for by the repo's in-memory implementation, so Obsidian is not needed.
 */
import type { InitiativeEntry, SceneSnapshot } from '@atlas-vtt/api-types';
import type { Fx } from '../online-client/fxLayer.mts';
import { resourceShowsFor } from '../src/app/online/scene/resourceVisibility';
import { FakeAtlas } from '../tests/fake/FakeAtlas';
import { fakeConnectPlugin, fakeWorkspaceApp } from '../tests/fake/fakeWorkspace';
import { memorySettings } from '../tests/unit/connect/memorySettings';
import { sessionDeps } from '../src/app/online/atlas/sessionDeps';
import { hostSession, type HostEnvironment, type HostedSession } from '../src/app/online/hostedSession';
import type { StatblockSource } from '../src/app/online/atlas/toolParts';
import { createPeerHost } from '../src/app/online/transport/PeerTransport';
import { applyPlayAction, readPlayState, type PlayAction } from '../packages/atlas-host/src/sheets/playState';
import { editableFields } from '../packages/atlas-host/src/sheets/sheetEdit';
import { collection, images, scenes, sheets as savedSheets, type Fog, type Front, type SavedScene, type Token } from './campaign.mts';

const STORE = 'frikyconect-dm-v1';
const VIEW = 'view-1';

export interface Entry { id: string; tokenId: string; name: string; initiative: number }
export interface SceneState {
  tokens: Record<string, Token>;
  fog: Record<string, Fog>;
  combat: { entries: Entry[]; current: number; round: number } | null;
}
export interface Roll { who: string; formula: string; total: number; secret: boolean }
export interface Saved {
  current: number;
  hostId?: string;
  scenes: Record<string, SceneState>;
  sheets: Record<string, Front>;
  /** Character note → the player name that plays it. */
  owners: Record<string, string>;
  /** What happened at the table, newest first: the DM's eyes only. */
  log: Array<{ at: number; text: string }>;
}

function load(): Saved {
  let saved: Partial<Saved> = {};
  try { saved = JSON.parse(localStorage.getItem(STORE) ?? '{}') as Partial<Saved>; } catch { /* A broken save starts over. */ }
  const state: Saved = { current: 0, scenes: {}, sheets: {}, owners: {}, log: [], ...saved };
  for (const scene of scenes) state.scenes[scene.mapPath] ??= { tokens: structuredClone(scene.tokens), fog: structuredClone(scene.fog), combat: null };
  for (const [path, front] of Object.entries(savedSheets)) {
    state.sheets[path] ??= structuredClone(front);
    state.owners[path] ??= /\(([^)]+)\)/.exec(path)?.[1] ?? '';
  }
  if (!scenes[state.current]) state.current = 0;
  return state;
}

export const state = load();
export const rolls: Roll[] = [];
export const requests: Array<{ name: string; answer: (allow: boolean) => void }> = [];
const listeners = new Set<() => void>();
const sheetListeners = new Set<() => void>();
export const onChange = (listener: () => void): void => { listeners.add(listener); };
export const redraw = (): void => { for (const listener of listeners) listener(); };

export const scene = (): SavedScene => scenes[state.current]!;
export const table = (): SceneState => state.scenes[scene().mapPath]!;
const tabOf = (index: number): string => `t${index}`;

const workspace = fakeWorkspaceApp();
const atlas = new FakeAtlas({ capabilities: ['views', 'presentation', 'rules', 'settings', 'storage', 'tokens', 'dice', 'lasers'], trigger: workspace.fire });
const ext = atlas.connect(fakeConnectPlugin(workspace.app));
atlas.dice.setRandom(Math.random);
atlas.rules.saveCollection('default', { maps: scenes.map((s) => s.mapPath), resources: collection.resources, conditions: collection.conditions });

const bytes = new Map<string, ArrayBuffer>();
export const bitmaps = new Map<string, ImageBitmap>();
let hosted: HostedSession | null = null;
export let joinUrl = '';
/** True while the DM's own change goes into the view, so it is not read back as a player's. */
let pushing = false;

async function loadImages(): Promise<void> {
  await Promise.all([...images].map(async ([path, url]) => {
    const buffer = await (await fetch(url)).arrayBuffer();
    bytes.set(path, buffer);
    bitmaps.set(path, await createImageBitmap(new Blob([buffer])));
  }));
}

export const mapSize = (): { width: number; height: number } => {
  const map = bitmaps.get(scene().background);
  return map ? { width: map.width, height: map.height } : { width: 1000, height: 800 };
};

/** A character's hit points live on the sheet: every scene's token shows the same ones. */
function syncCharacters(): void {
  for (const token of Object.values(table().tokens)) {
    const front = token.statblockPath && state.sheets[token.statblockPath];
    const play = front && readPlayState(front);
    if (play) token.resources = { ...token.resources, hp: { current: play.hp.current, max: play.hp.max } };
  }
}

function snapshot(): Omit<SceneSnapshot, 'viewId'> & { viewId?: string } {
  const saved = scene();
  const now = table();
  const combat = now.combat;
  return {
    viewId: VIEW, mapPath: saved.mapPath, loaded: true, mapSize: mapSize(), background: saved.background, grid: saved.grid,
    objects: { tokens: structuredClone(now.tokens), texts: {}, drawings: {}, fog: structuredClone(now.fog) },
    widgets: { settings: saved.widgetSettings, values: {} },
    // Turns exist only while a fight runs.
    initiative: {
      entries: (combat?.entries ?? []).map((e, i): InitiativeEntry => ({
        ...e, initiativeModifier: 0, imagePath: now.tokens[e.tokenId]?.imagePath ?? '', order: i, isActive: i === combat!.current,
        isNPC: !now.tokens[e.tokenId]?.statblockPath,
      })),
      currentIndex: combat ? combat.current : -1, round: combat?.round ?? 0, isActive: combat !== null, config: { autoSort: true },
    },
    initiativeTrackerOpen: true, lighting: { enabled: false, ambient: 1 },
  };
}

function save(): void {
  try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (error) { console.error('No se pudo guardar la partida', error); }
}

/** Gives each admitted player the tokens of the characters in their name, and takes the rest away. */
function assignControl(): void {
  const control = hosted?.tokenControl;
  if (!hosted || !control) return;
  for (const player of hosted.session.getPlayers()) {
    if (player.status !== 'admitted') continue;
    for (const token of Object.values(table().tokens)) {
      const mine = !!token.statblockPath && state.owners[token.statblockPath]?.trim().toLowerCase() === player.name.trim().toLowerCase();
      if (control.controls(player.playerId, token.id) !== mine) control.set(token.id, player.playerId, mine);
    }
  }
}

function push(): void {
  pushing = true;
  // Out of a fight everyone moves their own token freely; in one, only on their turn.
  atlas.setSetting('playerView', { showGrid: true, showTokenNameplates: true, showWidgets: true, showInitiative: true, movesOnTurn: table().combat !== null } as Parameters<typeof atlas.setSetting<'playerView'>>[1]);
  atlas.views.update(VIEW, snapshot());
  pushing = false;
}

/** Sends the table as it stands to the players, saves it and redraws the DM's screen. */
export function changed(): void {
  syncCharacters();
  push();
  assignControl();
  hpChanges();
  save();
  redraw();
  for (const listener of sheetListeners) listener();
}

/** Shows another scene, to the DM and the players. */
export async function showScene(index: number): Promise<void> {
  state.current = index;
  syncCharacters();
  pushing = true;
  atlas.views.setActiveTab(VIEW, tabOf(index));
  atlas.views.update(VIEW, snapshot());
  pushing = false;
  await atlas.presentation.present(VIEW, tabOf(index));
  changed();
}

const sheetOf = (token: { statblockPath?: string | undefined }): Front | undefined => (token.statblockPath ? state.sheets[token.statblockPath] : undefined);

const statblocks: StatblockSource = {
  read: (token) => {
    const front = sheetOf(token);
    if (!front) return null;
    const full: Record<string, string> = { str: 'strength', dex: 'dexterity', con: 'constitution', int: 'intelligence', wis: 'wisdom', cha: 'charisma' };
    const word = (key: string): string => key.replace(/_override$/, '').replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
    const keys = Object.keys(front).filter((key) => key.endsWith('_override'));
    return {
      ...front, name: front.name ?? token.name,
      saves: keys.filter((k) => k.endsWith('_save_override')).map((k) => ({ [full[k.slice(0, 3)]!]: parseInt(String(front[k]), 10) })),
      skillsaves: keys.filter((k) => !k.endsWith('_save_override')).map((k) => ({ [word(k)]: parseInt(String(front[k]), 10) })),
    };
  },
  editable: (token) => { const front = sheetOf(token); return front ? editableFields(front, token.name ?? '') : undefined; },
  edit: async (token, change) => {
    const front = sheetOf(token);
    if (!front) return false;
    Object.assign(front, change.values);
    changed();
    return true;
  },
  play: (token) => {
    const front = sheetOf(token);
    return front ? readPlayState(front) : undefined;
  },
  act: async (token, action) => act(token.statblockPath ?? '', action),
  onChange: (listener) => { sheetListeners.add(listener); return () => { sheetListeners.delete(listener); }; },
};

/** A change to a character's sheet, from the player or the DM. */
export function act(path: string, action: PlayAction): boolean {
  const front = state.sheets[path];
  if (!front || !applyPlayAction(front, action)) return false;
  changed();
  const token = Object.values(table().tokens).find((t) => t.statblockPath === path);
  const said: Partial<Record<PlayAction['kind'], string>> = { slot: 'usa un espacio de conjuro', resource: 'usa un recurso', 'long-rest': 'hace un descanso largo', 'short-rest': 'hace un descanso corto', 'level-up': 'sube de nivel' };
  const what = said[action.kind];
  if (token && what && !('delta' in action && action.delta < 0)) {
    note(`${token.name} ${what}`);
    effect({ tokenId: token.id, kind: 'note', label: what, value: null, sides: null, natural: null });
  }
  return true;
}

export function note(text: string): void {
  state.log.unshift({ at: Date.now(), text });
  state.log.length = Math.min(state.log.length, 300);
  save();
  redraw();
}

/** A roll nobody hears of yet. */
function quietRoll(formula: string, rolledBy: string) {
  const quiet = new FakeAtlas({ capabilities: ['dice'] });
  quiet.dice.setRandom(Math.random);
  return quiet.connect(fakeConnectPlugin(fakeWorkspaceApp().app)).dice.roll({ formula, rolledBy });
}

/** Shows `fx` on the DM's screen and to the players who see that token. */
export const fxListeners = new Set<(fx: Fx) => void>();
function effect(fx: Fx): void {
  for (const listener of fxListeners) listener(fx);
  if (!hosted || !hosted.scenes.shownSlot()?.lastSent?.tokens[fx.tokenId]) return;
  for (const player of players()) hosted.session.send(player.playerId, { v: 1, type: 'fx', ...fx });
}

const spanish = (label: string): string => label.replace(/ attack$/i, ' · ataque').replace(/ damage$/i, ' · daño');

/**
 * Atlas's dice, as the players' rolls reach them here. Connect folds the spell or skill into the roller's name
 * ("gasty: Eldritch Blast attack") and advantage into the formula: they are told apart again, for the log and for what
 * shows over the token of whoever threw it.
 */
function throwDice(request: { formula: string; rolledBy?: string | undefined }, tokenId?: string) {
  const [who = 'DM', ...rest] = (request.rolledBy ?? 'DM').split(': ');
  const ability = spanish(rest.join(': '));
  const result = quietRoll(request.formula, who);
  ext.dice.publish({ ...result, ...(ability ? { source: { type: 'statblock' as const, abilityName: ability } } : {}) });
  // One die, or the one kept of an advantage pair.
  const kept = result.rolls.filter((die) => !(die as { dropped?: boolean }).dropped);
  const die = kept.length === 1 ? kept[0]! : null;
  const token = tokenId ?? Object.values(table().tokens).find((t) => t.statblockPath && state.owners[t.statblockPath]?.trim().toLowerCase() === who.trim().toLowerCase())?.id;
  note(`${who}${ability ? ` usa ${ability}` : ' tira'}: ${request.formula} = ${result.total}`);
  if (token) effect({ tokenId: token, kind: 'roll', label: (ability || request.formula).slice(0, 80), value: result.total, sides: die?.max ?? null, natural: die?.value ?? null });
  return result;
}

export function roll(formula: string, secret: boolean, cast?: { name: string; tokenId: string }): void {
  if (!secret) {
    const token = cast && table().tokens[cast.tokenId];
    throwDice({ formula, rolledBy: cast ? `DM: ${cast.name}` : 'DM' }, token && !token.isHidden ? token.id : undefined);
    return;
  }
  // A secret roll never reaches the players.
  const result = quietRoll(formula, 'DM');
  rolls.unshift({ who: 'DM', formula, total: result.total, secret: true });
  note(`DM tira en secreto: ${formula} = ${result.total}`);
}

/** Damage and healing float over the tokens whose hit points players may see. */
let lastHp = new Map<string, number>();
function hpChanges(): void {
  const now = new Map<string, number>();
  for (const token of Object.values(table().tokens)) {
    const hp = token.resources?.hp;
    if (!hp) continue;
    const key = `${scene().mapPath}:${token.id}`;
    now.set(key, hp.current);
    const before = lastHp.get(key);
    if (before === undefined || before === hp.current) continue;
    const by = hp.current - before;
    note(`${token.name}: ${by < 0 ? `recibe ${-by} de daño` : `recupera ${by}`} (${hp.current}/${hp.max})`);
    const fx: Fx = { tokenId: token.id, kind: by < 0 ? 'damage' : 'heal', label: '', value: Math.abs(by), sides: null, natural: null };
    if (token.statblockPath || (token as { showBar?: boolean }).showBar) effect(fx);
    else for (const listener of fxListeners) listener(fx);
  }
  lastHp = now;
}

export const players = () => hosted?.session.getPlayers().filter((p) => p.status === 'admitted') ?? [];

/** Loads the campaign, starts hosting and shows the scene the DM was on. */
export async function start(pageUrl: string): Promise<void> {
  await loadImages();
  atlas.views.open(VIEW, scenes.map((s, i) => ({ tabId: tabOf(i), mapPath: s.mapPath, name: s.name })));
  atlas.views.setActiveTab(VIEW, tabOf(state.current));
  syncCharacters();
  atlas.views.setSnapshot(VIEW, snapshot());
  await atlas.presentation.present(VIEW, tabOf(state.current));

  ext.dice.onRolled((result) => {
    rolls.unshift({ who: result.rolledBy ?? '?', formula: result.formula, total: result.total, secret: false });
    rolls.length = Math.min(rolls.length, 40);
    redraw();
  });
  // A player's own move comes back through the view.
  ext.views.subscribe(VIEW, (now) => {
    if (pushing || now.mapPath !== scene().mapPath) return;
    table().tokens = structuredClone(now.objects.tokens) as Record<string, Token>;
    save();
    redraw();
  });

  // Players' rolls come through here, to keep the spell's name and show it over them.
  const dice3 = { ...ext.dice, roll: (request: Parameters<typeof throwDice>[0]) => throwDice(request) };
  const deps = sessionDeps(ext, { dice: dice3, lasers: ext.lasers, lighting: null, tokens: ext.tokens, statblocks });
  const { presented, playerViewSettings, views, tokenControl, dice, diceRules, sheets, laser, pings, templates, tabScenes: _tabs, ...rest } = deps;
  hosted = await hostSession({
    tokenControl, dice, diceRules, sheets, laser, pings, templates,
    settings: memorySettings({ playerPageUrl: pageUrl }), vaultName: 'FrikyConect',
    createHost: async (options: Parameters<HostEnvironment['createHost']>[0]) => {
      const host = await createPeerHost(options, state.hostId);
      state.hostId = host.id;
      save();
      return host;
    },
    loadTable: async () => null,
    // Unused: this table shares nothing, so it has no identity to sign with.
    identityCrypto: undefined as unknown as HostEnvironment['identityCrypto'],
    showRequest: (player: Parameters<HostEnvironment['showRequest']>[0], answer: (allow: boolean) => void) => {
      const request = { name: player.name, answer: (allow: boolean) => { done(); answer(allow); window.setTimeout(changed, 300); } };
      const done = (): void => { const i = requests.indexOf(request); if (i >= 0) requests.splice(i, 1); redraw(); };
      requests.push(request);
      redraw();
      return { hide: done };
    },
    images: {
      stat: (path: string) => { const buffer = bytes.get(path); return buffer ? { size: buffer.byteLength, mtime: 1 } : null; },
      read: async (path: string) => bytes.get(path)!.slice(0),
      onChange: () => () => undefined,
    },
    views,
    scene: {
      presented, settings: playerViewSettings, ...rest,
      // The party's health bars are everyone's to see; an NPC's only if the DM says so, and without numbers.
      resourceVisibility: {
        forMap: (mapPath: string | null) => {
          const tokens = Object.entries(table().tokens);
          const shows = Object.fromEntries(tokens.map(([id, t]) => [id, { hp: t.statblockPath ? 'both' as const : (t as { showBar?: boolean }).showBar ? 'bar' as const : 'hidden' as const }]));
          return resourceShowsFor({ tokens: mapPath ? { [mapPath]: shows } : {}, statblocks: {} }, mapPath);
        },
        subscribe: (listener: () => void) => { sheetListeners.add(listener); return () => { sheetListeners.delete(listener); }; },
      },
    }, isCurrent: () => true,
  } as HostEnvironment, null);
  joinUrl = hosted!.joinUrl;
  // Players who come or go change who is told what.
  let known = '';
  window.setInterval(() => {
    const now = players().map((p) => p.playerId).join();
    if (now === known) return;
    known = now;
    assignControl();
    redraw();
  }, 500);
  changed();
}
