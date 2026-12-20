# 2x panels

**Pilot only.** This local Infinitary runbook by **2x Growth Agency** contains one panel. It remains unpublished pending a teammate trial and release approval.

## CPU and RAM

Check CPU and RAM usage on this computer and its paired computers. The arrows and counter appear only when Infinitary lists more than one computer. Click the arrows to switch computers, or focus an arrow and press **←** or **→**.

Infinitary 0.8.19 shows memory pressure only when the selected computer is a Mac reporting a fresh pressure value. Both examples use invented readings.

![This computer, 1 of 2: 32% CPU, 60% RAM, 19.2 of 32 GiB used, 12.8 GiB free, normal memory pressure.](docs/this-computer.svg)
![Example workstation, 2 of 2: 93% CPU, 88% RAM, 28 of 32 GiB used, 4 GiB free, warning pressure.](docs/workstation.svg)

The panel uses one live feed, `computers.resources`, for computer names and readings. It saves no samples and never polls on its own. If a reading is stale or a computer is out of reach, the panel shows a message instead of zero.

## Add the bundle from Git

One Git link installs every panel in the [runbook](runbook.json). Replace `<repo>` with the absolute path to this local Git repository on the first mate’s computer. Keep the `#` and full commit ID. Send one request to Infinitary’s first mate. If policy blocks the source, stop.

**Install or update to 1.0.1.** The pressure row, when present, says “Memory pressure”. With multiple computers, the arrows sit farther from the counter.

> Add or update the 2x panels runbook from Git: `<repo>#e79e1103d186cbbbfdbea539bb25eaa8a2336a10`

**Roll back to 1.0.0.** The pressure row, when present, says “RAM pressure”. Use the same Git address. Repeat the first request to restore 1.0.1.

> Install the 2x panels runbook from Git: `<repo>#a668ba86f6a87327981e278c0ad6ca82e185d2cd`

**Check every offer.** Infinitary asks again on each update and rollback, even when access stays the same.

- Check the source, commit, version and maker (**2x Growth Agency**). Expect **CPU and RAM** and only `computers.resources`.
- “Every project and your personal workspace” describes where the runbook applies, not another read. This bundle adds no instructions.
- Choose **Add it** to accept the whole bundle or **Don't add** if anything differs.

**Settings → Runbooks → 2x panels** switches the whole bundle on or off. Ask the first mate to hide or show **CPU and RAM** individually. Hiding it does not revoke access.

## Panel only: local folder

To skip the runbook, use a clean checkout of the **1.0.1** commit above. Replace `<checkout>` with its absolute path. Use the [panel folder](cpu-and-ram/), not the repository root or a Git subfolder link.

> Add the CPU and RAM panel from this local folder: `<checkout>/cpu-and-ram`

The first folder install asks separately for `computers.resources` and pins the contents of four files, not a Git commit. An update from the same path with unchanged access applies without another prompt. This is not a runbook update. Using both methods can show two copies.

<details>
<summary>What passed locally and what still needs verification</summary>

The local trial used Infinitary **0.8.19** installer components, disposable profiles and simulated choices. Declining left nothing installed. Reopening the installer at each step of **1.0.0 → 1.0.1 → 1.0.0 → 1.0.1** confirmed one panel and the same read. Declining an extra read or requesting an invalid Git reference left the installed version intact. A separate profile verified the folder install.

Before listing, verify an allowed private HTTPS source (`https://github.com/<owner>/infinitary-panels.git` in place of `<repo>`) and in-app GitHub sign-in with a consenting teammate who has read-only access. In a clean profile, decline 1.0.0 once, then accept it and follow the sequence above. After each app restart, check the commit, single panel and unchanged read. Use a Mac reporting fresh memory pressure to compare the labels at each step. Without that reading the label check is incomplete. Keep the pilot unlisted until all checks pass and release approval is in place.

</details>
