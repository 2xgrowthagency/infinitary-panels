import type { PanelComputerResources } from "@infinitary/contracts";

type Computers = PanelComputerResources["computers"];

export function displayLabel(computer: Computers[number]) {
  return computer.computerId === null ? "This computer" : computer.label;
}

export function selectedIndex(computers: Computers, selected: string | null) {
  return Math.max(0, computers.findIndex(computer => computer.computerId === selected));
}
