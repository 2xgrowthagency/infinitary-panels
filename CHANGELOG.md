# Changelog

Major updates to **2x panels** (`infinitary-panels`), newest first. See [README.md](README.md) for setup, permissions and rollback steps.

## Individual panel installs — Unreleased

- **What changed:** Prepares standalone manifests (`twox-cpu-and-ram`, `twox-subscriptions`, `twox-scorecard`), coverage-check setup guidance and a single-panel release recipe alongside the shared bundle.
- **Why it matters:** Once released, you can install, update, roll back or remove one panel at a time without replacing the others, while keeping one-approval bundle setup available.
- **What to do:** Nothing yet. Individual pins remain unreleased pending remote branch proof and a separate ordinary-member trial. No migration is required.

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
