const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'];

/** Files bigger than this (10 MB) get a LARGE tag in the tree. */
export const LARGE_FILE_BYTES = 10 * 1024 * 1024;

/** True when the file is bigger than LARGE_FILE_BYTES (10 MB). */
export function isLargeFile(bytes: number): boolean {
  return bytes > LARGE_FILE_BYTES;
}

/** Turns a byte count into readable text, e.g. "1.5 MB". Returns "—" for invalid input. */
export function formatSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < UNITS.length - 1) {
    value /= 1024;
    unit++;
  }
  const text = unit === 0 ? String(value) : value.toFixed(value < 10 ? 2 : 1);
  return `${text} ${UNITS[unit]}`;
}

/** Turns a date into local readable text. Returns "—" for an invalid date. */
export function formatDate(date: Date): string {
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString();
}

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

/** Turns a date into text relative to `now`, e.g. "3 hours ago". Returns "—" for invalid input. */
export function formatRelativeDate(date: Date, now: Date): string {
  if (Number.isNaN(date.getTime()) || Number.isNaN(now.getTime())) return '—';
  const diffMs = now.getTime() - date.getTime();
  if (diffMs < MINUTE_MS) return 'just now';
  const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'} ago`;
  if (diffMs < HOUR_MS) return plural(Math.floor(diffMs / MINUTE_MS), 'minute');
  if (diffMs < DAY_MS) return plural(Math.floor(diffMs / HOUR_MS), 'hour');
  return plural(Math.floor(diffMs / DAY_MS), 'day');
}

/** Turns a ratio into a percent text, e.g. 0.25 gives "25%". Returns "—" for invalid input. */
export function formatPercent(ratio: number): string {
  if (!Number.isFinite(ratio)) return '—';
  return `${Math.round(ratio * 100)}%`;
}

const EXTENSION_TYPES: Record<string, string> = {
  jpg: 'JPEG image',
  jpeg: 'JPEG image',
  png: 'PNG image',
  gif: 'GIF image',
  webp: 'WebP image',
  bmp: 'BMP image',
  svg: 'SVG image',
  heic: 'HEIC image',
  tif: 'TIFF image',
  tiff: 'TIFF image',
  pdf: 'PDF document',
  txt: 'Plain text',
  md: 'Markdown document',
  json: 'JSON file',
  csv: 'CSV file',
  html: 'HTML document',
  css: 'CSS stylesheet',
  js: 'JavaScript file',
  ts: 'TypeScript file',
  zip: 'ZIP archive',
  mp3: 'MP3 audio',
  wav: 'WAV audio',
  mp4: 'MP4 video',
  mov: 'QuickTime video',
};

/** The file extension in lowercase, without the dot (e.g. "png"), or "" if there is none. */
export function extensionOf(name: string): string {
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : '';
}

/** The short badge text for a file, e.g. "PDF" for "report.pdf", or "" if there is no extension. */
export function fileBadge(name: string): string {
  return extensionOf(name).toUpperCase();
}

/** A readable type label, from the file extension or MIME type. */
export function describeType(name: string, mime: string): string {
  const ext = extensionOf(name);
  if (EXTENSION_TYPES[ext]) return EXTENSION_TYPES[ext];
  if (mime) return mime;
  return ext ? `${ext.toUpperCase()} file` : 'File';
}

/** True when the file is an image, by MIME type or by extension. */
export function isImage(name: string, mime: string): boolean {
  return mime.startsWith('image/') || /^(jpe?g|png|gif|webp|bmp|svg)$/.test(extensionOf(name));
}

/** True when the file is a PDF, by MIME type or by extension. */
export function isPdf(name: string, mime: string): boolean {
  return mime === 'application/pdf' || extensionOf(name) === 'pdf';
}

/** True when the file is a video, by MIME type or by extension. */
export function isVideo(name: string, mime: string): boolean {
  return mime.startsWith('video/') || /^(mp4|mov|webm|mkv|avi|m4v)$/.test(extensionOf(name));
}
