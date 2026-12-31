/**
 * What happens over the tokens, on the players' page and the DM's: the spell's name, its die spinning until it lands on
 * the number, a burst around the caster, and damage or healing floating up. Text only, never markup.
 */
import './fx.css';

export interface Fx {
  tokenId: string;
  kind: 'roll' | 'damage' | 'heal' | 'note';
  label: string;
  value: number | null;
  /** The faces of the die thrown and what it showed, for a single die; null otherwise. */
  sides: number | null;
  natural: number | null;
}

/** A token on the screen, in viewport pixels. */
export interface FxSpot { x: number; y: number; r: number }

const THEMES: ReadonlyArray<[RegExp, string]> = [
  [/fire|flame|burn|fuego|infern|hellish/i, '#ff7a2f'],
  [/frost|ice|cold|hielo|chill/i, '#63d2ff'],
  [/lightning|thunder|shock|rayo|trueno/i, '#ffe14d'],
  [/heal|cure|cura|restor|word/i, '#4ade80'],
  [/radiant|smite|sacred|divine|guiding|bless/i, '#ffd76a'],
  [/poison|acid|veneno|[aá]cido/i, '#a3e635'],
  [/eldritch|necro|hex|shadow|blight|chaos|mind|psych/i, '#b06bff'],
];
const colourOf = (label: string): string => THEMES.find(([words]) => words.test(label))?.[1] ?? '#8b9cff';

const STAND_MS = 3800;
const SPIN_MS = 1100;

interface Shown { tokenId: string; main: boolean; node: HTMLElement; timers: number[] }

export class FxLayer {
  private readonly root: HTMLElement;
  private readonly shown = new Set<Shown>();
  private frame: number | null = null;

  constructor(private readonly locate: (tokenId: string) => FxSpot | null) {
    this.root = document.createElement('div');
    this.root.className = 'fx-layer';
    this.root.setAttribute('aria-hidden', 'true');
    document.body.append(this.root);
  }

  show(fx: Fx): void {
    const float = fx.kind === 'damage' || fx.kind === 'heal';
    // One spell or roll at a time over a token: the new one takes the old one's place.
    if (!float) for (const old of this.shown) if (old.main && old.tokenId === fx.tokenId) this.remove(old);
    const node = this.part('div', `fx fx-${fx.kind}`);
    const entry: Shown = { tokenId: fx.tokenId, main: !float, node, timers: [] };
    if (float) {
      node.append(this.part('div', 'fx-float', `${fx.kind === 'damage' ? '−' : '+'}${fx.value ?? ''}`));
    } else {
      node.style.setProperty('--fx', colourOf(fx.label));
      node.append(this.part('div', 'fx-burst'));
      const head = this.part('div', 'fx-head');
      head.append(this.part('div', 'fx-name', fx.label));
      if (fx.value !== null) head.append(this.die(fx, entry));
      node.append(head);
    }
    this.root.append(node);
    this.shown.add(entry);
    entry.timers.push(window.setTimeout(() => this.remove(entry), float ? 1800 : STAND_MS));
    this.place();
  }

  private die(fx: Fx, entry: Shown): HTMLElement {
    const die = this.part('div', 'fx-die spinning');
    const number = this.part('span', 'fx-number', '?');
    die.append(this.part('div', 'fx-gem'), number);
    const faces = fx.sides ?? 20;
    const tumble = window.setInterval(() => { number.textContent = String(1 + Math.floor(Math.random() * faces)); }, 70);
    entry.timers.push(tumble, window.setTimeout(() => {
      window.clearInterval(tumble);
      die.classList.remove('spinning');
      number.textContent = String(fx.value);
      if (fx.sides === 20 && fx.natural === 20) die.classList.add('critical');
      if (fx.sides === 20 && fx.natural === 1) die.classList.add('fumble');
    }, SPIN_MS));
    return die;
  }

  private part(tag: string, className: string, text = ''): HTMLElement {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  private remove(entry: Shown): void {
    for (const timer of entry.timers) { window.clearTimeout(timer); window.clearInterval(timer); }
    entry.node.remove();
    this.shown.delete(entry);
  }

  /** Follows the tokens while anything shows: the map may pan, zoom or the token move. */
  private place(): void {
    for (const { tokenId, node } of this.shown) {
      const spot = this.locate(tokenId);
      node.hidden = spot === null;
      if (!spot) continue;
      node.style.transform = `translate(${spot.x}px, ${spot.y}px)`;
      node.style.setProperty('--r', `${Math.max(14, spot.r)}px`);
    }
    if (this.frame !== null) return;
    this.frame = window.requestAnimationFrame(() => {
      this.frame = null;
      if (this.shown.size) this.place();
    });
  }
}
