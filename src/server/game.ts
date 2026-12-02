// The server's half of the network layer: one World per named world, the
// players in it, the tick and the snapshots (docs/mechanisms/network.md).
import type http from 'node:http';
import { WebSocketServer } from 'ws';
import type { WebSocket } from 'ws';
import type { Content } from '../content/types.ts';
import { clone, DEFAULT_WORLD, looksLikeEntity, playerEntityId } from '../net/protocol.ts';
import type { ClientMessage, ServerMessage } from '../net/protocol.ts';
import { applyEffect, heldBy } from '../sim/effects.ts';
import { maxHearts } from '../sim/hearts.ts';
import type { Effect } from '../sim/effects.ts';
import { boxInSolid, firstFreeMember, memberTaken } from '../sim/party.ts';
import { step } from '../sim/step.ts';
import { applyChange, applyTuningDiff, refuseChange, tuningDiff, tuningRules } from '../sim/tuning-rules.ts';
import { DT } from '../sim/types.ts';
import type { Entity, Input, SimEvent, World } from '../sim/types.ts';
import { createWorld, findEntity, NO_INPUT, populateRoom, removeEntity, spawnPlayer } from '../sim/world.ts';
import { createSaves, GAME_PREFIX, gameCode, isGameCode, SAVE_EVERY_MS } from './saves.ts';
import type { Store } from './store.ts';

interface Player {
  id: string;
  sock: WebSocket | null;
  slot: number;
  /** The input last given to step() for this player. */
  input: Input;
  inputAt: number;
  /** Inputs reported and not yet stepped, one per simulation tick, oldest first. */
  queue: Input[];
  /** The page's own tick count at its latest report. */
  ct: number;
  /** When a character whose page went away is removed. */
  staleAt: number | null;
  /** Effects on this player's character that their page has not acknowledged yet, oldest first. */
  pending: { id: number; effect: Effect; sentAt: number }[];
}

/** DRAFT: how long before an unacknowledged effect is sent again. */
const RESEND_MS = 300;

export interface GameWorld {
  name: string;
  world: World;
  players: Map<string, Player>;
  owed: number;
  events: SimEvent[];
  /**
   * Step 2 (?tune): this world's own content, made the first time someone
   * tunes it, with its own copy of the tuning numbers; until then the
   * shared content. INTENT: one world's dials never move another's.
   */
  content?: Content;
  /** Step 17: a kept game's code (the world is `game-<code>`), else absent. */
  game?: string;
  /** Step 17: when this game was last saved (ms). */
  savedAt?: number;
  /** Step 17 (hardening): set aside after a throw; never stepped, saved or joined again (see setAside). */
  broken?: boolean;
}

export interface GameOptions {
  content: Content;
  commit: string;
  startedAt: string;
  /**
   * Step 17 (additive): where kept games are saved (src/server/saves.ts).
   * Absent: no world is ever saved or loaded (the in-process checks that
   * predate it).
   */
  store?: Store;
  /** Step 17: something about a save that a person should know (src/server/main.ts sends it to /debug/errors). */
  problem?: (message: string) => void;
  /** Step 17: how often a game is saved while anyone is in it (ms); SAVE_EVERY_MS unless a check says otherwise. */
  saveEveryMs?: number;
  /**
   * Step 22 (additive, the seventh builder): worlds made for a local check
   * may start part-played (`makeWorld`). Set only by scripts/e2e.ts's own
   * server (IRREVERENTS_CHECK_HOOKS=1, read in src/server/main.ts); absent
   * everywhere else, the live address included.
   */
  checkHooks?: boolean;
}

/** A world named so by a check starts with the whole party down to its last heart (`checkHooks` only). */
export const HEARTS_LOW_PREFIX = 'e2e-hearts-low-';

/**
 * Brief found-in-a-pile: where a check's saved world asks a fresh joiner to start (`World` carries it only in a world
 * written by scripts/e2e/escalation.ts): a room, an x, and the y of the feet. INTENT: never reachable by a real player:
 * honoured only under `checkHooks` (as HEARTS_LOW_PREFIX is), so on the live address the field, if any world ever had
 * it, does nothing; and no player body is saved (saves.ts), so the field places a body, never stores one.
 */
export interface CheckSpawn {
  room: string;
  x: number;
  feet: number;
}

/** Moves a freshly spawned player body to the world's `checkSpawn`, under `checkHooks` only; returns whether it moved. */
export function placeForCheck(world: World, content: Content, e: Entity, checkHooks: boolean | undefined): boolean {
  const at = (world as World & { checkSpawn?: CheckSpawn }).checkSpawn;
  if (!checkHooks || !at || !content.rooms[at.room] || !Number.isFinite(at.x) || !Number.isFinite(at.feet)) return false;
  const box = content.characters[e.kind]?.box;
  if (!box) return false;
  e.room = at.room;
  e.x = at.x;
  e.y = at.feet - box.h;
  e.vx = 0;
  e.vy = 0;
  return true;
}

function cleanInput(raw: unknown): Input {
  const i = (raw ?? {}) as Partial<Input>;
  const axis = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(-1, Math.min(1, v)) : 0);
  const out: Input = { x: axis(i.x), y: axis(i.y), held: Array.isArray(i.held) ? i.held.filter((a) => typeof a === 'string').slice(0, 32) : [] };
  // Step 11: a tap on the game view (src/sim/types.ts). Finite numbers or nothing; a slot is a small whole number.
  const t = i.tap as Record<string, unknown> | undefined;
  const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
  if (t && typeof t === 'object' && num(t.x) && num(t.y) && num(t.n)) {
    out.tap = { x: t.x, y: t.y, n: t.n };
    if (Number.isInteger(t.slot) && (t.slot as number) >= 0 && (t.slot as number) < 16) out.tap.slot = t.slot as number;
    // The regular the page drew under the finger: an id, judged by the server (cantina-swap.ts), never trusted for more.
    if (typeof t.id === 'string' && t.id.length > 0 && t.id.length <= 64) out.tap.id = t.id;
  }
  // The menu's way back (src/sim/systems/menu-back.ts): a press count, a finite number or nothing.
  const b = i.back as Record<string, unknown> | undefined;
  if (b && typeof b === 'object' && num(b.n)) out.back = { n: b.n };
  return out;
}

/** DRAFT: how long a page may say nothing before its character is shown as away (ms). A page in view reports many times a second. */
const AWAY_SILENCE_MS = 2500;

export function attachGame(server: http.Server, opts: GameOptions) {
  const { content } = opts;
  const net = content.net;
  const worlds = new Map<string, GameWorld>();
  const rules = tuningRules(content);
  const saves = opts.store ? createSaves(opts.store, { content, commit: opts.commit, problem: opts.problem ?? ((m) => console.error(`saves: ${m}`)) }) : null;
  const saveEveryMs = opts.saveEveryMs ?? SAVE_EVERY_MS;
  const report = opts.problem ?? ((m: string) => console.error(`game: ${m}`));
  const saveGame = (gw: GameWorld): void => {
    // INTENT: a world set aside after a throw is never written over its save (see setAside).
    if (!saves || !gw.game || gw.broken) return;
    saves.save(gw.game, gw.world);
    gw.savedAt = Date.now();
  };

  const send = (sock: WebSocket | null, m: ServerMessage | string): void => {
    if (sock && sock.readyState === sock.OPEN) sock.send(typeof m === 'string' ? m : JSON.stringify(m));
  };

  /** Step 17 (hardening): kept games set aside since this server started. Joining one is refused until a restart (a new build may run it). */
  const setAsideGames = new Set<string>();
  /** DRAFT: the words a player is shown when their world is set aside. */
  const whyGone = (code: string | null | undefined): string =>
    code ? 'This saved game could not run on this version. It was kept as it was.' : 'Something went wrong in this world, so it was started again.';
  const tellGone = (sock: WebSocket | null, code: string | null | undefined, why = whyGone(code)): void => {
    send(sock, { t: 'gone', why });
    sock?.close(4002, 'set aside');
  };
  const describe = (err: unknown): string => {
    const e = err instanceof Error ? err : new Error(String(err));
    const at = (e.stack ?? '').split('\n').find((l) => l.trim().startsWith('at '))?.trim() ?? '';
    return `${e.name}: ${e.message}${at ? ` (${at})` : ''}`;
  };
  /**
   * INTENT: nothing one world does may take the server down: a throw while
   * stepping it or handling one of its messages sets THAT world aside (a
   * save from an older build whose bodies lack a field a later system
   * reads did exactly this, and took `main` down with it, again on every
   * reconnect). Said once in /debug/errors (no code, no name: errors.ts's
   * rule); its players are told and sent back to the start screen, never
   * left reconnecting into it; a kept game is never written over its save
   * and is not loaded again until the server restarts. `main` or a `?room=`
   * world starts fresh at the next join.
   */
  const setAside = (gw: GameWorld, err: unknown, during: string): void => {
    if (gw.broken) return;
    gw.broken = true;
    if (gw.game) setAsideGames.add(gw.game);
    const what = gw.game ? 'a kept game' : gw.name === DEFAULT_WORLD ? "everyone's kingdom" : 'a private world';
    report(`${what} was set aside (its players sent to the start screen${gw.game ? ', its save left as it was' : ''}) after ${during} threw: ${describe(err)}`);
    for (const p of gw.players.values()) tellGone(p.sock, gw.game);
    if (worlds.get(gw.name) === gw) worlds.delete(gw.name);
  };

  /**
   * THE one place a world is created (docs/mechanisms/network.md). Anything
   * a new world should start with goes here.
   */
  const makeWorld = (name: string): GameWorld | { newer: number } => {
    const gw: GameWorld = { name, world: createWorld(), players: new Map(), owed: 0, events: [] };
    // Step 17: a kept game (`game-<CODE>`) with a save is built from it
    // (saves.ts load places every room's placements again itself); a new
    // code, `main` and every `?room=` world start fresh, as before.
    const code = saves ? gameCode(name) : null;
    const saved = code ? saves!.load(code) : null;
    if (saved && 'newer' in saved) return saved;
    if (code) {
      gw.game = code;
      gw.savedAt = Date.now();
    }
    if (saved) gw.world = saved.world;
    else {
      // Step 13 (docs/mechanisms/recruits.md): a new world people play in
      // (everyone's kingdom, a new kept game) starts with the roster's
      // `start` unlocked; the rest are found. DRAFT: a `?room=` world (made
      // for checks) has no roster of its own, so it keeps everyone, and an
      // old save without one keeps everyone too (src/sim/roster.ts).
      if (name === DEFAULT_WORLD || code) gw.world.roster = [...content.roster.start];
      // Whatever content/placements/ puts in each room (crates, dummies, people).
      for (const roomId of Object.keys(content.rooms)) populateRoom(gw.world, content, roomId);
      // INTENT (Step 22, the seventh builder; the lead: "seed hearts through a server hook for check worlds
      // only ... never reachable by a real player"): a local check's world named HEARTS_LOW_PREFIX… starts with
      // the party's first member on one heart and every other member out, so one fall is the game over
      // (scripts/e2e/stage.ts, stage-beaten-entrance). Only with `checkHooks`, which only scripts/e2e.ts's
      // own server sets: on the live address the prefix is an ordinary private world.
      if (opts.checkHooks && name.startsWith(HEARTS_LOW_PREFIX)) {
        const members = gw.world.party ?? content.party.members;
        gw.world.heartsLost = Object.fromEntries(members.map((m, i) => [m, maxHearts(content, m) - (i === 0 ? 1 : 0)]));
      }
    }
    return gw;
  };

  /**
   * THE one place the server receives each tick's events from step()
   * (docs/mechanisms/network.md). Anything the server itself does about an
   * event (beyond sending it to the pages) goes here.
   */
  const onEvents = (gw: GameWorld, events: SimEvent[]): void => {
    gw.events.push(...events);
    if (gw.events.length > 500) gw.events.splice(0, gw.events.length - 500);
  };

  const removePlayer = (gw: GameWorld, p: Player): void => {
    removeEntity(gw.world, playerEntityId(p.id));
    gw.players.delete(p.id);
    // INTENT: a PRIVATE world is forgotten when its last player is gone, so
    // one made for a check (`?room=check-...`) leaves nothing behind.
    // INTENT: the world everyone shares is never forgotten while the server
    // runs: what players did to its rooms stays done when the last one
    // leaves (World.rooms is "never reset when a room empties", D-077).
    // DRAFT: it keeps being simulated while empty.
    // Step 17: a kept game is saved first, then forgotten like any private
    // world; joining it again builds it from that save.
    if (gw.players.size === 0 && gw.name !== DEFAULT_WORLD) {
      saveGame(gw);
      worlds.delete(gw.name);
    }
  };

  // INTENT: "while a character is held or flying from a hit, the server's
  // word wins" (docs/plan/step-1.md). Held, or with an effect its page has
  // not acknowledged, a player's character is simulated here and the page's
  // reports of it are set aside; once free and acknowledged, the page's own
  // simulation is the truth again. Without this a report sent just before
  // the effect arrived would undo it (and a door could fire twice).
  const serverMoves = (gw: GameWorld, p: Player): boolean => {
    if (p.pending.length > 0) return true;
    const e = findEntity(gw.world, playerEntityId(p.id));
    return !!e && heldBy(e) !== null;
  };

  /**
   * A page reported its character as a party member another player holds:
   * keep the one it had (a reconnect whose character was removed gets the
   * first free one, as joining does) and tell the page with `become`, feet
   * and middle kept, at the server's last place if the old body would not
   * fit there. A member nobody else holds is left alone.
   */
  const refuseTaken = (gw: GameWorld, p: Player, e: Entity, was: Entity | undefined): void => {
    const members = gw.world.party ?? content.party.members;
    if (!members.includes(e.kind) || !memberTaken(gw.world, e.kind, e.id)) return;
    const to = was?.kind ?? firstFreeMember(gw.world, content);
    const now = content.characters[e.kind];
    const back = to ? content.characters[to] : undefined;
    const room = content.rooms[e.room];
    if (!to || !now || !back || !room || to === e.kind) return;
    let x = e.x + (now.box.w - back.box.w) / 2;
    let y = e.y + now.box.h - back.box.h;
    if (was && was.room === e.room && boxInSolid(room, x, y, back.box.w, back.box.h, gw.world)) {
      x = was.x;
      y = was.y;
    }
    const effect: Effect = { kind: 'become', to, x, y };
    applyEffect(e, effect);
    const fx = { id: ++nextFx, effect, sentAt: Date.now() };
    p.pending.push(fx);
    send(p.sock, { t: 'fx', id: fx.id, effect, e });
  };

  /** Puts what a page says about its own character into the world, keeping what is the server's to say. */
  const adopt = (gw: GameWorld, p: Player, raw: unknown): boolean => {
    if (!looksLikeEntity(raw)) return false;
    if (!content.rooms[raw.room] || !content.characters[raw.kind]) return false;
    if (serverMoves(gw, p)) return true;
    const e = clone(raw);
    e.id = playerEntityId(p.id);
    e.player = p.id;
    const i = gw.world.entities.findIndex((x) => x.id === e.id);
    // INTENT: who owns which part of a player's entity. The PAGE owns the
    // body's motion and identity: every top-level field (x, y, speeds,
    // facing, onGround, room, kind). The SERVER owns its copy of `c`, the
    // per-verb and per-system state: it starts from the page's on joining
    // and from then on is advanced only by the server's own step(), fed the
    // player's input tick by tick. So what a server-run system writes there
    // (what was picked up, a press already seen) survives every report, and
    // a press is seen once: on the tick the server's copy first holds it.
    if (i >= 0) e.c = gw.world.entities[i]!.c;
    // INTENT: the one exception to the page owning `kind`: "A character
    // cannot be controlled by two humans at once" (library doc 05). A page
    // that reports a party member another player of this world already
    // plays (two switch presses in the same instant on two phones) keeps
    // the member it had, and its page is put back by a `become` effect.
    // DRAFT: the switch gap (docs/mechanisms/party-and-switching.md).
    const was = i >= 0 ? gw.world.entities[i]! : undefined;
    if (!was || e.kind !== was.kind) refuseTaken(gw, p, e, was);
    // Keeps `away` as the tick set it: only the tick decides it.
    e.c.net = i >= 0 && e.c.net?.away ? { slot: p.slot, away: true } : { slot: p.slot };
    if (i >= 0) gw.world.entities[i] = e;
    else {
      // Sorted by id, as World requires.
      let at = 0;
      while (at < gw.world.entities.length && gw.world.entities[at]!.id < e.id) at++;
      gw.world.entities.splice(at, 0, e);
    }
    return true;
  };

  const worldNameOf = (m: { world?: unknown }): string => (typeof m.world === 'string' && m.world.length > 0 ? m.world.slice(0, 64) : DEFAULT_WORLD);
  const join = (sock: WebSocket, m: Extract<ClientMessage, { t: 'join' }>): { gw: GameWorld; p: Player } | null => {
    if (typeof m.player !== 'string' || m.player.length < 1 || m.player.length > 64) return null;
    const name = worldNameOf(m);
    const code = gameCode(name);
    if (code && setAsideGames.has(code)) {
      tellGone(sock, code);
      return null;
    }
    let gw = worlds.get(name);
    if (!gw) {
      const made = makeWorld(name);
      if ('newer' in made) {
        // INTENT: a save written by a newer build is neither loaded nor
        // written over (saves.ts); its players are told, as for a set-aside game.
        if (code) setAsideGames.add(code);
        report(`a kept game's save is version ${made.newer}, newer than this build knows; it was left as it was and not loaded`);
        tellGone(sock, code, 'This saved game was made by a newer version of the game. It was kept as it was.');
        return null;
      }
      worlds.set(name, (gw = made));
    }
    let p = gw.players.get(m.player);
    if (p) {
      // INTENT: the same player id coming back takes its character over; it
      // never spawns a second one. The older socket, if still there, is let go.
      const old = p.sock;
      p.sock = sock;
      if (old && old !== sock) old.close(4001, 'taken over');
    } else {
      let slot = 0;
      const used = new Set([...gw.players.values()].map((q) => q.slot));
      while (used.has(slot)) slot++;
      p = { id: m.player, sock, slot, input: NO_INPUT, inputAt: 0, queue: [], ct: 0, staleAt: null, pending: [] };
      gw.players.set(p.id, p);
    }
    p.staleAt = null;
    const id = playerEntityId(p.id);
    // A page that has played keeps its own place; a new one is placed by the server.
    if (!m.fresh) adopt(gw, p, m.e);
    if (!findEntity(gw.world, id)) {
      // INTENT: joining seats you in the one shared party. No character is
      // passed: the simulation picks a member nobody is playing (and the
      // first again when all are taken; nobody is turned away). Leaving is
      // removeEntity; coming back while the character exists calls nothing.
      const e = spawnPlayer(gw.world, content, { player: p.id, room: content.game.startRoom, spawn: p.slot });
      e.c.net = { slot: p.slot };
      // Brief found-in-a-pile: a local check's saved world may start the joiner elsewhere (placeForCheck; checkHooks only).
      placeForCheck(gw.world, content, e, opts.checkHooks);
    }
    send(sock, { t: 'welcome', commit: opts.commit, startedAt: opts.startedAt, player: p.id, e: findEntity(gw.world, id)!, tick: gw.world.tick });
    // Someone joining a world that was tuned plays by its numbers, not the shipped ones.
    if (gw.content) send(sock, { t: 'tuning', diff: tuningDiff(content.tuning, gw.content.tuning) });
    return { gw, p };
  };

  /**
   * A page's `?tune` change (docs/mechanisms/tuning-panel.md). INTENT: a
   * page is not trusted to send sane numbers (friends, but a bug is not):
   * an unknown set or name, a non-number or a number outside its declared
   * range refuses the whole message, and nothing in it is applied.
   * DRAFT: a change applies to the whole world it was made in, for
   * everyone in it, until the server restarts (every code push restarts
   * it); nothing is kept anywhere (docs/decisions-log.md).
   */
  const tune = (gw: GameWorld, p: Player, m: Extract<ClientMessage, { t: 'tune' }>): void => {
    const changes: unknown[] = Array.isArray(m.changes) ? m.changes : [];
    const ok = Array.isArray(m.changes) && changes.length <= 500 && changes.every((c) => refuseChange(rules, c) === null);
    if (ok) {
      const own = (gw.content ??= { ...content, tuning: clone(content.tuning) });
      if (m.reset === true) applyTuningDiff(own.tuning, content.tuning, {});
      for (const c of changes as Parameters<typeof applyChange>[2][]) applyChange(own.tuning, content.tuning, c);
    }
    const msg: ServerMessage = { t: 'tuning', diff: gw.content ? tuningDiff(content.tuning, gw.content.tuning) : {} };
    // A refused change is answered to its sender alone, so its page puts its own numbers back.
    if (!ok) return send(p.sock, msg);
    const text = JSON.stringify(msg);
    for (const q of gw.players.values()) send(q.sock, text);
  };

  const wss = new WebSocketServer({ server, path: '/ws' });
  wss.on('connection', (sock) => {
    let here: { gw: GameWorld; p: Player } | null = null;
    sock.on('message', (data) => {
      let m: ClientMessage;
      try {
        m = JSON.parse(data.toString()) as ClientMessage;
      } catch {
        return;
      }
      if (!m || typeof m !== 'object') return;
      // INTENT: a throw here would end the process (see setAside).
      try {
        handle(m);
      } catch (err) {
        const gw = here?.gw ?? (m.t === 'join' ? worlds.get(worldNameOf(m)) : undefined);
        if (gw) setAside(gw, err, `a ${String(m.t).slice(0, 12)} message`);
        else {
          // A world that threw while being made (a save that cannot even be loaded).
          const code = m.t === 'join' ? gameCode(worldNameOf(m)) : null;
          if (code) setAsideGames.add(code);
          report(`${code ? 'a kept game' : 'a world'} could not be made${code ? ' (its save left as it was)' : ''}: ${describe(err)}`);
          tellGone(sock, code);
        }
        here = null;
      }
    });
    const handle = (m: ClientMessage): void => {
      if (m.t === 'ping') return send(sock, { t: 'pong', n: m.n });
      if (m.t === 'join') {
        here = join(sock, m);
        if (!here) sock.close(4000, 'bad join');
        return;
      }
      if (!here || here.p.sock !== sock) return;
      if (m.t === 'me') {
        if (!adopt(here.gw, here.p, m.e)) return;
        const list = Array.isArray(m.is) && m.is.length > 0 ? m.is.slice(-12) : [m.i];
        here.p.queue.push(...list.map(cleanInput));
        // DRAFT: if the page runs ahead of the server, the oldest ticks are dropped.
        if (here.p.queue.length > 12) here.p.queue.splice(0, here.p.queue.length - 12);
        here.p.inputAt = Date.now();
        here.p.ct = typeof m.ct === 'number' ? m.ct : here.p.ct;
      } else if (m.t === 'tune') {
        tune(here.gw, here.p, m);
      } else if (m.t === 'ack') {
        here.p.pending = here.p.pending.filter((f) => f.id !== m.id);
      } else if (m.t === 'bye') {
        removePlayer(here.gw, here.p);
        here = null;
        sock.close(1000, 'bye');
      }
    };
    const gone = (): void => {
      if (!here || here.p.sock !== sock) return;
      here.p.sock = null;
      here.p.input = NO_INPUT;
      here.p.queue = [];
      // DRAFT: how long a character waits for its page to come back
      // (content/net.json staleSeconds). Step 5 owns what the others see meanwhile.
      here.p.staleAt = Date.now() + net.staleSeconds * 1000;
    };
    sock.on('close', gone);
    sock.on('error', gone);
  });

  // Effect ids only ever grow, across restarts too, so a page can tell a resent copy from a new effect.
  let nextFx = Date.now();

  const tickWorld = (gw: GameWorld, now: number): void => {
    // INTENT: a character a page owns is a puppet here: its state is the
    // page's latest report, put back after every tick. The world is still
    // stepped with that character in it and its player's input, so whatever
    // the server simulates can see it and act on it. What the world does TO
    // it is an effect (src/sim/effects.ts): sent to its page, numbered,
    // resent until acknowledged; until then (and while it is held) the
    // character is not a puppet but simulated here.
    const inputs: Record<string, Input> = {};
    const puppets: { id: string; before: Entity }[] = [];
    for (const p of gw.players.values()) {
      const id = playerEntityId(p.id);
      const e = findEntity(gw.world, id);
      if (!e) continue;
      // DRAFT (Step 5): a friend whose page went away looks away, not frozen.
      // While the socket is closed (until staleSeconds removes the
      // character) or nothing has come from the page for AWAY_SILENCE_MS (a
      // locked phone keeps its socket for a while), the character carries
      // `away` on the server's own component, which every snapshot copies.
      const away = !p.sock || (p.inputAt > 0 && now - p.inputAt > AWAY_SILENCE_MS);
      if ((e.c.net?.away === true) !== away) e.c.net = away ? { slot: p.slot, away: true } : { slot: p.slot };
      // One reported tick of input per server tick; between reports the last
      // one is held (for inputHoldMs at most, so a vanished page lets go).
      p.input = p.queue.shift() ?? (p.sock && now - p.inputAt <= net.inputHoldMs ? p.input : NO_INPUT);
      inputs[p.id] = p.input;
      if (!serverMoves(gw, p)) puppets.push({ id, before: clone(e) });
    }
    const events = step(gw.world, inputs, gw.content ?? content);
    onEvents(gw, events);
    const hit = new Set<string>();
    for (const ev of events) {
      if (ev.type !== 'effect' || ev.player === null) continue;
      const p = gw.players.get(ev.player);
      const e = findEntity(gw.world, ev.entity);
      if (!p || !e) continue;
      hit.add(ev.entity);
      const fx = { id: ++nextFx, effect: ev.effect, sentAt: now };
      p.pending.push(fx);
      send(p.sock, { t: 'fx', id: fx.id, effect: fx.effect, e });
    }
    for (const o of puppets) {
      if (hit.has(o.id)) continue;
      const i = gw.world.entities.findIndex((x) => x.id === o.id);
      if (i < 0) continue;
      // The motion goes back to what the page reported; `c` stays as the step left it (see adopt).
      o.before.c = gw.world.entities[i]!.c;
      gw.world.entities[i] = o.before;
    }
    for (const p of gw.players.values()) {
      const e = findEntity(gw.world, playerEntityId(p.id));
      for (const fx of p.pending) {
        if (!e || now - fx.sentAt < RESEND_MS) continue;
        fx.sentAt = now;
        send(p.sock, { t: 'fx', id: fx.id, effect: fx.effect, e });
      }
    }
  };

  // INTENT: a fixed timestep fed by real time with a cap on catching up: a
  // slow moment costs a few dropped ticks, never a spiral, and the
  // simulation itself never reads a clock.
  let last = Date.now();
  let lastSnap = last;
  const timer = setInterval(() => {
    const now = Date.now();
    const elapsed = Math.min((now - last) / 1000, net.maxCatchUpTicks * DT);
    last = now;
    const snap = now - lastSnap >= 1000 / net.snapshotRate - 2;
    if (snap) lastSnap = now;
    for (const gw of [...worlds.values()]) {
      // INTENT: one world's throw never stops the others or the server (see setAside).
      try {
        stepAndSend(gw, now, elapsed, snap);
      } catch (err) {
        setAside(gw, err, 'a tick');
      }
    }
  }, 1000 / 120);

  /** One world's share of a timer beat: forget stale players, save, step, send. */
  function stepAndSend(gw: GameWorld, now: number, elapsed: number, snap: boolean): void {
    {
      for (const p of [...gw.players.values()]) {
        if (!p.sock && p.staleAt !== null && now >= p.staleAt) removePlayer(gw, p);
      }
      if (!worlds.has(gw.name)) return;
      // DRAFT (Step 17): a kept game is saved every saveEveryMs while anyone is in it.
      if (gw.game && gw.players.size > 0 && now - (gw.savedAt ?? 0) >= saveEveryMs) saveGame(gw);
      gw.owed += elapsed;
      while (gw.owed >= DT) {
        tickWorld(gw, now);
        gw.owed -= DT;
      }
      if (!snap) return;
      const stamps: Record<string, number> = {};
      for (const p of gw.players.values()) stamps[playerEntityId(p.id)] = p.ct;
      // DRAFT: a page is sent every player (wherever they are, so friends can
      // be found) and everything else in the content room its own character
      // is in; whole, 20 times a second, moved or not. Still the first thing
      // to trim when a room fills up (send only what changed).
      const byRoom = new Map<string, string>();
      for (const p of gw.players.values()) {
        if (!p.sock) continue;
        const room = findEntity(gw.world, playerEntityId(p.id))?.room ?? '';
        let text = byRoom.get(room);
        if (text === undefined) {
          // Step 22: a stage's home copy (World.stageHome, src/sim/stage.ts) is the server's alone: a page never restores.
          const { stageHome: _home, ...shared } = gw.world;
          const w: World = { ...shared, entities: gw.world.entities.filter((e) => e.player !== null || e.room === room) };
          byRoom.set(room, (text = JSON.stringify({ t: 'snap', w, stamps, ev: gw.events } satisfies ServerMessage)));
        }
        send(p.sock, text);
      }
      gw.events = [];
    }
  }

  return {
    /** The live worlds by name. For /healthz counts and the in-process check; treat as read-only elsewhere. */
    worlds,
    /** `players`: connected to the world everyone shares (look before pushing code). `playersEverywhere` counts private worlds too. */
    counts: (): { players: number; worlds: number; playersEverywhere: number } => {
      const connected = (gw: GameWorld | undefined): number => (gw ? [...gw.players.values()].filter((p) => p.sock).length : 0);
      return {
        players: connected(worlds.get(DEFAULT_WORLD)),
        worlds: worlds.size,
        playersEverywhere: [...worlds.values()].reduce((n, gw) => n + connected(gw), 0),
      };
    },
    /** Step 17: whether a kept game with this code exists (being played now, or saved). */
    /** Step 17: how many games have a save (for /healthz). */
    savedGames: (): number => saves?.count() ?? 0,
    /** Step 17: when the kept game's save was last written (ISO time), or null. For GET /game/<CODE>: how a session proves the save at a deploy ran. */
    gameSavedAt: (code: string): string | null => (isGameCode(code) && saves ? saves.savedAt(code) : null),
    gameExists: (code: string): boolean => isGameCode(code) && (worlds.has(GAME_PREFIX + code) || !!saves?.has(code)),
    /** Step 17: save every kept game being played now (the server is being stopped). */
    saveAll: (): number => {
      let n = 0;
      for (const gw of worlds.values()) {
        if (!gw.game || gw.broken) continue;
        saveGame(gw);
        n++;
      }
      return n;
    },
    close(): void {
      clearInterval(timer);
      for (const c of wss.clients) c.terminate();
      wss.close();
    },
  };
}
export type Game = ReturnType<typeof attachGame>;
