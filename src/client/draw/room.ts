import { TILE } from '../../content/kinds/rooms.ts';
import type { Room } from '../../content/kinds/rooms.ts';
import type { Content } from '../../content/types.ts';
import type { World } from '../../sim/types.ts';
import type { Atlas } from '../../content/kinds/atlases.ts';
import type { Backdrop } from '../../content/kinds/backdrops.ts';
import type { Decor } from '../../content/kinds/decor.ts';
import { drawGround } from './autotile.ts';
import { drawBackWall } from './backdrop.ts';
import { drawDecor } from './decor.ts';
import { image } from './images.ts';
import { drawLookIn, solidLook } from './room-parts.ts';
import { drawText, noteWords, textWidth } from './fx.ts';

// DRAFT: graybox colours, used for any room with no file in content/atlases/.
const SOLID = '#5c6378';
const SOLID_TOP = '#8d93a5';
const ONEWAY = '#c9a66b';

/**
 * Where the room's top-left sits on the screen (ox, oy: add them to a room
 * position to get a screen position).
 * DRAFT: the first camera (Step 1 Gate 2; Step 3 owns it from here): each
 * player's own view follows their own character, centred on `focus`, and
 * stops at the room's edges. A room narrower than the screen is centred.
 * Round 2 (frame lane), up and down:
 * - `reserve` (game px, from the shell: the height of the touch controls
 *   sitting over the view's bottom, 0 when none do): the camera may look
 *   that far past the room's bottom edge, so the room's floor stays at
 *   least `reserve` above the view's bottom, with ground showing below it
 *   (the room's cached picture has 12 tiles of margin).
 * - A room shorter than the view sits at the bottom (plus the reserve) and
 *   all the spare height goes above it, to the sky.
 * - `feet` (the player's own character's bottom, room px): the camera keeps
 *   it above the reserve, so no control sits on the player.
 * DRAFT: the reserve and "spare height to the sky" (docs/decisions-log.md,
 * 2026-11-23, "Held sideways, the game fills the phone"; the owner's bar:
 * sky to the top edge, a band of ground under the feet).
 * INTENT: drawing only. Collision and the simulation never read this.
 */
export function roomOrigin(room: Room, viewW: number, viewH: number, focus?: { x: number; y: number }, reserve = 0, feet?: number): { ox: number; oy: number } {
  const roomW = room.w * room.tile;
  const roomH = room.h * room.tile;
  const ox = roomW <= viewW || focus === undefined ? Math.floor((viewW - roomW) / 2) : -Math.max(0, Math.min(roomW - viewW, Math.round(focus.x - viewW / 2)));
  // The lowest the camera's top may go: the room's bottom edge `reserve` above the view's bottom.
  const lowest = roomH + reserve - viewH;
  let camY = lowest;
  if (lowest > 0 && focus !== undefined) camY = Math.max(0, Math.min(lowest, Math.round(focus.y - viewH / 2)));
  // The player's own feet stay above the reserve (they never go below the room, so this fits).
  if (feet !== undefined && reserve > 0) camY = Math.min(lowest, Math.max(camY, Math.ceil(feet + reserve - viewH)));
  // Round 3 (gap 12): a floor a few tiles under the player's own (the undercroft's lower hall,
  // seen from upstairs) is brought up clear of the controls too, as far as the player's head
  // stays HEAD_ROOM below the view's top. DRAFT: FLOOR_LOOK and HEAD_ROOM.
  if (feet !== undefined && focus !== undefined && reserve > 0) {
    const below = floorBelow(room, focus.x, feet);
    if (below !== null) {
      const want = Math.ceil(below + reserve - viewH);
      camY = Math.min(lowest, Math.max(camY, Math.min(want, Math.floor(feet - HEAD_ROOM))));
    }
  }
  return { ox, oy: -camY };
}

/** DRAFT (round 3): how many tiles under the player's floor the camera looks for another, and how far above the feet the view's top must stay (px). */
const FLOOR_LOOK = 9;
const HEAD_ROOM = 60;

/**
 * The top (room px) of the next floor under the one the player stands on, at their column:
 * past at least one open row, the first solid or one-way row within FLOOR_LOOK tiles; else null.
 */
function floorBelow(room: Room, x: number, feet: number): number | null {
  const T = room.tile;
  const tx = Math.max(0, Math.min(room.w - 1, Math.floor(x / T)));
  const at = (ty: number): number => room.cells[ty * room.w + tx] ?? TILE.solid;
  let ty = Math.floor(feet / T);
  // Through the floor under the feet.
  while (ty < room.h && (at(ty) === TILE.solid || at(ty) === TILE.oneway)) ty++;
  const open = ty;
  for (; ty < room.h && ty - open < FLOOR_LOOK; ty++) {
    const c = at(ty);
    if (c === TILE.solid || c === TILE.oneway) return ty > open ? ty * T : null;
  }
  return null;
}

/** The art files a room may have (content/atlases/, backdrops/, decor/, each named after the room). */
function artOf(room: Room, content?: Content): { atlas?: Atlas; backdrop?: Backdrop; decor?: Decor } {
  return { atlas: content?.atlases?.[room.id], backdrop: content?.backdrops?.[room.id], decor: content?.decor?.[room.id] };
}

/** The room's backdrop file, if it has one (render.ts draws its sky and layers first). */
export function backdropOf(room: Room, content?: Content): Backdrop | undefined {
  return artOf(room, content).backdrop;
}

/** The room's decoration file, if it has one. */
export function decorOf(room: Room, content?: Content): Decor | undefined {
  return artOf(room, content).decor;
}

/**
 * Tiles drawn past each edge of the room in its cached picture, so a room
 * smaller than the view (or a camera at its edge) shows ground, not a void.
 * DRAFT: 12 tiles covers a view up to 384 pixels across around the smallest
 * room; the view's range in render.ts is 190–320 wide, 180–260 tall.
 */
const MARGIN = 12;

interface Cached {
  canvas: HTMLCanvasElement;
  key: string;
  /** A far-decoration image was still loading: draw it again a little later. */
  waiting: boolean;
  at: number;
}
/** How often, in milliseconds, a picture still waiting for an image is redrawn (a missing file never loads). */
const RETRY_MS = 500;
// INTENT: the ground, back wall and far decoration change only when a wall breaks or an image
// arrives, so they are drawn once into an offscreen canvas and each frame copies the part on
// screen: one drawImage instead of hundreds (60 frames a second on an iPhone).
const cache = new Map<string, Cached>();

/**
 * INTENT: art replaces rectangles as DATA. A room with a file in
 * content/atlases/ (named after the room) draws its ground from that image,
 * joined up by draw/autotile.ts, with its back wall and far decoration
 * (content/backdrops/, content/decor/) behind; a room without art files
 * keeps its graybox rectangles exactly as before. No code changes when art
 * arrives (docs/architecture.md, "Where art plugs in").
 * Every tile is drawn by whether it *looks* solid (draw/room-parts.ts,
 * `solidLook`), so false walls and hidden doors are drawn as the wall itself.
 */
export function drawRoom(g: CanvasRenderingContext2D, room: Room, ox: number, oy: number, content: Content | undefined, world: World, viewW: number, viewH: number): void {
  const T = room.tile;
  const solid = solidLook(room, world);
  const art = artOf(room, content);
  const hasArt = art.atlas !== undefined || (art.backdrop?.wall ?? null) !== null || (art.decor?.items ?? []).some((i) => i.layer === 'far');
  if (!hasArt) {
    drawGraybox(g, room, ox, oy, solid.at);
    return;
  }
  const sheet = art.atlas ? image(art.atlas.image) : null;
  const wallReady = !art.backdrop?.wall || image(art.backdrop.wall.image) !== null;
  const key = `${solid.key}|${sheet ? 1 : 0}|${wallReady ? 1 : 0}`;
  let c = cache.get(room.id);
  if (!c || c.key !== key || (c.waiting && performance.now() - c.at > RETRY_MS)) {
    c = buildCache(room, art, sheet, solid.at, key);
    // Keep only the room on screen and the one just left.
    if (cache.size > 1) for (const id of cache.keys()) if (id !== room.id) cache.delete(id);
    cache.set(room.id, c);
  }
  // The part of the cached picture under the view, clipped to the picture.
  const m = MARGIN * T;
  const sx = Math.max(0, m - ox);
  const sy = Math.max(0, m - oy);
  const ex = Math.min(c.canvas.width, m - ox + viewW);
  const ey = Math.min(c.canvas.height, m - oy + viewH);
  if (ex > sx && ey > sy) g.drawImage(c.canvas, sx, sy, ex - sx, ey - sy, sx - m + ox, sy - m + oy, ex - sx, ey - sy);
  if (!sheet) drawGraybox(g, room, ox, oy, solid.at);
}

function buildCache(room: Room, art: ReturnType<typeof artOf>, sheet: CanvasImageSource | null, solid: (tx: number, ty: number) => boolean, key: string): Cached {
  const T = room.tile;
  const canvas = document.createElement('canvas');
  canvas.width = (room.w + 2 * MARGIN) * T;
  canvas.height = (room.h + 2 * MARGIN) * T;
  const g = canvas.getContext('2d') as CanvasRenderingContext2D;
  g.imageSmoothingEnabled = false;
  const p = MARGIN * T;
  const [tx0, ty0, tx1, ty1] = [-MARGIN, -MARGIN, room.w + MARGIN, room.h + MARGIN];
  const outside = art.backdrop?.outside ?? { above: 'fill', below: 'fill' };
  // `outside.above: "sky"`: nothing past the room's top edge, the back wall included.
  if (art.backdrop) drawBackWall(g, room, art.backdrop, solid, tx0, outside.above === 'sky' ? 0 : ty0, tx1, ty1, p, p);
  const decorReady = drawDecor(g, art.decor, 'far', T, p, p, canvas.width, canvas.height);
  if (art.atlas && sheet) drawGround(g, room, art.atlas, sheet, solid, tx0, ty0, tx1, ty1, p, p, outside);
  return { canvas, key, waiting: !decorReady, at: performance.now() };
}

/** The graybox ground: the room's own tiles, as before any art. */
function drawGraybox(g: CanvasRenderingContext2D, room: Room, ox: number, oy: number, solid: (tx: number, ty: number) => boolean): void {
  const T = room.tile;
  for (let ty = 0; ty < room.h; ty++) {
    for (let tx = 0; tx < room.w; tx++) {
      const x = ox + tx * T;
      const y = oy + ty * T;
      if (solid(tx, ty)) {
        g.fillStyle = SOLID;
        g.fillRect(x, y, T, T);
        if (!solid(tx, ty - 1)) {
          g.fillStyle = SOLID_TOP;
          g.fillRect(x, y, T, 2);
        }
      } else if (room.cells[ty * room.w + tx] === TILE.oneway) {
        g.fillStyle = ONEWAY;
        g.fillRect(x, y, T, 4);
      }
    }
  }
}

// DRAFT: graybox doorway colours.
const DOORWAY = '#0d0d18';
const DOORWAY_FRAME = '#3d4254';

/**
 * Doors (Step 3). An *enter* doorway is a dark arch, so an opening reads as
 * an opening: the look `door-enter-<w>x<h>` when there is one, else the
 * plain arch. A *walk* door draws nothing: it is simply the gap in the wall.
 * INTENT: no arrows, no glow, no text, on any door: hidden routes depend on
 * the game never pointing (docs/plan/step-3.md, "Unadvertised"). The content
 * check refuses a hidden door that would get the arch. The one exception is
 * written in the data: an unhidden enter doorway's `label` (Step 26), which
 * the same check refuses on a hidden door.
 */
export function drawDoors(g: CanvasRenderingContext2D, room: Room, ox: number, oy: number, content?: Content, tick = 0): void {
  const T = room.tile;
  for (const door of room.doors) {
    if (door.use !== 'enter') continue;
    const x = ox + door.tx * T;
    const y = oy + door.ty * T;
    const w = door.w * T;
    const h = door.h * T;
    if (content && drawLookIn(g, content, [`door-enter-${door.w}x${door.h}`], x, y, w, h, tick)) continue;
    g.fillStyle = DOORWAY_FRAME;
    g.fillRect(x, y + 4, w, h - 4);
    g.fillRect(x + 2, y + 1, w - 4, 3);
    g.fillStyle = DOORWAY;
    g.fillRect(x + 2, y + 5, w - 4, h - 5);
    g.fillRect(x + 4, y + 3, w - 8, 2);
  }
}

// DRAFT (Step 26): the doorway plate's colours, the level sign's own (draw/levels.ts), so a plate reads as a sign against the cantina's dark wood.
const LABEL_INK = '#2b2140';
const LABEL_EDGE = '#e09a1e';
const LABEL_PLATE = '#221f44';
const LABEL_TEXT = '#fff1a0';
/** DRAFT: px the plate's foot comes down past the doorway's top tile edge. */
const LABEL_SINK = 6;

/**
 * Step 26 (brief cantina-shortcuts-told): a door's `label`, the word for
 * where it leads, on a small plate just above its arch, centred on it.
 * The kind's check allows it only on an unhidden enter doorway and never
 * with a digit, so this never points at a secret (the INTENT above stands
 * for every door with no label). Drawn after the room's back decor (a
 * shelf hung beside a doorway would cover it), behind the bodies.
 * DRAFT: words only, no picture yet; the owner may prefer pictures, which
 * would be one more optional field. DRAFT: the plate's foot overlaps the
 * arch look's empty top rows (`door-enter-1x2` is 32 px with its stone
 * starting lower), so it sits on the arch rather than floating over it.
 */
export function drawDoorLabels(g: CanvasRenderingContext2D, room: Room, ox: number, oy: number): void {
  const T = room.tile;
  for (const door of room.doors) if (door.use === 'enter' && door.label) doorLabel(g, door.label, ox + door.tx * T + (door.w * T) / 2, oy + door.ty * T);
}

function doorLabel(g: CanvasRenderingContext2D, label: string, mid: number, top: number): void {
  const tw = textWidth(g, label, 'light');
  const w = Math.ceil(tw) + 6;
  const h = 14;
  const x = Math.round(mid - w / 2);
  const y = top - h + LABEL_SINK;
  g.fillStyle = LABEL_INK;
  g.fillRect(x - 1, y, w + 2, h);
  g.fillRect(x, y - 1, w, h + 2);
  g.fillStyle = LABEL_EDGE;
  g.fillRect(x, y, w, h);
  g.fillStyle = LABEL_PLATE;
  g.fillRect(x + 1, y + 1, w - 2, h - 2);
  if (!drawText(g, label, x + 3, y + 2, 'light')) {
    noteWords(label);
    g.font = 'bold 8px monospace';
    g.textBaseline = 'top';
    g.fillStyle = LABEL_TEXT;
    g.fillText(label, x + 3, y + 3);
  }
}
