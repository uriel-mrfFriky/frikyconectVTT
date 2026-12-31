/** The DM's map: the whole scene, hidden tokens and fog shown see-through. Drag tokens, draw fog, pan and zoom. */
import type { Token } from './campaign.mts';
import { bitmaps, changed, mapSize, scene, table } from './engine.mts';

export type Tool = 'move' | 'reveal' | 'hide';

export class Board {
  tool: Tool = 'move';
  selected: string | null = null;
  private zoom = 0;
  private offset = { x: 0, y: 0 };
  private drag: { id: string | null; x: number; y: number; startX: number; startY: number; moved: boolean } | null = null;

  constructor(private readonly canvas: HTMLCanvasElement, private readonly picked: () => void) {
    canvas.addEventListener('pointerdown', (e) => this.down(e));
    canvas.addEventListener('pointermove', (e) => this.move(e));
    canvas.addEventListener('pointerup', (e) => this.up(e));
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const before = this.toMap(e);
      this.zoom *= e.deltaY < 0 ? 1.12 : 1 / 1.12;
      const after = this.toMap(e);
      this.offset.x += (after.x - before.x) * this.zoom;
      this.offset.y += (after.y - before.y) * this.zoom;
      this.draw();
    }, { passive: false });
    new ResizeObserver(() => this.fit()).observe(canvas);
  }

  fit(): void {
    const size = mapSize();
    const { clientWidth: width, clientHeight: height } = this.canvas;
    this.zoom = Math.min(width / size.width, height / size.height);
    this.offset = { x: (width - size.width * this.zoom) / 2, y: (height - size.height * this.zoom) / 2 };
    this.draw();
  }

  private toMap(e: MouseEvent): { x: number; y: number } {
    const box = this.canvas.getBoundingClientRect();
    return { x: (e.clientX - box.left - this.offset.x) / this.zoom, y: (e.clientY - box.top - this.offset.y) / this.zoom };
  }

  private radius(token: Token): number {
    return ((token.size || 1) * scene().grid.size) / 2;
  }

  private down(e: PointerEvent): void {
    const at = this.toMap(e);
    const hit = this.tool === 'move'
      ? Object.values(table().tokens).reverse().find((t) => Math.hypot(t.x - at.x, t.y - at.y) <= this.radius(t)) : undefined;
    this.drag = { id: hit?.id ?? null, x: at.x, y: at.y, startX: e.clientX, startY: e.clientY, moved: false };
    this.canvas.setPointerCapture(e.pointerId);
    if (hit) { this.selected = hit.id; this.picked(); this.draw(); }
  }

  private move(e: PointerEvent): void {
    if (!this.drag) return;
    const drag = this.drag;
    if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 3) drag.moved = true;
    if (this.tool !== 'move') {
      const at = this.toMap(e);
      this.draw({ x: Math.min(drag.x, at.x), y: Math.min(drag.y, at.y), width: Math.abs(at.x - drag.x), height: Math.abs(at.y - drag.y) });
    } else if (drag.id) {
      const token = table().tokens[drag.id];
      const at = this.toMap(e);
      if (token && drag.moved) { table().tokens[drag.id] = { ...token, x: at.x, y: at.y }; this.draw(); }
    } else {
      this.offset.x += e.movementX;
      this.offset.y += e.movementY;
      this.draw();
    }
  }

  private up(e: PointerEvent): void {
    const drag = this.drag;
    this.drag = null;
    if (!drag?.moved) return;
    const at = this.toMap(e);
    if (this.tool !== 'move') {
      const id = crypto.randomUUID();
      table().fog[id] = {
        id, kind: 'fog', type: 'rectangle', timestamp: Date.now(), isErasing: this.tool === 'reveal',
        x: Math.min(drag.x, at.x), y: Math.min(drag.y, at.y), width: Math.abs(at.x - drag.x), height: Math.abs(at.y - drag.y),
      };
      changed();
    } else if (drag.id) {
      const token = table().tokens[drag.id];
      if (!token) return;
      // Onto the grid: the middle of its squares.
      const grid = scene().grid;
      const size = grid.size;
      const half = this.radius(token);
      const snap = (value: number, start: number): number => Math.round((value - half - start) / size) * size + start + half;
      table().tokens[drag.id] = { ...token, x: snap(at.x, grid.offsetX ?? 0), y: snap(at.y, grid.offsetY ?? 0) };
      changed();
    }
  }

  /** Where a token is on the screen, for what shows over it. */
  screenOf(tokenId: string): { x: number; y: number; r: number } | null {
    const token = table().tokens[tokenId];
    if (!token) return null;
    const box = this.canvas.getBoundingClientRect();
    return { x: box.left + this.offset.x + token.x * this.zoom, y: box.top + this.offset.y + token.y * this.zoom, r: this.radius(token) * this.zoom };
  }

  draw(preview?: { x: number; y: number; width: number; height: number }): void {
    const ratio = window.devicePixelRatio || 1;
    const { clientWidth, clientHeight } = this.canvas;
    this.canvas.width = clientWidth * ratio;
    this.canvas.height = clientHeight * ratio;
    const ctx = this.canvas.getContext('2d')!;
    ctx.setTransform(ratio * this.zoom, 0, 0, ratio * this.zoom, ratio * this.offset.x, ratio * this.offset.y);
    const map = bitmaps.get(scene().background);
    if (map) ctx.drawImage(map, 0, 0);
    this.drawFog(ctx);
    for (const token of Object.values(table().tokens)) {
      const r = this.radius(token);
      const art = bitmaps.get(token.imagePath);
      ctx.save();
      ctx.globalAlpha = token.isHidden ? 0.4 : 1;
      ctx.beginPath();
      ctx.arc(token.x, token.y, r, 0, Math.PI * 2);
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#444';
      ctx.fill();
      if (art) ctx.drawImage(art, token.x - r, token.y - r, r * 2, r * 2);
      ctx.restore();
      ctx.lineWidth = token.id === this.selected ? 7 : 3;
      ctx.strokeStyle = token.id === this.selected ? '#ffd60a' : token.statblockPath ? '#4cc2ff' : '#ff6b6b';
      ctx.stroke();
      const hp = token.resources?.hp;
      if (hp && hp.max > 0) {
        const share = Math.max(0, Math.min(1, hp.current / hp.max));
        ctx.fillStyle = '#000c';
        ctx.fillRect(token.x - r, token.y - r - 12, r * 2, 9);
        ctx.fillStyle = share > 0.5 ? '#22c55e' : share > 0.25 ? '#f59e0b' : '#ef4444';
        ctx.fillRect(token.x - r + 1, token.y - r - 11, (r * 2 - 2) * share, 7);
      }
      const label = `${token.name}${hp ? ` · ${hp.current}/${hp.max}` : ''}`;
      ctx.font = '16px system-ui';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#000';
      ctx.strokeText(label, token.x, token.y + r + 18);
      ctx.fillStyle = '#fff';
      ctx.fillText(label, token.x, token.y + r + 18);
      ctx.restore();
    }
    if (preview) {
      ctx.strokeStyle = '#ffd60a';
      ctx.lineWidth = 4;
      ctx.strokeRect(preview.x, preview.y, preview.width, preview.height);
    }
  }

  private drawFog(ctx: CanvasRenderingContext2D): void {
    const ops = Object.values(table().fog).filter((op) => op.type === 'rectangle').sort((a, b) => a.timestamp - b.timestamp);
    if (!ops.length) return;
    const size = mapSize();
    const layer = new OffscreenCanvas(size.width, size.height);
    const fog = layer.getContext('2d')!;
    for (const op of ops) {
      fog.globalCompositeOperation = op.isErasing ? 'destination-out' : 'source-over';
      fog.fillStyle = '#000';
      fog.fillRect(op.x + (op.offsetX ?? 0), op.y + (op.offsetY ?? 0), op.width, op.height);
    }
    ctx.save();
    ctx.globalAlpha = 0.6;
    ctx.drawImage(layer, 0, 0);
    ctx.restore();
  }
}
