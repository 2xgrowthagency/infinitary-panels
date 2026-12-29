# Changelog

Major updates to **2x panels** (`infinitary-panels`), newest first. See [README.md](README.md) for setup, permissions and rollback steps.

## 1.3.0 — Unreleased

- **What changed:** **CPU and RAM** shows a small drawing of each MacBook, Mac mini or Mac Studio beside its name, and adds a **Storage** bar with the free and total space on its startup disk.
- **Why it matters:** You can tell your computers apart at a glance and see which one is running out of space.
- **What to do:** Nothing yet. When 1.3.0 is available, updating from 1.2.0 asks for no new access. Updating straight from 1.1.0 also adds **Scorecard** and its GitHub read access, so check that before approving. The Storage bar needs Infinitary 0.8.21 or later on every computer; before that it reads **Storage unavailable**. It finds the startup disk by name, so another disk named “Startup disk” can make it read **Storage unavailable** or, if listed alone, be shown instead.

## Individual panel installs — Unreleased

- **What changed:** Prepares an option to install, update, roll back or remove one panel at a time alongside the full bundle.
- **Why it matters:** Once available, you will be able to pick individual panels—such as adding Scorecard beside 1.1.0—without replacing the rest of your setup, while keeping one-approval bundle setup available.
- **What to do:** Nothing yet. Individual panel installs are not available until release checks and a separate trial pass. No migration is needed.

## 1.2.0 — Unreleased

- **What changed:** Adds the **Scorecard** panel to count your own closed pull requests and your opened and closed issues across seven days, five weeks and six months.
- **Why it matters:** You can see your GitHub activity without leaving Infinitary.
- **What to do:** Nothing yet. When 1.2.0 is available, check the new GitHub read access before approving the update. You can keep 1.1.0 instead.

## 1.1.0 — Available, December 22, 2026

- **What changed:** Adds the **Subscriptions** panel alongside **CPU and RAM**, showing how much AI allowance is left and when it resets.
- **Why it matters:** You can spot an account running low before it stops you.
- **What to do:** Send the setup line in [README.md](README.md#set-this-up). One approval adds both panels (`d835b34778190c6ee6c65de14bf29ee02b79c644`).

## 1.0.1 — December 20, 2026

- **What changed:** Ships the **CPU and RAM** panel, renames the “RAM pressure” label to “Memory pressure”, and keeps pager focus rings clear of the computer counter.
- **Why it matters:** The label names what the reading shows, and keyboard focus stays legible.
- **What to do:** Nothing if you have 1.1.0. Use the [1.0.1 rollback instructions](README.md#roll-back-to-101) if you need only CPU and RAM.
