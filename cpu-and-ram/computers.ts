import type { PanelComputerResources } from "@infinitary/contracts";

type Computers = PanelComputerResources["computers"];

export function displayLabel(computer: Computers[number]) {
  return computer.computerId === null ? "This computer" : computer.label;
}

export function selectedIndex(computers: Computers, selected: string | null) {
  return Math.max(0, computers.findIndex(computer => computer.computerId === selected));
}

// Labels are the only hint of the hardware: the read carries no model.
export function machineKind(label: string) {
  if (/\b(?:mac[\s-]*book|mb[\s-]*pro|mbp)/i.test(label)) return "notebook";
  if (/\bmac[\s-]*mini\b/i.test(label)) return "mini";
  if (/\bmac[\s-]*studio\b/i.test(label)) return "studio";
  return "computer";
}

// The read marks the startup disk only by this name, in the language Infinitary is set to.
const startupNames = new Set([
  "Startup disk", "Startvolume", "Disque de démarrage", "Disco de arranque", "Disco de inicialização",
  "Dysk startowy", "Spouštěcí disk", "Загрузочный диск", "Ổ đĩa khởi động", "قرص بدء التشغيل",
  "起動ディスク", "시동 디스크", "启动磁盘", "啟動磁碟",
]);

// Other listed disks hold working copies, so one never stands in for a missing startup disk.
export function startupStorage(reading: Computers[number]["reading"]) {
  if (reading.status !== "fresh") return;
  const disk = reading.disks?.find(({ name }) => startupNames.has(name));
  if (!disk || disk.totalBytes <= 0 || disk.freeBytes < 0 || disk.freeBytes > disk.totalBytes) return;
  return {
    percentUsed: Math.round(100 * (disk.totalBytes - disk.freeBytes) / disk.totalBytes),
    free: size(disk.freeBytes, GB),
    total: size(disk.totalBytes, GB),
  };
}

export const GiB = 1024 ** 3;
const GB = 1000 ** 3;

export function size(bytes: number, unit: number) {
  const amount = bytes / unit;
  return amount > 0 && amount < 0.05 ? "<0.1" : String(Math.round(amount * 10) / 10);
}
