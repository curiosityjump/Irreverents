import type { Content } from '../../content/types.ts';
import { speechLine, speechLineNumber, wrapSpeech } from '../../content/speech.ts';
import { speechTicksPerLine } from '../../sim/systems/audience-speech.ts';
import { creditsLineNumber, speakerHome } from '../../sim/systems/audience-listen.ts';
import type { World } from '../../sim/types.ts';
import { drawnOffset, drawnTop } from './entities.ts';
import { drawNine, drawText, edgedText, font, lineHeight, textWidth } from './fx.ts';

// DRAFT: the whole look. A small dark ribbon with pale letters over the
// speaker's head, two rows at most: there to be glanced at or ignored,
// never a dialogue box (the speech is never dialogue; design library doc 03).
const RIBBON = '#2b1d3a';
const EDGE = '#d4af37';
const WORDS = '#f3e9c6';
const ROW = 9;

/**
 * The line each speaker is on, over his head, wherever he is in this room:
 * it follows him when he is carried or thrown. Drawn only for the room the
 * viewer is in (lead's decision 2026-11-23, DRAFT).
 */
export function drawAudience(g: CanvasRenderingContext2D, world: World, content: Content, roomId: string, ox: number, oy: number): void {
  const per = speechTicksPerLine(content.tuning.world.speechLineTime);
  for (const a of Object.values(content.audience ?? {})) {
    const e = world.entities.find((x) => x.id === a.speaker);
    const box = e ? content.characters[e.kind]?.box : undefined;
    if (!e || !box || e.room !== roomId) continue;
    // Step 6 slice B (D-033): while his credits run, his words are the credits line instead of the speech's.
    const credit = a.credits ? creditsLineNumber(content, e.c.listen?.credits) : null;
    const rows = wrapSpeech(credit !== null ? (a.credits![Math.min(credit, a.credits!.length - 1)] ?? '') : speechLine(a, speechLineNumber(a, e.c.audience?.ticks, per)));
    if (rows.length === 0) continue;
    g.font = 'bold 8px monospace';
    g.textBaseline = 'top';
    const pixel = font('light') !== null;
    const row = pixel ? lineHeight('light', ROW) : ROW;
    const w = Math.ceil(Math.max(...rows.map((r) => textWidth(g, r, 'light')))) + 6;
    const h = rows.length * row + 3;
    const W = g.canvas.width;
    const H = g.canvas.height;
    // Round 3 (gap 14): over him where he is drawn (a carried king is in the carrier's hands).
    const off = drawnOffset(e.id);
    const bx = ox + Math.round(e.x) + off.x;
    const by = oy + Math.round(e.y) + off.y;
    const cx = bx + box.w / 2;
    // Round 2: never over the speaker. The ribbon's bottom (its frame and tail included) stays
    // CLEAR px above the top of his picture (box top minus the HEADROOM a crown stands above it),
    // with a tail pointing down at him; where there is no room above, it goes beside him, the
    // tail pointing at his head.
    // Round 3: a carried speaker has his carrier's player-mark over his crown (draw/entities.ts):
    // the ribbon clears that too. DRAFT: CARRIED_MARK.
    const carried = !!e.c.effect?.heldBy || world.entities.some((o) => o.c.carrying?.id === e.id);
    const picTop = Math.min(by - HEADROOM, drawnTop(e.id) ?? by - HEADROOM) - (carried ? CARRIED_MARK : 0);
    let x = Math.round(cx - w / 2);
    let y = picTop - CLEAR - TAIL - 3 - h;
    let tail: 'down' | 'left' | 'right' = 'down';
    if (y < 3) {
      const right = bx + box.w + SIDE_GAP + TAIL + 2;
      const left = bx - SIDE_GAP - TAIL - 2 - w;
      // Round 3 (gap 16): beside him only where the whole ribbon fits on that side; where
      // neither side fits it stays above him, its bottom still clear of his crown, its top
      // running off the screen (the last row, the one he is saying, nearest him). INTENT:
      // never clamped sideways across his box. DRAFT: running off the top, not shrinking.
      if (right + w + 3 <= W) {
        x = right;
        tail = 'left';
        y = Math.max(3, Math.min(H - h - 3, picTop));
      } else if (left >= 3) {
        x = left;
        tail = 'right';
        y = Math.max(3, Math.min(H - h - 3, picTop));
      }
    }
    if (tail === 'down') x = Math.max(3, Math.min(W - w - 3, x));
    // The `ribbon` nine-slice, a little roomier; else the plain ribbon.
    const framed = drawNine(g, 'ribbon', x - 2, y - 2, w + 4, h + 4);
    if (!framed) {
      g.fillStyle = EDGE;
      g.fillRect(x - 1, y - 1, w + 2, h + 2);
      g.fillStyle = RIBBON;
      g.fillRect(x, y, w, h);
    }
    drawTail(g, tail, tail === 'down' ? Math.max(x + 2, Math.min(x + w - 3, Math.round(cx))) : tail === 'left' ? x - 2 : x + w + 2, tail === 'down' ? y + h + 2 : y + Math.min(h - 2, 5));
    rows.forEach((r, i) => {
      // Light letters carry their own shadow; without the font, edged canvas letters as before.
      if (drawText(g, r, x + 3, y + 2 + i * row, 'light')) return;
      if (framed) edgedText(g, r, x + 3, y + 2 + i * row, WORDS, RIBBON);
      else {
        g.fillStyle = WORDS;
        g.fillText(r, x + 3, y + 2 + i * row);
      }
    });
  }
}

/** DRAFT: the roll's row height when there is no pixel font, and the gap between credits lines (in rows). */
const ROLL_ROW = 10;
const ROLL_GAP = 2;
const ROLL_BAND = 'rgba(20, 12, 30, 0.55)';

/**
 * Step 6 slice B (D-033, "a secret, seamless actual end-credits alternate
 * ending"): while a speaker's credits run, his credits lines roll slowly up
 * the middle of the view, over the play, for players in his home room only.
 * INTENT: it takes no input and holds nobody: it is drawn, nothing more, and a
 * player may walk out mid-roll. DRAFT: the look (pace = the whole roll takes
 * as long as he takes to say the lines; pale letters on a faint dark band; drawn under the speaker's ribbon).
 */
export function drawCredits(g: CanvasRenderingContext2D, world: World, content: Content, roomId: string): void {
  for (const a of Object.values(content.audience ?? {})) {
    if (!a.credits?.length || speakerHome(content, a.speaker) !== roomId) continue;
    const e = world.entities.find((x) => x.id === a.speaker);
    const at = e?.c.listen?.credits;
    if (at === null || at === undefined) continue;
    const per = speechTicksPerLine(content.tuning.world.speechLineTime);
    const total = a.credits.length * per;
    g.font = 'bold 8px monospace';
    g.textBaseline = 'top';
    const row = font('light') !== null ? lineHeight('light', ROLL_ROW) + 2 : ROLL_ROW;
    const lines: string[] = [];
    a.credits.forEach((text, i) => {
      if (i > 0) for (let k = 0; k < ROLL_GAP; k++) lines.push('');
      lines.push(...wrapSpeech(text));
    });
    const W = g.canvas.width;
    const H = g.canvas.height;
    // From just below the view's bottom edge to just above its top: the last line leaves as he finishes.
    const travel = H + lines.length * row;
    const top = H - (Math.min(at, total) / total) * travel;
    lines.forEach((r, i) => {
      const y = Math.round(top + i * row);
      if (r === '' || y < -row || y > H) return;
      const w = Math.ceil(textWidth(g, r, 'light'));
      const x = Math.round((W - w) / 2);
      // A faint dark band under each row, so pale letters read over a lit window or a torch.
      g.fillStyle = ROLL_BAND;
      g.fillRect(x - 3, y - 1, w + 6, row);
      if (!drawText(g, r, x, y, 'light')) edgedText(g, r, x, y, WORDS, RIBBON);
    });
  }
}

/** DRAFT: how far a speaker's picture may stand above his box (the contract: the king's crown is 8). */
const HEADROOM = 8;
/** DRAFT: the clear gap between the ribbon (tail included) and the speaker's picture. */
const CLEAR = 4;
/** DRAFT: the tail's length, and the gap from the box when the ribbon is beside him. */
const TAIL = 3;
const SIDE_GAP = 4;
/** DRAFT (round 3): the room a carrier's mark takes over a carried speaker (the mark, its gap and bob). */
const CARRIED_MARK = 14;

/** A small stepped tail in the ribbon's colours, its base on (x, y), pointing down, left or right. */
function drawTail(g: CanvasRenderingContext2D, dir: 'down' | 'left' | 'right', x: number, y: number): void {
  for (let i = 0; i < TAIL; i++) {
    const half = TAIL - 1 - i;
    g.fillStyle = EDGE;
    if (dir === 'down') g.fillRect(x - half - 1, y + i, 2 * half + 3, 1);
    else g.fillRect(dir === 'left' ? x - i - 1 : x + i, y - half - 1, 1, 2 * half + 3);
    g.fillStyle = RIBBON;
    if (dir === 'down') g.fillRect(x - half, y + i, 2 * half + 1, 1);
    else g.fillRect(dir === 'left' ? x - i - 1 : x + i, y - half, 1, 2 * half + 1);
  }
  g.fillStyle = EDGE;
  if (dir === 'down') g.fillRect(x, y + TAIL, 1, 1);
  else g.fillRect(dir === 'left' ? x - TAIL - 1 : x + TAIL, y, 1, 1);
}
