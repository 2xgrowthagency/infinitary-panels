# 2x panels

Side panels for [Infinitary](https://getinfinitary.com/downloads/) showing computer load and AI plan allowances. See [CHANGELOG.md](CHANGELOG.md) for release status and history.

## Set this up

To install or update, send Infinitary this line:

```text
Set this up: https://github.com/2xgrowthagency/infinitary-panels
```

You get the current reviewed version listed below, with one approval for all its panels. Nothing changes until you choose **Add it**. You need Infinitary 0.8.20 or later. Installing the current reviewed version does not require a GitHub sign-in; a GitHub connection is needed only for **Scorecard**.

**Current reviewed version (1.1.0 — CPU and RAM and Subscriptions):**

```text
Install the 2x panels runbook from Git: https://github.com/2xgrowthagency/infinitary-panels.git#d835b34778190c6ee6c65de14bf29ee02b79c644
```

**Coming next, unreleased:** pick individual panels instead, with one approval per panel, once release checks and a separate trial pass. For example, you could keep 1.1.0 and ask “Add Scorecard” or later “Update Scorecard”. That leaves the other installed panels alone, but **Git still downloads the repository again** for each request.

**Scorecard comes with 1.2.0 (unreleased).** See [CHANGELOG.md](CHANGELOG.md) for what each version includes.

### For the agent

“Set this up” asks you to install or update the whole bundle at the current reviewed version listed above. Don’t ask the operator to choose a version or panels unless reviewed pins for [individual options](#individual-options) are listed under [Set this up](#set-this-up).

1. **Check prerequisites and inventory.** Confirm Infinitary 0.8.20 or later; if it is missing or older, point the operator to the [Infinitary downloads page](https://getinfinitary.com/downloads/). Installing from this repository does not require a GitHub sign-in or access to any private repository; a GitHub connection is needed only for **Scorecard**. Never ask for a token. Check **Settings → Runbooks** and **Settings → Panels**, including hidden, disabled, local and project copies and pending offers. Ask the operator only for a missing sign-in, permission, fact you cannot see, or decision.
2. **Find the target.** Use the current reviewed install request listed under [Set this up](#set-this-up) above. “Set this up” installs the listed bundle or updates existing installs in place. Never substitute a bundle for a named single. Use [individual options](#individual-options) only once their reviewed pins are listed under [Set this up](#set-this-up).
3. **Skip current versions.** Infinitary 0.8.20 has no update notices or installed version field. For `infinitary-panels`, match its own installed panel IDs by suffix: `cpu-and-ram` alone corresponds to 1.0.1, plus `subscriptions` to 1.1.0, plus `scorecard` to 1.2.0 or 1.3.0. Panel IDs can’t tell those two apart: once 1.3.0 is listed, say so and offer its pin after the [coverage check](#coverage-check). Use these sets without requiring a past approval. Proceed to a newer listed set; never silently downgrade.
4. **Verify all pins.** Require `https://github.com/2xgrowthagency/infinitary-panels.git#` plus a full 40-character commit ID. Check the pinned `runbook.json` and panel manifests (including each single’s description suffix) against the listed version, **2x Growth Agency**, expected ID, panels and reads below. If a listing is missing, a pin or version doesn’t match, or policy blocks the source, stop, install nothing, and say which check failed and what needs fixing. Don’t substitute a branch, folder link, bare repository address, unreleased commit or rollback pin. Leave any installed version in place.
5. **[Check coverage](#coverage-check), then request the install.** Explain versions and access for [1.1.0](#check-the-110-offer), [1.2.0](#update-to-120-after-release) or listed [individual options](#individual-options). Once 1.3.0 is listed, updating to it from 1.2.0 adds no access. From 1.1.0 it adds **Scorecard → GitHub → read**, and from 1.0.1 it adds that and **Subscriptions** → `quota.snapshot`. Request every selected pin unchanged **in the same operator turn**, without waiting for approvals between requests. Infinitary accepts install requests only while answering the operator’s own message. If you can’t install from where you are, give the operator the verified requests to send together. Each approval is theirs alone and stands on its own; declining leaves that install unchanged.
6. **Confirm it worked.** After they choose **Add it**, check the switches in **Settings → Runbooks**, each panel copy in **Settings → Panels** and the expected readings. Ask the operator to look at anything you can’t see. If a panel is missing or an update fails, check sources and previous installs before offering the matching rollback section with the operator’s approval.

### Coverage check

For every install, update, move or rollback, resolve pending offers first and exclude only the installed ID being replaced. Never request a panel another installed, pending or selected source supplies. Stop on unclear coverage or conflicts and explain the options. For example, a Scorecard single fits beside 1.1.0 but blocks upgrading that bundle to 1.2.0. Hiding it does not help. Two Scorecards can each make eight searches per minute.

### Individual options

Individual panel pins are **unreleased** pending remote branch verification and a separate ordinary-member trial. Once listed under [Set this up](#set-this-up), offer the bundle (default) or a selection on fresh setup. Honor named picks directly. Update only requested singles, or all installed entries for “update my panels”. Compare each single’s description suffix with its own listed version. Check **Full details** for only that panel and read:

| Single offer (unreleased) | Runbook ID | Only read |
| --- | --- | --- |
| CPU and RAM (2x) | `twox-cpu-and-ram` | `computers.resources` |
| Subscriptions (2x) | `twox-subscriptions` | `quota.snapshot` |
| Scorecard (2x) | `twox-scorecard` | GitHub → read |

Switch a single in Settings. Roll back with its previous reviewed pin and fresh approval. Confirm the exact ID before removal.

**Moving between formats:** explain the interruption. New IDs reset positions and visibility. Only Scorecard saves counts; it counts again. Record preferences and restore pins, verify replacements, get explicit permission, then remove conflicting sources. Confirm removal before requesting replacements together. Restore preferences. If interrupted, offer to resume or reverse the move with permission using the recorded pins.

## Check the 1.1.0 offer

1. Check the offer: **2x panels**, **2x Growth Agency 1.1.0**, `https://github.com/2xgrowthagency/infinitary-panels.git#d835b34778190c6ee6c65de14bf29ee02b79c644`.
2. Open **Full details**. Expect only **CPU and RAM** → `computers.resources` and **Subscriptions** → `quota.snapshot`. “Every project and your personal workspace” describes where the panels appear, not another read.
3. Choose **Add it** once for both panels. Choose **Don't add** if anything differs. Every runbook update asks again. Declining leaves your current version in place.

## Update to 1.2.0 after release

1. Once **1.2.0** is released and listed in [Set this up](#set-this-up), send Infinitary the [same line](#set-this-up) again. It also works for a fresh install or to reinstall after a rollback. Check the same Git address, the full commit ID listed there and **2x Growth Agency 1.2.0**.
2. Expect one approval with the two reads above plus **Scorecard → GitHub → read**. Choose **Don’t add** to leave the installed version unchanged. Choose **Add it** to install all three together.
3. GitHub’s integration rule is separate. If it asks, review the search before allowing it. A one-time approval runs just that search, not ongoing refreshes. Declining leaves the other panels usable. Check **Settings → Integrations → GitHub** to change the read rule; this affects other callers too.

## Choose what appears

- **Settings → Panels** lets you hide or show each panel independently. All included panels start on in a new profile. CPU and RAM and Subscriptions appear when they have data. Hiding a panel doesn’t revoke its access.
- **Settings → Runbooks → 2x panels** switches the whole bundle off or on. Accepting an update turns the bundle back on unless policy locks it off.

## CPU and RAM

Check CPU, RAM and storage usage on this computer and its paired computers. The machine drawings and the **Storage** bar come with 1.3.0 (unreleased). All illustrations in this guide use invented readings. The arrows and counter appear only when Infinitary lists more than one computer. Click the arrows to switch computers, or focus an arrow and press **←** or **→**.

![This computer, 1 of 2, drawn as a MacBook Pro: 32% CPU, 60% RAM, 19.2 of 32 GiB used, 12.8 GiB free, normal memory pressure, 59% of storage used, 412.6 GB free of 994.7 GB.](docs/this-computer.svg)
![Example Mac Studio, 2 of 2, with its own drawing: 93% CPU, 88% RAM, 28 of 32 GiB used, 4 GiB free, warning pressure, 25% of storage used, 1503.9 GB free of 1995.2 GB.](docs/workstation.svg)

The panel reads computer names and usage from `computers.resources`. The drawing follows the computer’s name: one containing MacBook, Mac mini or Mac Studio gets that machine, and any other gets a plain computer. It shows memory pressure only for a Mac reporting a fresh value. **Storage** shows the startup disk and needs Infinitary 0.8.21 or later on every computer. Without a reading it says **Storage unavailable**. Infinitary marks that disk for panels only by its name, “Startup disk” in English. If another listed disk has the same name but different figures, the panel says **Storage unavailable**. If only that other disk is listed, the panel can’t tell and shows it as the startup disk. A stale or unreachable computer gets a message instead of a zero reading.

## Subscriptions

See how much of each AI allowance you have left and when it resets. **Last checked** shows when Infinitary last checked your accounts, or **Unavailable** if it has no check time. A stale reading shows its age separately. If an account needs a new sign-in, the panel can show that instead of a meter.

![Dark example: Account 1 has 72% of its five-hour allowance and 54% of its weekly allowance left.](docs/subscriptions-dark.svg)
![Light example: the same allowances and reset times, last checked at 10:00 AM.](docs/subscriptions-light.svg)

The panel reads only `quota.snapshot` from your Infinitary profile. It uses the account labels Infinitary supplies and stays hidden when the snapshot lists no accounts. Neither **CPU and RAM** nor **Subscriptions** saves readings or contacts providers. The offer’s “A little data of its own” describes storage available to the bundle. Scorecard uses it to save dated counts.

## Scorecard (1.2.0 preview or single)

On the right rail, click the metric name to cycle through **pull requests closed** (merged or not), **issues opened** and **issues closed**. Only work you authored counts, not everything you closed or your team’s totals. Choose a period to see seven days, five weeks or six months. Days start at local midnight and weeks start on Monday. The collapsed summary follows the selected metric.

![Illustration of the three period totals and seven daily bars in light and dark themes, with invented counts.](docs/scorecard.svg)

Scorecard starts empty. A dash means no verified count yet, not zero. It fills current totals before older bars. It checks current periods about every five minutes and completed ones about daily, while the drawing runs. It catches up after reopening. A stale time marks an older reading. A partial result or rate limit can leave gaps. If Infinitary hasn’t checked the GitHub connection yet or can’t reach GitHub, Scorecard shows **GitHub counts unavailable** and hides totals without deleting saved counts. There is no background worker. A collapsed panel can still be running; hiding is not a privacy control.

**What GitHub can see.** The integration’s read permission is broader than these counts. Scorecard checks the declared connection and searches GitHub only for your authored items by type and date. It requests one item per page, discards the item and uses GitHub’s complete total. Other tools share the search allowance. Scorecard limits searches across windows to at most eight per minute per installed copy in a profile and backs off on limits.

**What stays local.** The runbook keeps counts, timestamps, refresh controls and an account binding in its own profile storage, separate from any personal Scorecard. It saves no item text, queries, tokens or login names. It checks the binding before using saved counts. If the account changes or access disappears, the old totals are unavailable. Turning off or rolling back the bundle is not a request to erase local storage or revoke the GitHub integration.

## Roll back from 1.2.0 to 1.1.0

Before either bundle rollback, your first mate confirms the installed bundle and runs the [coverage check](#coverage-check).

Ask your first mate:

> Install the 2x panels runbook from Git: `https://github.com/2xgrowthagency/infinitary-panels.git#d835b34778190c6ee6c65de14bf29ee02b79c644`

Check the 1.1.0 offer above. Accepting removes the bundled Scorecard and its active GitHub access, leaving CPU and RAM and Subscriptions. A separate personal panel is not part of this rollback.

## Roll back to 1.0.1

Ask your first mate:

> Install the 2x panels runbook from Git: `https://github.com/2xgrowthagency/infinitary-panels.git#e79e1103d186cbbbfdbea539bb25eaa8a2336a10`

Check the same maker and source, version **1.0.1**, and only **CPU and RAM** → `computers.resources`. Accepting removes the bundled Subscriptions panel and its read. To restore both, your first mate runs the [coverage check](#coverage-check) and uses the 1.1.0 request in [Roll back from 1.2.0 to 1.1.0](#roll-back-from-120-to-110).

<details>
<summary>CPU and RAM only from a local folder</summary>

Use a clean checkout of the 1.0.1 commit above. Replace `<checkout>` with its absolute path. Use the [panel folder](cpu-and-ram/), not the repository root or a Git subfolder link.

> Add the CPU and RAM panel from this local folder: `<checkout>/cpu-and-ram`

The first folder install asks separately for `computers.resources` and pins the contents of four files, not a Git commit. An update from the same path with unchanged access applies without another prompt. This is not a runbook update. Your first mate runs the [coverage check](#coverage-check) first. Using both methods can show two copies.

</details>

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the release history, status and upgrade notes.

## Add another panel

Include optional panels in the same bundle. Each new panel starts on for everyone who accepts the update. Users can hide or show it in **Settings → Panels** without a separate install.

1. Add a folder like [subscriptions](subscriptions/) with a manifest and only the files the panel needs. Declare the minimum reads. Leave out personal data, credentials and task IDs.
2. Add the folder to `panels` in [runbook.json](runbook.json), bump the bundle version and update the description, examples and expected reads. Keep the runbook ID and Git address unchanged.
3. Add the [single manifest](#maintain-the-single-panel-releases) and its [offer row](#individual-options). Update the panel ID to version list under [For the agent](#for-the-agent) (step 3, **Skip current versions**).
4. Check both themes, permissions, Settings switches, install, declined update, accepted update and rollback in a clean profile. After review, have another user try the full commit pin. Release by updating [CHANGELOG.md](CHANGELOG.md) and the reviewed install request in [Set this up](#set-this-up) after the trial passes. 2x maintainers also update the matching Agent OS request (not needed by outside readers).

## Maintain the single-panel releases

Keep the panel code in one place. For each panel, maintain `one-panel/<folder>.json` alongside its folder on main. Use `twox-<folder>`, just that folder in `panels`, and the panel’s version both in `version` and at the end of `description`. Bump these together for any change to either input. Update the offer table and [CHANGELOG.md](CHANGELOG.md). Keep release scripts out of the bundle: the installer rejects scripts outside panel folders. Tests sit in their panel’s folder for the same reason.

Before changing CPU and RAM, run its offline tests with Node.js 22.18 or later: `node --test cpu-and-ram/computers.test.mjs`.

In a disposable release repository, start with the reviewed main commit and the exact previous `panel/<folder>` tips as local branches. Confirm those tips against release records; a missing prior branch is **not** a first release. Stop and recover it before proceeding. Run this Bash recipe locally with Node.js available, with no previous tip only for a first release:

```bash
set -euo pipefail
at=$(git rev-parse --verify 'refs/heads/main^{commit}')
version() {
  git show "$1" | node -e 'const v = JSON.parse(require("fs").readFileSync(0, "utf8")).version; if (!v) process.exit(1); console.log(v)'
}
description() {
  git show "$1" | node -e 'const d = JSON.parse(require("fs").readFileSync(0, "utf8")).description; if (!d) process.exit(1); console.log(d)'
}
files=$(git ls-tree --name-only "$at:one-panel")
while IFS= read -r file; do
  [[ $file =~ ^[a-z][a-z0-9-]*\.json$ ]] || exit 1
  f=${file%.json}
  ref=refs/heads/panel/$f
  folder=$(git rev-parse --verify "$at:$f")
  manifest=$(git rev-parse --verify "$at:one-panel/$f.json")
  next=$(version "$manifest")
  panel=$(version "$at:$f/manifest.json")
  if [ "$next" != "$panel" ]; then
    echo "$f: panel and single versions differ" >&2
    exit 1
  fi
  desc=$(description "$manifest")
  if [[ "$desc" != *"Version $next" ]]; then
    echo "$f: single description does not end with Version $next" >&2
    exit 1
  fi
  tree=$(printf '040000 tree %s\t%s\n100644 blob %s\trunbook.json\n' \
    "$folder" "$f" "$manifest" | git mktree)
  previous=''
  set --
  if git show-ref --verify --quiet "$ref"; then
    previous=$(git rev-parse --verify "$ref^{commit}")
    old_tree=$(git rev-parse --verify "${previous}^{tree}")
    if [ "$old_tree" = "$tree" ]; then
      printf '%s unchanged %s\n' "$f" "$previous"
      continue
    fi
    old=$(version "${previous}:runbook.json")
    if [ "$next" = "$old" ]; then
      echo "$f changed without a version bump" >&2
      exit 1
    fi
    set -- -p "$previous"
  fi
  pin=$(git commit-tree "$tree" "$@" -m "chore(panels): release $f from $at")
  git update-ref "$ref" "$pin" "$previous"
  printf '%s candidate %s\n' "$f" "$pin"
done <<< "$files"
```

Each branch starts with no parent and advances only from its own prior commit. Never rewrite or delete it: old pins must remain reachable. The installer clones the repository before it checks out the selected commit. Only the selected tree gets installed; smaller trees do not guarantee smaller downloads.

Before any separately authorized publication, compare object IDs with main and test the bundle and singles in disposable profiles, including declined updates, rollback, removal and mixed installs. Require independent review. Before releasing single pins, protect each `panel/<folder>` branch against deletion and force pushes (matching `main`), verify the published full pins and complete a separate ordinary-member trial before listing each approved version, ID, access and full pinned request in [Set this up](#set-this-up) and [CHANGELOG.md](CHANGELOG.md). Never list a moving branch. 2x maintainers also update the matching Agent OS request after the trial passes (not needed by outside readers).

## License

MIT — see [LICENSE.md](LICENSE.md). Applies to every version in this repository.
