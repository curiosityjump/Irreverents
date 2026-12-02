# Questions for the owner

**Standing.** The one list of questions waiting on the owner. New
questions go to `docs/questions-inbox.md`; Vision Partner
(`docs/vision-partner-role.md`) curates **Open** and **Parked** and reads
them to the owner. The governing document holds each answer; this file
holds what is open. Once an answer is acted on, the orchestrator deletes
its outbox entry and the commit message names what was done (git log is
the record; `docs/answers-archive.md` holds receipts up to 2026-11-23).

## Current sessions

- **Vision Partner:** session_017WiGzH2sJsLQebAuQnEFzS (third; picked up 2026-11-24 ~14:40 UTC from session_017WiGzGHxdLq71CDUoQZz9Z, whose handoff commit is d15445f)
- **Orchestrator:** session_017WiGzFK6Zg9aJY9eVefuFW (handed off 2026-12-02 13:25 UTC; its handoff commit is the one whose message begins "Orchestrator handoff at 13:25 UTC"; it started its successor itself, which sets this line at pickup; until then messages here are forwarded)
  This line is the one address every session uses to reach the current
  orchestrator; Vision Partner's doorbell goes only here.
- **Questions per message the owner wants:** 3 (the default; record the
  owner's own number here, quoted, if they set one).
- **Next id:** Q-021

## How to feed this file

**Don't append here — only Vision Partner writes this file** (except the
header's **Orchestrator** line, which each orchestrator sets at pickup and
handoff, `docs/roles/orchestrator-card.md`). New
questions go to `docs/questions-inbox.md` (its
header says how, and holds the entry format). Vision Partner moves each
one into **Open** below. Answers leave through `docs/answers-outbox.md`;
the orchestrator deletes each entry once acted on and names what was done
in the commit message. All of this
happens in the repository, not in chat: a question that exists only in a
chat message is a question that will be lost. (Exception: at genesis,
Vision Partner writes the first questions straight into Open;
`docs/vision-partner-role.md`, "Genesis".)

## Ids

- Format `Q-NNN`, three digits, zero-padded (`Q-001`); past `Q-999`, just
  keep counting (`Q-1000`).
- **Only Vision Partner assigns ids**, when it moves an entry out of the
  inbox. Askers write `Q-?`.
- The next id is the **Next id** line above. Vision Partner bumps it in
  the same commit that uses it, and checks it against the highest id that
  appears anywhere (`grep -rhoE 'Q-[0-9]+' docs | sort -t- -k2 -n | tail -1`).
- **Never reuse or renumber an id**, even for a dropped question: plan
  steps, receipts and code comments cite questions by id.
- A question split into several gets new ids for the parts; the original
  closes with a commit message naming them.

## Entry format

The inbox format (`docs/questions-inbox.md`) plus what Vision Partner
adds:

```markdown
### Q-NNN · <title in the owner's terms>
- **Asked by:** <role, step or brief>, `<session id>`, <date UTC>, parent `<session id>`
- **Question:** <one paragraph in the owner's terms: what the thing is (quoted, not referred to), what is stuck on it, the options and how each would feel to use>
- **Unblocks:** <Step N, a brief, or what happens the day it is answered>
- **Recommendation:** <one line; "yes" takes it; Vision Partner's own is labelled "(Vision Partner's)">
- **Answer goes to:** <file> "<section>"
- **Source:** <file:line, or "this entry">
- **Blocking:** yes | no
- **As asked:** <the asker's original words, if rewritten>
```

Optional lines: **Note (Vision Partner, <date>):** for context added since
asking; **Needs trying first:** when the owner has to try something before
answering; **Parked by you:** the owner's quoted words, in Parked.

**Ordering Open:** blocking first; then by how much work waits on the
answer; then questions that need the owner to try something, grouped under
one bold headline per thing to try; then the rest. Bold headlines between
entries group them; they are not entries.

---

## Open (6)

### Q-020 · Should the menu's "Back to the cantina" work while guards are chasing you?
- **Asked by:** orchestrator (Step 26, the cantina's shortcut doors), `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 12:25 UTC, parent `session_017WiGzGgiMLCwNj9zptZqBz`
- **Question:** Your rule D-088 says "If the player is CURRENTLY BEING CHASED BY GOOD GUYS, ALL CANTINA ENTRANCES are LOCKED. The cantina cannot ordinarily be used as an escape, sanctuary or unwanted instant wanted-level reset." Every cantina door now refuses a chased player: the street's and the three new shortcuts. But the pause menu has a button, "Back to the cantina", and today it takes a chased player straight there, guards left behind. It was put in on purpose as the way out when a player is stuck somewhere. So right now the menu is an escape the doors are not. Three ways it could feel: (a) as now, the menu always works, and a chase can be dodged with two taps; (b) the button is greyed while you are chased ("not while chased") and comes back the moment the chase ends, so the only ways out of a chase are fighting, hiding or running; (c) the button works, but the guards chasing you follow you in, as your D-090 has them do for a player who has found everything.
- **Unblocks:** nothing waits; it stays as it is (a) until you say.
- **Recommendation:** (b), greyed while chased: it is what "ALL CANTINA ENTRANCES are LOCKED" says, and a chase is not being stuck. "yes" takes it.
- **Answer goes to:** `docs/mechanisms/cantina.md` "The chase lock"; `docs/deliberate-designs.md` (the menu's entry)
- **Source:** `docs/plan/step-26.md`, "Builder notes" (the probe: `menu-back-cantina` with `world.chased`); `src/sim/systems/menu-back.ts`
- **Blocking:** no

### Q-019 · Guard alarm levels: how many, and what each one sends?
- **Asked by:** orchestrator, `session_017WiGzHY5UZsWTLCH8cLm8M`, 2026-11-25 ~00:10 UTC
- **Question:** You said "I want the escalating guard response implemented now", and it is being built. Your design (doc 26) leaves open how many levels there are and what each sends. Being built now, across the whole castle town: five levels, each one shown as pips and a banner. **1** the nearby guard comes; **2** two guards, one from each side; **3** three, with an armoured guard; **4** two armoured guards plus a guard driving the patrol trike in (which you can steal); **5** all-out, more keep coming while anyone can still see you. Each completed call (bell, whistle, someone running to a guard) raises it one level. Keep that, or change it (fewer or more levels, different arrivals)?
- **Unblocks:** replaces the builder's first guesses; nothing waits, every number is one setting.
- **Recommendation:** keep the five as built; change it after you play it.
- **Answer goes to:** `handoff-prompts/escalating-guard-response.md` "Decided", and `docs/vision.md` "NPC response"
- **Source:** `docs/current-directive.md`, "Owed next", item 00
- **Blocking:** no

### Q-017 · Stuck in the quarry: which hero, and where?
- **Asked by:** orchestrator, `session_017WiGzHY5UZsWTLCH8cLm8M`, 2026-11-24 ~19:30 UTC
- **Question:** You said: "My little guy died and then i got stuck in the quarry. There are platforms you can jump up through, but not back down through, which can close paths." A builder is fixing it now. Two details would help it find the exact spot: which hero you had when you got stuck (the little one, the flyer, or one of the others after he went down), and roughly where in the quarry you were (the road in, the tower, the depot yard, the strongroom, the cave). A few words is plenty, e.g. "flyer, by the tower".
- **Unblocks:** the stuck-in-the-quarry fix (`handoff-prompts/owner-stuck-in-the-quarry.md`) finds the spot faster; it does not wait on this.
- **Recommendation:** (Vision Partner's) answer in a few words if you remember; "drop" if not, and the builder checks every one-way platform in the quarry.
- **Answer goes to:** `docs/decisions-log-archive-2026-11-24.md` "The menu's way back" (the brief `handoff-prompts/owner-stuck-in-the-quarry.md` is done and deleted; the menu now offers "Back to the entrance" / "Back to the cantina")
- **Source:** `docs/current-directive.md`, "Owed next", item 0
- **Blocking:** no

### Q-018 · The menu button in the top-left corner: what happened?
- **Asked by:** orchestrator, `session_017WiGzHY5UZsWTLCH8cLm8M`, 2026-11-24 ~19:30 UTC
- **Question:** You said: "The menu in the too left corner didn't seem to be working either". When you tapped it, did nothing happen at all, or did the menu open but its choices did nothing when tapped?
- **Unblocks:** the same fix; it does not wait on this.
- **Recommendation:** (Vision Partner's) answer "1" (nothing happened) or "2" (opened, choices dead); "drop" if you don't remember.
- **Answer goes to:** `docs/decisions-log-archive-2026-11-24.md` "The menu's way back" (the brief `handoff-prompts/owner-stuck-in-the-quarry.md` is done and deleted; the menu now offers "Back to the entrance" / "Back to the cantina")
- **Source:** `docs/current-directive.md`, "Owed next", item 0
- **Blocking:** no

### Q-014 · In the outpost stage, where does a game over send you?
- **Asked by:** orchestrator, `session_017WiGzHhT2apmWHT61rQ65G`, 2026-11-24 UTC (first asked in chat by `session_017WiGzJzo6aZqH4kYxxJsiV`, unanswered)
- **Question:** You said two things. For hearts: "Once all heros in the party are out of hearts, that's a game over (back to cantina)". For the outpost stage: "a real way to lose/die, which pushes you back to the entrance to start over". Inside the stage, when the whole party is out of hearts, do you restart at the stage's entrance (quick retry, the stage resets) or go back to the cantina (a longer walk back)? Built now: the stage's entrance inside the stage, the cantina everywhere else.
- **Unblocks:** Steps 21 and 22; nothing waits, the other answer is one setting.
- **Recommendation:** keep it as built: the entrance inside the stage, the cantina elsewhere.
- **Answer goes to:** `content/defeat/quarry.json` (`gameOver`) and `docs/mechanisms/defeat.md` "Hearts" (Steps 21 and 22 are closed: `docs/plan-archive.md`, "Step 21 — What being beaten costs" and "Step 22")
- **Source:** this entry
- **Blocking:** no

### Q-015 · One weapon and one power together, or one thing in all?
- **Asked by:** orchestrator, `session_017WiGzHhT2apmWHT61rQ65G`, 2026-11-24 UTC (first asked in chat by `session_017WiGzJzo6aZqH4kYxxJsiV`, unanswered)
- **Question:** You said: "No inventory. Only one weapon at a time. Similar to kirby - cant have multiple powers at once". May a hero hold one weapon (the sword) and one stolen power (the strength boost, the wings) at the same time, or does picking up either one drop the other, so a hero only ever has one thing? Built now: one weapon and one power together; a new weapon replaces the old weapon, a new power replaces the old power.
- **Unblocks:** Step 23 and Step 9; nothing waits.
- **Recommendation:** keep one weapon plus one power.
- **Answer goes to:** `docs/plan/step-23.md`
- **Source:** this entry
- **Blocking:** no

## Parked by you (0)

Asked again only when the owner raises the thing; each headline quotes
their parking.

*(empty)*
