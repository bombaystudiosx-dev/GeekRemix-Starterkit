export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function generateScreenId(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '-');
}

export function generateBlockId(type: string): string {
  return `${type}-${generateId()}`;
}
