# Test and Git guide

The update archive contains the complete revised `src/` tree, but the uploaded source archive did not contain the project root files (`package.json`, lockfile, `tsconfig.json`, or test configuration). Keep your existing project-root configuration and replace its `src/` directory with the supplied updated one.

## 1. Create a safe branch

From the project root:

```bash
git status
git switch -c remove-industry-audience-restructure
```

If you have uncommitted work, commit or stash it before continuing.

## 2. Back up and replace `src/`

In Git Bash, from the project root:

```bash
cp -a src "src-backup-$(date +%Y%m%d-%H%M%S)"
```

Extract the supplied archive and copy its `src/` directory into the project root, replacing the old `src/` tree. Do not replace your existing `package.json`, lockfile, environment files, Firebase configuration, or other project-root files with files from this archive.

## 2A. Remove stale industry data from the existing checkout

Replacing files by copying over the old folder does not delete files that are no longer present in the new archive. In particular, the media validator reported an obsolete `industries.json` reference in the working checkout. After replacing `src/`, run:

```bash
# Remove the retired industry catalogue if it remains from the previous version.
if [ -f src/data/industries.json ]; then rm src/data/industries.json; fi

# Confirm no stale industry catalogue or route remains in the source tree.
find src -type f | grep -Ei 'industr(y|ies)' || true
grep -RniE 'industr(y|ies)|/industries' src || true
```

If `grep` still finds an industry-specific reference in an unrelated file, inspect that exact reference before removing it; do not delete unrelated content blindly. Also check the media validator's configured content directories if it still reports an industry catalogue after this cleanup.

## 3. Install dependencies

Use the package manager already used by the repository and respect its committed lockfile. For npm:

```bash
npm ci
```

## 4. Inspect available scripts

```bash
npm run
```

Run the repository's defined scripts. Typical commands for a Next.js TypeScript project are:

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

Only run `npm run lint` and `npm test` if those scripts are present in `npm run`; if the project uses a different test runner, run the test script shown by the repository. `npx tsc --noEmit` requires the project's TypeScript configuration and dependencies. A successful `npm run build` is the final production-build check.

## 5. Manually verify the changed journeys

Run the development server using the project's existing script:

```bash
npm run dev
```

Check:
- `/` shows exactly four audience entries.
- `/about` loads and its audience section has the `audiences` anchor.
- The desktop About dropdown contains About Edvantae, Leadership, and Our Audience.
- The mobile About dropdown exposes the same three destinations.
- `/about/leadership` still loads.
- The footer lists the four audience groups and links to `/about#audiences`.
- `/industries` no longer renders an industry page (it should return the app's normal not-found response).
- Service detail pages render the consolidated audience list.
- No console errors, hydration warnings, or broken internal links appear.

## 6. Review the diff

```bash
git status
git diff --check
git diff --stat
git diff
```

Search for stale industry paths and classifications:

```bash
grep -RniE 'industr(y|ies)|/industries' src
```

Expected result: no matches.

## 7. Commit the update

```bash
git add src
git add RESTRUCTURING.md TESTING_GUIDE.md
git commit -m "refactor: remove industry pages and consolidate audiences"
```

If the documentation files are stored in a different location in your repository, adjust the `git add` paths accordingly.

## Suggested commit message

`refactor: remove industry pages and consolidate audiences`
