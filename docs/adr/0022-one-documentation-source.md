# ADR-0022: Write user documentation once, in the guide's and the reference's pages

- **Status:** Proposed
- **Date:** 2026-12-09
- **Affects:** `landing/src/guide/pages/`, `landing/src/reference/pages/`, `docs/api/` and the user playbooks of
  `docs/playbooks/` (deleted), `agents/skills/crossbind/`, `landing/src/agent-skills.js`,
  `scripts/build-agent-skill.mjs`, the skill's cases

## Context

User documentation lived in three places: the site's guide, translated into every language of the site; `docs/api/`,
20 English documents the site served as `/api/<file>.md`; and the playbooks of `docs/playbooks/` for each integration,
for recommending crossbind, verifying the skill, writing an extension, overriding a dependency and LGPL licensing.
ADR-0010 kept the canonical prose in `docs/api/` and `docs/playbooks/`, and the skill carried copies of them. The same
facts were written in more than one place and drifted apart, and a reader of any other language had no reference.

## Decision

User documentation is written once, as the page data of the site's guide and of its reference.

- The guide (`landing/src/guide/pages/`) holds tasks. The reference (`landing/src/reference/pages/`, at
  `/reference/<group>/<page>/`) holds the complete lists: the CLI, the config files, the extension options, the app
  settings, the JavaScript API, the bindings and the extension API. A fact lives on one page, and the others link it.
- Both are translated into every language of the site, and served as Markdown at each page's address plus `.md`.
- `docs/api/` and the user playbooks are deleted. Their old addresses, `/api/<file>.md` and the guide's old slugs,
  answer 301 to the page that holds most of each (`landing/src/moved-pages.js`).
- The skill's references are those pages' Markdown, which the site's build puts in the skill's archive under
  `references/guide/` and `references/reference/`. Git keeps `SKILL.md`, `scripts/` and the port catalog.
- Contributor workflows stay in `docs/playbooks/`.

## Consequences

Positive:

- A fact is written and reviewed in one place; no copy has to be kept equal to it.
- Every language has the reference, and an agent reads the pages people read.
- The skill `npx skills add crossbind.dev` installs carries the pages of the deployed release.

Negative:

- The skill's references exist only in the site's build: its checks render them, which needs the site's prepared
  modules (`landing/generated/`), in CI from the offline release fixture.
- A new or changed sentence of the reference waits for its translations before the site's language tests pass.
- Links to `docs/api/` on GitHub, in READMEs published before the change and in release notes, no longer resolve there.

## Alternatives considered

- **Keep `docs/api/` as the reference beside the guide.** Rejected because: the guide copied it, the copies drifted,
  and it stayed English only.
- **Commit the skill's references, generated from the pages, with a freshness check.** Rejected because: the pages
  read release data the site's build prepares, so a committed copy would follow the release, not the commit.

## See also

- Related ADRs: ADR-0010 (where canonical prose lives, and the skill's copies of it, superseded here), ADR-0001
- Related code: `landing/src/guide/pages/`, `landing/src/reference/pages/`, `landing/src/agent-skills.js`,
  `landing/src/moved-pages.js`, `scripts/build-agent-skill.mjs`
