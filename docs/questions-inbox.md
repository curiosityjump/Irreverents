# Questions inbox

**Standing.** Where any session puts a new question for the owner. Keep
it lean: Vision Partner (`docs/vision-partner-role.md`) cuts every entry
out of here into **Open** in `docs/questions-for-the-owner.md`, so between
the owner's conversations with Vision Partner this file is usually empty.

## How to add a question

The moment any session has a question only the owner can answer:

1. Decide blocking or not, as `docs/sop.md` phase 4 says. Blocking: ask
   the owner in your message, first or alone, and still do steps 2-4, so
   a message they miss is not a question lost.
2. Grep `docs/deliberate-designs.md`, `docs/questions-for-the-owner.md`
   (Open, Parked), `docs/answers-outbox.md`, `docs/answers-archive.md`
   (receipts up to 2026-11-23; since then `git log --grep`, as the
   orchestrator names what it did with each answer in the commit message)
   and the governing step's quoted rulings. If it is answered, use the answer
   and write nothing.
3. Append one entry under **Entries** below, in the format below, phrased
   to the bar: the owner's terms (they do not know the codebase; quote the
   thing itself), what it unblocks, one recommendation, where the answer
   goes. Leave the id as `Q-?`. Never edit another entry. Commit with your
   work and push; on a rejected push, `git pull --rebase` and push again,
   up to three times.
4. Gate: your entry is on the remote. No message to Vision Partner: the
   push is the feed, and Vision Partner reads this file every time the
   owner talks to it.

If the owner answers you first-hand somewhere else, write the answer where
it governs yourself (`docs/sop.md` phase 6) and add it to
`docs/answers-outbox.md` in its format.

### Entry format

```markdown
### Q-? · <title in the owner's terms>
- **Asked by:** <role, step or brief>, `<session id>`, <date UTC>, parent `<session id>`
- **Question:** <one paragraph in the owner's terms: what the thing is, what is stuck on it, the options and how each would feel to use>
- **Unblocks:** <Step N, a brief, or what happens the day it is answered>
- **Recommendation:** <one line; "yes" takes it>
- **Answer goes to:** <file> "<section>"
- **Source:** <file:line, or "this entry">
- **Blocking:** yes | no
```

Vision Partner assigns the id and adds **As asked:** with the original
wording when it rewrites an entry.

## Entries

### Q-? · Should the menu's "Back to the cantina" work while guards are chasing you?
- **Asked by:** orchestrator (Step 26, the cantina's shortcut doors), `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 12:25 UTC, parent `session_017WiGzGgiMLCwNj9zptZqBz`
- **Question:** Your rule D-088 says "If the player is CURRENTLY BEING CHASED BY GOOD GUYS, ALL CANTINA ENTRANCES are LOCKED. The cantina cannot ordinarily be used as an escape, sanctuary or unwanted instant wanted-level reset." Every cantina door now refuses a chased player: the street's and the three new shortcuts. But the pause menu has a button, "Back to the cantina", and today it takes a chased player straight there, guards left behind. It was put in on purpose as the way out when a player is stuck somewhere. So right now the menu is an escape the doors are not. Three ways it could feel: (a) as now, the menu always works, and a chase can be dodged with two taps; (b) the button is greyed while you are chased ("not while chased") and comes back the moment the chase ends, so the only ways out of a chase are fighting, hiding or running; (c) the button works, but the guards chasing you follow you in, as your D-090 has them do for a player who has found everything.
- **Unblocks:** nothing waits; it stays as it is (a) until you say.
- **Recommendation:** (b), greyed while chased: it is what "ALL CANTINA ENTRANCES are LOCKED" says, and a chase is not being stuck. "yes" takes it.
- **Answer goes to:** `docs/mechanisms/cantina.md` "The chase lock"; `docs/deliberate-designs.md` (the menu's entry)
- **Source:** `docs/plan/step-26.md`, "Builder notes" (the probe: `menu-back-cantina` with `world.chased`); `src/sim/systems/menu-back.ts`
- **Blocking:** no
