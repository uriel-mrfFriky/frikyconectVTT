/** The DM's screen: scenes, the map, the selected token, fights, players and dice. Every text is set as text, never markup. */
import '../tests/setup/obsidianDom';
import './style.css';
import { readPlayState } from '../packages/atlas-host/src/sheets/playState';
import { collection, library, npcNotes, scenes, type Token } from './campaign.mts';
import {
  act, changed, fxListeners, joinUrl, mapSize, note, onChange, players, redraw, requests, roll, scene, showScene, start, state, table,
} from './engine.mts';
import { Board, type Tool } from './board.mts';
import { FxLayer } from '../online-client/fxLayer.mts';

const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
type Child = Node | string | null | false;
function h(tag: string, props: Record<string, unknown> = {}, ...children: Child[]): HTMLElement {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter((child): child is Node | string => child !== null && child !== false));
  return node;
}
const button = (text: string, onclick: () => void, className = ''): HTMLElement => h('button', { type: 'button', textContent: text, onclick, className });
const number = (value: number): HTMLInputElement => h('input', { type: 'number', value: String(value) }) as HTMLInputElement;

let tab = 'token';
let picking: Map<string, { on: boolean; initiative: number }> | null = null;
const panel = $('panel');
const board = new Board($<HTMLCanvasElement>('map'), () => { tab = 'token'; render(); });

const effects = new FxLayer((tokenId) => board.screenOf(tokenId));
fxListeners.add((fx) => effects.show(fx));

const d20 = (): number => 1 + Math.floor(Math.random() * 20);
function initiativeRoll(token: Token): number {
  const front = token.statblockPath ? state.sheets[token.statblockPath] : undefined;
  const dex = Number((front?.stats as unknown[] | undefined)?.[1] ?? front?.dex ?? 10);
  return d20() + Math.floor((dex - 10) / 2);
}

function tokenPanel(): Child[] {
  const token = board.selected ? table().tokens[board.selected] : undefined;
  if (!token) return [h('p', { className: 'muted', textContent: 'Tocá una ficha del mapa para verla. Arrastrala para moverla.' })];
  const update = (patch: Partial<Token>): void => { table().tokens[token.id] = { ...table().tokens[token.id]!, ...patch } as Token; changed(); };
  const path: string | undefined = token.statblockPath;
  const front = path ? state.sheets[path] : undefined;
  const play = front ? readPlayState(front) : undefined;
  const hp = token.resources?.hp;
  const amount = number(1);
  const hurt = (sign: number): void => {
    const delta = sign * Math.max(0, Math.floor(Number(amount.value)) || 0);
    if (play && path) act(path, { kind: 'hp', delta });
    else if (hp) update({ resources: { ...token.resources, hp: { ...hp, current: Math.max(0, Math.min(hp.max, hp.current + delta)) } } });
  };
  const max = number(hp?.max ?? 10);
  const npcNote = [...npcNotes].find(([name]) => (token.name ?? '').startsWith(name.split(' ')[0]!))?.[1];
  const spell = h('input', { placeholder: 'Hechizo o ataque' }) as HTMLInputElement;
  const formula = h('input', { value: '1d20', size: 7 }) as HTMLInputElement;
  return [
    h('h2', { textContent: token.name }),
    hp ? h('div', { textContent: `Puntos de vida: ${hp.current} / ${hp.max}${play?.hp.temp ? ` (+${play.hp.temp} temporales)` : ''}` }) : null,
    hp ? h('div', { className: 'row' }, amount, button('Daño', () => hurt(-1), 'danger'), button('Curar', () => hurt(1))) : null,
    !play ? h('div', { className: 'row' }, 'PV máximos', max, button('Fijar', () => {
      const value = Math.max(1, Math.floor(Number(max.value)) || 1);
      update({ resources: { ...token.resources, hp: { current: value, max: value } } });
    })) : null,
    !play ? h('div', { className: 'row' },
      button(token.isHidden ? 'Mostrar a jugadores' : 'Ocultar a jugadores', () => update({ isHidden: !token.isHidden })),
      button('Quitar de la escena', () => {
        if (!confirm(`¿Quitar a ${token.name} de esta escena?`)) return;
        delete table().tokens[token.id];
        const combat = table().combat;
        if (combat) removeFromCombat(token.id);
        board.selected = null;
        changed();
      }, 'danger')) : null,
    play && path ? h('div', { className: 'row' },
      button('Descanso corto', () => act(path, { kind: 'short-rest' })),
      button('Descanso largo', () => act(path, { kind: 'long-rest' }))) : null,
    play ? h('h3', { textContent: `Nivel ${play.level}` }) : null,
    ...(play?.slots ?? []).map((slot) => h('div', { textContent: `${slot.name}: ${slot.max - slot.used} / ${slot.max}` })),
    !play && hp ? h('label', { className: 'row' }, h('input', {
      type: 'checkbox', checked: (token as { showBar?: boolean }).showBar === true,
      onchange: (e: Event) => update({ showBar: (e.target as HTMLInputElement).checked } as Partial<Token>),
    }), 'Los jugadores ven su barra de vida') : null,
    h('h3', { textContent: 'Lanzar desde esta ficha' }),
    h('div', { className: 'row' }, spell, formula, button('Lanzar', () => {
      try { roll(formula.value, false, { name: spell.value.trim() || token.name, tokenId: token.id }); } catch { alert('No entiendo esa tirada. Ejemplo: 2d6+3'); }
    }, 'primary')),
    npcNote ? h('h3', { textContent: 'Tus notas (solo DM)' }) : null,
    npcNote ? h('div', { className: 'note', textContent: npcNote }) : null,
  ];
}

function removeFromCombat(tokenId: string): void {
  const combat = table().combat!;
  const active = combat.entries[combat.current]?.id;
  combat.entries = combat.entries.filter((e) => e.tokenId !== tokenId);
  if (!combat.entries.length) { table().combat = null; return; }
  const still = combat.entries.findIndex((e) => e.id === active);
  combat.current = still >= 0 ? still : combat.current % combat.entries.length;
}

function combatPanel(): Child[] {
  const combat = table().combat;
  if (combat) {
    const step = (by: 1 | -1): void => {
      const next = combat.current + by;
      if (next >= combat.entries.length) combat.round++;
      if (next < 0) { if (combat.round <= 1) return; combat.round--; }
      combat.current = (next + combat.entries.length) % combat.entries.length;
      note(`Turno de ${combat.entries[combat.current]!.name} (ronda ${combat.round})`);
      changed();
    };
    return [
      h('h2', { textContent: `Combate · ronda ${combat.round}` }),
      ...combat.entries.map((e, i) => h('div', { className: `item row${i === combat.current ? ' current' : ''}` },
        h('span', { className: 'grow', textContent: e.name }), h('strong', { textContent: String(e.initiative) }),
        button('✕', () => { removeFromCombat(e.tokenId); changed(); }))),
      h('div', { className: 'row' }, button('Turno anterior', () => step(-1)), button('Siguiente turno', () => step(1), 'primary')),
      button('Terminar combate', () => { table().combat = null; note('Termina el combate'); changed(); }, 'danger'),
    ];
  }
  if (!picking) {
    return [
      h('p', { className: 'muted', textContent: 'Sin combate no hay turnos: cada jugador mueve su ficha cuando quiere y vos movés el resto.' }),
      button('Preparar combate', () => {
        picking = new Map(Object.values(table().tokens).map((t) => [t.id, { on: !!t.statblockPath, initiative: initiativeRoll(t) }]));
        redraw();
      }, 'primary'),
    ];
  }
  const choice = picking;
  return [
    h('h2', { textContent: '¿Quiénes pelean?' }),
    ...[...choice].filter(([id]) => table().tokens[id]).map(([id, row]) => {
      const value = number(row.initiative);
      value.onchange = () => { row.initiative = Math.floor(Number(value.value)) || 0; };
      const check = h('input', { type: 'checkbox', checked: row.on }) as HTMLInputElement;
      check.onchange = () => { row.on = check.checked; };
      return h('label', { className: 'item row' }, check, h('span', { className: 'grow', textContent: table().tokens[id]!.name }), value);
    }),
    h('div', { className: 'row' },
      button('Empezar', () => {
        const entries = [...choice].filter(([id, row]) => row.on && table().tokens[id])
          .map(([id, row]) => ({ id: `i-${id}`, tokenId: id, name: table().tokens[id]!.name, initiative: row.initiative }))
          .sort((a, b) => b.initiative - a.initiative);
        if (!entries.length) return;
        table().combat = { entries, current: 0, round: 1 };
        picking = null;
        note('Empieza el combate');
        changed();
      }, 'primary'),
      button('Cancelar', () => { picking = null; redraw(); })),
  ];
}

function playersPanel(): Child[] {
  const online = players();
  return [
    h('h2', { textContent: `Conectados: ${online.length}` }),
    ...online.map((p) => h('div', { className: 'item', textContent: p.name })),
    h('h3', { textContent: 'Qué nombre maneja cada personaje' }),
    ...Object.keys(state.owners).map((path) => {
      const input = h('input', { value: state.owners[path]! }) as HTMLInputElement;
      input.onchange = () => { state.owners[path] = input.value; changed(); };
      return h('label', { className: 'item row' }, h('span', { className: 'grow', textContent: path.replace(/^Characters\/| \(.*$|\.md$/g, '') }), input);
    }),
    h('h3', { textContent: 'Copia de la partida' }),
    h('p', { className: 'muted', textContent: 'La partida se guarda en este navegador. Descargá una copia para no perderla o pasarla a otra PC.' }),
    h('div', { className: 'row' }, button('Descargar copia', download), button('Cargar copia', upload),
      button('Reiniciar escena', () => {
        if (!confirm('¿Volver esta escena a como está en la campaña? Se pierden sus cambios.')) return;
        table().tokens = structuredClone(scene().tokens);
        table().fog = structuredClone(scene().fog);
        table().combat = null;
        changed();
      }, 'danger')),
  ];
}

function dicePanel(): Child[] {
  const formula = h('input', { value: '1d20' }) as HTMLInputElement;
  const secret = h('input', { type: 'checkbox' }) as HTMLInputElement;
  const throwIt = (): void => {
    try { roll(formula.value, secret.checked); } catch { alert('No entiendo esa tirada. Ejemplo: 2d6+3'); }
  };
  return [
    h('div', { className: 'row' }, formula, button('Tirar', throwIt, 'primary')),
    h('label', { className: 'row' }, secret, 'Tirada secreta (no la ven los jugadores)'),
    h('h3', { textContent: 'Registro de la mesa (solo DM)' }),
    ...state.log.map((entry) => h('div', { className: 'item', textContent: `${new Date(entry.at).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })} · ${entry.text}` })),
  ];
}

function download(): void {
  const url = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: 'application/json' }));
  h('a', { href: url, download: 'partida-frikyconect.json' }).click();
  URL.revokeObjectURL(url);
}

function upload(): void {
  const input = h('input', { type: 'file', accept: '.json' }) as HTMLInputElement;
  input.onchange = async () => {
    try {
      const saved = JSON.parse(await input.files![0]!.text()) as Record<string, unknown>;
      if (typeof saved.scenes !== 'object' || typeof saved.sheets !== 'object' || typeof saved.owners !== 'object') throw new Error('formato');
      localStorage.setItem('frikyconect-dm-v1', JSON.stringify(saved));
      location.reload();
    } catch {
      alert('Ese archivo no es una copia de la partida.');
    }
  };
  input.click();
}

function render(): void {
  board.draw();
  $<HTMLSelectElement>('scene').value = String(state.current);
  $('status').textContent = `${players().length} jugador(es) · ${table().combat ? 'en combate' : 'exploración'}`;
  $('requests').replaceChildren(...requests.map((request) => h('div', { className: 'row' },
    h('span', { textContent: `${request.name} quiere entrar` }), button('Aceptar', () => request.answer(true), 'primary'), button('Rechazar', () => request.answer(false)))));
  for (const b of $('tabs').querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.tab === tab));
  // Not while the DM is typing: the box would be replaced under their fingers.
  const focused = document.activeElement;
  if (focused instanceof HTMLInputElement && focused.type !== 'checkbox' && panel.contains(focused)) return;
  const content = { token: tokenPanel, combat: combatPanel, players: playersPanel, dice: dicePanel }[tab]!;
  panel.replaceChildren(...content().filter((child): child is Node | string => child !== null && child !== false));
}

for (const b of $('tabs').querySelectorAll('button')) b.onclick = () => { tab = b.dataset.tab!; (document.activeElement as HTMLElement | null)?.blur(); render(); };
for (const b of $('tools').querySelectorAll<HTMLButtonElement>('button[data-tool]')) {
  b.onclick = () => {
    board.tool = b.dataset.tool as Tool;
    for (const other of $('tools').querySelectorAll('button[data-tool]')) other.setAttribute('aria-pressed', String(other === b));
  };
}
$('fog-all').onclick = () => {
  table().fog = { all: { id: 'all', kind: 'fog', type: 'rectangle', timestamp: Date.now(), isErasing: false, x: 0, y: 0, ...mapSize() } };
  changed();
};
$('fog-none').onclick = () => { table().fog = {}; changed(); };

const select = $<HTMLSelectElement>('scene');
select.append(...scenes.map((s, i) => h('option', { value: String(i), textContent: s.name })));
select.onchange = () => { picking = null; board.selected = null; void showScene(Number(select.value)).then(() => board.fit()); };

const npc = $<HTMLSelectElement>('add-npc');
npc.append(h('option', { value: '', textContent: '+ Agregar NPC…' }), ...library.map((l, i) => h('option', { value: String(i), textContent: l.name })));
npc.onchange = () => {
  const found = library[Number(npc.value)];
  npc.value = '';
  if (!found) return;
  const size = mapSize();
  const id = `npc-${crypto.randomUUID()}`;
  const same = Object.values(table().tokens).filter((t) => t.imagePath === found.imagePath).length;
  // Added out of the players' sight, for the DM to place first.
  table().tokens[id] = {
    id, kind: 'token', name: same ? `${found.name} ${same + 1}` : found.name, imagePath: found.imagePath, size: found.size,
    x: Math.round(size.width / 2), y: Math.round(size.height / 2), isHidden: true,
    ...(collection.resources.some((r) => r.key === 'hp') ? { resources: { hp: { current: 10, max: 10 } } } : {}),
  };
  board.selected = id;
  tab = 'token';
  changed();
};

$<HTMLButtonElement>('copy-link').onclick = () => {
  navigator.clipboard.writeText(joinUrl).then(
    () => { $('copy-link').textContent = 'Enlace copiado'; window.setTimeout(() => { $('copy-link').textContent = 'Copiar enlace para jugadores'; }, 2000); },
    () => { prompt('Copiá este enlace y pasáselo a los jugadores:', joinUrl); },
  );
};

onChange(render);
panel.addEventListener('focusout', () => window.setTimeout(render, 0));

start(new URL('../', location.href.split('#')[0]).href).then(() => {
  $<HTMLButtonElement>('copy-link').disabled = false;
  board.fit();
  render();
}, (error: unknown) => {
  console.error(error);
  $('status').textContent = `No se pudo abrir la mesa: ${error instanceof Error ? error.message : String(error)}`;
});
