/** Console formatting helpers for the entry runner. */
export function field(label: string, value: string | number): string {
  return `${label.padEnd(9)}${value}`;
}

export function formatLength(text: string): string {
  return field("length:", `${text.length} chars`);
}

export function rule(label: string): string {
  return `-- ${label} ${"-".repeat(Math.max(0, 20 - label.length))}`;
}