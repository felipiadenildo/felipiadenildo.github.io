import { ICONS } from './icons';

/** Escape text for HTML. */
export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** An inline SVG icon (decorative). */
export function icon(name: string, cls = 'i'): string {
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] ?? ''}</svg>`;
}

/** External link in the accent style, with the ↗ mark. */
export function ext(label: string, href: string): string {
  return `<a class="ext" href="${href}" target="_blank" rel="noopener">${esc(label)}${icon('arrow-up-right', 'i i-ext')}</a>`;
}

/**
 * Escape plain text and turn the first mention of each organization into a reference link
 * (plain-looking text that opens the organization's site). Longer names are tried first.
 */
export function withRefs(text: string, refs: [string, string][]): string {
  const sorted = [...refs].sort((a, b) => b[0].length - a[0].length);
  const urls = new Map(sorted.map(([n, u]) => [esc(n), u]));
  const pattern = new RegExp(
    sorted.map(([n]) => `(?<![\\w/-])${esc(n).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w/])`).join('|'),
    'g',
  );
  const seen = new Set<string>();
  return esc(text).replace(pattern, (name) => {
    if (seen.has(name)) return name;
    seen.add(name);
    return `<a class="ref" href="${urls.get(name)}" target="_blank" rel="noopener">${name}</a>`;
  });
}
