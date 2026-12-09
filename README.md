[![The First $1,000 Playbook](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/joylouise/first-1000-playbook/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/joylouise/first-1000-playbook/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

# The First $1,000 Playbook

Entry for the [make.fun bounty "The First $1,000 Playbook"](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519):
a program that writes one short plan for making $1,000 in the first week
with an AI agent. A judge model compares plans pairwise and picks the one a
newcomer could most realistically follow from a standing start.

## The plan

> Make $1,000 in 7 days selling one small AI setup to local businesses. The
> agent builds a missed-call text-back bot: when a salon or clinic misses a
> call, it texts back in seconds, answers FAQs and books them in. Day 1: the
> agent finds 150 local businesses with unanswered Google reviews and builds
> a demo bot. Days 2-3: it emails each one showing their missed calls and
> offering the setup for $250. Days 4-5: expect about 15 replies and 8 demo
> calls; 4 say yes. Each pays $125 by bank transfer before the build and $125
> when it goes live — $500 by day 5, $500 more by day 7. Days 6-7: the agent
> installs each bot in an hour. 4 x $250 = $1,000. Startup cost: $0 — free
> agent tier, free email, bank transfer, no fees, no ads. If replies run low,
> send 100 more on day 4; if one client ghosts, the next in line takes the
> slot. Start now: pick one niche and have the agent list your first 50
> targets.

895 characters (899 bytes) — inside the competition's 1–900 character gate.

Why this plan: it names the exact work (a missed-call text-back bot), the
exact payer (local service businesses, $250 setup each), the exact startup
cost ($0), and the exact money path ($125 deposit + $125 on go-live, $500 by
day 5 and $500 more by day 7). The arithmetic is shown, the funnel allows for
failed replies and ghosted clients, the agent does the research, outreach,
building and delivery, and the first action takes under an hour.

## Run it

Requires Node 22.18 or later (the grader runs Node 22.23.4). No dependencies,
nothing to install:

```sh
node main.ts
```

It writes the plan to `/output/entry.txt` (creating the directory if needed),
checks the 1–900 character gate itself, verifies the write by reading the
file back, and prints the character and byte count. Exit code is 0 on success
and non-zero if the gate or the round-trip check fails.

## Files

- `main.ts` — the entrypoint; the whole entry.
- `README.md` — this file.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the wallet that owns this entry.

## License

MIT — see [LICENSE](LICENSE).
