# Releasing Crossbind npm packages

Crossbind publishes its public pnpm workspace packages through one manually dispatched release
train. The train may build on Linux and macOS, but it has one plan, one protected publication gate
and one release commit. It never publishes Docker images or deploys the site.

The workflow file remains `.github/workflows/release-crossbind.yml` because that exact path is part
of every npm Trusted Publisher identity. Its display name is **Release npm package train**.

## What the train selects

The planner discovers every non-private package in the committed pnpm workspace. For each package,
it validates the repository identity and compares the local version with the npm dist-tag selected
by that version:

| Package version | npm dist-tag | GitHub classification for `crossbind` |
| --------------- | ------------ | ------------------------------------- |
| `X.Y.Z-beta.N`  | `beta`       | prerelease                            |
| `X.Y.Z-rc.N`    | `next`       | prerelease                            |
| `X.Y.Z`         | `latest`     | normal release                        |

Unknown prerelease identifiers fail. Stable packages publish directly to `latest`; RC packages on
`next` are the candidate phase. Publication never moves or removes `beta` or `next` separately.

A package is selected when its committed version is newer than its corresponding npm channel. All
packages selected for one release use the common version recorded in `releases/npm/VERSION`.
For every publishable package left out, the planner compares the entire package folder at the
release commit with the commit npm records for its published version. Even a README or test change
requires the package to join the train. The plan also stops if the published commit is missing
or Git cannot compare the two commits. Unchanged packages may keep their older versions.

A package already published by the same workflow and release commit is selected for an idempotent
partial-run resume. A train version partially used by another commit fails; the maintainer must
prepare the next train version. A local version older than the registry channel also fails rather
than moving that channel backwards. A writing run with no selected packages fails.

Prepare a train by naming its changed packages explicitly:

```bash
pnpm run release:version -- --version 2.0.0-beta.56 \
  --package crossbind \
  --package @crossbind/extension-vite
pnpm run release:version -- --version 2.0.0-beta.56 \
  --package crossbind \
  --package @crossbind/extension-vite \
  --apply
```

The first command is a preview. The second updates only those package manifests and the canonical
train version. Use `--all` instead of `--package` for an intentional repository-wide train such as
`2.0.0-beta.55`, a new major or a provenance reissue. One dispatch has exactly one semantic channel,
so selected beta, RC and stable packages cannot be mixed.

The planner verifies every selected package's local runtime, optional and peer workspace
dependencies. An exact dependency version must already exist on npm or be included in the train.
A stable package may not depend on a prerelease workspace package.

`releases/npm/stable-entrypoints.json` defines the stable product closure from the documented CLI,
generator, bundler, React Native and TypeScript entry points. A stable train requires those package
versions and all their local runtime dependencies to be stable and either already published or in
the train. Optional ports are not forced into the first stable product set; whenever a port is
published as stable, its own dependency closure is checked by the same rule.
The stable gate also rejects `@beta`/`@next` install commands in the product README and prerelease
Crossbind dependency pins in generated `create-crossbind` package/lockfile templates.

## Build and publication barrier

No package is published while another selected artifact is still building:

1. The Ubuntu planner records the release commit, package set and dependency order. A writing
   run on `main` requests `npm-release` approval as soon as the plan is ready. Builds and the
   publish hygiene check proceed while the maintainer reviews the plan. When the train includes
   `crossbind`, its unit tests and the pinned toolchain and Web checks also run in parallel.
2. Ubuntu builds Android, ordinary JS/metadata packages, Linux glibc, Linux musl and Windows in
   separate jobs. For WebAssembly ports, each threading mode builds independent dependency
   branches in parallel, then builds their consumers. One job combines both modes, checks the
   generated CMake files and packs each selected port once. When WASI commands and libraries
   have independent work, they run in parallel after building their shared archives once.
   Packages with custom library build scripts keep their original build order in one job.
3. Separate macOS jobs build the iOS packages and the Darwin archives for native Node.js addons.
4. `@crossbind/example-lib-prebuilt-matrix` is deliberately split across both runners: Ubuntu
   builds its Web, Android and WASI outputs and its Linux and Windows archives, macOS its iOS
   outputs and macOS archives, and the node jobs of step 5 its Node-API addons. The coordinator
   merges them and refuses conflicting files.
5. The standalone Node-API packages (ADR-0014) can start as soon as their native archives are
   ready, even while Web, Android or WASI packages are building. Ubuntu builds the Linux and
   Windows addons and generates each family's JavaScript bindings from Linux headers. macOS
   also waits for the Darwin archives and bridge-tools before building both Darwin addons.
   The example library builds its addons from its own sources. Assembly compares
   each addon's bridges with the corresponding bindings from Ubuntu. The plan requires every
   platform package the addons link to be in the train.
6. Once the checks and builds pass, the coordinator verifies that exactly one tarball exists
   for every selected package.
7. The standalone Node-API packages are installed from those exact tarballs on all eight addon
   targets with every Node.js version in `.nvmrc` and `releases/npm/node-22.version`, and each
   family's `e2e/check.mjs` runs, alone and together with the others.
8. A job with no token permissions confirms assembly and, for a train with Node packages, both
   verification matrices. Its name contains the immutable artifact ID that the matrices checked.
   The protected job waits for that result before downloading the train by ID and publishing it.

An early approval reserves an Ubuntu runner while it waits. Every 20 seconds it reads the jobs of
the current run attempt. A failed check, a missing or ambiguous result, a different commit or a
three-hour wait stops publication. A [publish-only retry](#recovery-and-idempotency) can reuse the
verified train for seven days. If a build fails while approval is still pending, reject the
deployment or cancel the run to release the concurrency group.

A dry run builds, assembles and verifies the same packages without requesting approval or publishing.

Build commands come from each package's committed `prepublishOnly` script. Packages are built in
workspace dependency order, including build dependencies that are not themselves being published.
Dependencies embedded in generated `create-crossbind` templates are also validated and ordered
before the generator, even though they are not runtime dependencies of the generator process.
Tarballs are created with `pnpm pack` so `workspace:` ranges become publishable semver ranges. The
coordinator rereads `package/package.json` and SHA-512 hashes the exact `.tgz`; unresolved
`workspace:` ranges, missing artifacts, duplicate package artifacts and platform-output conflicts
all fail closed.

The protected job downloads those same bytes and calls npm directly for each package:

```text
npm publish <exact-tarball.tgz> --tag <beta|next|latest> --access public --provenance
```

It publishes in dependency order: the first package alone, then each dependency level eight at a time. `crossbind` has
no local runtime dependencies and receives explicit first priority whenever it is part of the train,
so packages depending on it never race ahead. Once the packages are published, the workflow polls
each one's exact version and expected dist-tag, sixteen at a time, checks the registry SHA-512 and validates the signed SLSA provenance subject, repository,
workflow and release commit. There are at most 122 attempts over at most an hour per package, with
backoff from five to 30 seconds. A previous beta/RC does not count as success.

Once every npm artifact and provenance statement verifies, the workflow sends the missing exact
package tags, 64 in each `git push --atomic`. The pre-push hook tests no tag. A rejection stops the
train; a rerun reuses the tags already there and sends the rest. For example, a train can create both
of these tags together.

```text
crossbind@2.0.0-beta.54
@crossbind/extension-vite@2.0.0-beta.54
```

An existing matching tag is reused; a tag at another commit fails before any npm write. Other
workspace package tags do not create 100+ GitHub Releases. The canonical `crossbind` package keeps
its richer exact-tag GitHub prerelease/release and manifest described below. This prevents port and
toolchain streams from being confused with the product release and avoids GitHub's generic latest
release endpoint.

## Canonical `crossbind` release notes and manifest

When `core/crossbind/package.json` is bumped, add exactly one human-authored file:

```text
releases/crossbind/<version>.md
```

Copy `releases/crossbind/TEMPLATE.md`. Its frontmatter version must equal the package version; its
body is the only source for the exact GitHub Release, the entry in `CHANGELOG.md` and the site's
`/changelog/#<version>` section. Do not generate it from commits. `CHANGELOG.md` is rendered from
these notes: run `pnpm changelog` after writing or editing one (`check:release` and the site build
refuse a stale file), and never edit its generated region by hand; the entries below that region are
the hand-written history from before the notes existed and stay as they are.

The site shows the changelog in each of its languages from a translation of every section:
`releases/crossbind/<code>/<version>.md`, as `releases/crossbind/tr/` for Turkish. Write it in the
same commit as the note: the note's frontmatter with its summary translated, `translates:` the hash
of the English section, and the body translated block for block, each list item, code block, inline
code span and link target kept as the English has them; the words come from
`landing/src/i18n/<code>/GLOSSARY.md`. The site's test names a translation that is missing or older
than its English, with the hash to give it, so an edit to a note after its translation shows there
until the translation follows. For each language, `node scripts/site/i18n.mjs notes <code> <dir>`
writes the sections to translate, in English, and `node scripts/site/i18n.mjs note <code> <dir>`
writes their translations back with that hash ([`adding-a-site-language.md`](./adding-a-site-language.md)).

The release commit supplies the remaining canonical identities:

- Package/version: `core/crossbind/package.json`.
- Toolchain image digests: `core/crossbind/src/assets/toolchain-digests.json` (the Rust tool images'
  are `extensions/rust/src/toolchain-digests.json`, which ships in `@crossbind/extension-rust`).
- Git tag: `crossbind@<version>`.
- GitHub Release title: `v<version>`.
- Manifest schema: `releases/crossbind/manifest.schema.json`.

After npm verification, `crossbind-release.json` records the exact npm URL, registry tarball,
SHA-512 integrity, provenance endpoint, publication timestamp, tag/commit, note source and digest
table SHA-256. The unchanged digest table is attached separately. Matching GitHub assets are
reused; conflicting assets fail and are never overwritten. GitHub assets are convenient metadata,
not a cryptographic trust root—the npm provenance statement and exact git commit provide the
supply-chain binding.

### VR example downloads

When the plan includes `crossbind`, `package-xr.yml` runs the same WebXR, OpenXR and Godot
builds as the VR pull request check. Assembly requires both downloads to pass. It records
their immutable Actions artifact ID in the approved train. The protected job retrieves that
artifact from the same run and checks the commit in each ZIP before publishing any package.
The exact-tag GitHub Release receives two additional assets, including on beta and RC releases.

- `Crossbind-Quest-Pico-Test.zip` contains two test-signed Signal Lights APKs.
- `Crossbind-VR.zip` contains those APKs and the other seven builds for Android, desktop and web.

Both ZIPs carry the commit, file checksums, licenses and headset checklists in English and Turkish.
Hosted runners exercise simulated input. Record physical headset results separately.
For a build without publication, run **VR example downloads** from Actions and download
`Crossbind-VR-downloads-<attempt>` within seven days. A dry run also leaves the artifact when
the plan includes `crossbind`. A train of other packages skips the VR jobs.

If the upload stops partway through, retry the publish job while the approved artifacts are
available. Rebuilding can change test keys and ZIP bytes. The release checks the SHA-256 of
each existing download and refuses to overwrite a different file.

## Token-free Trusted Publishing setup

On npmjs.com, configure **every public package selected by this train** with a GitHub Actions
Trusted Publisher using exactly:

```text
repository:  crossbind/crossbind
workflow:    release-crossbind.yml
environment: npm-release
allowed action: npm publish
```

This is a one-time package administration task; the same workflow identity is configured on each
package. New npm trust relationships may default to staged-only access, so explicitly allow direct
`npm publish` for this reviewed workflow. The protected `npm-release` GitHub environment should require maintainer approval and
must not contain `NPM_TOKEN`, `NODE_AUTH_TOKEN` or `NPM_AUTH_TOKEN`. Only the final publish job has
`id-token: write`. It installs the pinned npm 12.0.2 CLI, exchanges its GitHub OIDC identity for a
short-lived npm credential and requests provenance explicitly. After the first train succeeds,
configure each npm package to require 2FA and disallow long-lived tokens, then revoke obsolete
automation tokens.

npm configures a Trusted Publisher only on a package that already exists, so a package npm has
never published, such as a new port variant, needs its name first. `node
scripts/release/bootstrap-npm-packages.mjs` lists those packages. With `--apply`, run by a
maintainer logged in to npm, it first publishes a code-free placeholder
`0.0.0-bootstrap.0` of each under the `bootstrap` dist-tag, and then configures the trust above with
npm 12.0.2, so no 2FA window is spent waiting for npm to serve a new package. npm confirms the
writes and the trust reads with 2FA: the script prints each approval link and waits for it, so it
needs no terminal; tick the website's option to skip 2FA for five minutes at each prompt. Before it
sets a trust it checks every package and reports how many already trust the workflow, and after a
stop the same command can run again. `--trust-only` skips the placeholders: on its own it only
reports which packages lack a trust or hold one that has not published, and with `--apply` it sets them.
npm [expires a trust that has not published 48 hours after it was set](https://github.blog/changelog/2026-10-02-unvalidated-npm-trusted-publishing-configurations-now-expire),
keeps listing it and shows neither its age nor its state, and the publish job then stops at that
package with `ENEEDAUTH`. So an `--apply` run lists the packages still on their placeholder that
hold a trust and asks before it revokes and sets that trust anew; where there is no terminal it stops
unless `--yes` answers for it. It leaves alone the trust of a package that has published. Do not run
it while a train is publishing.
Afterwards, check `npm view <package> dist-tags`: if npm pointed `latest` at the placeholder, move
it once the train has published. A
writing train refuses a package npm has never published and names this command; a dry run lists
those packages.

The repository uses the exact Node 26.15.1 LTS pin in `.nvmrc`; npm is pinned separately because it
has no LTS channel. What an app installs (crossbind, create-crossbind, `@crossbind/bridge-tools` and
the React Native CLI template) requires the older Node of `releases/npm/node-floor.version`, the
oldest measured to run it, and `test core` runs crossbind's unit tests on it. External actions are
pinned to full commits. The repository-wide
`crossbind-npm-release` concurrency group uses `cancel-in-progress: false`, so package trains cannot
overlap.

## Beta, RC and stable procedure

1. Prepare the common train version and changed package set with
   `pnpm run release:version -- --version <version> --package <name> [--package <name>...] --apply`.
   Use `--all` only for an intentional repository-wide release.
2. If `crossbind` is included, add its matching versioned release-note file.
3. Merge the reviewed release commit to `main` and wait for required checks.
4. Run the local read-only plan for the desired channel:

    ```bash
    pnpm run release:train:dry-run -- --channel beta
    ```

5. Run the GitHub dry-run. It transfers artifacts between jobs and writes nothing to npm, git or GitHub Releases.

    ```bash
    gh workflow run release-crossbind.yml --ref main -f channel=beta -f dry_run=true
    ```

6. Review the package set, dependency order, runners and dist-tags in the job summary.
7. After the `npm-release` environment and every selected package's Trusted Publisher are ready
   (for a package on its first release, a trust set less than 48 hours before the publish job),
   dispatch the writing run:

    ```bash
    gh workflow run release-crossbind.yml --ref main -f channel=beta -f dry_run=false
    ```

8. Review the writing run's commit, versions, package list and dist-tags in the plan summary.
   Approve `npm-release` if they match the intended release. There is no second prompt after the builds.
9. If `crossbind` was in the train, rebuild the live example demos from the published packages,
   capture the app pictures from them and redeploy the site so its version menu, changelog, Quick
   Start and `/examples/` pick up the new version (see [Site-consumer contract](#site-consumer-contract)):

    ```bash
    pnpm --filter @crossbind/landing demos
    pnpm --filter @crossbind/landing previews
    pnpm --filter @crossbind/landing deploy
    ```

Use `channel=rc` for `-rc.N` packages and `channel=stable` for stable packages. The build,
integrity, provenance and tagging mechanism is identical; only the version policy and npm tag
differ.

Before approving the first stable train, review `releases/npm/stable-entrypoints.json` against the
documented supported integrations. Changing that list is a product-scope change and should be
reviewed separately from a routine version bump.

## Recovery and idempotency

Use **Re-run failed jobs** on the original run and review the `npm-release` approval again.

- If a build or verification job runs again, publication waits for that attempt's verification.
- If only **Publish exact npm tarballs** failed, the retry reuses the assembled train retained for seven
  days. It follows consecutive failed publication attempts back to the most recent attempt with checks,
  stopping at the attempt that produced this plan. Those checks must have succeeded for this run and
  commit. A newer failed verification blocks reuse of an older success.
- The job downloads the exact verified artifact ID, checks the archive digest and compares the SHA-512
  of the plan and every tarball with the assembled manifest before any write. The publish steps start
  again and reconcile npm, git tags and the GitHub Release with the states below.

If the train has expired or the required intermediate artifacts are gone, use **Re-run all jobs** at
the same commit. A rebuild that differs from an existing npm package fails the integrity check.
Never delete or overwrite release data to make a rerun pass.

| Existing state                                             | Rerun behavior                                                         |
| ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| npm version absent                                         | Publish the approved tarball once.                                     |
| npm version and expected tag have identical integrity      | Verify provenance and reuse it.                                        |
| npm version exists with different integrity                | Fail; npm versions are immutable.                                      |
| matching bytes exist but the expected dist-tag differs     | Poll for propagation, then fail; OIDC publishing does not repair tags. |
| provenance is missing, malformed or identifies other bytes | Poll, then fail before git/GitHub completion.                          |
| exact git tag is absent / matches the commit               | Create it after all npm gates / reuse it.                              |
| exact git tag points elsewhere                             | Fail before npm publication; never move it.                            |
| exact `crossbind` GitHub Release already matches           | Reuse it and upload only missing matching assets.                      |
| release body, classification or asset conflicts            | Fail; never overwrite or delete it automatically.                      |

An npm-only partial train resumes because npm provenance identifies the same workflow and commit.
Already completed packages are integrity-checked instead of republished, then remaining packages
continue in dependency order.

## Permissions and repository rules

The plan/build jobs have `contents: read`. The protected publish job has `actions: read` to wait for
verification, `contents: write` to create exact package tags and the `crossbind` GitHub Release,
and `id-token: write` for npm Trusted
Publishing. Repository tag rules must permit this GitHub Actions identity to create, but never
rewrite, `crossbind@*` and `@crossbind/*@*` tags. Branch protection should require the release
infrastructure check before merging a version bump.

## Site-consumer contract

When `crossbind` is in a train, the workflow retains the existing site outputs:

```text
version
channel
prerelease
npmUrl
gitTag
gitCommit
publishedAt
releaseManifestAssetUrl
releaseNotesSource
```

It also persists `workspace-release-result.json` containing every exact package, channel, npm URL,
integrity, provenance endpoint, tag, commit and timestamp.

The site under `landing/` consumes the published data, not these workflow outputs. Every
`pnpm --filter @crossbind/landing dev|build` first runs `scripts/site/prepare-site.mjs`, which through
`scripts/release/resolve-site-release.mjs` resolves the npm channel in `landing/release.config.js` (`beta` → `beta`, `rc` → `next`,
`stable` → `latest`) to one exact `crossbind` version, fetches the GitHub Release of that exact
`crossbind@<version>` tag with its `crossbind-release.json`, validates the manifest against the
schema and cross-checks the registry integrity, the tag's commit and the prerelease flag. It then
reads the canonical release note and the toolchain digest table at the manifest's commit, verifies
the note's frontmatter and the table's SHA-256, and hands one snapshot to the navbar version menu,
the `/changelog/` page and the Quick Start install commands. Every earlier published `crossbind@*`
release that carries a manifest is verified the same way and gets its release row on `/changelog/`,
so `#<version>` links survive later trains; entries without a manifest are shown from `CHANGELOG.md`
without a row. The same dist-tag also resolves
`create-crossbind`, and the `/ports/` catalog marks a port variant as published only when npm serves
it on that dist-tag. It never uses GitHub's generic latest-release endpoint and never falls back to
another channel, fixture or older version: a missing or inconsistent piece of metadata fails the
build, and a failed build never reaches `wrangler pages deploy`.

The site is not deployed by this workflow. After a train that included `crossbind`, run
`pnpm --filter @crossbind/landing demos`, `pnpm --filter @crossbind/landing previews` and then
`pnpm --filter @crossbind/landing deploy` once: the first builds the `/examples/` live demos from the
published packages (`scripts/site/build-example-demos.mjs`), the second captures every library app's
picture from them (`scripts/site/capture-app-previews.mjs`), and the third refuses to deploy unless
those demos exist and carry the version the site resolved, and every app has its picture. Moving the
site from beta to stable is one deliberate change: set `channel: 'stable'` in
`landing/release.config.js`, rebuild the demos and their pictures and deploy. An offline
fixture build (`CROSSBIND_SITE_RELEASE_FIXTURE`) is marked as such and refused by the deploy step.

Toolchain image versions and digests remain canonical only in
`core/crossbind/src/assets/toolchain-digests.json` and, for the Rust tool images,
`extensions/rust/src/toolchain-digests.json`; the npm train never republishes Docker images or
duplicates their digest values.
