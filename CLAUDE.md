# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

`only-types` — type-only TypeScript utility library (no runtime code). Published to npm as `only-types`. Package manager: pnpm. Node >= 22.

## Commands

- `pnpm build` — `tsc -p tsconfig.build.json` (type-check, `noEmit`) then `vite build` (emits `dist/` incl. bundled `.d.ts` via `vite-plugin-dts`). `tsc` is TypeScript 7 (native); `vite-plugin-dts` needs the old JS API, provided by the `@typescript/typescript6` devDependency — don't remove it
- `pnpm lint` / `pnpm lint:fix` — oxlint
- `pnpm docs:site` — TypeDoc HTML into `temp/site`; `.github/workflows/docs.yml` deploys it to GitHub Pages on push to master. `.pnpmfile.cjs` gives TypeDoc TypeScript 6
- `pnpm cs` — add changeset; `pnpm cs:version` — bump version/CHANGELOG; `pnpm release` — build + publish to npm (manual fallback)

Release flow: `.github/workflows/release.yml` keeps a "Version Packages" PR from pending changesets; merging it makes the workflow push a `v<version>` tag; publish a GitHub release from that tag → workflow publishes to npm via trusted publishing (OIDC, no token). Don't rename the workflow file: the npm trusted publisher is bound to `release.yml`.

Tests are type-level: `lib/only-types.test.ts` (`Expect<Equal<...>>` and `@ts-expect-error`) is checked by `tsc` during `pnpm build` and excluded from the published `.d.ts`. Add a case there when fixing or adding a non-trivial type.

## Architecture

- `lib/helpers/*-helpers.ts` — types grouped by domain (browser/CSS, collection, function, nullish, primitive, string, general type). Each type has a JSDoc comment with an `@category` tag (groups the docs site).
- `lib/only-types.ts` — single entry point; explicit `export type { ... }` list. **New types must be added here or they are not published.**
- Imports use `.ts` extensions (`allowImportingTsExtensions`, NodeNext resolution).
- Re-exports `HttpStatusCode`/`HttpStatusName` from `http-code-util` (runtime dep + peer dep); vite-plugin-dts bundles its types into the output via `bundledPackages`.
- npm package ships only `dist/**/*.d.ts`.
