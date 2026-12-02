# Deploying: what restarts the live game, and how to tell what is live

**Reference.** Open before touching `railway.json`,
`scripts/lib/deploy-paths.ts`, `scripts/check-deployed.ts`, or
`/healthz` in `src/server/main.ts`.

## Why it exists

Every push to `main` used to rebuild and restart the server, documents
included, and the team pushes documents every few minutes. A restart drops
whoever is playing and resets the world (`docs/plan/step-1.md`, "What's
decided"). Nobody can read Railway's logs, so the live address is the only
evidence of what happened.

## The pieces

- **`railway.json`** (Railway's config file). `build.watchPatterns`
  lists the paths whose changes deploy: `src/**`, `content/**`,
  `scripts/**`, `assets/**`, `package.json`, `package-lock.json`, the two
  `tsconfig` files and `railway.json` itself. A push that changes nothing
  on the list (documents, briefs, `tools/`, `scenarios/`) is not deployed
  and the game keeps running. `deploy.healthcheckPath` is `/healthz`.
- **`scripts/lib/deploy-paths.ts`** is the same list in code, used by
  `npm run check:deployed` (`docs/measures.md`, M1). **Change both
  together.**
- **`/healthz`** returns `ok`, `commit` (the commit *running*, which
  after a documents-only push is older than the tip of `main`),
  `startedAt` (moves only when the server restarts), and `storage`:
  `mounted` is true only for a real Railway volume (both of Railway's own
  variables set and the path on a different device than `/`);
  `variableSet` true with `mounted` false means a variable typed in by
  hand, which is not storage. The raw facts are fields too: `variableSet`
  and `path`, `nameSet` and `name`, `writable`, `differentDevice`.
  It also carries `errors`: how many reports players' pages have sent
  since the start (`GET /debug/errors`, `docs/mechanisms/network.md`).
- **`npm run check:deployed`** exits 0 when the running commit is the tip
  of `main` or everything since it is off the list. It retries for up to
  three minutes, to wait through the deploy gap below.

## The deploy gap

A storage volume has been attached since 2026-11-23 04:22 UTC. With a
volume, Railway stops the old server before the new one answers, so
**every deploy has a gap in which the address returns Railway's own 404
"Application not found"** or nothing: about a minute when first seen
(04:22:57 to 04:24:11), a few seconds on later deploys. The world is in
memory, so every deploy also resets it. A check against the live address
must poll through the gap (three minutes) before calling a push red.

## Traps

- **Owner, 2026-11-23 ~15:00 UTC, to Vision Partner, first-hand, answering Q-012 [Railway may stop reading `railway.json`'s watch paths for existing services on 2026-12-01; set "Watch Paths" by hand?]:**
  > What's the doc in the repo? Can't we just change that rule? All play is just playtesting right now anyway

  *(Vision Partner's reading:)* the owner is not setting it by hand; a
  restart from a document push is acceptable while all play is playtesting.
  The date is Railway's rule, not ours, so if document pushes start
  restarting the game after 1 December, that is expected, not a bug.
  **Also lost on 2026-12-01** (orchestrator, 17:40 UTC, from Railway's docs
  via search; docs.railway.com does not resolve from cloud sessions): every
  other `railway.json` key, i.e. the health check and, from Step 17's
  hardening, `deploy.drainingSeconds` (the seconds between SIGTERM and
  SIGKILL, default 0, so the server's save-on-stop gets no time). The
  replacement is "Infrastructure as Code", a `.railway/railway.ts` file
  (`railway config migrate` writes it; "do not push a deletion of
  railway.json until after cutover"). The variable
  `RAILWAY_DEPLOYMENT_DRAINING_SECONDS` is the by-hand alternative. `DRAFT:`
  owed before 12-01: a builder writes `.railway/railway.ts` from this file,
  if Railway reads it from the repo without the owner's login. Otherwise
  it is a one-line question for the owner.
- **Two pushes within about half a minute restart the game, documents or not.** Measured four times (2026-11-25 00:57:50 after pushes 24 s apart; 02:03:43; 15:33:46 after pushes 19 s apart; 2026-12-02 09:42:42 after pushes 13 s apart, 0821cf1 and 3bfb474, both documents only), each about three minutes after the second push, on the second commit. Documents pushes more than a minute apart did not move `/healthz`'s `startedAt` (eleven on 2026-11-25; 2026-12-01 21:44 to 2026-12-02 09:27, every one this orchestrator made). Cause not known. **Rule: one documents commit per push, pushes more than a minute apart; a brief and its Sessions line in one commit.** Also once, the other way: a code push of four commits (2026-12-02 08:30) never went live in 16 minutes and the same commits re-pushed at 08:50 went live in three; cause not known (`docs/plan/step-4.md`, "Yours in front: builder notes"). A healthy game on an older commit is a queued or failed build, not an outage: do not revert for it.
- **A new top-level code path does not deploy until it is on the list.**
  If the running game ever needs a file outside the listed paths, add the
  path to `railway.json` *and* `scripts/lib/deploy-paths.ts` in the same
  push. The symptom of forgetting: `npm run check:deployed` says ok while
  the new files are not live. (The other form of the list, "everything
  except documents", would not have this trap; it could not be shown to
  work: see Proof.)
- **A wrong pattern can stop every deploy silently.** After any change to
  `railway.json`, push a code change and confirm `/healthz` reports it
  within three minutes; if not, remove the file, push, confirm deploys
  work again.
- **A change to the patterns may take one deploy to apply.** Seen once:
  documents pushed in the first seconds after a new `railway.json` went
  live were still deployed; later ones were not. Test with a documents
  push made a minute after the config's own deploy is live.
- **The health check does not protect a running game.** Whether Railway
  honours it is not proven (no build that fails to start has been pushed
  to find out, deliberately), and with the storage volume attached the
  old server is stopped *before* the new one starts, so a build that
  fails to start leaves nothing serving until a revert is live. The
  protection is on our side: the built server is started once before
  every code push (`docs/plan/step-1.md`, "What's decided"; Gate 2 puts
  it inside `npm run check`).
- **Railway's own documentation could not be opened from a session**
  (its hosts are outside the sandbox's network; 2026-11-23). The key
  names come from a web search's summary of that documentation, which
  also said config files of this kind are deprecated in favour of a newer
  "infrastructure as code" format and stop working for older services on
  2026-12-01. So the proof below is the evidence, not the documentation.
  **If documents-only pushes start restarting the game again, this is the
  first suspect**; the fallback is the service's "Watch Paths" setting in
  Railway's dashboard, which only the owner can change.

## Proof

Run by the Step 1 Gate 1 worker on 2026-11-23, times UTC, reading
`startedAt` and `commit` from the live `/healthz`.

- **First form, not shown to work.** `["**", "!docs/**",
  "!handoff-prompts/**", "!tools/**", "!*.md"]` went live in 1709e09 at
  04:25:31. Eight documents-only commits followed between 04:25:38 and
  04:26:32 and the server restarted at 04:26:55 reporting the last of
  them. Two more documents-only commits (04:27:01 and after) then did
  *not* restart it in the 90 seconds before the next test began. So
  either this form works after a one-deploy delay, or not at all; it was
  replaced before that could be settled.
- **Second form (the one in the file), documents do not restart.**
  fa825d4 went live at 04:29:08. A commit touching only
  `docs/for-the-lead.md` (b3a419e) was pushed at 04:29:29, and three more
  documents-only commits by other sessions by 04:31:53; at 04:32:03
  `/healthz` still reported `fa825d4` and `startedAt` 04:29:08.
- **Second form, code still deploys.** c27224c (a change under
  `scripts/`) was pushed at 04:32:19; the server restarted at 04:33:03
  reporting 395580e, the tip of `main` at that moment, which contains it.
  `npm run check:deployed` then exited 0.

## A documents push restarted the game once (2026-11-25), cause unmeasured

`DRAFT:` At 00:57:50 UTC on 2026-11-25 the live game restarted on 24b5888 while the owner played. The only commits since the last code push were documents: 09a5d3b (deleted `docs/plan/step-21.md`, moved about 500 lines into `docs/plan-archive.md`, edited `docs/plan.md`) and, 24 s later, 24b5888 (`docs/questions-for-the-owner.md`); neither touches `railway.json`'s `watchPatterns`. A test at 01:52:42 with nobody playing (12fcbec, `docs/current-directive.md` alone) did not restart it in 5.3 minutes (`/healthz` `startedAt` unchanged), and neither did 5a31b6f, 2008861 or 2ea42e3 at about 02:00. Leads not measured: a deleted file; two pushes within seconds; a large diff. **Until measured: while anyone plays (`/healthz` `players`), push nothing; never delete or move a file in a documents push while anyone plays.** If documents come to redeploy every time, the fix is the service's "Watch Paths" setting in Railway (the owner's).

**Second instance, 02:03:43 UTC the same day:** the game restarted on c1d6bb1 after two documents-only pushes 19 s apart (2ea42e3 at 02:00:26, c1d6bb1 at 02:00:45; no file deleted or moved, small diffs), nobody playing. Both restarts followed two pushes within half a minute; five single documents pushes did not restart it. `DRAFT:` rule: one documents commit per push, never two pushes within a minute, none while anyone plays. Not yet tested on purpose.
