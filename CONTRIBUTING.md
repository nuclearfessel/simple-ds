# Contributing to Simple DS

Contracts in `src/contracts/` are the source of truth. Figma, React, Storybook,
and packages implement those contracts — don’t invent UI that has no contract.

## How work lands

Use the agent / Cursor commands (or the same sequence by hand):

1. **New!** — start from latest `master` on branch `updates-fixes`.
2. Change contracts first when APIs, axes, or Figma bindings move. Keep React,
   Storybook, and Figma in lockstep with the contract.
3. **Check!** — full offline gate (`npm run check`) plus Figma Console MCP
   (Desktop Bridge on Foundations + Components). Fix every finding before you
   call the gate clean. Details: [docs/CONTRIBUTING-CHECKS.md](docs/CONTRIBUTING-CHECKS.md).
4. **Go!** — ship commit on the feature branch, merge to `master`, push, and
   release when consumers need the change (see README).

Local day-to-day:

```sh
npm install
npm run storybook
npm run check
```

## Contract-first

| Surface | Must match |
| --- | --- |
| `src/contracts/*.contract.json` | API, taxonomy, `docs.*`, Figma `nodeId` |
| React / CSS under `src/components/` | Contract props and token roles |
| Storybook | Contract title / axes / controls |
| Figma Components + Foundations | Contract bindings; tokens from Foundations |

Compose Patterns / Recipes from published components. Local one-offs need an
exception note until they become contracts.

## What changed?

**GitHub Releases are the changelog.** Each tagged release (`v*`) lists what
shipped and attaches installable `.tgz` files:

https://github.com/nuclearfessel/simple-ds/releases

There is no separate root `CHANGELOG.md` — open a Release when you need history.

## Releasing

Follow **Releasing a version** in the [README](README.md#releasing-a-version):
ship on `master` → `npm run release:version` → tag → push. Actions publish to
npm and GitHub Packages.

## Questions / feedback

Use GitHub Issues and PRs on this repo. Adoption notes live in
`src/system/adoption.json` and Storybook **Guidelines / Adoption**.
