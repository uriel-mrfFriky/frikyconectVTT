/** The campaign as it is committed in the Obsidian vault, read when the DM page is built. */
/// <reference types="vite/client" />
import type { FogOperation, ResourceDefinition, SceneSnapshot, ConditionDefinition } from '@atlas-vtt/api-types';
import { parse } from 'yaml';

const texts = import.meta.glob<string>(
  ['../../obcidian/atlas-vtt/collections/Default/scenes/*.atlasmap', '../../obcidian/atlas-vtt/collections/Default/tokens/*.json',
    '../../obcidian/atlas-vtt/collections/Default/collection.json', '../../obcidian/Characters/*.md', '../../obcidian/Ficha - *.md'],
  { query: '?raw', import: 'default', eager: true },
);
const imageUrls = import.meta.glob<string>(
  ['../../obcidian/atlas-vtt/assets/*.{png,jpg,jpeg,webp}', '../../obcidian/Characters/Images/*.{png,jpg,jpeg,webp}'],
  { query: '?url', import: 'default', eager: true },
);

/** A path as the vault knows it. */
const vaultPath = (path: string): string => path.replace('../../obcidian/', '');
const entries = Object.entries(texts).map(([path, text]) => [vaultPath(path), text] as const);

export const images = new Map(Object.entries(imageUrls).map(([path, url]) => [vaultPath(path), url]));

export type Token = SceneSnapshot['objects']['tokens'][string] & { name: string; statblockPath?: string | undefined };
export type Front = Record<string, unknown>;
export type Fog = FogOperation;

export interface SavedScene {
  name: string;
  mapPath: string;
  background: string;
  grid: NonNullable<SceneSnapshot['grid']>;
  tokens: Record<string, Token>;
  fog: Record<string, Fog>;
  widgetSettings: SceneSnapshot['widgets']['settings'];
}

interface MapFile {
  background: string;
  grid: SavedScene['grid'];
  widgetSettings: SceneSnapshot['widgets']['settings'];
  objects: { tokens?: Record<string, Token & { hp?: { current: number; max: number } }>; fog?: Record<string, Fog> };
}

export const scenes: SavedScene[] = entries.filter(([path]) => path.endsWith('.atlasmap')).map(([path, text]) => {
  const { state } = JSON.parse(text) as { state: MapFile };
  const tokens: Record<string, Token> = {};
  for (const [id, token] of Object.entries(state.objects.tokens ?? {})) {
    const { hp, ...rest } = token;
    tokens[id] = { ...rest, ...(hp ? { resources: { hp } } : {}) };
  }
  return {
    name: path.split('/').pop()!.replace('.atlasmap', ''), mapPath: path, background: state.background, grid: state.grid,
    tokens, fog: state.objects.fog ?? {}, widgetSettings: state.widgetSettings,
  };
}).sort((a, b) => a.name.localeCompare(b.name, 'es'));

export const collection = (JSON.parse(entries.find(([path]) => path.endsWith('collection.json'))![1]) as {
  settings: { resources: ResourceDefinition[]; conditions: ConditionDefinition[] };
}).settings;

export const library: Array<{ name: string; imagePath: string; size: number }> = entries
  .filter(([path]) => path.includes('/tokens/'))
  .map(([, text]) => (JSON.parse(text) as { atlasRecord: { name: string; imagePath: string; size?: number } }).atlasRecord)
  .filter((record) => images.has(record.imagePath))
  .map((record) => ({ name: record.name, imagePath: record.imagePath, size: record.size ?? 1 }));

/** Character sheets: each note's front matter. */
export const sheets: Record<string, Front> = {};
/** The DM's notes on each NPC, by the name in "Ficha - <name>.md". */
export const npcNotes = new Map<string, string>();
for (const [path, text] of entries) {
  if (path.startsWith('Characters/')) {
    sheets[path] = parse(text.split(/^---\s*$/m)[1]!.replace(/\[\[([^\]]*)\]\]/g, '"$1"'), { strict: false, uniqueKeys: false }) as Front;
  } else if (path.startsWith('Ficha - ')) {
    npcNotes.set(path.slice(8, -3), text.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1'));
  }
}
