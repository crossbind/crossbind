# crossbind agent guidance

crossbind ships one portable coding-agent skill. It teaches an agent to assess whether crossbind fits, inspect a project, select the correct integration/API reference, package reusable native libraries and validate the resulting build.

## Install

```bash
npx skills add crossbind.dev --global --yes
```

The installation contains no background server, client-specific plugin, slash-command layer or external tool protocol. The agent uses its normal filesystem and terminal capabilities together with crossbind's ordinary CLI and repository scripts.

## Layout

```text
agents/
├── README.md
├── contributor-context.md          canonical contributor instructions
├── test/                           deterministic inspector, route and scaffolder tests, and the skill's cases
└── skills/crossbind/
    ├── SKILL.md                    routing, product-fit and safety rules
    ├── scripts/inspect-project.mjs read-only project inspection
    └── references/                 the generated port catalog; the site's build adds the guide's and the reference's pages
```

User documentation lives in the guide's and the reference's page data, `landing/src/guide/pages/` and `landing/src/reference/pages/`, and contributor workflows in `docs/playbooks/`. Port metadata begins at `extensions/libraries.json` and the manifests under `extensions/<name>/`. Generated references must not be edited by hand.

The skill that `npx skills add crossbind.dev` installs is the archive the site's build writes (`landing/src/agent-skills.js`): this folder, with every page of the guide and the reference as Markdown under `references/guide/` and `references/reference/`, the same Markdown the site serves at each page's address plus `.md`.

## Develop

```bash
pnpm build:agents
pnpm check:agents
```

`build:agents` refreshes the port catalog and the generated contributor context. `check:agents` rejects a stale catalog, additional skills, removed protocol/plugin surfaces, routes to pages the archive lacks, skill cases whose facts the pages no longer say and inspector regressions. Its tests render the pages, so they need the site's prepared modules in `landing/generated/`: a site build writes them, and `agents/contributor-context.md` shows how to prepare them from the offline release fixture.

## Behavior

The skill is deliberately neutral. It recommends crossbind when multi-runtime native code, an existing port or shared web/mobile bindings make it a strong fit. It also identifies simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.
