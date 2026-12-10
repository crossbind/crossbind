# Contributing to crossbind

Thanks for considering a contribution. crossbind is small and friendly — a few simple conventions keep it that way.

> All contributions are licensed under the [MIT License](./LICENSE), the same license crossbind itself ships under. Submitting a PR confirms you have the right to license your contribution under MIT. There is **no separate CLA** to sign.

## Quick start

```bash
git clone https://github.com/crossbind/crossbind.git
cd crossbind
nvm install && nvm use # or select the exact .nvmrc version with fnm/Volta
pnpm install
pnpm run doctor       # verify Node, pnpm, Docker, NDK, Xcode
pnpm test             # unit tests (Vitest)
pnpm run build        # full build (long; pick a filter for faster iteration)
```

For day-to-day iteration, scope your build to the touched package:

```bash
pnpm --filter @crossbind/extension-zlib-wasm run build       # one sub-arch
pnpm --filter '@crossbind/extension-zlib*' run build          # one family
pnpm --filter @crossbind/example-web-vue-vite dev            # one sample
```

## Where things live

See [`docs/CODEMAP.md`](./docs/CODEMAP.md) for the concept→file map and [`AGENTS.md`](./AGENTS.md) for the project mental model. Quick navigation:

| Want to | Look at |
|---------|---------|
| Add a new native-library port | [`docs/playbooks/new-port.md`](./docs/playbooks/new-port.md) |
| Fix a bug | [`docs/playbooks/bug-fix.md`](./docs/playbooks/bug-fix.md) |
| Understand the build pipeline | [Build state and targets](https://crossbind.dev/reference/config/build-state/), [Override points](https://crossbind.dev/reference/config/overrides/) |
| Author runtime API | [initNative](https://crossbind.dev/reference/js/init-native/), [crossbind.config.js](https://crossbind.dev/reference/config/crossbind-config/) |
| Write user documentation | The page data of the guide and the reference, `landing/src/guide/pages/` and `landing/src/reference/pages/`: a fact lives on one page |
| Understand a load-bearing decision | [`docs/adr/`](./docs/adr/) |

### Directory ↔ package name

Directories carry no brand prefix; the npm name does.

| Directory | npm name |
|-----------|----------|
| `core/crossbind` | `crossbind` |
| `core/embind-jsi` | `@crossbind/core-embind-jsi` |
| `extensions/vite` | `@crossbind/extension-vite` |
| `extensions/<lib>/base` | `@crossbind/extension-<lib>` |
| `extensions/<lib>/<target>` | `@crossbind/extension-<lib>-<target>` |

`base/` is the brand package of a port family; the sibling directories are its platform targets
(`wasm`, `wasi`, `standalone-wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`). `examples/` holds the
user-facing samples that create-crossbind publishes as templates; `e2e/` holds the internal test
benches.

## Branch and commit naming

A branch name and its commit subject carry the same three parts, so either one can be derived from the other:

```
branch    <type>/<scope>/<short-description>
commit    <type>(<scope>): <short description>
```

The middle segment of the branch is the commit scope, verbatim. The branch spells the description in kebab-case; the commit spells it as a normal phrase.

| Branch | Commit subject |
| --- | --- |
| `fix/create-crossbind/template-install-fails` | `fix(create-crossbind): template install fails` |
| `feat/port-libsodium/add-prebuilt-package` | `feat(port-libsodium): add prebuilt package` |
| `docs/landing/document-target-specs` | `docs(landing): document targetSpecs field-by-field` |

Drop the scope segment only when a change genuinely spans the repository:

```
branch    chore/bump-pnpm
commit    chore: bump pnpm to 11.24.0
```

Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`. The scope is a single token — a package name (`create-crossbind`, `extension-vite`, `port-gdal`) or an area (`agents`, `landing`, `ci`). Append `!` to the type for a breaking change.

Body and footers optional — use them when the change needs context the diff doesn't show. Wrap at ~72 chars. Reference issues with `Closes #123`.

## Code style

- **JavaScript / TypeScript**: Prettier-formatted (4-space indent, single quotes, no trailing semicolons in some files — let Prettier decide). Run `pnpm prettier --write <files>` before committing if your editor doesn't auto-format.
- **C++**: 4-space indent, `lower_snake_case` for functions/methods, `PascalCase` for classes. Match the style of nearby files.
- **No `console.log`** in committed code. Use the crossbind `logger` (`core/crossbind/src/utils/logger.js`) for build-time output, or `print`/`printErr` hooks via `init` for runtime.

## Tests

We use **Vitest** for unit tests. New utilities or build helpers should ship with tests:

```bash
pnpm test                 # run all unit tests (root)
pnpm test:watch           # watch mode
pnpm test:coverage        # coverage report
```

`pnpm install` points git at the repository's hooks in `.githooks/`. A commit is refused while it adds a `node:path` call to `core/crossbind/test`: those tests also run on Windows, so build their paths with `upath`. A push runs the unit tests of every package whose tests a workflow runs, on the work tree, and is not sent while one fails: a package's tests also read others by path, which no manifest names, so what a change breaks cannot be told from the packages it changes.

Test files live in `core/crossbind/test/*.test.js`. Aim for AAA structure (Arrange / Act / Assert) and synthetic inputs only — no production data, no real network.

For build-pipeline changes, the validation matrix in [`AGENTS.md`](./AGENTS.md) tells you which builds to verify (e.g. core change → at least one wasm + one ios + one android package).

## Pull requests

1. **Open against `main`.** No long-lived feature branches.
2. **One topic per PR.** "Add libsodium" is one PR; "Add libsodium and refactor logger" is two.
3. **Describe what changed, what you ran, and what could break.** The test plan is not optional; reviewers use it to know what to re-run locally.
4. **Wait for CI green.** GitHub Actions runs the matrix. Don't ask for review until checks pass.
5. **Review pace:** the maintainer aims for first-pass response within a few days. Ping the PR if a week has passed in silence.

For larger changes (new package family, new bundler plugin, architectural shift), open an issue first to align on the approach. Avoids surprise rewrites at review time.

## Issues

Bug reports need: crossbind version, package(s) affected, reproducer (smallest possible), what you observed, what you expected. "Doesn't work" without a reproducer will be closed with a request for one.

## Releases

Public workspace packages use a Babel-style locked release train: changed packages receive one
common train version, while unchanged packages retain their older versions and are not republished.
The workflow builds selected native artifacts on Linux/macOS, then publishes in dependency order
after every tarball is ready. Beta versions publish to `beta`, release candidates to `next`, and
stable versions to `latest`. All npm writes use OIDC Trusted Publishing; no npm token is stored in
GitHub.

```bash
pnpm run check:release
pnpm run release:version -- --version 2.0.0-beta.56 --package crossbind
pnpm run release:package
pnpm run release:dry-run
pnpm run release:train:dry-run -- --channel beta
gh workflow run release-crossbind.yml --ref main -f channel=beta -f dry_run=true
```

The release check includes SHA-verified actionlint. The package check installs the exact tarball in
a temporary credentials-free project and verifies its CLI, ESM entry point and committed digest
table before those bytes can be published.

Every new release of the canonical `crossbind` package needs one human-authored
`releases/crossbind/<version>.md`, followed by `pnpm changelog`, which renders it into `CHANGELOG.md`;
other train packages do not duplicate that product changelog.
Maintainers use the protected workflow only after the release commit is reviewed and green. The
full beta, RC, stable, Trusted Publishing and recovery procedure is in
[`docs/playbooks/releasing-crossbind.md`](docs/playbooks/releasing-crossbind.md).

The older scoped-package and bulk `publish:*` entry points refuse local publication so a stored npm
token or login session cannot bypass the protected OIDC train.

## Dependency maintenance

Dependabot handles ordinary pnpm, GitHub Actions and Debian image updates. The daily Crossbind
dependency watcher handles transactional native/toolchain pins, verifies their hashes and builds
every affected platform before opening a draft PR. It never publishes or auto-merges.

```bash
pnpm run dependencies:plan
pnpm run check:dependency-automation
gh workflow run dependency-watch.yml --ref main -f dry_run=true
```

The security model, GitHub App permissions, Emscripten fork-tag contract, native advisory coverage
and recovery procedure are documented in
[`docs/playbooks/dependency-maintenance.md`](docs/playbooks/dependency-maintenance.md).

## AI agents are welcome

If you're using an AI coding agent (Claude Code, Cursor, Codex, …), great — crossbind is built to be agent-friendly. Two notes:

- The agent should be named in the PR description. Reviewers like to know what to spot-check.
- Agents must not commit, push, tag, or open PRs autonomously. The human contributor reviews and ships. (See `AGENTS.md` "Never" section.)

Install the single portable skill: see [`docs/agent-overview.md`](docs/agent-overview.md).

## Code of Conduct

Be kind, be specific, assume good faith. Disagreements about technical direction get hashed out in the issue or PR thread, not over email or DM. If something feels off, contact the maintainer privately first — public escalations rarely help.

## Questions

- Bugs / feature requests → [GitHub Issues](https://github.com/crossbind/crossbind/issues)
- General questions → open a [Discussion](https://github.com/crossbind/crossbind/discussions)
- Security issues → report them privately, as [SECURITY.md](SECURITY.md) says; never in a public issue.
- Anything else → [support@crossbind.dev](mailto:support@crossbind.dev)

Thanks for being here. Have fun.
