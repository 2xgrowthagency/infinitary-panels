// Run with: node --test cpu-and-ram/computers.test.mjs (Node.js 22.18 or later)
import assert from "node:assert/strict";
import { test } from "node:test";
import { GiB, machineKind, size, startupStorage } from "./computers.ts";

const startup = { name: "Startup disk", freeBytes: 71_940_702_208, totalBytes: 994_662_584_320 };
const working = { name: "Storage", freeBytes: 1_670_205_407_232, totalBytes: 1_999_307_276_288 };
const reading = disks => ({ status: "fresh", ageMs: 400, ...(disks && { disks }) });

test("a computer's name picks its drawing, and any other name gets the plain one", () => {
  for (const [label, kind] of [
    ["Sam’s MacBook Pro", "notebook"],
    ["Sams-MacBook-Pro.local", "notebook"],
    ["mb pro", "notebook"],
    ["MBP 16", "notebook"],
    ["Sam’s MacBook Air", "notebook"],
    ["Office Mac mini", "mini"],
    ["Office---Mac-mini.local", "mini"],
    ["Macmini", "mini"],
    ["Mac Studio von Sam", "studio"],
    ["Sam的Mac Studio", "studio"],
    ["Sam’s iMac", "computer"],
    ["Studio PC", "computer"],
    ["Minimal build server", "computer"],
  ]) assert.equal(machineKind(label), kind, label);
});

test("the startup disk gives the used share with free and total space", () => {
  assert.deepEqual(startupStorage(reading([startup])), { percentUsed: 93, free: "71.9", total: "994.7" });
  assert.deepEqual(startupStorage(reading([{ ...startup, freeBytes: 0 }])), { percentUsed: 100, free: "0", total: "994.7" });
  assert.equal(startupStorage(reading([{ ...startup, freeBytes: 20_000_000 }])).free, "<0.1");
});

test("only the startup disk is counted, once, in whatever order disks arrive", () => {
  for (const disks of [[startup, working], [working, startup], [startup, startup]])
    assert.equal(startupStorage(reading(disks)).free, "71.9");
});

test("a different disk with the startup disk's name leaves storage unknown, in either order", () => {
  const sameSize = { ...startup, freeBytes: 412_600_000_000 };
  const sameFree = { ...startup, totalBytes: working.totalBytes };
  for (const namesake of [sameSize, sameFree, { ...working, name: "Startvolume" }])
    for (const disks of [[startup, namesake], [namesake, startup]])
      assert.equal(startupStorage(reading(disks)), undefined);
});

test("the startup disk is found when Infinitary is set to another language", () => {
  for (const name of ["Startvolume", "Disque de démarrage", "起動ディスク", "قرص بدء التشغيل"])
    assert.equal(startupStorage(reading([working, { ...startup, name }]))?.free, "71.9", name);
});

test("space that was not read stays unknown", () => {
  for (const unread of [
    reading(),
    reading([]),
    reading([working]),
    reading([{ ...startup, freeBytes: startup.totalBytes + 1 }]),
    { status: "unknown", reason: "stale" },
  ]) assert.equal(startupStorage(unread), undefined);
});

test("memory still reads in GiB beside storage in GB", () => {
  assert.equal(size(20_615_843_021, GiB), "19.2");
  assert.equal(size(34_359_738_368, GiB), "32");
});
