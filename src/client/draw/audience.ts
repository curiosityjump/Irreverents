import type { Content } from '../../content/types.ts';
import { SPEECH_MAX, SPEECH_WRAP, speechLine, speechLineNumber, wrapSpeech } from '../../content/speech.ts';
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
    // Step 6 slice B (D-033; lead's review 2026-12-02): while his credits run, his ribbon rests and the
    // credits are shown once, in the roll (drawCredits).
    if (a.credits?.length && creditsLineNumber(content, e.c.listen?.credits) !== null) continue;
    const rows = wrapSpeech(speechLine(a, speechLineNumber(a, e.c.audience?.ticks, per)));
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

/** DRAFT: the roll's row height when there is no pixel font; the blank rows between two credits lines. */
const ROLL_ROW = 10;
const ROLL_GAP = 1;
/** DRAFT: rows of text the band shows at most, and the band's place as fractions of the view's height. */
const ROLL_ROWS = 5; // the outer rows are the fades: about three read fully at once
const ROLL_CENTRE = 0.42;
const ROLL_TOP_MIN = 0.22; // below the party plate (top left)
const ROLL_BOTTOM_MAX = 0.8; // above the touch controls (bottom corners, sideways)
const ROLL_BACK = 'rgba(20, 12, 30, 0.72)';
const ROLL_STRIP = 'rgba(20, 12, 30, 0.92)';

/**
 * Step 6 slice B (D-033, "a secret, seamless actual end-credits alternate
 * ending"): while a speaker's credits run, his credits lines roll slowly up
 * through one fixed band across the middle of the view, between the party
 * plate and the touch controls, on a dark translucent backing: at most about
 * four rows show at once, a row's height apart, fading in at the band's
 * bottom and out at its top. His ribbon rests meanwhile (drawAudience), so
 * each line is shown once. For players in his home room only.
 * INTENT: it takes no input and holds nobody: it is drawn, nothing more, and a
 * player may walk out mid-roll. DRAFT: the look (lead's review, 2026-12-02);
 * pace: the whole roll takes as long as the credits last.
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
    const text = font('light') !== null ? lineHeight('light', ROLL_ROW) : ROLL_ROW;
    const row = text + Math.max(2, Math.round(text / 3)); // at least a line height apart: no two rows touch
    const W = g.canvas.width;
    const H = g.canvas.height;
    // Rows as wide as the view allows (a credits line on one row when sideways), never narrower than the ribbon's.
    const letter = textWidth(g, 'MMMMMMMMMM', 'light') / 10 + 0.1;
    const wrap = Math.max(SPEECH_WRAP, Math.min(SPEECH_MAX, Math.floor((W - 20) / letter)));
    // Each credits line is one block of rows; a block fades as a whole (lead's review, a0443ce).
    const blocks: { first: number; rows: string[] }[] = [];
    let at0 = 0;
    a.credits.forEach((t, i) => {
      if (i > 0) at0 += ROLL_GAP;
      const rows = wrapSpeech(t, wrap);
      blocks.push({ first: at0, rows });
      at0 += rows.length;
    });
    const lines = blocks.flatMap((k) => k.rows);
    const width = Math.ceil(Math.max(...lines.map((r) => textWidth(g, r, 'light')))) + 12;
    const bandW = Math.min(W - 6, width);
    const bandH = Math.min(ROLL_ROWS * row, Math.floor((ROLL_BOTTOM_MAX - ROLL_TOP_MIN) * H));
    const bandTop = Math.round(Math.max(ROLL_TOP_MIN * H, Math.min(ROLL_BOTTOM_MAX * H - bandH, ROLL_CENTRE * H - bandH / 2)));
    const bandX = Math.round((W - bandW) / 2);
    const fade = row; // a row's height of fade at each edge
    g.save();
    g.fillStyle = ROLL_BACK;
    g.fillRect(bandX, bandTop - 2, bandW, bandH + 4);
    g.beginPath();
    g.rect(bandX, bandTop, bandW, bandH);
    g.clip();
    // From below the band's bottom to above its top: the last block leaves as the credits end.
    const travel = bandH + at0 * row;
    const top = bandTop + bandH - (Math.min(at, total) / total) * travel;
    for (const k of blocks) {
      const y0 = Math.round(top + k.first * row);
      const y1 = y0 + (k.rows.length - 1) * row + text;
      // Faded to nothing by the time any row of the block would cross the band's edge: nothing is ever cut,
      // and a wrapped line's rows always share one brightness.
      const edge = Math.min(y0 - bandTop, bandTop + bandH - y1);
      if (edge <= 0) continue;
      const alpha = Math.min(1, edge / fade);
      k.rows.forEach((r, i) => {
        const y = y0 + i * row;
        const w = Math.ceil(textWidth(g, r, 'light'));
        const x = Math.round((W - w) / 2);
        // INTENT (lead's review, a0443ce): a near-opaque strip under each row, so the words sit above the bodies
        // behind the band (the advisor on his ledge once showed through the end of a line, upright).
        g.globalAlpha = alpha;
        g.fillStyle = ROLL_STRIP;
        g.fillRect(x - 3, y - 1, w + 6, text + 2);
        if (!drawText(g, r, x, y, 'light')) edgedText(g, r, x, y, WORDS, RIBBON);
      });
    }
    g.restore();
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
