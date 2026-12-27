import { DomSanitizer } from '@angular/platform-browser';
import { MatIconRegistry } from '@angular/material/icon';

type IconDef = { paths: string; filled?: boolean };

const stroke = (paths: string): IconDef => ({ paths });
const filled = (paths: string): IconDef => ({ paths, filled: true });

/** Hand-picked inline SVG icon set — no icon font request, crisp at any size. */
const ICONS: Record<string, IconDef> = {
  'arrow-right': stroke('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  'arrow-up-right': stroke('<path d="M7 17 17 7M8 7h9v9"/>'),
  'arrow-up': stroke('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  'arrow-down': stroke('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  'arrow-left': stroke('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  download: stroke('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  sun: stroke(
    '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/>',
  ),
  moon: stroke('<path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6z"/>'),
  menu: stroke('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: stroke('<path d="M6 6l12 12M18 6 6 18"/>'),
  mail: stroke('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>'),
  phone: stroke(
    '<path d="M6.6 3h2.9l1.5 4.2-2 1.5a12.5 12.5 0 0 0 6.3 6.3l1.5-2L21 14.5v2.9a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3Z"/>',
  ),
  'map-pin': stroke('<path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>'),
  github: filled(
    '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>',
  ),
  linkedin: filled(
    '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.8v1.7h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9Z"/>',
  ),
  copy: stroke('<rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M5 15H4.8A1.8 1.8 0 0 1 3 13.2V4.8A1.8 1.8 0 0 1 4.8 3h8.4A1.8 1.8 0 0 1 15 4.8V5"/>'),
  check: stroke('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  'check-circle': stroke('<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16 9.5"/>'),
  search: stroke('<circle cx="11" cy="11" r="7"/><path d="m20 20-4.2-4.2"/>'),
  send: stroke('<path d="M21 3 3 10.5l7 2.8 2.8 7L21 3Z"/><path d="m10 13.3 4.7-4.7"/>'),
  play: filled('<path d="M7 4.5v15a.8.8 0 0 0 1.2.7l12-7.5a.8.8 0 0 0 0-1.4l-12-7.5A.8.8 0 0 0 7 4.5Z"/>'),
  external: stroke('<path d="M14 4h6v6M20 4l-9 9M10 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4"/>'),
  sparkles: stroke(
    '<path d="m12 3 1.9 5.4L19 10l-5.1 1.6L12 17l-1.9-5.4L5 10l5.1-1.6L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15ZM5 15l.7 1.8 1.8.7-1.8.7L5 20l-.7-1.8-1.8-.7 1.8-.7L5 15Z"/>',
  ),
  'chevron-down': stroke('<path d="m6 9 6 6 6-6"/>'),
  'chevron-right': stroke('<path d="m9 6 6 6-6 6"/>'),
  'chevron-left': stroke('<path d="m15 6-6 6 6 6"/>'),
  layers: stroke('<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12.5 9 5 9-5M3 16.5l9 5 9-5"/>'),
  server: stroke(
    '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h4M11 16.5h4"/>',
  ),
  database: stroke('<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>'),
  shield: stroke('<path d="M12 3 4.5 6v5.6c0 4.4 3.1 7.6 7.5 9.4 4.4-1.8 7.5-5 7.5-9.4V6L12 3Z"/><path d="m8.7 12 2.3 2.3 4.3-4.5"/>'),
  activity: stroke('<path d="M3 12h4l2.5-7 5 14 2.5-7h4"/>'),
  cloud: stroke('<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7Z"/>'),
  code: stroke('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),
  terminal: stroke('<path d="m5 7 5 5-5 5M12 17h7"/>'),
  zap: stroke('<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>'),
  award: stroke('<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.3 7L12 18.8 16.8 21l-1.3-7"/>'),
  graduation: stroke('<path d="m2.5 9.5 9.5-5 9.5 5L12 14.5l-9.5-5Z"/><path d="M6.5 12v5c2.8 2.7 8.2 2.7 11 0v-5M21.5 9.5v6"/>'),
  globe: stroke('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3Z"/>'),
  heart: stroke('<path d="M12 20s-7.5-4.7-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.3 12 20 12 20Z"/>'),
  clock: stroke('<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.3 2"/>'),
  message: stroke('<path d="M20 15a2 2 0 0 1-2 2H8l-4 3.5V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10Z"/>'),
  rotate: stroke('<path d="M20 11a8 8 0 0 0-14.7-3.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14.7 3.5L20 15M20 20v-5h-5"/>'),
  trash: stroke('<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.8 12.2a2 2 0 0 0 2 1.8h5.4a2 2 0 0 0 2-1.8L17.5 7M10 11v6M14 11v6"/>'),
  lock: stroke('<rect x="4.5" y="10" width="15" height="10.5" rx="2.2"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10M12 14v2.5"/>'),
  'credit-card': stroke('<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6.5 15h3"/>'),
  calendar: stroke('<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3 10h18"/>'),
  users: stroke('<circle cx="9" cy="8" r="3.3"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.3 3.3 0 0 1 0 6.4M18 14.2a6.2 6.2 0 0 1 3.5 5.8"/>'),
  'bar-chart': stroke('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  book: stroke('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>'),
  folder: stroke('<path d="M3 7a2 2 0 0 1 2-2h5l2 2.5h7a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>'),
  radio: stroke('<circle cx="12" cy="12" r="2.2"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.5 4.5a10.6 10.6 0 0 0 0 15M19.5 4.5a10.6 10.6 0 0 1 0 15"/>'),
  'git-branch': stroke('<circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 7.2v9.6M18 10.2c0 4-4 4.3-8 4.3h-4"/>'),
  cpu: stroke('<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>'),
  key: stroke('<circle cx="8" cy="15" r="4.2"/><path d="m11 12 8.5-8.5M16 7l3 3M13.5 9.5l2 2"/>'),
  box: stroke('<path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9L12 3Z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9"/>'),
  workflow: stroke('<rect x="3" y="3" width="7" height="6" rx="1.8"/><rect x="14" y="15" width="7" height="6" rx="1.8"/><path d="M6.5 9v4.5a3 3 0 0 0 3 3H14"/>'),
  filter: stroke('<path d="M3 5h18l-7 8.2V19l-4 2v-7.8L3 5Z"/>'),
  coffee: stroke('<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8ZM17 9h1.5a3 3 0 0 1 0 6H17M7 3v2M11 3v2M15 3v2"/>'),
  'trending-up': stroke('<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>'),
  target: stroke('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>'),
  briefcase: stroke('<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2M3 12.5h18"/>'),
  'circle-check': stroke('<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16 9.5"/>'),
  'circle-x': stroke('<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>'),
  info: stroke('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5h.01"/>'),
  'file-text': stroke('<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8l-5-5Z"/><path d="M14 3v5h5M8.5 12.5h7M8.5 16h5"/>'),
  wifi: stroke('<path d="M2.5 9a14 14 0 0 1 19 0M6 12.5a9 9 0 0 1 12 0M9.5 16a4 4 0 0 1 5 0M12 19.5h.01"/>'),
  minus: stroke('<path d="M5 12h14"/>'),
  plus: stroke('<path d="M12 5v14M5 12h14"/>'),
  eye: stroke('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>'),
  flag: stroke('<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>'),
};

export function registerAppIcons(registry: MatIconRegistry, sanitizer: DomSanitizer): void {
  for (const [name, def] of Object.entries(ICONS)) {
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" ` +
      (def.filled
        ? `fill="currentColor" stroke="none">${def.paths}</svg>`
        : `fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${def.paths}</svg>`);
    registry.addSvgIconLiteral(name, sanitizer.bypassSecurityTrustHtml(svg));
  }
}
