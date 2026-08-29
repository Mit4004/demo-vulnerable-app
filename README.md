# demo-vulnerable-app

**This is an intentionally vulnerable fixture app.** It exists only to demo the [Verified Dependency Upgrade Agent](https://github.com/Mit4004/Agent-Harness) — do not deploy it, and do not treat its dependency versions as a template for a real project.

Built for [The Agent Harness Hackathon](https://www.wemakedevs.org/hackathons/trueforge) (WeMakeDevs × TrueFoundry).

> **You are reading this on `fix/verified-dependency-upgrades` — the agent's output branch.** The four dependencies below have already been upgraded here, so the advisories no longer reproduce on this branch. The vulnerable fixture state lives on [`main`](../../tree/main); that is what the agent starts from, and where `npm audit` still reports all four.

## What's in it

A tiny Express service with four dependencies pinned — on `main` — to old, real, currently-known-vulnerable versions. This branch carries the verified upgrade of each one:

| Package | Vulnerable pin (`main`) | Upgraded to (this branch) | Advisory |
|---|---|---|---|
| `lodash` | `4.17.15` | `4.18.1` — clean patch | GHSA-35jh-r3h4-6jhm |
| `minimist` | `1.2.5` | `1.2.8` — clean patch | GHSA-xvch-5gv4-984h |
| `node-fetch` | `2.6.0` | `2.7.0` — clean patch | GHSA-r683-j2x4-v87g |
| `tar` | `6.1.0` | `7.5.22` — real major bump, verified compatible | GHSA-3jfq-g458-7qm9 |

`npm audit` on `main` reports exactly these four real advisories — nothing fabricated. All four upgrade cleanly and the test suite stays green throughout, which the upgrade agent verifies for itself rather than taking on faith: one bump at a time, each on its own branch, each against this repo's own tests, before combining the verified ones here.

The one deliberately engineered scenario: the agent's opportunistic-upgrade step also tries each package's **latest** published version before settling for the audit's minimal fix. For node-fetch, that means attempting a jump to 3.x — which genuinely fails (`node-fetch` 3.x's CommonJS interop shim doesn't expose a directly callable `fetch` the way 2.x does, so `require("node-fetch")` returns an object rather than a function). The agent catches this for real, reports why, and falls back to the safe 2.7.0 fix.

## Running it

```bash
npm install
npm test      # node's built-in test runner, no extra dependencies
npm start     # serves on :3000 by default
```
