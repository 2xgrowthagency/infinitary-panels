# 2x panels

Side panels for Infinitary showing computer load, AI plan allowances and GitHub activity. See [CHANGELOG.md](CHANGELOG.md) for release status and history.

## Set this up

To install or update, send Infinitary this line:

```text
Set this up: https://github.com/2xgrowthagency/infinitary-panels
```

You get the current reviewed version (**1.1.0**), with one approval for all its panels. Nothing changes until you choose **Add it**. You need Infinitary 0.8.20 or later. Installing 1.1.0 does not require a GitHub sign-in; a GitHub connection is needed only for **Scorecard** in 1.2.0.

**Current reviewed version (1.1.0):**

```text
Install the 2x panels runbook from Git: https://github.com/2xgrowthagency/infinitary-panels.git#d835b34778190c6ee6c65de14bf29ee02b79c644
```

**Scorecard comes with 1.2.0 (unreleased).** Until 1.2.0 is released and listed here, the same line sets up 1.1.0 with **CPU and RAM** and **Subscriptions**. Individual single-panel installs are not yet released; the bundle is currently the only available install format. See [CHANGELOG.md](CHANGELOG.md) for what each version includes.

### For the agent

“Set this up” asks you to install or update the whole bundle at the current reviewed version listed above. Don’t ask the operator to choose a version or panels.

1. **Check prerequisites.** Confirm Infinitary 0.8.20 or later. Installing **1.1.0** from this repository does not require a GitHub sign-in or access to any private repository; a GitHub connection is needed only for **Scorecard** in 1.2.0. Ask the operator only for a missing sign-in, permission or decision, never for a token.
2. **Find the pinned request.** Use the current reviewed install request listed under [Set this up](#set-this-up) above (`Install the 2x panels runbook from Git: https://github.com/2xgrowthagency/infinitary-panels.git#d835b34778190c6ee6c65de14bf29ee02b79c644` for **1.1.0**). The operator’s message already picks that reviewed version, so don’t ask which version or panels to install.
3. **Verify the pin.** The request must name `https://github.com/2xgrowthagency/infinitary-panels.git`, then `#` and a full 40-character commit ID. `runbook.json` at that commit must show the listed reviewed version (**1.1.0**).
4. **Stop if a check fails.** If the pin or version doesn’t match, or policy blocks the source, install nothing. Say which check failed and what needs fixing. Don’t substitute a branch, the bare repository address, an unreleased commit or a rollback commit. Leave any installed version in place.
5. **Request the install.** Use the listed Git address and commit unchanged. Infinitary accepts this only while answering the operator’s own message. If you can’t install from where you are, give the operator the listed request to send. Tell them the version and reads to expect for [1.1.0](#check-the-110-offer) or [1.2.0](#update-to-120-after-release). The approval is theirs alone.
6. **Confirm it worked.** After they choose **Add it**, check the bundle switch in **Settings → Runbooks**, each panel in **Settings → Panels** and the expected readings. Ask the operator to look at anything you can’t see. If a panel is missing, check those switches and its data source below. If an update fails, confirm the previous version is intact, or use the matching rollback section with the operator’s approval.

## Check the 1.1.0 offer

1. Check the offer: **2x panels**, **2x Growth Agency 1.1.0**, `https://github.com/2xgrowthagency/infinitary-panels.git` followed by `#` and the full commit ID listed in [Set this up](#set-this-up) (`d835b34778190c6ee6c65de14bf29ee02b79c644`).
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

Check CPU and RAM usage on this computer and its paired computers. All illustrations in this guide use invented readings. The arrows and counter appear only when Infinitary lists more than one computer. Click the arrows to switch computers, or focus an arrow and press **←** or **→**.

![This computer, 1 of 2: 32% CPU, 60% RAM, 19.2 of 32 GiB used, 12.8 GiB free, normal memory pressure.](docs/this-computer.svg)
![Example workstation, 2 of 2: 93% CPU, 88% RAM, 28 of 32 GiB used, 4 GiB free, warning pressure.](docs/workstation.svg)

The panel reads computer names and usage from `computers.resources`. It shows memory pressure only for a Mac reporting a fresh value. A stale or unreachable computer gets a message instead of a zero reading.

## Subscriptions

See how much of each AI allowance you have left and when it resets. **Last checked** shows when Infinitary last checked your accounts, or **Unavailable** if it has no check time. A stale reading shows its age separately. If an account needs a new sign-in, the panel can show that instead of a meter.

![Dark example: Account 1 has 72% of its five-hour allowance and 54% of its weekly allowance left.](docs/subscriptions-dark.svg)
![Light example: the same allowances and reset times, last checked at 10:00 AM.](docs/subscriptions-light.svg)

The panel reads only `quota.snapshot` from your Infinitary profile. It uses the account labels Infinitary supplies and stays hidden when the snapshot lists no accounts. Neither **CPU and RAM** nor **Subscriptions** saves readings or contacts providers. The offer’s “A little data of its own” describes storage available to the bundle. Scorecard uses it to save dated counts.

## Scorecard (1.2.0 preview)

On the right rail, click the metric name to cycle through **pull requests closed** (merged or not), **issues opened** and **issues closed**. Only work you authored counts, not everything you closed or your team’s totals. Choose a period to see seven days, five weeks or six months. Days start at local midnight and weeks start on Monday. The collapsed summary follows the selected metric.

![Illustration of the three period totals and seven daily bars in light and dark themes, with invented counts.](docs/scorecard.svg)

Scorecard starts empty. A dash means no verified count yet, not zero. It fills current totals before older bars. It checks current periods about every five minutes and completed ones about daily, while the drawing runs. It catches up after reopening. A stale time marks an older reading. A partial result or rate limit can leave gaps. If Infinitary hasn’t checked the GitHub connection yet or can’t reach GitHub, Scorecard shows **GitHub counts unavailable** and hides totals without deleting saved counts. There is no background worker. A collapsed panel can still be running; hiding is not a privacy control.

**What GitHub can see.** The integration’s read permission is broader than these counts. Scorecard checks the declared connection and searches GitHub only for your authored items by type and date. It requests one item per page, discards the item and uses GitHub’s complete total. Other tools share the search allowance. Scorecard limits searches across windows to at most eight per minute per profile and backs off on limits.

**What stays local.** The runbook keeps counts, timestamps, refresh controls and an account binding in its own profile storage, separate from any personal Scorecard. It saves no item text, queries, tokens or login names. It checks the binding before using saved counts. If the account changes or access disappears, the old totals are unavailable. Turning off or rolling back the bundle is not a request to erase local storage or revoke the GitHub integration.

## Roll back from 1.2.0 to 1.1.0

Ask your first mate:

> Install the 2x panels runbook from Git: `https://github.com/2xgrowthagency/infinitary-panels.git#d835b34778190c6ee6c65de14bf29ee02b79c644`

Check the 1.1.0 offer above. Accepting removes the bundled Scorecard and its active GitHub access, leaving CPU and RAM and Subscriptions. A separate personal panel is not part of this rollback.

## Roll back to 1.0.1

Ask your first mate:

> Install the 2x panels runbook from Git: `https://github.com/2xgrowthagency/infinitary-panels.git#e79e1103d186cbbbfdbea539bb25eaa8a2336a10`

Check the same maker and source, version **1.0.1**, and only **CPU and RAM** → `computers.resources`. Accepting removes the bundled Subscriptions panel and its read. Repeat the reviewed 1.1.0 request in [Set this up](#set-this-up) to restore both.

<details>
<summary>CPU and RAM only from a local folder</summary>

Use a clean checkout of the 1.0.1 commit above. Replace `<checkout>` with its absolute path. Use the [panel folder](cpu-and-ram/), not the repository root or a Git subfolder link.

> Add the CPU and RAM panel from this local folder: `<checkout>/cpu-and-ram`

The first folder install asks separately for `computers.resources` and pins the contents of four files, not a Git commit. An update from the same path with unchanged access applies without another prompt. This is not a runbook update. Using both methods can show two copies.

</details>

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the full release history, status and upgrade notes for **1.2.0 (unreleased)**, **1.1.0 (available)** and **1.0.1**.

## Add another panel

Include optional panels in the same bundle. Each new panel starts on for everyone who accepts the update. Users can hide or show it in **Settings → Panels** without a separate install.

1. Add a folder like [subscriptions](subscriptions/) with a manifest and only the files the panel needs. Declare the minimum reads. Leave out personal data, credentials and task IDs.
2. Add the folder to `panels` in [runbook.json](runbook.json), bump the bundle version and update the description, examples and expected reads. Keep the runbook ID and Git address unchanged.
3. Check both themes, permissions, Settings switches, install, declined update, accepted update and rollback in a clean profile. After review, have another user try the full commit pin. Release by updating [CHANGELOG.md](CHANGELOG.md) and the reviewed install request in [Set this up](#set-this-up) after the trial passes.

## License

MIT — see [LICENSE.md](LICENSE.md). Applies to every version in this repository.
