# 2x panels

**CPU and RAM** and **Subscriptions** come together in one [Infinitary runbook](runbook.json) by **2x Growth Agency**. The illustrations below use invented readings.

## Install or update to 1.1.0

Once **Agent OS → Start here** lists 1.1.0, tell your first mate:

> Add 2x panels from Agent OS.

You need Infinitary 0.8.20 or later and a GitHub sign-in in the app with access to the private repository. The reviewed Agent OS row supplies the Git request and full commit ID. If the row is missing, the version differs or policy blocks the source, stop. Don’t install from a branch or the repository address alone.

1. Check the offer: **2x panels**, **2x Growth Agency 1.1.0**, `https://github.com/2xgrowthagency/infinitary-panels.git` followed by `#` and the full commit ID from Agent OS.
2. Open **Full details**. Expect only **CPU and RAM** → `computers.resources` and **Subscriptions** → `quota.snapshot`. “Every project and your personal workspace” describes where the panels appear, not another read.
3. Choose **Add it** once for both panels. Choose **Don't add** if anything differs. Every runbook update asks again. Declining leaves your current version in place.

## Choose what appears

- **Settings → Panels** lets you hide or show each panel independently. Both start on in a new profile and appear when they have data. Hiding a panel doesn’t revoke its access.
- **Settings → Runbooks → 2x panels** switches the whole bundle off or on. Accepting an update turns the bundle back on unless policy locks it off.

## CPU and RAM

Check CPU and RAM usage on this computer and its paired computers. The arrows and counter appear only when Infinitary lists more than one computer. Click the arrows to switch computers, or focus an arrow and press **←** or **→**.

![This computer, 1 of 2: 32% CPU, 60% RAM, 19.2 of 32 GiB used, 12.8 GiB free, normal memory pressure.](docs/this-computer.svg)
![Example workstation, 2 of 2: 93% CPU, 88% RAM, 28 of 32 GiB used, 4 GiB free, warning pressure.](docs/workstation.svg)

The panel reads computer names and usage from `computers.resources`. It shows memory pressure only for a Mac reporting a fresh value. A stale or unreachable computer gets a message instead of a zero reading.

## Subscriptions

See how much of each AI allowance you have left and when it resets. **Last checked** shows when Infinitary last checked your accounts, or **Unavailable** if it has no check time. A stale reading shows its age separately. If an account needs a new sign-in, the panel can show that instead of a meter.

![Dark example: Account 1 has 72% of its five-hour allowance and 54% of its weekly allowance left.](docs/subscriptions-dark.svg)
![Light example: the same allowances and reset times, last checked at 10:00 AM.](docs/subscriptions-light.svg)

The panel reads only `quota.snapshot` from your Infinitary profile. It uses the account labels Infinitary supplies and stays hidden when the snapshot lists no accounts. Neither panel saves readings or contacts providers. Infinitary’s generic “A little data of its own” line describes available storage, not a history of readings.

## Roll back to 1.0.1

Ask your first mate:

> Install the 2x panels runbook from Git: `https://github.com/2xgrowthagency/infinitary-panels.git#e79e1103d186cbbbfdbea539bb25eaa8a2336a10`

Check the same maker and source, version **1.0.1**, and only **CPU and RAM** → `computers.resources`. Accepting removes the bundled Subscriptions panel and its read. Repeat the reviewed 1.1.0 request from Agent OS to restore both.

<details>
<summary>CPU and RAM only from a local folder</summary>

Use a clean checkout of the 1.0.1 commit above. Replace `<checkout>` with its absolute path. Use the [panel folder](cpu-and-ram/), not the repository root or a Git subfolder link.

> Add the CPU and RAM panel from this local folder: `<checkout>/cpu-and-ram`

The first folder install asks separately for `computers.resources` and pins the contents of four files, not a Git commit. An update from the same path with unchanged access applies without another prompt. This is not a runbook update. Using both methods can show two copies.

</details>

## Add another panel

1. For a panel everyone needs, add a folder like [subscriptions](subscriptions/) with a manifest and only the files it needs. Declare the minimum reads. Leave out personal data, credentials and task IDs.
2. Add the folder to `panels` in [runbook.json](runbook.json), bump the bundle version and update the description, examples and expected reads. Keep the runbook ID and Git address unchanged.
3. Check both themes, permissions, Settings switches, install, declined update, accepted update and rollback in a clean profile. After review and clearance to publish privately, have an ordinary staff member try the full commit pin. Release by updating the reviewed **Agent OS → Start here** request after the trial passes.

**Optional panels stay out of the default bundle.** Infinitary 0.8.20 has no per-panel default-off setting in a manifest. List optional panels separately with a reviewed opt-in install, then use **Settings → Panels** to hide or show them. Adding one to this runbook would switch it on for everyone who accepts the update.
